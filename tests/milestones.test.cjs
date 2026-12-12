'use strict';
const fs=require('fs'),path=require('path'),vm=require('vm'),assert=require('assert');
const root=path.resolve(__dirname,'..');
const read=name=>fs.readFileSync(path.join(root,name),'utf8');
const noop=()=>{},nodes={};
const node=id=>nodes[id]??={innerHTML:'',value:'',dataset:{},setAttribute:noop,addEventListener:noop,querySelector:()=>node('heading'),querySelectorAll:()=>[],focus(){this.focused=true;},scrollIntoView(){this.scrolled=true;}};
const document={getElementById:node,querySelector:node,querySelectorAll:()=>[],addEventListener:noop,documentElement:{dataset:{siteRoot:'../'},style:{setProperty:noop},classList:{add:noop,remove:noop,toggle:noop}}};
const context={document,location:new URL('https://coloradostreetbridgeproject.com/timeline/'),URL,URLSearchParams,addEventListener:noop,history:{pushState(_,__,href){context.location=new URL(href,context.location);}}};
vm.createContext(context);
for(const file of process.argv.includes('--bundle')?['assets/guide.js']:['search.js','guide/data.js','speakers.js','other-speakers.js','resources.js','app.js'])vm.runInContext(read(file),context,{filename:file});
const run=code=>vm.runInContext(code,context);
const entries=JSON.parse(run('JSON.stringify(timeline)'));
const groups=JSON.parse(run('JSON.stringify(GuideData.groups.filter(group=>group.slot.startsWith("timeline-")).map(({slot,anchor})=>({slot,anchor})))'));
const earlyIds=['1930s','1937','by-1956','1988-plan','1993'];
assert.deepEqual(entries.slice(0,5).map(entry=>entry.id),earlyIds);
assert.equal(entries.length,18,'Keep the early measures and project chronology complete');
const years=Array.from({length:10},(_,i)=>'year-'+(2017+i));
const targets=['early-safety',...years,'forecast-heading','project-delays'];
for(const html of [read('timeline/index.html'),nodes.content.innerHTML]){
  assert(!/data-milestone=|milestone-explorer|milestone-detail/.test(html),'Keep a single chronology');
  const nav=html.match(/<nav [^>]*class="[^"]*timeline-shortcuts[^"]*"[^>]*>([\s\S]*?)<\/nav>/);
  assert(nav&&nav.index<html.indexOf('id="timeline/1930s"'),'Shortcuts precede the dated entries');
  const links=[...nav[1].matchAll(/href="([^"]+)"/g)].map(match=>new URL(match[1],context.location));
  assert.equal(links.length,targets.length,'Only include shortcuts within the chronology');
  let previous=-1;
  for(const id of targets){
    const anchor=links.filter(link=>link.hash==='#'+id);
    assert.equal(anchor.length,1,'Provide one native jump link for '+id);
    assert.equal(anchor[0].pathname,context.location.pathname);
    const fragment='id="'+id+'"';
    const position=html.indexOf(fragment);
    assert(position>previous&&position===html.lastIndexOf(fragment),'Unique target in reading order for '+id);
    previous=position;
  }
  assert(html.indexOf('id="forecast-heading"')>html.indexOf('id="timeline/9"'),'Put the schedule comparison after the chronology');
  assert(!/Before the barrier project|bridge-history-heading|www\.nps\.gov\/places\/colorado-street-bridge/.test(html),'Bridge history has its own page');
  assert(!html.includes('assets/illustrations/'),'Do not misdate existing images as historical snapshots');

  const articles=[...html.matchAll(/<article [^>]*data-timeline-id="([^"]+)"[^>]*>[\s\S]*?<\/article>/g)];
  assert.deepEqual(articles.map(article=>article[1]),entries.map(entry=>entry.id));
  const visible={};
  for(const [i,entry] of entries.entries()){
    const article=articles[i][0];
    assert(article.includes('id="timeline/'+entry.id+'"'),'Preserve the original fragment for '+entry.id);
    visible[entry.id]=article.split('<details')[0];
    assert(visible[entry.id].includes(entry.date));
    const year=entry.date.match(/\d{4}/)?.[0];
    if(year&&!earlyIds.includes(entry.id)&&entries.find(e=>e.date.match(/\d{4}/)?.[0]===year)===entry){
      assert(visible[entry.id].includes('id="year-'+year+'"'),'Link '+year+' to its first dated entry');
    }
    assert(visible[entry.id].includes(run('esc('+JSON.stringify(entry.title)+')')));
    for(const [, ...links] of entry.discussion||[]){
      for(const [phrase,id] of links){
        const link=visible[entry.id].match(new RegExp('<a href="([^"]+)" data-route="speakers/all/'+id+'">([^<]+)</a>'));
        assert(link,'Visible link from the discussion to '+id);
        assert.equal(link[2],run('esc('+JSON.stringify(phrase)+')'));
        assert.equal(new URL(link[1],context.location).pathname,'/who-said-what/');
        assert.equal(new URL(link[1],context.location).hash,'#'+id);
      }
    }
    let depth=0,outer=0;
    for(const [tag] of article.matchAll(/<\/?details\b[^>]*>/g)){
      if(tag.startsWith('</'))depth--;
      else if(depth++===0)outer++;
      assert(depth>=0,'Unexpected </details> in '+entry.id);
    }
    assert.equal(depth,0,'Close every disclosure in '+entry.id);
    assert.equal(outer,1,'Group the supporting records for '+entry.id);
    const details=article.slice(visible[entry.id].length,article.lastIndexOf('</details>'));
    const label=entry.id==='1930s'?'Drawings and sources':entry.id==='1937'?'Photos and sources':'Details and sources';
    assert(details.startsWith('<details><summary>'+label+'</summary>'),'One clearly labeled disclosure for '+entry.id);
    const images=entry.id==='1930s'?['02','03']:entry.id==='1937'?['04']:[];
    if(earlyIds.includes(entry.id))assert.deepEqual([...article.matchAll(/<img src="[^"]*assets\/paper\/image-(\d+)\.webp"/g)].map(m=>m[1]),images);
    for(const n of images)assert(details.includes('image-'+n+'.webp')&&details.includes('loading="eager"'),'Keep images inside the disclosure and ready to print');
    if(entry.id==='1930s'||entry.id==='by-1956'){
      const anchor=entry.id==='1930s'?'earlier-fences':'seating-alcoves';
      assert(details.includes('bridge-history/#'+anchor),'Link to the corresponding history section');
    }
    assert(details.includes('class="evidence-links"')&&details.includes('href="https://'),'The supporting record is available for '+entry.id);
    assert.equal(details.includes('data-route="alternatives/gallery"'),entry.id==='7','Connect the design comparison to the 2024 review');
    for(const group of groups.filter(g=>g.slot==='timeline-'+entry.id)){
      assert(details.includes('id="'+group.anchor+'"'),'Place '+group.anchor+' with its dated record');
    }
    assert(!article.includes('class="guide-detail'),'Avoid a second set of disclosures for '+entry.id);
  }
  assert(visible['1930s'].includes('Around 1932')&&visible['1930s'].includes('a fence and a net'));
  assert(visible['1937'].includes('mesh fence'));
  assert(visible['by-1956'].includes('By 1956')&&visible['by-1956'].includes('Records disagree'));
  assert(visible['1988-plan'].includes('vehicle barrier'));
  assert(visible['1993'].includes('rebuilt the seating alcoves'));
  assert(visible['4'].includes('March 2021')&&visible['4'].includes('August 18'),'Show both the installation and committee review dates');
  // Anchor recurring proposals to the right meeting and speaker.
  for(const [id,remarks] of Object.entries({
    '1':['gordo-2018-regional'],
    '2020-02-03':['kennedy-enclosure'],
    '4':['hampton-24-hours','gordo-host-program','gordo-hybrid'],
    '6':['madison-trees','gordo-staffing','gordo-presence'],
    '7':['delgado-cacti','madison-ground-cover','madison-layered-nets','gordo-remote-intervention','jones-patrol','hampton-patrol-again'],
    '8':['cole-spending-and-completion','maue-design-not-construction']
  })){
    for(const remark of remarks)assert(visible[id].includes('data-route="speakers/all/'+remark+'"'),'Timeline '+id+' links to '+remark);
  }
  assert(visible['6'].includes('thick trees and shrubs and bushes'));
  assert(visible['7'].includes('cacti'));
  for(const phrase of ['January 2024','February','May or June 2024'])assert(visible['2023-12-05'].includes(phrase),'Show the forecast and its revision · '+phrase);
  for(const phrase of ['Nov 2026','June 30, 2028','December 31, 2027','no date to start building'])assert(visible['2026-11-10-finance'].includes(phrase),phrase);
}

for(const html of [read('bridge-history/index.html'),run('viewMarkup({view:"history"})')]){
  assert(html.includes('https://www.nps.gov/places/colorado-street-bridge.htm'));
  assert(html.includes('https://www.pbssocal.org/shows/lost-la/colorado-street-bridge-the-birth-of-a-pasadena-landmark'));
  assert(html.includes('December 13, 1913')&&html.includes('Route 66')&&html.includes('1993'));
}

// Exercise the same route handler used by direct links and search results.
const records=entries.map(({id})=>({...node('timeline/'+id),dataset:{timelineId:id},querySelector:selector=>selector==='details'?node('details-'+id):null}));
nodes.content.querySelectorAll=selector=>selector==='.timeline-item'?records:[];
for(const record of records){
  const id=record.dataset.timelineId;
  run('navigate("timeline/'+id+'",false)');
  assert.equal(context.location.hash,'#timeline/'+id);
  assert(record.focused&&record.scrolled&&record.querySelector('details').open,'Focus and expand record '+id);
}
for(const id of targets){
  context.location.hash='#'+id;
  run('render()');
  assert(nodes[id].focused&&nodes[id].scrolled,'Restoring the native shortcut focuses '+id);
}
console.log(JSON.stringify({mode:process.argv.includes('--bundle')?'bundle':'source',chronologyEntries:entries.length,shortcuts:targets.length,checks:'static and enhanced chronology, native anchors, grouped sources, decision dates and deep links passed'}));
