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
assert.equal(entries.length,13,'Keep the chronology complete');
const years=Array.from({length:10},(_,i)=>'year-'+(2017+i));
const targets=[...years,'forecast-heading','project-delays','bridge-history-heading'];
for(const html of [read('timeline/index.html'),nodes.content.innerHTML]){
  assert(!/data-milestone=|milestone-explorer|milestone-detail/.test(html),'Keep a single chronology');
  const nav=html.match(/<nav [^>]*class="[^"]*timeline-shortcuts[^"]*"[^>]*>([\s\S]*?)<\/nav>/);
  assert(nav&&nav.index<html.indexOf('id="timeline/0"'),'Shortcuts precede the dated entries');
  const links=[...nav[1].matchAll(/href="([^"]+)"/g)].map(match=>new URL(match[1],context.location));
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
  assert(html.includes('https://www.nps.gov/places/colorado-street-bridge.htm'));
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
    if(year&&entries.find(e=>e.date.match(/\d{4}/)?.[0]===year)===entry){
      assert(visible[entry.id].includes('id="year-'+year+'"'),'Link '+year+' to its first dated entry');
    }
    assert(visible[entry.id].includes(run('esc('+JSON.stringify(entry.title)+')')));
    let depth=0,outer=0;
    for(const [tag] of article.matchAll(/<\/?details\b[^>]*>/g)){
      if(tag.startsWith('</'))depth--;
      else if(depth++===0)outer++;
      assert(depth>=0,'Unexpected </details> in '+entry.id);
    }
    assert.equal(depth,0,'Close every disclosure in '+entry.id);
    assert.equal(outer,1,'Group the supporting records for '+entry.id);
    const details=article.slice(visible[entry.id].length,article.lastIndexOf('</details>'));
    assert(/^<details[^>]*>\s*<summary>Details and sources<\/summary>/.test(details),'One clearly labeled disclosure for '+entry.id);
    assert(details.includes('class="evidence-links"')&&details.includes('href="https://'),'The supporting record is available for '+entry.id);
    assert.equal(details.includes('data-route="alternatives/gallery"'),entry.id==='7','Connect the design comparison to the 2024 review');
    for(const group of groups.filter(g=>g.slot==='timeline-'+entry.id)){
      assert(details.includes('id="'+group.anchor+'"'),'Place '+group.anchor+' with its dated record');
    }
    assert(!article.includes('class="guide-detail'),'Avoid a second set of disclosures for '+entry.id);
  }
  assert(visible['4'].includes('March 2021')&&visible['4'].includes('August 18'),'Show both the installation and committee review dates');
  for(const phrase of ['January 2024','February','May or June 2024'])assert(visible['2023-12-05'].includes(phrase),'Show the forecast and its revision · '+phrase);
  for(const phrase of ['Nov 2026','June 30, 2028','December 31, 2027','no date to start building'])assert(visible['2026-11-10-finance'].includes(phrase),phrase);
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
