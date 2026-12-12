'use strict';
const fs=require('fs'),path=require('path'),vm=require('vm'),assert=require('assert');
const root=path.resolve(__dirname,'..'),read=name=>fs.readFileSync(path.join(root,name),'utf8');
const noop=()=>{},nodes={},events={};
const node=id=>nodes[id]??={innerHTML:'',value:'',dataset:{},setAttribute:noop,addEventListener:noop,querySelector:()=>node('heading'),querySelectorAll:()=>[],focus(){this.focused=true;},scrollIntoView(){this.scrolled=true;}};
const context={document:{getElementById:node,querySelector:node,querySelectorAll:()=>[],addEventListener:(type,fn)=>events[type]=fn,documentElement:{dataset:{siteRoot:'./'},style:{setProperty:noop},classList:{add:noop,remove:noop,toggle:noop}}},location:new URL('https://coloradostreetbridgeproject.com/'),URL,URLSearchParams,addEventListener:noop,history:{pushState(_,__,href){context.location=new URL(href,context.location);}}};
vm.createContext(context);
for(const file of process.argv.includes('--bundle')?['assets/guide.js']:['search.js','guide/data.js','speakers.js','other-speakers.js','resources.js','app.js'])vm.runInContext(read(file),context,{filename:file});
const run=code=>vm.runInContext(code,context),json=code=>JSON.parse(run('JSON.stringify('+code+')'));
for(const topic of ['netting','landscaping','staffing','technology']){
  const html=run('alternatives('+JSON.stringify(topic)+')');
  assert(html.includes('data-route="speakers/all?topic='+topic+'"'));
  const timeline=html.match(/<article class="timeline-item"[\s\S]*?<\/article>/g);
  assert.equal(timeline.length,run('topics.'+topic+'.steps.length'));
  for(const item of timeline)assert.equal((item.match(/<details\b/g)||[]).length,1,'One disclosure per dated entry in '+topic);
  for(const group of json('GuideData.groups.filter(g=>g.slot==="'+topic+'")')){
    assert.equal(timeline.filter(item=>item.includes('id="'+group.anchor+'"')).length,1,'Place '+group.anchor+' with its meeting');
    assert.equal(html.split('id="'+group.anchor+'"').length,2,'Keep a single copy of each passage');
  }
  for(const id of json('topics.'+topic+'.steps.flatMap(step=>step.remarks||[])')){
    assert(html.includes('/who-said-what/#'+id+'" data-route="speakers/all/'+id+'"'),'Both links must reach '+id);
  }
  const firstEntry=run('speakerEntries("all",'+JSON.stringify(topic)+')[0].remark.id');
  assert(html.includes('/who-said-what/?topic='+topic+'#'+firstEntry),'Static topic links lead to the first matching exchange');
  assert(html.indexOf('class="related-reading"')>html.indexOf('Findings and limits'),'Keep the qualification before the onward link');
  const filtered=run('speakerView("all",'+JSON.stringify(topic)+')');
  assert(filtered.includes('data-route="alternatives/'+topic+'"'));
  assert(run('speakerEntries("all",'+JSON.stringify(topic)+').length')>0);
  events.click({button:0,target:{closest:selector=>selector==='[data-route]'?{dataset:{route:'speakers/all?topic='+topic}}:null},preventDefault:noop});
  assert.equal(run('readRoute().filter'),topic);
  assert.equal(run('readRoute().view'),'speakers');
}
assert(!run('speakerView("all","effectiveness")').includes('data-route="alternatives/effectiveness"'),'Do not invent a topic page');
const planting=run('alternatives("landscaping")'),patrols=run('alternatives("staffing")');
assert(planting.includes('thick trees and shrubs and bushes')&&planting.includes('suggested planting cacti'));
assert(patrols.includes('gordo-host-program')&&patrols.includes('gordo-staffing')&&patrols.includes('gordo-presence'));
assert(patrols.includes('Park Safety specialists in the evening')&&patrols.includes('trained security at night'));
assert(patrols.includes('jones-patrol')&&patrols.includes('hampton-patrol-again'));
const entries=json('speakerEntries()'),records=json('meetingRecords');
const matches=records.filter(record=>entries.some(({remark})=>remark.sortDate===record.date&&remark.body===record.body));
assert.equal(matches.length,10);
let matchedEntries=0;
for(const record of records){
  const expected=entries.filter(({remark})=>remark.sortDate===record.date&&remark.body===record.body);
  const html=run('meetingExchangesLink('+JSON.stringify(record)+')');
  if(!expected.length){assert.equal(html,'');continue;}
  matchedEntries+=expected.length;
  assert(html.includes('Jump to '+expected.length+' selected exchange'));
  assert(html.includes('data-route="speakers/all/'+expected[0].remark.id+'"'));
  for(const {remark} of expected){
    assert.equal(json('meetingRecordFor('+JSON.stringify(remark)+')').id,record.id);
    assert(run('meetingDocumentsLink('+JSON.stringify(remark)+')').includes('data-route="meetings/'+record.id+'"'));
  }
}
assert.equal(matchedEntries,75);
const interview=entries.find(({remark})=>remark.body==='Published interview').remark;
assert.equal(run('meetingDocumentsLink('+JSON.stringify(interview)+')'),'','An interview is not a City meeting');
assert.equal(run('meetingRecordFor({sortDate:"2024-07-17",body:"City Council"})'),null,'Date alone must not match');
run('meetingRecords.push({...meetingRecords.find(m=>m.id==="meeting-2024-07-17"),id:"duplicate-for-test"})');
assert.equal(run('meetingRecordFor({sortDate:"2024-07-17",body:"Public Safety Committee"})'),null,'An ambiguous match must not generate a link');
run('meetingRecords.pop()');
const who=read('who-said-what/index.html');
assert(who.includes('Jump to a date (11)'));
assert(who.includes('aria-label="Selected dates"'));
assert(who.includes('Published interview (1)'));
assert(!who.includes('Jump to a meeting'));
assert(!who.includes('Choose another meeting'));
assert.equal((who.match(/class="meeting-record-link"/g)||[]).length,10);
assert.equal((read('meetings-and-documents/index.html').match(/class="record-related"/g)||[]).length,10);
for(const topic of ['netting','landscaping','staffing','technology'])assert(read('alternatives-studied/'+topic+'/index.html').includes('data-route="speakers/all?topic='+topic+'"'));
// A reader who follows a numbered source should arrive at the same record
// from the static guide and after in-page navigation.
const sources=read('sources/index.html');
const sourceNumbers=markup=>[...markup.matchAll(/\bid="csb-source-(\d+)"/g)].map(m=>Number(m[1]));
assert.deepEqual(sourceNumbers(sources),Array.from({length:51},(_,i)=>i+1),'Retain every numbered source in order');
assert.deepEqual(sourceNumbers(run('viewMarkup({view:"sources"})')),sourceNumbers(sources));
for(const [page,view,number] of [['evidence-and-limits','evidence',30],['news-and-commentary','news',47]]){
  const destination='sources/#csb-source-'+number;
  assert(read(page+'/index.html').includes('href="../'+destination+'"'),page+': link directly to the source');
  assert(run('viewMarkup({view:'+JSON.stringify(view)+'})').includes('href="/'+destination+'"'),view+': keep the same source after navigation');
}
const css=read('styles.css');
assert(/\.related-reading a, \.meeting-record-link, \.record-related a\s*\{[^}]*min-height:\s*44px/.test(css));
assert(/\.filter-actions\s*\{[^}]*flex-wrap:\s*wrap/.test(css));
console.log(JSON.stringify({mode:process.argv.includes('--bundle')?'bundle':'source',topicPaths:4,matchedMeetings:10,matchedEntries,publishedInterviewsUnmatched:1,checks:'topic round trips, exact date/body matching, ambiguity guard, selected-exchange counts, valid destinations, accurate date index, and touch-size guards passed'}));
