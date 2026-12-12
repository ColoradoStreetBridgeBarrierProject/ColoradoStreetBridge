const fs=require('fs'), vm=require('vm'), assert=require('assert'), path=require('path'), crypto=require('crypto');
const dir=path.resolve(__dirname,'..');
const listeners={}, elements={};
const strip=s=>s.replace(/<[^>]*>/g,' ').replace(/\s+/g,' ');
function node(id='') {return elements[id]??= {innerHTML:'',value:'',dataset:{view:'overview'},attributes:{},setAttribute(key,value){this.attributes[key]=value;},addEventListener(type,fn){listeners[id+':'+type]=fn;},querySelector(){return node('heading');},querySelectorAll(){return [];},focus(){this.focused=true;},scrollIntoView(){this.scrolled=true;this.headerAtScroll=cssProperties['--mobile-header-height'];}};}
const headingNode=(html,pattern)=>{const match=html.match(pattern);return match?{textContent:strip(match[1]).trim()}:null;};
function searchDocument(){return {innerHTML:'',
 querySelector(){return headingNode(this.innerHTML,/<h[12][^>]*>([\s\S]*?)<\/h[12]>/);},
 querySelectorAll(){return [...this.innerHTML.matchAll(/<(article|aside)\b[^>]*class="[^"]*feature-card[^>]*>([\s\S]*?)<\/\1>/g)].map(m=>{
  const before=this.innerHTML.slice(0,m.index),section=before.slice(before.lastIndexOf('<section'));
  return {dataset:{evidenceId:(m[0].match(/data-evidence-id="(\d+)"/)||[])[1],searchTitle:(m[0].match(/data-search-title="([^"]+)"/)||[])[1]},textContent:m[2].replace(/<[^>]*>/g,''),
   closest:()=>section.includes('</section>')?null:{querySelector:()=>headingNode(section,/<h2[^>]*>([\s\S]*?)<\/h2>/)},
   querySelector:()=>headingNode(m[2],/<h3[^>]*>([\s\S]*?)<\/h3>/)||headingNode(m[2],/<p class="eyebrow">([\s\S]*?)<\/p>/),
   querySelectorAll:()=>[...m[2].matchAll(/<p\b[^>]*>([\s\S]*?)<\/p>/g)].map(p=>({textContent:p[1].replace(/<[^>]*>/g,'')}))};
 });}
};}
const doc={getElementById:node,querySelector:node,querySelectorAll:()=>[],addEventListener(type,fn){listeners['document:'+type]=fn;},createElement:searchDocument};
const classes=new Set(),cssProperties={};
let headerHeight=68,headerWrites=0,heightReadLabels=[];
node('.topbar').getBoundingClientRect=()=>{heightReadLabels.push(node('mobile-view').textContent);return {height:headerHeight};};
doc.documentElement={style:{setProperty(name,value){cssProperties[name]=value;headerWrites++;}},classList:{add(name){classes.add(name);},remove(name){classes.delete(name);},toggle(name,on){if(on)classes.add(name);else classes.delete(name);}}};
let resizeCallback,resizeTarget;
class TestResizeObserver{constructor(callback){resizeCallback=callback;}observe(target){resizeTarget=target;}}
const context={document:doc,location:{hash:'',pathname:'/',href:'https://coloradostreetbridgeproject.com/'},URL,URLSearchParams,console,addEventListener(type,fn){listeners['window:'+type]=fn;},history:{pushState(_,__,href){const url=new URL(href,context.location.href);Object.assign(context.location,{href:url.href,pathname:url.pathname,hash:url.hash});}}};
if(!process.argv.includes('--no-resize-observer'))context.ResizeObserver=TestResizeObserver;
vm.createContext(context);
const bundled=process.argv.includes('--bundle');
for(const name of bundled?['assets/guide.js']:['search.js','guide/data.js','speakers.js','other-speakers.js','resources.js','app.js']) vm.runInContext(fs.readFileSync(dir+'/'+name,'utf8'),context,{filename:name});
const run=code=>vm.runInContext(code,context), json=code=>JSON.parse(run('JSON.stringify('+code+')'));
assert.equal(cssProperties['--mobile-header-height'],'68px','Initial render measures the mobile header');
if(context.ResizeObserver)assert.equal(resizeTarget,elements['.topbar']);
assert.equal(run('Object.keys(speakers).length'),9);
// October 2 bounded update: two cushion summaries identify Fire consistently,
// and the September 2022 directory now includes its existing official recording.
// Quotations and the September 22 author-audio-checked exchange remain unchanged.
// October 4: reviewed directory wording and the full September agenda-packet review.
// October 5: clarify the August 2021 meeting title without changing its sources.
// October 5 follow-up: retag the two broad alternatives entries and verify eight direct document links.
// October 5 editorial cleanup: label the May finance packet's Bridge row accurately.
// October 10: remove Hand-checked from three directory labels, preserving the linked records.
// December 11: link the daytime and evening staffing discussion to Gordo’s November 2023 remarks.
// Add four contract, transfer and schedule records from Sources 13, 41 and 51.
// Trim editorial caveats from meeting and speaker notes. Quotations and source links are unchanged.
const preserved={
 'speakers.js':'beea9a126e66c3c6c8f69964149214376f057315ec4022cc0a4330b4c4ef1122',
 'other-speakers.js':'29a25736c8dde3c9c54e5592da7e2400787d5c2c8c4a48ba63b56b23a5473485',
 'resources.js':'1f3b2cc72f332c637d6734b883c2e4d2774a097f9951c60a97c79d7f9e0df2ae'
};
for(const [name,sha] of Object.entries(preserved))assert.equal(crypto.createHash('sha256').update(fs.readFileSync(path.join(dir,name))).digest('hex'),sha,name+': reviewed data changed');
const folderCases=[
 ['2017-07-19','minutes20170719','1pfx649hnjvsw98o1d7ku','Minutes'],
 ['2018-04-18','minutes20180418','n378hzunr3hgwem4sawh7','Minutes'],
 ['2019-04-17','minutes20190417','xtk47234b4f653ggryw1t','Minutes'],
 ['2019-05-15','minutes20190515','7zyzzn8io53bx9hd8ok11','Minutes'],
 ['2020-02-03','minutes20200203','p9xxlexn4wn26xl5102jl','Minutes'],
 ['2020-02-03','agenda20200203','y52soljq7chasxsg0z3cw','Agenda_Packet']
];
const folderTargets=new Set();
for(const [date,source,folderId,kind] of folderCases){
 const record=json(`meetingRecords.find(m=>m.id===${JSON.stringify('meeting-'+date)})`);
 const item=record.links.find(l=>l.source===source);
 assert(item,source+': missing document link');
 assert.equal(item.label,kind==='Minutes'?'Preserved minutes · PDF':'Preserved agenda packet · PDF');
 const target=run(`urls[${JSON.stringify(source)}]`),url=new URL(target);
 assert.equal(url.origin,'https://coloradostreetbridgeproject.com');
 assert.equal(url.pathname,'/preserved-records/'+date+'_Public_Safety_Committee_'+kind+'.pdf');
 assert.equal(url.search,'');
 const manifest=JSON.parse(fs.readFileSync(path.join(dir,'preserved-records/city-records-manifest.json'),'utf8'));
 const original=manifest.find(r=>r.key===source);
 assert(original,source+': missing preservation record');
 assert.equal(crypto.createHash('sha256').update(fs.readFileSync(path.join(dir,'preserved-records',original.file))).digest('hex'),original.sha256);
 folderTargets.add(target);
 const markup=run(`directoryLinks([${JSON.stringify(item)}],${JSON.stringify(record.id)})`);
 assert(markup.includes('href="'+target.replaceAll('&','&amp;')+'"'),source+': wrong rendered target');
 assert(markup.includes(date+'_Public_Safety_Committee_'+kind+'.pdf'),source+': wrong filename');
 assert(markup.includes(kind==='Minutes'?'Open minutes (PDF)':'Open agenda packet (PDF)'),source+': clear document action');
 assert(!markup.includes('file-locator'),'Remove redundant non-clickable filename labels');
 assert(!markup.includes('<code>'),'Do not present the filename as a second, inactive document label');
 assert(!record.links.some(l=>l.source==='dropbox'),'Document entry must not fall back to the general archive');
}
assert.equal(folderTargets.size,6,'Minutes and agenda packet must have distinct destinations');

const forecastRecording = new URL(run('urls.dec2023Forecast'));
assert.equal(forecastRecording.searchParams.get('clip_id'), '7050');
assert.equal(forecastRecording.searchParams.get('entrytime'), '1458');
const forecastRemark = json('speakerEntries("melbourn")[0].remark');
assert.equal(forecastRemark.meeting, 'dec2023Forecast');
assert.equal(forecastRemark.time, '00:24:21');
const forecastMeeting = json('meetingRecords.find(m=>m.id==="meeting-2023-12-05")');
assert(forecastMeeting.links.some(l=>l.label==='Recording' && l.url.includes('/clip/7050')));
assert(forecastMeeting.links.some(l=>l.source==='dec2023Forecast' && l.label.includes('24:21')));
const fenceEntry = json('timeline.find(t=>t.id==="2")');
assert(fenceEntry.text.includes('On August 27, Public Works asked for a bid'));
assert(run('extras("timeline-2")').includes('began fabricating the fence on September 4'));
assert(fenceEntry.text.includes('On September 2, first responders')&&fenceEntry.text.includes('The City Manager then issued'));
assert(run('timeline.find(t=>t.id==="0").text').includes('rise in deaths by suicide and suicide attempts in the first half of 2017'));
assert(run('timelineView()').includes(run('urls.p2017')+'#page=11'));
assert(fenceEntry.links.some(([,url])=>url.endsWith('Sep_17_18/AR%207.pdf#page=1')));

for(const [id,expected] of Object.entries({'kennedy-enclosure':['minutes20200203'],'tornek-urgency':['minutes20190417','minutes20190515'],'line-comparison':['minutes20200203']})){
 const remark=json('speakerEntries().find(x=>x.remark.id==='+JSON.stringify(id)+').remark');
 const links=json('remarkSourceLinks('+JSON.stringify(remark)+')');
 assert(!links.some(l=>l.source==='dropbox'),id+': general archive reference remains');
 assert.deepEqual(links.filter(l=>l.source.startsWith('minutes')).map(l=>l.source),expected);
 const markup=run('remarkLinks('+JSON.stringify(remark)+')');
 for(const source of expected){
  const target=run('urls['+JSON.stringify(source)+']');
  assert(markup.includes('href="'+target.replaceAll('&','&amp;')+'"'),id+': wrong document destination');
  assert(!markup.includes(target.replaceAll('&','&amp;')+'#page='),'Unspecified page locators must not be invented');
 }
 assert.deepEqual(links.filter(l=>!expected.includes(l.source)),remark.links.filter(l=>l.source!=='dropbox'),'Other source links must remain unchanged');
}
const februaryLinks=json('timeline.find(t=>t.id==="2020-02-03").links');
assert.equal(februaryLinks.length,4);
assert(februaryLinks.some(l=>l[1]===run('urls.r2022')+'#page=2'));
for(const source of ['minutes20200203','agenda20200203'])assert(februaryLinks.some(l=>l[1]===run('urls['+JSON.stringify(source)+']')));
assert(!februaryLinks.some(l=>l[1]===run('urls.dropbox')));

assert.equal(run('Object.keys(otherSpeakers).length'),15);
assert.equal(run('speakerEntries().length'),76);
assert.equal(run('speakerEntries("other").length'),35);
const metadata=json('speakerEntries().map(x=>x.remark)'), ids=metadata.map(x=>x.id);
assert.equal(new Set(ids).size,76);
const written=metadata.filter(r=>!r.meeting);assert.equal(written.length,3);
for(const r of metadata){
 if(r.meeting)assert(r.time.match(/^\d{2}:\d{2}:\d{2}$/),r.id);else assert.equal(r.time,null);
 for(const field of ['earlier','response','outcome','context','basis','body','sortDate'])assert(r[field],r.id+':'+field);
 for(const l of r.links)assert(l.url||run(`Object.hasOwn(urls,${JSON.stringify(l.source)})`),r.id+':source');
}
let filters=0;
for(const key of ['all','other',...json('Object.keys(speakerDirectory)')])for(const topic of json('Object.keys(speakerTopics)')) {
 const list=json(`speakerEntries('${key}','${topic}')`),order=list.map(x=>x.remark.sortDate+' '+(x.remark.time||'00:00:00'));
 assert.deepEqual(order,[...order].sort());
 assert(list.every(x=>(key==='all'||key==='other'&&run(`Object.hasOwn(otherSpeakers,'${x.id}')`)||x.id===key)&&(topic==='all'||x.remark.topic===topic)));
 const html=run(`speakerView('${key}','${topic}')`);assert(!html.includes('undefined'));assert(!html.includes('go to null'));
 assert.equal((html.match(/class="remark-card"/g)||[]).length,list.length);filters++;
}
assert(!run('speakerView()').includes('class="active-filter-summary"'),'Unfiltered entries must not show an active-filter summary');
assert(run('speakerView("gordo","effectiveness","2018")').includes('<span class="active-filter-summary">Showing: Victor Gordo · Councilmember / mayor · Effectiveness and whether deaths move elsewhere · 2018</span>'),'Active filters must expose their complete labels and selected year');
assert(run('speakerView("all","all","2024")').includes('<span class="active-filter-summary">Showing: 2024</span>'),'A year-only selection must be visible in the active-filter summary');
const meetings=json('meetingRecords'),news=json('newsRecords');assert.equal(meetings.length,38);assert.equal(news.length,28);
for(const [date,phrases] of [
 ['2023-09-11',['$74,900','$138,100','contract limit']],
 ['2025-06-09',['$130,000','San Rafael Bridge']],
 ['2025-07-21',['$46,000','$2,874,000']],
 ['2026-11-10',['Item 5 for information only','November 6','December 31, 2027','no construction start date']]
]){
 const meeting=meetings.find(m=>m.date===date);
 assert(meeting&&meeting.links.length>=2,date+': link the meeting records');
 for(const phrase of phrases)assert(meeting.note.includes(phrase),date+': '+phrase);
}
const excludedPublisher=/psn-2018-barriers|psn-2018-fence|psn-2020/i;
const reviewedStarNews="https://www.pasadenastarnews.com/2019/11/26/unsightly-but-necessary-pasadena-reacts-to-colorado-street-bridge-suicide-barriers/";
assert.deepEqual(news.filter(n=>/pasadenastarnews\.com/i.test(n.url)).map(n=>n.url),[reviewedStarNews]);
for(const name of ['resources.js','speakers.js','other-speakers.js','app.js','assets/guide.js'])assert(!excludedPublisher.test(fs.readFileSync(path.join(dir,name),'utf8')),name+': unreviewed news entry returned');
assert.deepEqual(meetings.map(m=>m.date),meetings.map(m=>m.date).sort());
for(const m of meetings)for(const l of m.links)assert(l.url||run(`Object.hasOwn(urls,${JSON.stringify(l.source)})`),m.id+':source');
for(const year of ['all',...new Set(meetings.map(m=>m.date.slice(0,4)))]){
 const html=run(`meetingsView('${year}')`);assert(!html.includes('undefined'));assert.equal((html.match(/class="directory-card"/g)||[]).length,meetings.filter(m=>year==='all'||m.date.startsWith(year)).length);
}
assert.equal((run('newsView()').match(/class="directory-card news-card"/g)||[]).length,28);
// News filters must retain the correct records and survive a route reload,
// including historical years outside the meeting directory's date range.
const newsIds=markup=>[...markup.matchAll(/class="directory-card news-card" id="([^"]+)"/g)].map(m=>m[1]);
for(const year of [...new Set(news.map(n=>n.date.slice(0,4)))]){
  const expected=news.filter(n=>n.date.slice(0,4)===year).map(n=>n.id);
  assert.deepEqual(newsIds(run(`newsView(${JSON.stringify(year)})`)),expected);
  assert.deepEqual(newsIds(run(`newsView(${JSON.stringify(year)},"newest")`)),expected.slice().reverse());
  context.location.hash='#news?year='+year+'&order=newest';
  assert.equal(run('readRoute().year'),year);
  run('render()');assert.deepEqual(newsIds(elements.content.innerHTML),expected.slice().reverse());
}
context.location.hash='#news?year=2021';
listeners['document:change']({target:{id:'news-order',value:'newest'}});
assert.equal(context.location.hash,'#news?year=2021&order=newest');
listeners['document:change']({target:{id:'news-year',value:'1989'}});
assert.equal(context.location.hash,'#news?year=1989&order=newest');
assert.deepEqual(newsIds(elements.content.innerHTML),['lat-1989']);
context.location.hash='#news?year=invalid';assert.equal(run('readRoute().year'),'all');
assert(run('newsView()').includes('data-scroll-target="news-history"'));
assert(!run('newsView("2024")').includes('data-scroll-target="news-history"'));
assert(run('newsView()').includes('href="/sources/#csb-source-47"'));
context.location.hash='';
const index=json('searchIndex()');assert.equal(index.filter(x=>x.type==='Selected remark').length,76);
// Match actual DOM textContent: tags alone do not insert spaces.
const snippetText=html=>run(`SearchText.separateBlocks(${JSON.stringify(html)})`).replace(/<[^>]*>/g,'').replace(/\s+/g,' ').trim();
assert.equal(snippetText('<p>One.</p><p>Two.</p>'),'One. Two.');
assert.equal(snippetText('<h3>Heading</h3><p>Body.</p><ul><li>First</li><li>Second</li></ul>'),'Heading Body. First Second');
assert.equal(snippetText('<p>2017<strong>–2021</strong>, $<em>1.48</em> million.</p>'),'2017–2021, $1.48 million.','Do not split inline punctuation or numbers');
assert.equal(snippetText('<p>First<br>Second<br />Third</p>'),'First Second Third');
assert.equal(snippetText('<P>One.</P><P>Two.</P>'),'One. Two.');
const countSnippet=index.find(x=>x.route==='evidence/9').text;
assert(/2026\.\s+Police recorded/.test(countSnippet),'Adjacent paragraphs must stay separated in the actual index');
assert(!countSnippet.includes('2026.Police recorded'));
const sourcePreview=run('searchView("How to use the sources")');
assert(sourcePreview.includes('href="/sources/#using-sources"'));
assert(sourcePreview.replace(/<[^>]*>/g,'').includes('listen to a meeting. Site search'),'Source help must be readable in search results');
const guideSections=index.filter(item=>item.entries);
const guideSources=index.filter(item=>item.type==='Sources');
assert.equal(guideSections.length,run('GuideData.groups.length'),'One search record for every added section');
assert.equal(guideSources.length,run('GuideData.sources.length'),'Every source has a search record');
assert.equal(index.length-guideSections.length-guideSources.length,150+run("meetingRecords.length"),'Exclude the retired biography, design discussion and unresolved questions from search');
assert.equal(new Set(index.map(item=>item.route)).size,index.length,'Each search destination occurs once');
assert(!index.some(item=>item.type==='Paper'||item.route.startsWith('paper/')));
for (const [query,id] of [['1932','1930s'],['mesh fence','1937'],['1956','by-1956'],['1988','1988-plan'],['1993','1993']]) {
  assert(run('searchView('+JSON.stringify(query)+')').includes('data-route="timeline/'+id+'"'),'Find the early timeline by '+query);
}
const historyResult=index.find(item=>item.route==='history');
assert(historyResult&&historyResult.text.includes('Scoville'));
assert.equal(historyResult.text,run('bridgeHistory.paragraphs.join(" ")'),'Search and Bridge history share the same historical introduction');
assert(run('searchView("Scoville")').includes('href="/bridge-history/"'));
const fundingResults=json('rankedSearchResults("funding")');
assert.equal(fundingResults[0].item.route,'budget/6','The funding explanation wins the demonstrated relevance tie');
assert.equal(fundingResults[0].score,fundingResults.find(x=>x.item.type==='Selected remark').score);
for(const query of ['funding','netting','landscaping','staffing','technology']){
 const ranked=json('rankedSearchResults('+JSON.stringify(query)+')');
 assert(ranked.every((r,i)=>!i||ranked[i-1].score>=r.score),'Summary preference cannot overtake a higher relevance score');
}
for(const query of ['Greg de Vinck','funding application','truly exhausted','July 17, 2024','2020-02-03','Markarian delays','Gordo move elsewhere','barriers 2024','Justin Jones netting','Augustin netting','Hampton mesh','survey results 2023','Madison substitution','"money spent"','video 2024']){
 const scoreOrder=json('searchIndex().map(item=>({item,score:SearchText.score(item,SearchText.terms('+JSON.stringify(query)+'),'+JSON.stringify(query)+')})).filter(x=>x.score>0).sort((a,b)=>b.score-a.score).map(x=>x.item.route||x.item.path)');
 const ranked=json('rankedSearchResults('+JSON.stringify(query)+').map(x=>x.item.route||x.item.path)');
 assert.deepEqual(ranked,scoreOrder,query+': names, phrases, and dates retain their relevance order');
}
// Every navigation label is a direct search shortcut, including the footer.
for(const [route,title] of Object.entries(json('sectionLabels'))){
 if(route==='search')continue;
 for(const query of new Set([title,title.replace('&','and').toLowerCase()])){
  const matches=json(`rankedSearchResults(${JSON.stringify(query)})`);
  assert.equal(matches[0]?.item.route,route,query+': the page itself comes first');
  assert.equal(matches.filter(x=>x.item.route===route).length,1);
  assert.equal(matches[0].item.title,title);
 }
}
const trees=json('rankedSearchResults("tree").map(x=>x.item.route)');
assert.deepEqual(trees,json('rankedSearchResults("trees").map(x=>x.item.route)'));
assert(trees.includes('alternatives/landscaping')&&trees.includes('speakers/madison/madison-trees'));
assert.equal(run('SearchText.score({title:"Colorado Street Bridge",text:"Streetlights"},["tree"])'),0);
assert.equal(run('highlight("Street, tree, TREES & treeless",["tree"])'),'Street, <mark>tree</mark>, <mark>TREES</mark> &amp; treeless');
assert.equal(run('highlight("Jan. 9, 2024",SearchText.terms("January 9 2024"))'),'<mark>Jan</mark>. <mark>9</mark>, <mark>2024</mark>');
assert.equal(run('SearchText.score({title:"May 2019",text:"December 2022"},["december","2019"])'),0);
assert.equal(json('rankedSearchResults("December 2019")')[0].item.href,'timeline/#passage-forecasts-4');
assert(run('searchView("December 2019")').includes('<mark>December</mark> <mark>2019</mark>'));
for(const date of ['7/17/24','07-17-2024','Jul 17, 2024','July 17 2024','2024-07-17']){
 assert(run(`searchView(${JSON.stringify(date)})`).includes('meetings/meeting-2024-07-17'),date);
}
for(const query of ['When will construction begin?','When will the barrier be built?','Current status']){
 const top=json(`rankedSearchResults(${JSON.stringify(query)})`)[0].item;
 assert.equal(top.href,'#who-decides');
 assert(top.summary.includes('no confirmed funding or start date for construction'));
}
assert(run('searchView("2874000")').includes('href="/budget/#budget/6"'),'Allow thousands separators to be omitted');
const readerSearchCases=[
 ['why is the fence still there','overview/0'],['delays','overview/0'],['delay','overview/0'],['why so long','overview/0'],
 ['displacement','evidence/2'],['move elsewhere','evidence/2'],['do barriers work','evidence/1'],['death counts','evidence/9'],
 ['netting','alternatives/netting'],['funding','budget/6'],['construction funding','timeline/9'],['who decides','timeline/who-decides'],
 ['next decision','timeline/9'],['why did they put the fence up','timeline/0'],['why did the city extend the fence','timeline/2'],['Greg de Vinck','speakers/devinck/'],['Scoville','history'],
 ['where did the money go','budget/6'],['money spent','budget/6'],['how much has been spent','budget/6'],['who is paying','budget/6'],
 ['current status','overview/0'],['what happens next','overview/0'],['when will it be finished','overview/0'],['when will the fence come down','overview/0'],
 ['who approves the design','timeline/who-decides'],['who is responsible','timeline/who-decides'],
 ['nets','alternatives/netting'],['why not a net','alternatives/netting'],['why not netting','alternatives/netting'],
 ['guards','alternatives/staffing'],['security guards','alternatives/staffing'],
 ['statistics','evidence/9'],['suicide statistics','evidence/9'],['how many deaths','evidence/9'],
 ['means restriction','evidence/1'],['does fencing save lives','evidence/1'],['they will go somewhere else','evidence/2'],['substitution','evidence/2'],
 ['barrier designs','alternatives/gallery'],['what will it look like','alternatives/gallery'],['metal pickets','alternatives/gallery'],['mesh','alternatives/gallery'],
 ['survey results','surveys/8'],['poll','surveys/8'],['2021 survey results','surveys/8'],['2024 survey results','surveys/4'],
 ['meeting recordings','meetings'],['video','meetings'],['original documents','meetings'],
 ['who runs this site','about/corrections'],['contact','about/corrections'],['corrections','about/corrections']
];
for(const [query,route] of readerSearchCases){
 const matches=json(`rankedSearchResults(${JSON.stringify(query)})`);
 assert(matches[0]?.item.route.startsWith(route),query+': expected '+route+', got '+matches[0]?.item.route);
 assert.equal(new Set(matches.map(x=>x.item.route)).size,matches.length,query+': no duplicate records');
}
for(const group of json('searchQuestions'))for(const query of group.queries){
 for(const variant of [query,'  '+query.toUpperCase()+'?  ']){
  const results=json(`rankedSearchResults(${JSON.stringify(variant)})`);
  assert.deepEqual(results.slice(0,group.routes.length).map(x=>x.item.route),group.routes,variant+': existing explanations lead');
 }
}
assert.deepEqual(json('rankedSearchResults("delay").map(x=>[x.item.route,x.score])'),json('rankedSearchResults("delays").map(x=>[x.item.route,x.score])'),'Singular and plural delays have identical matching and ranking');
for(const query of ['Markarian delays','delay 2021','do barriers work Gordo','displacement 2024','"why so long"','some unrelated words'])assert.deepEqual(json(`searchQuestionRoutes(${JSON.stringify(query)})`),[],query+': whole-query mappings only');
assert.equal(json('rankedSearchResults("why is the fence still there?")')[0].item.title,'Why is the temporary fence still up?','Use the visible heading for the homepage search result');
assert.equal(json('rankedSearchResults("why so long")')[1].item.href,'timeline/#delays-design-and-funding','Question search opens the explanation in the timeline');
for(const query of ['How can a barrier help?','What do the Pasadena records show?','What has Pasadena paid for?','Project budget'])assert(json(`rankedSearchResults(${JSON.stringify(query)})`).length>0,query+': visible section heading indexed');
assert.equal(json('rankedSearchResults("some unrelated words")').length,0);
assert.equal(json('searchIndex().filter(item=>item.explanationMatch)').length,0,'Query-specific preview metadata must not change the cached index');
for(const query of ['nets','why not netting','security guards','substitution','where did the money go'])assert(json(`rankedSearchResults(${JSON.stringify(query)})`).some(x=>x.item.type==='Selected remark'),query+': keep supporting exchanges after the explanation');
assert.deepEqual(json('rankedSearchResults("poll").slice(0,2).map(x=>x.item.route)'),['surveys/8','surveys/4']);
assert.deepEqual(json('rankedSearchResults("current status").slice(0,2).map(x=>x.item.route)'),['overview/0','timeline/#schedule-forecasts']);
assert(index.find(x=>x.route==='alternatives/gallery').text.includes('Listed as eliminated in the July 2024 review'));
assert(!index.some(x=>x.route==='about'||x.text.includes('I’m Christopher Clark')));
assert(run('searchView("statistics")').includes('The police table ends on June 13, 2021.'),'Count-query preview retains incomplete coverage');
assert(run('searchView("barrier designs")').includes('July 17, 2024'),'Gallery-query preview dates the review');
assert(run('searchView("corrections")').includes('href="/#corrections"'));
for(const query of ['plexiglass','transparent panels','transcripts'])assert.deepEqual(json(`searchQuestionRoutes(${JSON.stringify(query)})`),[],query+': no unsupported shortcut');
const naturalQuestionCases=[
 ["Who's paying for this?",'budget/6'],['Who’s paying for this?!','budget/6'],['How much did this cost?','budget/6'],["What's the cost?",'budget/6'],
 ['When are they taking the fence down?','overview/0'],['When’s the fence coming down?','overview/0'],["What's next?",'overview/0'],
 ["Why haven't they finished?",'overview/0'],['Why haven’t they finished?!','overview/0'],['Why have they not finished?','overview/0'],["Why isn't it finished?",'overview/0'],
 ['Security guard!','alternatives/staffing'],['guards.','alternatives/staffing'],['barrier design.','alternatives/gallery'],['metal picket?','alternatives/gallery'],
 ['survey result?','surveys/8'],['polls!','surveys/8'],['2024 polls?','surveys/4'],['surveys 2021.','surveys/8'],
 ['meeting recording?','meetings'],['videos!','meetings'],['original document.','meetings'],['death count?','evidence/9'],['Who decides?','timeline/who-decides']
];
for(const [query,route] of naturalQuestionCases)assert.equal(json(`rankedSearchResults(${JSON.stringify(query)})`)[0]?.item.route,route,query);
for(const topic of ['funding','netting','staffing','landscaping','technology'])assert.deepEqual(json(`rankedSearchResults(${JSON.stringify(topic+'?!')}).map(x=>[x.item.route,x.score])`),json(`rankedSearchResults(${JSON.stringify(topic)}).map(x=>[x.item.route,x.score])`),topic+': sentence-ending punctuation preserves topic ranking');
for(const query of ['Greg de Vinck','Madison substitution','2020-02-03','7/17/2024','2021-08-18-searchable.pdf','"security guard"','“who is paying”',"'who is paying'",'security guard Jones','polls 2023','why haven’t they finished Gordo']){
 assert.deepEqual(json(`searchQuestionRoutes(${JSON.stringify(query)})`),[],query+': no broad shortcut');
 const original=json(`searchIndex().map(item=>({item,score:SearchText.score(item,SearchText.terms(${JSON.stringify(query)}),${JSON.stringify(query)})})).filter(x=>x.score>0).sort((a,b)=>b.score-a.score).map(x=>x.item.route)`);
 assert.deepEqual(json(`rankedSearchResults(${JSON.stringify(query)}).map(x=>x.item.route)`),original,query+': literal relevance stays unchanged');
}
const questionKeys=json('searchQuestions.flatMap(g=>g.queries.map(searchQuestionKey))');
assert.equal(new Set(questionKeys).size,questionKeys.length,'Question aliases must be unambiguous');
assert.deepEqual(index.find(x=>x.route==='surveys/8').metadata,['2021 survey']);
assert.deepEqual(index.find(x=>x.route==='surveys/4').metadata,['2024 survey']);
assert.deepEqual(index.find(x=>x.route==='budget/6').metadata,['Spending through June 30, 2026']);
assert(run('searchView("survey results")').includes('<p class="result-meta">2021 <mark>survey</mark></p>'));
assert(run('searchView("money spent")').includes('Spending through June 30, 2026'));
const meetingMeta=id=>index.find(x=>x.route==='meetings/meeting-'+id).metadata.join(' ');
assert(meetingMeta('2018-04-23').includes('Approved minutes'));
assert(meetingMeta('2020-02-03').includes('Agenda packet'));
assert(meetingMeta('2026-09-16').includes('Agenda packet'));
assert(!/minutes|recording/i.test(meetingMeta('2026-09-16')),'Agenda-only review cannot acquire outcome records');
assert(meetingMeta('2023-02-22').includes('Recording link (unavailable at October 1, 2026 check)'));
assert(index.filter(x=>x.type==='Meeting & documents').every(x=>x.metadata[0].length>'Linked records: '.length));
const recovery=run('searchView("some unrelated words")');
assert(recovery.includes('0 results')&&recovery.includes('We couldn’t find a match'));
assert(!recovery.includes('class="search-results"'),'Browse links are not presented as matching results');
for(const [route,label] of [['budget','Funding'],['overview/0','Project status'],['alternatives/gallery','Designs'],['evidence/local-counts','Death counts'],['meetings','Meeting records']])assert(recovery.includes(`data-route="${route}">${label}</a>`),label+': recovery link');
assert(!run('searchView("money spent")').includes('Browse topics after an unsuccessful search'));
const delayExplanation=json('rankedSearchResults("why so long")')[1].item;
assert.equal(json(`SearchText.preview(${JSON.stringify(delayExplanation)},["why","so","long"])`).text,run('SearchText.excerpt('+JSON.stringify(delayExplanation.entries[0].text)+',[])'),'A mapped question uses the opening explanation');
const filmSearch=run('searchView("La La Land")');
assert.equal(filmSearch.match(/<h3><a [^>]*href="([^"]+)"/)[1],'/bridge-history/#passage-5','The exact film phrase goes to the first anchor for its passage');
assert(!index.some(item=>/The fence everyone can see|Where I think that leaves Pasadena/i.test(item.title)));
assert(!run('searchView("Christopher Clark")').includes('href="/#about"'));
for(const query of ['Source 1','source #1']){
 assert.deepEqual(json(`rankedSearchResults(${JSON.stringify(query)}).map(x=>x.item.href)`),['sources/#csb-source-1'],'A source number identifies a single note');
}
for(const [query,target] of [['Grafton','evidence-and-limits/#passage-141'],['a cushion with a higher rating','alternatives-studied/netting/#passage-115'],['warned that rushing','timeline/#passage-47'],
 ['90% of respondents','surveys/#passage-108'],['federal American Rescue Plan Act','budget/#passage-122'],['Source 47','sources/#csb-source-47']]){
 const output=run(`searchView(${JSON.stringify(query)})`);
 assert(output.includes('data-guide-result href="/'+target+'"'),query+': direct link to the matching text');
 assert(!output.includes('/paper/')&&!output.includes('class="result-type">Paper</p>'));
}
assert(run('searchView("Grafton")').includes('<mark>Grafton</mark>'));
assert(!index.some(item=>!item.href && item.route.startsWith('evidence/') && item.text.includes('Grafton')),'Nested guide content has only its own search record');
const filesByPath=new Map();
for(const item of [...guideSections,...guideSources]){
 const [pagePath,anchor]=item.href.split('#');
 if(!filesByPath.has(pagePath))filesByPath.set(pagePath,fs.readFileSync(path.join(dir,pagePath,'index.html'),'utf8'));
 const pageHtml=filesByPath.get(pagePath);
 assert(pageHtml.includes('id="'+anchor+'"'),item.route+': stable section or source anchor');
 for(const entry of item.entries||[])if(entry.text && entry.ids?.[0])assert(pageHtml.includes('id="'+entry.ids[0]+'"'),item.route+': stable passage target '+entry.ids[0]);
}
const processResult=index.find(item=>item.route==='timeline/who-decides');
assert(processResult&&processResult.title==='Who approves the design?');
assert(run('searchView("who decides")').includes('data-route="timeline/who-decides"'),'A newcomer’s decision-process query must have a useful destination');
assert(run('overview()').includes('id="who-decides"'));
assert(!run('timelineView()').includes('id="who-decides"'));
assert(run('searchView("who decides")').includes('href="/#who-decides"'));
assert(run('timelineView()').includes('The records reviewed through November 6, 2026, give no date for the next decision.'));
assert(run('surveysView()').includes('Curved-curved mesh (Option B)</th><td>462</td><td>44.5%'));
assert(run('alternatives("landscaping")').includes('Design Commission Chair Julianna Delgado'));
assert(run('alternatives("staffing")').includes('Mayor Victor Gordo'));
const staffingExchange=index.find(item=>item.route==='speakers/gordo/gordo-staffing');
for(const time of ['01:31:59','00:47:01','00:51:10','00:51:52','00:53:38'])assert(staffingExchange.text.includes(time),'Searchable staffing reference '+time);
assert(run('speakerView("gordo")').includes('Gordo on daytime and evening coverage · Skip to 00:51:10'));
assert(!run('alternatives("staffing")').includes('Host/Guide-style'));
for(const [date,source,folderId,kind] of folderCases){
 const filename=date+'_Public_Safety_Committee_'+kind+'.pdf';
 for(const query of [date,filename]){
  const matches=json('searchIndex().filter(item=>SearchText.score(item,SearchText.terms('+JSON.stringify(query)+'))>0)');
  assert(matches.some(item=>item.route==='meetings/meeting-'+date),query+': matching meeting missing');
  if(query===filename)assert.equal(matches.length,1,'Each displayed filename identifies its own meeting');
 }
}
for(const query of ['2/3/2020','02/03/2020','February 3, 2020'])assert(run('searchView('+JSON.stringify(query)+')').includes('meetings/meeting-2020-02-03'),query+': date format');
assert.deepEqual(json('searchDateAliases("Winter 2026")'),[],'Do not invent dates for partial dates');
assert(run('searchView("")').includes('<p class="search-empty">Try <button'));
assert(!run('searchView("")').includes('Use the search box to enter a word or phrase.'));
assert(!run('searchView("")').includes('phrase above'));

assert(!excludedPublisher.test(JSON.stringify(index)),'Excluded publisher must not appear in search');
assert(index.some(x=>x.route==='timeline/2020-02-03'));
assert.equal(run('timeline.find(t=>t.id==="4").date'),'Aug 2021','Existing numeric timeline links remain stable');
assert(run('steps(timeline,true)').includes('data-timeline-id="2020-02-03"'));
assert(run('steps(timeline,true)').includes('committee’s decision to receive and file'));
assert(run('budgetView()').includes('$130,000 on June 9 and $46,000 on July 21'));
assert(run('budgetView()').includes('Staff said enough remained to finish design'));
const regionalAnswer='barriers could reduce suicide deaths across that region';
assert(run('speakerView()').includes(regionalAnswer));
assert(index.some(item=>item.route.endsWith('/wilson-substitution')&&item.text.includes(regionalAnswer)));
assert(run('budgetView()').includes('In May 2023, Council assigned the General Fund to cover unpaid ARPA commitments. The federal reports give no spending figure for this bridge.'));
assert(!run('budgetView()').includes('A complete appropriation history has not been reconciled'));
assert(index.some(x=>x.title==='Height depends on the measurement point'),'Height comparison must be searchable');
assert(index.some(x=>x.title==='2021 survey results'));
assert(run('budgetView()').includes('73324'));
assert(!run('surveysView()').includes('Of 678 respondents'));
assert(run('budgetView()').includes('PDF p. 184 excerpt'));
assert(run('overview()').includes('Compare the designs'));
assert(run('forecastComparison()').includes('Construction could begin in August 2020 if the City approved additional funding.'));
assert(run('forecastComparison()').includes('The records reviewed show no funding commitment for construction.'));
assert.equal((run('forecastComparison()').match(/scope="row"/g)||[]).length,9);
for(const url of json('[urls.r2019+"#page=4",urls.r2021+"#page=2",urls.r2022+"#page=3",urls.rfp,urls.p2023,august2023Schedule,urls.dec2023Forecast,urls.m2024+"#page=3",urls.q426,urls.q127]')){
 assert(run('forecastComparison()').includes('href="'+run('esc('+JSON.stringify(url)+')')+'"'),'Retain the schedule record '+url);
}
assert(!run('timeline.find(t=>t.date==="Nov 2023").result').includes('meeting that timing milestone'));
assert.notEqual(run('reviewDates.baseline'),run('reviewDates.siteUpdated'));
assert.equal(run('reviewDates.baseline'),'2026-09-01','A scoped agenda review must not advance the main research cutoff');
assert.equal(run('reviewDates.projectPage'),'2026-10-05','Record the fresh City project-page check');
assert.equal(run('reviewDates.heightFAQ'),'2026-10-05','Record the FAQ check on the same City page');
for(const key of ['scannedReports','financeRow'])assert.equal(run('reviewDates.'+key),'2026-09-13','Keep unrelated source-check dates: '+key);
const septemberAgenda=json('meetingRecords.find(m=>m.id==="meeting-2026-09-16")');
assert.equal(septemberAgenda.title,'No Bridge project item on the agenda');
assert.equal(septemberAgenda.kind,'Agenda review','Do not present a packet review as a meeting outcome');
assert.equal(septemberAgenda.note,'Full agenda packet reviewed October 4, 2026.');
assert.equal(septemberAgenda.links[0].label,'Agenda packet · 160 pages');
const meetingHtml=run('meetingsView()');
assert(meetingHtml.includes(septemberAgenda.note));
assert(!/pages 1–6|full 160-page packet was not read|in this update|recording was not recovered/i.test(meetingHtml),'Remove obsolete working-log wording from the directory');
for(const id of ['meeting-2017-07-19','meeting-2018-04-18','meeting-2019-04-17','meeting-2019-05-15']){
 assert(run('meetingRecords.find(m=>m.id==='+JSON.stringify(id)+').note').includes('No recording was available for review.'),'Retain written-record limitations: '+id);
}
assert(run('meetingRecords.find(m=>m.id==="meeting-2020-02-03").note').includes('The Clerk reported having no recording.'),'Retain the Clerk’s specific recording response');
const projectGatewayLinks=json('meetingRecords.flatMap(m=>m.links).filter(l=>l.url===urls.project&&l.note)');
assert.equal(projectGatewayLinks.length,0,'Verified documents now open directly');
const preservationMeeting = json('meetingRecords.find(m=>m.id==="meeting-2023-12-05")');
assert(preservationMeeting.links.some(l=>l.label==='Recording' && l.url==='https://pasadena.granicus.com/player/clip/7050?view_id=20&redirect=true'));
const verifiedMeetingPdfs={
 '2019-10-29':['2019-10-29-%E2%80%93-Colorado-Street-Bridge-%E2%80%93-Community-Meeting-Presentation.pdf'],
 '2019-11-26':['2019-11-26-Design-Commission-Memo.pdf','2019-11-26-Design-Commission-Presentation.pdf'],
 '2021-04-20':['2021-04-20-Historic-Preservation-Commission-Presentation.pdf'],
 '2023-08-29':['2023-08-29-Community-Engagement-Presentation.pdf'],
 '2023-10-26':['2023-10-26-Community-Meeting.pdf'],
 '2023-12-05':['2023-12-05-Historic-Preservation-Commission-Presentation.pdf'],
 '2024-01-09':['2024-01-09-Design-Commission-Presentation.pdf']
};
for(const [date,files] of Object.entries(verifiedMeetingPdfs))for(const file of files){
 const record=json('meetingRecords.find(m=>m.date==='+JSON.stringify(date)+')');
 const url='https://www.cityofpasadena.net/public-works/wp-content/uploads/sites/29/'+file;
 assert(record.links.some(l=>l.url===url&&!l.note&&!l.label.includes('via City')),'Direct verified PDF: '+file);
 assert(run('meetingsView()').includes('href="'+url+'"'),'Rendered direct PDF: '+file);
}
assert(run('meetingsView()').includes('City project page and meeting list'),'Retain the directory fallback');
assert(!run('meetingsView()').includes('Some presentations are linked through'));
for(const id of ['madison-ground-cover','markarian-exhausted']){
 assert(json('speakerEntries("all","design")').some(e=>e.remark.id===id),'Broad alternatives exchange belongs in Design and direction');
 assert(!json('speakerEntries("all","landscaping")').some(e=>e.remark.id===id),'Do not retain the misleading landscaping filter');
}
const tablePage=fs.readFileSync(path.join(dir,'preserved-records/tables.html'),'utf8');
for(const html of [tablePage,run('evidence()'),run('budgetView()'),run('surveysView()'),run('meetingsView()')])assert(!/hand[\s-]checked/i.test(html),'Remove the redundant checked-by-hand wording');
for(const suffix of ['', '#schedule-2022', '#finance-2026'])assert(run('meetingsView()').includes(run('urls.transcriptions')+suffix),'Retain the provided table destination: '+suffix);
for(const label of ['Survey, police, and fiscal tables','Schedule and fiscal transcription','Project 73324 row']){
 const record=json('meetingRecords.find(m=>m.links.some(l=>l.label==='+JSON.stringify(label)+'))');
 assert(record,'Keep the source link with its shortened label: '+label);
 assert(run('meetingSearchMetadata('+JSON.stringify(record)+').join(" ")').includes('Transcribed tables'),'Retain the search record type after shortening '+label);
}
assert(tablePage.includes('This paragraph is a summary, not a verbatim transcription.')&&tablePage.includes('This is a summary.'),'Retain the summary/transcription distinction');
assert(tablePage.includes('September 13, 2026'),'Retain the preparation date');
for(const id of ['survey-2021','police-2021','fiscal-2021','schedule-2022','finance-2026'])assert(tablePage.includes('id="'+id+'"'));
for(const item of JSON.parse(fs.readFileSync(path.join(dir,'preserved-records/manifest.json'),'utf8'))){
 const file=path.join(dir,'preserved-records',item.file);
 assert.equal(crypto.createHash('sha256').update(fs.readFileSync(file)).digest('hex'),item.derivative_sha256,item.file+': preserved derivative changed');
 assert(item.source_url.startsWith('https://www.cityofpasadena.net/'));
}
assert.deepEqual(index.filter(x=>x.type==='Overview').map(x=>x.route),['overview/0'],'The Overview has one result with no separate opinion piece');
assert(!index.some(x=>x.title.includes('Three different decisions')),'Removed overview card must not appear in search');
assert.equal(index.filter(x=>x.type==='Meeting & documents').length,38);
for(const [q,want] of [['Delgado cacti','delgado-cacti'],['Kennedy','kennedy-review'],['Mermell three months','mermell-return'],['2019 minutes','meeting-2019-05-15'],['Preserved City records','source-folder'],['Los Angeles Times','lat-2017'],['Kris','markarian-exhausted']]){
 const routes=json(`searchIndex().filter(i=>SearchText.score(i,SearchText.terms(${JSON.stringify(q)}))>0).map(i=>i.route)`);assert(routes.some(r=>r.endsWith('/'+want)),q);
}
const delgadoRoutes=index.filter(i=>i.route.startsWith('speakers/delgado/')).map(i=>i.route).sort();
assert.equal(delgadoRoutes.length,4);
for(const query of ['Julianna Delgado','J. Delgado','J Delgado','Delgado']){
 const matches=json(`searchIndex().filter(i=>i.route.startsWith('speakers/delgado/')&&SearchText.score(i,SearchText.terms(${JSON.stringify(query)}))>0).map(i=>i.route)`);
 assert.deepEqual(matches.sort(),delgadoRoutes,'All Delgado name variants must find all four remarks: '+query);
}
assert(run('searchView("Julianna Delgado cacti")').includes('delgado-cacti'),'Full name and topic must combine');
assert(index.filter(i=>i.route.startsWith('speakers/delgado/')).every(i=>i.title.startsWith('Julianna Delgado · ')),'Display the full name while retaining the initial-based search aliases');
assert(!index.some(i=>i.route==='evidence/5'||i.title==='What remains unresolved'));
assert(!index.some(i=>['evidence/4','evidence/6','evidence/8','timeline/history'].includes(i.route)),'Search points directly to the new pages');
for(const [id,terms] of [['4',['Gordo','radios','Hampton']],['6',['thick trees','Madison','Gordo','staffing']],['7',['Delgado','cacti','ground cover','patrols']]]){
 const decision=index.find(i=>i.route==='timeline/'+id);
 for(const term of terms)assert(decision.text.includes(term),'Index the meeting discussion for '+decision.title+' – '+term);
}
assert.equal(index.find(i=>i.route==='sources/#using-sources').title,'How to use the sources');
assert(!run('evidence()').includes('<h3>What the record leaves open</h3>'));
assert(!run('evidence()').includes('<h3>How to use the source links</h3>'));
assert(!run('evidence()').includes('The records also show an unexplained disagreement between two 2017 counts.'));
assert(!run('evidence()').includes('These statements use different wording and dates. These statements'));
assert(run('meetingsView()').includes('38 meeting and related records'));
assert(run('meetingsView("2022")').includes('1 meeting or related record'));
assert(run('alternatives()').includes('href="/alternatives-studied/#other-approaches"'));
assert(run('alternatives()').indexOf('Skip to netting')<run('alternatives()').indexOf('class="design-gallery"'));
assert(!run('alternatives("netting")').includes('Skip to netting'),'Subpages must not contain the gallery shortcut');
for(const entry of index){
 const saved={...context.location};
 if(entry.href)context.history.pushState(null,'','/'+entry.href);
 else context.history.pushState(null,'',run('routeHref('+JSON.stringify(entry.route)+')'));
 run('render()');
 if(entry.href)assert(elements[entry.href.split('#')[1]]?.focused,entry.route+': focus the section or source heading');
 assert(!elements.content.innerHTML.includes('href="undefined"'),entry.route);
 Object.assign(context.location,saved);
}
for(const hash of ['#speakers/other','#speakers/delgado?topic=netting','#meetings?year=2019','#meetings?year=unknown','#speakers/unknown','#news']){context.location.hash=hash;run('render()');}
context.location.hash='#speakers/delgado?topic=design';listeners['document:change']({target:{id:'other-speaker',value:'kennedy'}});assert.equal(context.location.hash,'#speakers/kennedy?topic=design');
listeners['document:change']({target:{id:'speaker-topic',value:'staffing'}});assert.equal(context.location.hash,'#speakers/kennedy?topic=staffing');
listeners['document:change']({target:{id:'meeting-year',value:'2024'}});assert.equal(context.location.hash,'#meetings?year=2024');
for(const query of ['<script>', '"><img src=x onerror=alert(1)>', "'><svg onload=alert(1)>", '.*+?^${}()|[]\\']){
  context.location.hash='#search?q='+encodeURIComponent(query);run('render()');
  assert(!/<script\b|<img\b|<svg\b/i.test(elements.content.innerHTML),'Search markup remains escaped');
  assert(elements.content.innerHTML.includes(run('esc('+JSON.stringify(query)+')')),'Search terms remain literal text');
}
const html=run('speakerView()+meetingsView()+newsView()');
assert(html.includes('class="source-label"'));
for(const m of html.matchAll(/href="([^"]+)"/g)){const href=m[1].replaceAll('&amp;','&');assert(href.startsWith('/')||href.startsWith('#')||href.startsWith('https://'),href);if(href.startsWith('https'))new URL(href);}
const page=fs.readFileSync(path.join(dir,'index.html'),'utf8');
const styles=fs.readFileSync(path.join(dir,'styles.css'),'utf8');
const styleBlocks=[...styles.matchAll(/([^{}]+)\{([^}]*)\}/g)].map(([,selectors,body])=>({selectors,body}));
const styleBlock=(...selectors)=>styleBlocks.find(block=>selectors.every(selector=>block.selectors.includes(selector)))?.body||'';
assert(fs.existsSync(path.join(dir,'.nojekyll')));
assert.strictEqual(fs.readFileSync(path.join(dir,'CNAME'),'utf8'),'coloradostreetbridgeproject.com','CNAME must preserve the configured custom domain');
assert(page.includes('Independent guide'));
assert(!page.includes('Private preview'));
assert(!page.includes('noindex'));
assert(!page.includes('<iframe'));
assert.equal((page.match(/<img /g)||[]).length,1);
assert(page.includes('src="./bridge-preview.webp"'));
assert(!page.includes('src="bridge.jpeg"'));
assert(page.includes('class="figure-links"'));
assert(page.includes('class="footer-link"'));
assert(page.includes('class="source-link"'));
assert(!page.includes('return-tools'),'Floating control must not cover reading content');
assert(page.includes('aria-controls="site-sidebar"'));
assert(page.includes('name="color-scheme" content="dark light"'));
assert(!page.includes('section-num'));
assert(!run('head("01","Title","Description")').includes('01'));
assert(styleBlock('.mobile-brand').includes('min-height: 44px'),'Mobile brand needs a 44px tap target');
assert(styleBlock('.menu-toggle').includes('flex: 0 0 auto'),'Menu button must not shrink around enlarged text');
assert(styleBlock('.menu-toggle').includes('white-space: nowrap'),'Menu label must stay on one line');
const mobileSidebar=styleBlocks.find(b=>b.selectors.trim()==='.site-sidebar'&&b.body.includes('display: none')).body;
assert(mobileSidebar.includes('top: var(--mobile-header-height,var(--mobile-header-fallback))'));
assert(mobileSidebar.includes('100dvh - var(--mobile-header-height,var(--mobile-header-fallback))'));
assert(styleBlock('.search-form','main','.scroll-focus').includes('scroll-margin-top: calc(var(--mobile-header-height,var(--mobile-header-fallback)) + 20px)'));
headerHeight=132.98;
(resizeCallback||listeners['window:resize'])();
assert.equal(cssProperties['--mobile-header-height'],'133px','Larger text updates the sticky offset');
const previousWrites=headerWrites;
listeners['window:resize']();assert.equal(headerWrites,previousWrites,'Unchanged height must not cause repeated style writes');
headerHeight=0;listeners['window:resize']();assert.equal(cssProperties['--mobile-header-height'],'0px','Desktop hidden header resets the measurement');
headerHeight=68;listeners['window:resize']();assert.equal(cssProperties['--mobile-header-height'],'68px');
headerHeight=133;
assert(styleBlock('.figure-links a','.source-link').includes('min-height: 44px'),'Key guide links need 44px tap targets');
assert(styleBlock('.footer-link').includes('min-height: 44px'),'The footer crisis link needs a 44px tap target');
listeners['menu-toggle:click']();assert(classes.has('menu-open'));assert.equal(elements['menu-toggle'].attributes['aria-expanded'],'true');
assert.equal(cssProperties['--mobile-header-height'],'133px','Opening the menu refreshes the offset synchronously');
listeners['.view-nav:keydown']({key:'ArrowDown',target:{closest:()=>({dataset:{view:'overview'}})},preventDefault(){}});
assert.equal(context.location.pathname,'/timeline/');assert.equal(context.location.hash,'');assert(classes.has('menu-open'));assert(elements['tab-timeline'].focused&&elements['tab-timeline'].scrolled);
listeners['document:keydown']({key:'Escape'});assert(!classes.has('menu-open'));assert.equal(elements['menu-toggle'].attributes['aria-expanded'],'false');assert(elements['menu-toggle'].focused);
listeners['menu-toggle:click']();
let focusedItemShown=false;
listeners['document:focusin']({target:{closest:()=>null,getBoundingClientRect:()=>({top:0,bottom:28}),scrollIntoView(){focusedItemShown=true;}}});
assert(focusedItemShown&&!classes.has('menu-open'),'Focus leaving the menu closes the panel and clears the sticky header');
assert.equal(elements['menu-toggle'].attributes['aria-expanded'],'false');
listeners['menu-toggle:click']();headerHeight=165;run('navigate("meetings")');assert(!classes.has('menu-open'));assert.equal(elements['menu-toggle'].attributes['aria-expanded'],'false');assert(elements.content.focused);
assert.equal(elements['mobile-view'].textContent,'Meetings & documents');
assert.equal(heightReadLabels.at(-1),'Meetings & documents','Measure after updating the section label');
assert.equal(elements.content.headerAtScroll,'165px','Section scrolling uses the new header height without waiting for ResizeObserver');
headerHeight=166;run('navigate("meetings/meeting-2024-01-09")');
assert.equal(elements['meeting-2024-01-09'].headerAtScroll,'166px','Deep links use the measured header offset');
headerHeight=68;
elements.content.scrolled=false;
listeners['document:click']({preventDefault(){},target:{closest:selector=>selector==='[data-view]'?({dataset:{view:'news'},focus(){}}):null}});
assert.equal(context.location.pathname,'/news-and-commentary/');assert.equal(context.location.hash,'');assert(elements.content.scrolled,'Persistent navigation must reveal the new section heading');
assert(!listeners['return-tools:click']);
assert.equal((page.match(/<script src=/g)||[]).length,2);
assert(page.replaceAll('<!--email_off-->','').replaceAll('<!--/email_off-->','').includes(run('overview()').replace('<h1>','<h1 id="view-heading">').replace(/(href|src)="\/(?!\/)/g,'$1="./')),'Static overview diverges from the interactive overview');
for(const html of [page,run('overview()')]){
 assert(!html.includes('Three different decisions'),'Removed card must not appear in either overview');
 assert(!html.includes('class="status-list"'),'Removed policy/design/construction list must not remain');
 assert.equal((html.match(/<h1[ >]/g)||[]).length,1,'The main question also serves as the page heading');
 assert(html.includes('Why is the temporary fence still up?</h1>'));
 assert(html.indexOf('class="large"')<html.indexOf('class="bridge-image"'),'Lead with the answer');
 for(const route of ['timeline/0','timeline/2','alternatives/gallery','budget','evidence/research'])assert(html.includes('data-route="'+route+'"'),'Project link '+route);
 assert(html.includes('In April 2018, the City Council voted unanimously to pursue a permanent barrier.'));
 assert(!html.includes('Planning and building it would take time.'));
 assert(html.includes('In the first half of 2017, deaths by suicide and suicide attempts rose at the Colorado Street Bridge.'));
 assert(html.includes('20 seating areas')&&html.includes('extended the fence along the entire bridge in September 2018'));
 assert(html.includes('Four people died by suicide at the bridge in the first eight months of 2018.'));
 assert(html.indexOf('first eight months of 2018')<html.indexOf('On August 27, Public Works asked for a bid'));
 assert(html.indexOf('On August 27')<html.indexOf('On September 2, first responders spent hours'));
 assert(html.includes('The City Manager then ordered emergency fencing'));
 assert(!html.includes('<p></p>'));
 assert(!/overview-schedule|December (31, )?2027|June 30, 2028|author-view|The fence everyone can see|Christopher Clark’s perspective/i.test(html));
 assert(html.includes('Pasadena budgeted $2.874 million for design.'));
 assert(html.includes('The committee can recommend a design. The City Council decides whether to approve it.'));
 assert(!html.split('<footer')[0].includes('id="about"'));
 assert(!html.includes('Sources and image credits')&&!html.includes('About this guide'));
 assert(!html.includes('City project page checked:'),'Keep the dated project-page reference with the funding evidence');
 assert(!html.includes('overview-sources'),'Remove the separate homepage source block');
 assert(!html.includes('The local surveys'),'Remove the standalone homepage survey shortcut');
 assert(html.includes('How barriers can help'),'Keep the homepage link leading to the prevention research');
 assert(html.includes('Funding and costs')&&html.includes('id="who-decides"'),'Keep the funding link beside the decision explanation');
 assert(!html.includes('Financial reporting period'),'Remove the standalone reporting-period dropdown');
 assert(!html.includes('Later checks are dated with their sources.'),'Keep the removed research-cutoff sentence out of the homepage summary');
 assert(!html.includes('The Finance/Audit report covers activity through'),'Remove the dropdown body with its label');
 assert(html.includes('show no confirmed funding or start date for construction.'),'Keep construction funding status in the main summary');
 assert(!html.includes('A useful distinction'),'Removed note must not appear in either overview');
 assert(!html.includes('Repeated questions are documented.'),'Removed note body must not remain');
}
for(const html of [run('evidence()'),fs.readFileSync(path.join(dir,'evidence-and-limits/index.html'),'utf8')]){
 assert(!/id="(?:surveys|funding|unresolved)"|What remains unresolved|Unresolved questions|These figures alone|missing years as zero/.test(html),'Keep the Evidence page focused on local records and prevention research');
 assert(!/What did people say in the surveys|What has Pasadena paid for|What caused each delay|Complete year-by-year death counts/.test(html));
}
for(const html of [run('historyView()'),fs.readFileSync(path.join(dir,'bridge-history/index.html'),'utf8')]){
 assert(html.includes('Before the barrier project')&&html.includes('Scoville Bridge'));
 assert(html.includes('pbssocal.org')&&html.includes('nps.gov/places/colorado-street-bridge.htm'));
}
assert(!run('timelineView()').includes('Before the barrier project'));
for(const html of [run('surveysView()'),fs.readFileSync(path.join(dir,'surveys/index.html'),'utf8')]){
 assert(html.includes('What did people say in the surveys?'));
 for(const phrase of ['2021 survey results','2024 survey results','March 4 to May 31, 2021','October 27, 2023 to February 29, 2024','2,268 responses','1,038','678 responses','622 written comments','<th scope="col">First choice</th>'])assert(html.includes(phrase),phrase);
 assert(!html.includes('id="funding"'));
}
for(const html of [run('budgetView()'),fs.readFileSync(path.join(dir,'budget/index.html'),'utf8')]){
 assert(html.includes('Project budget')&&!html.includes('id="surveys"'));
 assert(html.includes('id="funding"')&&html.includes('How much would construction cost?'));
 assert(html.includes('City project page')&&html.includes('Checked October 5, 2026.'),'Preserve the project-page link and its actual check date in the funding evidence');
 for(const key of ['project','q426','q127','financeExcerpt'])assert(html.includes(run('urls.'+key)),'Keep the funding source destination: '+key);
 assert(html.includes('Spending through June 30, 2026'),'Retain the reporting date with the financial figure');
 assert(html.includes('Financial activity through June 30, 2026. Source row checked September 13, 2026.'),'Preserve the report period and source-check date in the funding detail');
}
const introColumns=[...styles.matchAll(/\.intro\s*\{[^{}]*?grid-template-columns:\s*([^;]+)/g)].map(match=>match[1].trim());
assert(introColumns.some(value=>value==='minmax(0,1fr)')&&introColumns.some(value=>value.includes('minmax(280px,40%)')),'The homepage stacks on phones and puts the image next to the answer on desktop');
for(const [name,file] of [['SCRIPT','assets/guide.js'],['STYLE','styles.css'],['THEME','theme.js']]){
 const version=crypto.createHash('sha256').update(fs.readFileSync(path.join(dir,file))).digest('hex').slice(0,12);
 assert(page.includes(file+'?v='+version),name+': cache version mismatch');
}
const base='https://example.org/ColoradoStreetBridge/';
for(const match of page.matchAll(/(?:src|href)="([^"]+)"/g)){
 const value=match[1];
 if(value.startsWith('#')||/^(https:|data:|tel:|sms:|mailto:)/.test(value))continue;
 assert(!value.startsWith('/'),'Asset must work under the project path: '+value);
 assert(new URL(value,base).pathname.startsWith('/ColoradoStreetBridge/'));
 assert(fs.existsSync(path.join(dir,value.split(/[?#]/)[0])),value);
}
const rootEntries=fs.readdirSync(dir,{withFileTypes:true});
assert(page.includes('href="mailto:contact@coloradostreetbridgeproject.com"'),'Footer email must use the confirmed project address');
const allowedVisibleEntries=new Set(['404.html','404.template.html','print.js','index.html','index.template.html','theme.js','styles.css','noscript.css','search.js','speakers.js','other-speakers.js','resources.js','app.js','bridge-preview.webp','bridge.jpeg','README.md','CNAME','tests','scripts','assets','preserved-records','timeline','alternatives-studied','evidence-and-limits','surveys','budget','bridge-history','who-said-what','meetings-and-documents','news-and-commentary','search','sitemap.xml','robots.txt','about','paper','guide','sources']);
// Only the reviewed repository safeguards join the existing hidden files.
const allowedHiddenEntries=new Set(['.nojekyll','.github','.gitignore','.gitleaks.toml']);
const ignoredHiddenEntries=new Set(['.DS_Store','.git']);
const visibleEntries=rootEntries.filter(entry=>!entry.name.startsWith('.')).map(entry=>entry.name);
const hiddenEntries=rootEntries.filter(entry=>entry.name.startsWith('.')).map(entry=>entry.name).filter(name=>!ignoredHiddenEntries.has(name));
assert.deepEqual(visibleEntries.filter(name=>!allowedVisibleEntries.has(name)),[],'Unexpected public files');
assert.deepEqual(hiddenEntries.filter(name=>!allowedHiddenEntries.has(name)),[],'Unexpected hidden public files');
for(const name of ['index.html','app.js','search.js','speakers.js','other-speakers.js','resources.js','README.md']){
 const text=fs.readFileSync(path.join(dir,name),'utf8');
 assert(!/sandbox:|\/workspace\/|libfile_|file_000000|chatgpt\.site/.test(text),name+': internal reference');
}
// Remove optional entry-sharing controls without breaking existing entry routes.
assert(!/data-copy-entry|class="entry-actions"|class="entry-link"|id="copy-status"|>Entry link<|>Copy entry link</.test(html),'Entry-sharing controls must not return');
assert(!/data-copy-entry|class="entry-actions"|class="entry-link"|id="copy-status"|>Entry link<|>Copy entry link</.test(fs.readFileSync(path.join(dir,'who-said-what/index.html'),'utf8')),'Static entries must omit sharing controls too');
assert.equal(run('typeof copyEntryLink'),'undefined');
assert.equal(run('typeof entryShare'),'undefined');
assert.equal((html.match(/class="remark-card"/g)||[]).length,76);
assert.equal((html.match(/class="directory-card(?: news-card)?"/g)||[]).length,meetings.length+news.length);
assert(!excludedPublisher.test(html),'Removed unreviewed entries must not appear in rendered views');
for(const [route,id] of [['news/lat-1989','lat-1989'],['meetings/meeting-2024-01-09','meeting-2024-01-09'],['speakers/delgado/delgado-cacti','delgado-cacti']]){
 run('navigate('+JSON.stringify(route)+')');
 assert(elements[id].focused&&elements[id].scrolled,'Existing entry route must still work: '+route);
}
// Editorial cleanup: retain the evidence while changing its presentation.
for(const view of ['overview','timeline','alternatives','evidence','surveys','budget','speakers','meetings','news','history','search','sources']){
 run('navigate('+JSON.stringify(view)+')');
 assert.equal(elements.content.innerHTML.includes('class="intro"'),view==='overview',view+': opening visibility');
 assert.equal((elements.content.innerHTML.match(/<h1>/g)||[]).length,1,view+': section heading');
}
assert(styleBlock('[hidden]').includes('display: none !important'),'Responsive display rules must not unhide the hero');
assert(run('speakerView()').includes('All 24 speakers'));
assert(!run('speakerView()').includes('id="speaker-controls" open'));
assert(run('speakerView("jones")').includes('id="speaker-controls" open'));
assert(run('speakerView("jones")').includes('Clear filters'));
assert(run('speakerView("other")').includes('35 entries from 15 people'));
assert(!run('speakerView("madison")').includes('class="chronology-note"'));
assert(!run('speakerView("other")').includes('I chose passages about decisions'));
assert(!run('speakerView()').includes('I chose passages about decisions, alternatives, and timing, including those that support or challenge my conclusions.'));
assert(!run('speakerView()').includes('A recurring question does not establish'));
assert(!run('overview()').includes('The record contains both practical delays'));
assert(run('overview()').includes('show no confirmed funding or start date for construction.'));
assert(run('overview()').includes('City records reviewed through November 6, 2026'));
assert(!run('viewMarkup({view:"timeline"})').includes('This describes the reviewed records.'));
assert(!run('newsView()').includes('Reports and columns reflect their publication dates.'));
assert(!run('newsView()').includes('A specific Tribune article link has not been established'));
assert(!run('newsView()').includes('Some require a subscription.'),'Remove the generic subscription warning');
assert(!run('newsView()').includes('Links open the original publisher sites.'),'Remove the introductory publisher-access note');
assert(!run('evidence()').includes('Missing recordings and unnamed speakers'),'Remove only the duplicate unresolved-recordings summary');
assert(run('speakerView()').includes('The off-camera speaker remains unidentified.'),'Retain the individual speaker qualification');
assert(!run('newsView()').includes('San Gabriel Valley Tribune · publisher homepage'));
for(const view of ['timeline','alternatives','speakers']){
 assert(!run('viewMarkup('+JSON.stringify({view})+')').includes('Record note'),view+': record-note blocks removed');
}
assert(run('speakerView()').includes('<strong>Later</strong>'));
const remarkCards=[...run('speakerView()').matchAll(/<article class="remark-card"[^>]*>([\s\S]*?)<\/article>/g)];
assert.equal(remarkCards.length,76);
for(const [,card] of remarkCards){
 const label=card.includes('class="earlier-work"')?'Background and records':'Supporting records';
 const title=card.match(/<h4>(.*?)<\/h4>/)[1];
 assert.equal((card.match(/<details\b/g)||[]).length,1,title+' has one disclosure for background and records');
 assert(card.includes(`<summary aria-label="${label} for ${title}">${label}</summary>`));
}
assert(!run('searchIndex().map(r=>r.text).join(" ")').includes('This exchange records the intended distinction'));
assert(!run('steps([{date:"2026",title:"Test",text:"Visible",result:"Hidden record note"}])').includes('Hidden record note'));
assert(run('searchView("ranked curved mesh first")').includes('timeline/2020-02-03'),'Search includes the February source note');
for(const r of metadata){
 const parts=json(`outcomeParts(${JSON.stringify(r)})`);
 const preservedText=[parts.event,parts.note].filter(Boolean).join(' ');
 assert.equal([...preservedText].sort().join(''),[...r.outcome].sort().join(''),r.id+': outcome text lost');
 if(parts.event)assert(/20\d\d/.test(parts.event),r.id+': What followed needs an explicit date');
 if(r.quote){
  const excerpt=run(`remarkExcerpt(${JSON.stringify(r)})`);
  assert(excerpt.includes(run(`esc(${JSON.stringify(r.quote)})`)),r.id+': excerpt changed');
  assert.equal(excerpt.includes('<blockquote>'),['Author-confirmed excerpt','Author-checked quotation'].includes(r.kind));
  assert.equal(excerpt.includes('excerpt-verification'),['Author-confirmed excerpt','Author-checked quotation'].includes(r.kind)||['jones-continue','madison-response','gordo-staffing'].includes(r.id),'Only specific verification information repeats beside an excerpt');
 }
}
assert(run('remarkExcerpt(speakers.jones.remarks.find(r=>r.id==="jones-continue"))').includes('Speaker and passage checked against the recording.'));
const aprilLinks=run('citations(7,"5–7",[["Council minutes",urls.m2018],["Task-force report",urls.r2018]])');
assert(!aprilLinks.includes('href="'+run('urls.m2018')+'"'));
assert(aprilLinks.includes('href="'+run('urls.m2018')+'#page=4"'));
const distinctPages=run('citations(1,"",[["Survey",urls.p2024+"#page=18"],["Commission feedback",urls.p2024+"#page=16"]])');
assert(distinctPages.includes('#page=18')&&distinctPages.includes('#page=16'),'Keep distinct cited page locators');
for(const url of ['#overview','bridge.jpeg','https://coloradostreetbridgeproject.com/preserved-records/tables.html'])assert(!run(`link("Test",${JSON.stringify(url)})`).includes('↗'));
assert(run('link("Test",urls.project)').includes('↗'));
assert(!run('overview()').includes('More supporting records'),'A single extra source stays visible');
assert(!run('overview()').includes('stands in the record'));
assert(run('overview()').includes('In April 2018, the City Council voted unanimously to pursue'));
assert(!run('overview()').includes('records reviewed for this guide'));
for(const view of ['timelineView()','meetingsView()'])assert(run(view).includes(run('urls.m2018')),'Retain Council minutes with the chronology and meeting records');
for(const key of ['q426','q127','financeExcerpt'])assert(run('meetingsView()').includes(run('urls.'+key)),'Retain the finance records in the meeting directory');
console.log(JSON.stringify({mode:bundled?'production bundle':'source files',resizeObserver:!!context.ResizeObserver,speakers:24,entries:76,newEntries:35,quotes:metadata.filter(x=>x.quote).length,writtenEntries:written.length,meetings:meetings.length,articles:news.length,filters,indexRecords:index.length,shareControls:(html.match(/data-copy-entry=/g)||[]).length,checks:'preserved data, publisher exclusion, chronology, filters, source-note search, routes, static overview, hero visibility, count units, excerpt verification labels, dated follow-ups, link locators, cache versions, and enlarged-header offsets passed'}));

const personOptions=run('speakerView()').match(/<select id="speaker-person">([\s\S]*?)<\/select>/)[1];
assert.equal((personOptions.match(/<option /g)||[]).length,25);
assert(run('speakerView("kramer")').includes('1 entry'));
assert(!run('speakerView("kramer")').includes('1 entries'));
for(const y of ['2018','2021','2024','2026']){
 const selected=json('speakerEntries("all","all",'+JSON.stringify(y)+')');
 assert(selected.every(x=>x.remark.sortDate.startsWith(y)));
 assert.equal((run('speakerView("all","all",'+JSON.stringify(y)+')').match(/class="remark-card"/g)||[]).length,selected.length);
}
assert(run('meetingsView("all","newest")').indexOf('id="meeting-2026-09-16"')<run('meetingsView("all","newest")').indexOf('id="meeting-2024-01-09"'));
assert(run('viewMarkup({view:"timeline"})').includes('Public Works expected to ask the City Council to approve the barrier concept in December 2019.'));
assert(run('surveysView()').indexOf('2021 survey')<run('surveysView()').indexOf('2024 survey'));
assert(run('evidence()').indexOf('id="research"')<run('evidence()').indexOf('id="design-criteria"'));
assert.equal(json('searchIndex().filter(x=>x.title==="Height depends on the measurement point")')[0].route,'evidence/0');
assert(!strip(run('speakerView()')).match(/\bSource \d+/),'Keep citation numbers out of the speaker summaries');
assert(run('speakerView()').includes('href="/sources/#csb-source-7" aria-label="Source 7"'),'The linked source number has an accessible name');
assert(!run('speakerView()').includes('from the paper'));
assert.equal((run('designGallery()').match(/<img /g)||[]).length,4);
assert(run('designGallery()').includes('Undated photograph.'));
assert(run('designGallery()').includes('says this option was eliminated'));
assert(!run('meetingsView()').includes('This is a future meeting'));
assert(!run('alternatives()').includes('Keep this qualification'));
assert(!run('alternatives("technology")').includes('This companion'));
assert(!run('contactView()').includes('I’m Christopher Clark'));
assert(!run('contactView()').includes('Certified Crisis Specialist'));
assert(!run('contactView()').includes('suicidology.org'));
assert(!run('contactView()').includes('Around 2021, I began following'));
run('navigate("search?q=netting")');run('navigate("speakers/delgado/delgado-cacti")');
assert(elements.content.innerHTML.includes('Return to search results'));
assert(elements.content.innerHTML.indexOf('Return to search results')<elements.content.innerHTML.indexOf('class="remark-card"'));
for(const [query,href] of [['Grafton','/evidence-and-limits/#passage-141'],['Source 47','/sources/#csb-source-47'],['Source 11','/sources/#csb-source-11']]){
 const route='search?q='+encodeURIComponent(query);
 run('navigate('+JSON.stringify(route)+')');
 assert(elements.content.innerHTML.includes('data-guide-result href="'+href+'"'),query+': result anchor');
 const target={closest:selector=>selector==='a[data-guide-result]'?{getAttribute:key=>key==='href'?href:null}:null};
 listeners['content:click']({target,ctrlKey:true,preventDefault(){assert.fail('Preserve modified clicks');}});
 let followed=false;
 listeners['content:click']({target,preventDefault(){followed=true;}});
 assert(followed);
 assert.equal(context.location.pathname+context.location.hash,href);
 if(href.includes('#'))assert(elements[href.split('#')[1]]?.focused,query+': focus the matching text');
 assert(elements.content.innerHTML.includes('data-route="'+route+'"'),query+': restore the exact search query');
}
console.log('September 17 audit regression checks passed');

// The approved plain-language pass changes explanations, not evidence or quotations.
const plainTimeline=run('viewMarkup({view:"timeline"})');
for(const phrase of ['Project timeline','Planned dates and what happened next','if the City approved additional funding'])assert(plainTimeline.includes(phrase),phrase);
assert(!plainTimeline.includes('These dates were estimates.'));
assert(run('overview()').includes('report for the November 10, 2026 Finance Committee meeting'));
assert(plainTimeline.includes('Public Safety Committee’s review'));
assert.equal(plainTimeline.split('probably bring public comments to the Public Safety Committee in May or June 2024').length-1,2);
const forecastTable=run('forecastComparison()');
assert(forecastTable.includes('On July 17, 2024, the Public Safety Committee received and filed the update.'));
assert.equal(forecastTable.split('What later records show').length-1,10);
for(const period of ['October and December 2025','January through March 2026','April through June 2026']){
 assert.equal(forecastTable.split(period).length-1,1,period);
}
for(const phrase of ['What does the evidence tell us?','Would deaths move elsewhere?','Height depends on the measurement point','Both measurements start at a place where someone could put a foot.'])assert(run('evidence()').includes(phrase),phrase);
for(const phrase of ['Both surveys were voluntary.','The two surveys asked different questions.'])assert(run('surveysView()').includes(phrase),phrase);
for(const phrase of ['That estimate covered construction alone.','federal American Rescue Plan Act'])assert(run('budgetView()').includes(phrase),phrase);
assert(run('speakerView()').includes('Recording times are approximate.'));
assert(!run('overview()').includes('What does December 2027 mean?'));
assert(run('alternatives("netting")').includes('Engineers had not designed the connections'));
assert(run('contactView()').includes('If I’ve missed a decision, misquoted someone, or overlooked a record, please contact me at'));
assert(!run('speakerView()').includes('official-player passage locator'));
assert.equal(run('speakerTopicLabel("effectiveness")'),'Effectiveness and whether deaths move elsewhere');
assert(index.some(x=>x.type==='Selected remark'&&x.text.includes('Speaker and passage at 01:02:09 checked against the recording.')),'Search uses the displayed source-note wording');
assert(run('meetingsView()').includes('Automatically recognized text may contain errors.'));
assert(tablePage.includes('Original documents, searchable copies, and how the copies were made'));
assert(tablePage.includes('Project 73324 net appropriation'));
const retiredFenceCopy=/what if pasadena keeps the temporary fence|pasadena extended the chain-link fence along the entire bridge as an emergency measure|how would the city maintain the temporary fence/i;
assert(!retiredFenceCopy.test(JSON.stringify(index)),'Retired fence discussion must not appear in search');
for(const html of [run('alternatives()'),fs.readFileSync(path.join(dir,'alternatives-studied/index.html'),'utf8')]){
 assert(!retiredFenceCopy.test(strip(html))&&!html.includes('id="keeping-the-temporary-fence"'));
 assert(html.includes('Why did Pasadena consider enclosing the bridge?')&&html.includes('Other approaches studied'));
}
const removedCopy=/can research tell pasadena|choosing a design for pasadena|The Swiss study Pasadena cited|how crews could build it|what would happen if pasadena removed|lower counts in 2019 and 2020|anyone crossing the bridge can see|without waiting for deaths|figures and approximate times|separate incident categories|spending total alone|available after outstanding commitments|whether construction costs fell|the wording and dates differ|formally changed the height|can’t tell|couldn’t tell|don’t tell us|we can’t combine/i;
assert(!index.some(item=>item.route==='evidence/3'||item.href?.endsWith('#interpreting-local-counts')));
assert(!removedCopy.test(JSON.stringify(index)), 'Removed commentary must stay out of search results');
for(const html of [run('evidence()'),run('surveysView()'),run('budgetView()'),run('sourceView()'),tablePage,
 ...['evidence-and-limits','surveys','budget','sources'].map(folder=>fs.readFileSync(path.join(dir,folder,'index.html'),'utf8'))]){
  assert(!removedCopy.test(strip(html)), 'Keep removed commentary out of the guide and source excerpts');
  assert(!/data-evidence-id="3"|id="interpreting-local-counts"/.test(html));
}
console.log('Plain-language copy and preservation checks passed');

// The bounded October 5 cleanup is shared by the rendered entries and search.
const cleanupCopy = {
 'jones-public-health':['title','Public Health’s role and whether deaths would move elsewhere'],
 'hampton-mesh':['response','He also asked staff to return sooner and suggested cameras and motion detectors.'],
 'jones-design':['response','The committee asked staff to look into federal grants. It sent neither design to the City Council.']
};
for(const [id,[field,text]] of Object.entries(cleanupCopy)){
 const original=json('speakerEntries().find(x=>x.remark.id==='+JSON.stringify(id)+').remark');
 const revised=json('readableRemark('+JSON.stringify(original)+')');
 assert.equal(revised[field],text);
 for(const key of ['quote','time','kind','basis','links','outcome','refs'])assert.deepEqual(revised[key],original[key],id+': evidence is preserved');
 assert(run('speakerView()').includes(text),id+': visible cleanup');
 assert(index.some(x=>x.route.endsWith('/'+id)&&(x.title+' '+x.text).includes(text)),id+': searchable cleanup');
}
for(const id of ['hampton-cushion','augustin-cushion']){
 const entry=json('speakerEntries().find(x=>x.remark.id==='+JSON.stringify(id)+')');
 const card=run('remarkCard('+JSON.stringify(entry.id)+','+JSON.stringify(entry.person)+','+JSON.stringify(entry.remark)+')');
 assert.equal((card.match(/May 2026/g)||[]).length,id==='augustin-cushion'?2:1,id+': one narrative limitation, plus any link label');
 assert(!card.includes('class="source-note"'),id+': redundant source-note sentence removed');
 assert(card.includes(run('outcomeParts('+JSON.stringify(entry.remark)+').event')),id+': dated limitation remains');
 assert(card.includes(entry.remark.outcome),id+': include the entire dated follow-up');
 assert(card.includes(entry.remark.response),id+': unanswered question remains');
 assert(card.includes(run('remarkLinks('+JSON.stringify(entry.remark)+')')),id+': supporting links remain');
 assert.equal((index.find(x=>x.route.endsWith('/'+id)).text.match(/May 2026/g)||[]).length,id==='augustin-cushion'?2:1,id+': one narrative limitation, plus any link label');
}
const mayFinance=json('meetingRecords.find(m=>m.id==="meeting-2026-05-11")');
assert.equal(mayFinance.links[0].label,'Agenda packet · Bridge row, p. 12');
assert.equal(mayFinance.links[0].url,'https://www.cityofpasadena.net/commissions/wp-content/uploads/sites/31/2026-05-11-Finance-Committee-Agenda.pdf#page=12');
assert(run('meetingsView()').includes('Agenda packet · Bridge row, p. 12'));
assert(!run('speakerView()').includes('His request for refinement accompanied support for proceeding.'));
console.log('October 5 bounded editorial cleanup checks passed');

// Remove repeated editorial labels without losing the underlying explanations.
for(const key of json('Object.keys(topics)')){
 const topic=json('topics['+JSON.stringify(key)+']');
 const markup=run('alternatives('+JSON.stringify(key)+')');
 assert(!markup.includes('<span class="pill">'),'Alternative summaries must not repeat their answer in a status badge');
 for(const field of ['title','answer','limit']){
  const value=field==='title'?topic[field].replace(/\.$/,''):topic[field];
  assert(markup.includes(run('esc('+JSON.stringify(value)+')')),key+': preserve '+field);
 }
}
assert(run('evidence()').includes('Compare local records with research on how barriers can help.'));
assert(!run('budgetView()').includes('READING THE MONEY AND DATES'));
assert(run('speakerView()').includes('Follow questions about the bridge through meeting recordings, minutes and interviews.'));
assert(!run('contactView()').includes('Source notes explain whether the words are'));
assert(run('contactView()').includes('<summary>Questions or corrections</summary>'));
assert(!run('contactView()').includes('Sources and checks</h2>'));
assert(!/The guide and the paper|The fence everyone can see|the author’s/.test(run('contactView()')),'Keep contact focused on corrections');
console.log('Focused repetition and qualification-preservation checks passed');

const fundingSearch=index.find(item=>item.route==='budget/6');
assert(fundingSearch.text.includes('Spending through June 30, 2026 $1,475,508'));
assert(fundingSearch.text.includes('Target for the design phase December 31, 2027'));
assert(index.find(item=>item.route==='timeline/2026-11-10-finance').text.includes('target for finishing the design phase from June 30, 2028'));
assert(index.find(item=>item.route==='meetings/meeting-2018-05-07').summary.includes('funding. Funding record.'));
assert.equal(run('SearchText.excerpt("One two three four five",[],12)'),'One two…');
assert(run('SearchText.snippet(searchIndex().find(i=>i.route==="budget/6"),["funding"])').startsWith('Pasadena’s capital plan lists'));
assert.equal(run('SearchText.snippet({title:"Title",text:"Title Body"},["body"])'),'Body');
assert.equal(run('SearchText.snippet({title:"Title",text:"Title Source filename.pdf",summary:"Overview"},["filename.pdf"])'),'Source filename.pdf');
assert(run('searchView("funding")').includes('id="results-search-input"'));
assert(run('searchView(\'a" onfocus="x\')').includes('value="a&quot; onfocus=&quot;x"'));
node('results-search-input').value=' netting & design ';
let submitPrevented=false;
listeners['document:submit']({target:{id:'results-search-form'},preventDefault(){submitPrevented=true;}});
assert(submitPrevented);assert.equal(run('readRoute().query'),'netting & design');
const visibleMeetings=run('speakerView()');
assert(visibleMeetings.includes('<details class="meeting-jumps scroll-focus"'));
assert(visibleMeetings.includes('<summary>Jump to a date (11)</summary>'));
assert.equal((visibleMeetings.match(/<details class="meeting-group">/g)||[]).length,11);
assert(visibleMeetings.includes('Expand all dates'));
for(const t of ['00:51:10','01:06:16','01:11:27'])assert(visibleMeetings.includes('Open the recording, then skip to '+t));
for(const view of ['speakers','sources','overview']){
  const page=run('viewMarkup({view:"'+view+'"})+contactView()');
  assert(!/<details\b[^>]*tabindex/.test(page),'Keep native disclosures in tab order');
}
assert.equal((visibleMeetings.match(/data-scroll-target="speaker-controls"/g)||[]).length,(visibleMeetings.match(/class="meeting-group"/g)||[]).length);
run('navigate("speakers/all?topic=netting&year=2024")');
const beforeScroll=context.location.href;
let scrollPrevented=false;
listeners['document:click']({button:0,target:{closest:selector=>selector==='[data-scroll-target]'?{dataset:{scrollTarget:'speaker-controls'}}:null},preventDefault(){scrollPrevented=true;}});
assert(scrollPrevented);assert.equal(context.location.href,beforeScroll);assert(node('speaker-controls').focused);assert(node('speaker-controls').scrolled);
assert(run('directoryLinks([{url:"https://example.org/report.pdf#page=2",label:"Staff report"}])').includes('Staff report · PDF'));
assert(!run('directoryLinks([{url:"https://example.org/folder",label:"Minutes folder"}])').includes(' · PDF'));
assert.equal((run('forecastComparison()').match(/class="forecast-cell-label"/g)||[]).length,18);
assert(run('forecastComparison()').includes('role="table"'));
assert(!fs.readFileSync(path.join(dir,'index.template.html'),'utf8').includes('class="utility-nav"'));
assert(!fs.readFileSync(path.join(dir,'index.template.html'),'utf8').includes('href="__ROOT__#about">About</a>'));
const overviewMarkup=run('viewMarkup({view:"overview"})');
assert(!overviewMarkup.includes('paper-feature'));
assert(!overviewMarkup.includes('Read from the beginning →'));
assert(overviewMarkup.includes('href="/timeline/#project-delays"'));
assert(page.includes('id="sources" href="./sources/"'));
assert(!overviewMarkup.includes('href="/sources/"'));
assert(!overviewMarkup.includes('id="what-the-fence-means"'));
console.log('Search refinement, visible meeting navigation, PDF labels, and narrow comparison checks passed');

// Search keeps metadata and readable source-labeled prose separate.
const remarkItems=index.filter(item=>item.type==='Selected remark');
assert.equal(remarkItems.length,76);
for(const item of remarkItems){
 assert.equal(item.metadata.length,3);
 const preview=json('SearchText.preview('+JSON.stringify(item)+',SearchText.terms('+JSON.stringify(item.title)+'))');
 assert.equal(preview.label,'Summary');
 assert(preview.text.length>0);
 assert(!preview.text.startsWith(item.metadata.join(' ')));
}
const previewSample={title:'Jane Example — Netting',metadata:['July 17, 2024','Public Safety Committee','Netting'],text:'July 17, 2024 Netting. Background sentence. Helicopter rescue needs clearance. Checked against Minutes_2024.pdf.',previewFields:[{label:'Summary',text:'Background sentence. Helicopter rescue needs clearance.'},{label:'Source and verification',text:'Checked against Minutes_2024.pdf.'}]};
assert.equal(json('SearchText.preview('+JSON.stringify(previewSample)+',["helicopter"])').text,'Helicopter rescue needs clearance.');
assert.equal(json('SearchText.preview('+JSON.stringify(previewSample)+',["minutes_2024.pdf"])').label,'Source and verification');
assert(json('SearchText.preview('+JSON.stringify(previewSample)+',["minutes_2024.pdf"])').text.includes('Minutes_2024.pdf'));
assert.equal(json('SearchText.preview('+JSON.stringify(previewSample)+',["2024"])').text,'Background sentence.');
const previews=run('searchView("netting")');
assert(previews.includes('class="result-meta"'));
assert(previews.includes('class="result-excerpt-label"'));
assert.equal(index.filter(item=>!item.href&&run('SearchText.score('+JSON.stringify(item)+',["netting"])')>0).length,30,'Keep every netting result except the removed design discussion');
assert(guideSections.some(item=>item.text.includes('netting')&&previews.includes('href="/'+item.path+'#')),'Include detailed netting discussions');
assert(guideSources.some(item=>item.text.toLowerCase().includes('netting')&&previews.includes('href="/'+item.href+'"')),'Include the source notes for netting');

// All gallery links retain a no-JavaScript image destination; native dialogs
// retain full source captions and restore focus on close.
const gallery=run('designGallery()');
assert.equal((gallery.match(/data-enlarge-image=/g)||[]).length,4);
assert.equal((gallery.match(/class="image-enlarge-link"/g)||[]).length,4);
let dialog,appended=false;
const originalCreateElement=doc.createElement;
doc.createElement=tag=>{
 assert.equal(tag,'dialog');
 dialog={attributes:{},events:{},setAttribute(name,value){this.attributes[name]=value;},addEventListener(type,fn){this.events[type]=fn;},showModal(){this.open=true;},remove(){this.removed=true;}};
 return dialog;
};
doc.body={append(element){assert.equal(element,dialog);appended=true;}};
context.imageTrigger={isConnected:true,focus(){this.focused=true;}};
for(const item of json('designIllustrations')){
 assert(gallery.includes('href="/assets/illustrations/'+item[0]+'.jpeg"'));
 assert(run('openIllustration('+JSON.stringify(item[0])+',imageTrigger)'));
 assert(appended&&dialog.open);
 assert.equal(dialog.attributes['aria-labelledby'],'image-view-title');
 assert(dialog.innerHTML.includes(run('esc('+JSON.stringify(item[6])+')')));
 assert(dialog.innerHTML.includes('#page='+item[2]+'"'));
 assert(dialog.innerHTML.includes('method="dialog"'));
 assert(dialog.innerHTML.includes('autofocus'));
 dialog.events.close();assert(dialog.removed&&context.imageTrigger.focused);
}
assert.equal(run('openIllustration("invalid",imageTrigger)'),false);
doc.createElement=()=>({});
assert.equal(run('openIllustration("canted-webmesh",imageTrigger)'),false,'Unsupported dialog keeps the ordinary link');
doc.createElement=originalCreateElement;
console.log('Readable search previews and progressive image-viewer checks passed');

// September 22: expose already reviewed evidence without upgrading its verification scope.
const aprilEntries=json('speakerEntries("all","all","2026")');
assert.deepEqual(aprilEntries.map(x=>[x.id,x.remark.time]),[
 ['hawkesworth','00:08:10'],['devinck','00:09:15'],['cole','01:59:13'],['maue','02:00:24']
]);
for(const {remark} of aprilEntries){
 assert.equal(remark.sortDate,'2026-04-20');
 assert.equal(remark.body,'Finance Committee / City Council');
 assert.equal(remark.quote,null);
 assert.equal(remark.kind,'Discussion summary');
 assert.equal(remark.topic,'funding');
}
const publicSpeakerPage=run('speakerView()');
assert.equal((publicSpeakerPage.match(/class="source-legend"/g)||[]).length,1);
assert.equal((publicSpeakerPage.match(/<details class="exchange-records">/g)||[]).length,76);
assert(!publicSpeakerPage.includes('<details class="source-detail">'),'Source links and unique notes share one disclosure');
assert(!publicSpeakerPage.includes('The author'),'Reader copy uses direct attribution');
assert(!publicSpeakerPage.includes('does not establish that the requested consideration was redundant'));
assert(!publicSpeakerPage.includes('<option value="2025"'),'Do not offer an empty year');
assert(publicSpeakerPage.includes('Julianna Delgado'));
for(const phrase of ['retained in','sent account','reviewed source note']){
 assert(!publicSpeakerPage.includes(phrase),phrase+': internal language exposed');
 assert(!index.filter(x=>x.type==='Selected remark').some(x=>x.text.includes(phrase)),phrase+': internal search text exposed');
}
const localCountMarkup=run('localCounts()');
assert(!localCountMarkup.includes('That difference remains unexplained'));
assert.equal((localCountMarkup.match(/<table /g)||[]).length,2);
for(const [period,value] of [['2015',4],['2016',2],['2017',10],['2018',4],['2019',1],['2020',0],['2021 through June 13 only',1],['2022',4],['2023 as of the November 15 meeting',2]])assert(localCountMarkup.includes('<th scope="row">'+period+'</th><td>'+value+'</td>'));
for(const phrase of ['September 2018 Public Works report','lists nine deaths in 2017. The later police table lists ten.',run('urls.fenceReport2018')+'#page=1','not a full-year 2021 count','The records reviewed give no counts for 2024 through 2026','00:25:22','00:56:12'])assert(localCountMarkup.includes(phrase));
assert(run('evidence()').indexOf('id="local-counts"')<run('evidence()').indexOf('id="research"'));
assert(index.some(x=>x.route==='evidence/9'));
assert(!run('meetingsView()').includes('exact row association still needs visual verification'));
console.log('September 22 reader-facing evidence and scope checks passed');

// October 3 consolidation retains the October 1 finding and original destination.
const zoom2023=json('meetingRecords.find(m=>m.id==="meeting-2023-02-22")');
assert.equal(zoom2023.note,"");
assert.equal(zoom2023.links[0].url,"https://us02web.zoom.us/rec/share/gzTld8ZUtAQsW4Whr_091UtnK_6ItwVHh6qOdW7gA-QdFQkWYrd5rTkZAvp1u2-7.uj6ZtRON1D2DrjYW?startTime=1677119497000");
assert.equal(zoom2023.links[0].note,"Availability checked October 1, 2026. Zoom displayed “This recording does not exist.” No replacement recording was verified. The original City-listed URL is retained as a source for the historical account.");
const april2018=json('meetingRecords.find(m=>m.id==="meeting-2018-04-18")');
assert.equal(april2018.links[0].label,"April 23 Council report (through April 18 Public Safety Committee)");
assert.equal(april2018.links[0].url,"https://www.cityofpasadena.net/public-works/wp-content/uploads/sites/29/2018-04-18-Colorado-Street-Bridge-Agenda.pdf");
