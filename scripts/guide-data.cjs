'use strict';
const fs = require('node:fs'), path = require('node:path');
const {secureHtml} = require('./security.cjs');
const {passages, images, intro, notes, credits} = require('../guide/records.json');
const labels = require('../guide/labels.json');
const root = path.resolve(__dirname,'..');
const groups = ['early','middle','late','themes','forecasts'].flatMap(file=>require('../guide/'+file+'.json'));
const sections = {
  history:['bridge-history/','Bridge history'],
  surveys:['surveys/','Surveys'],
  budget:['budget/','Budget'],
  chronology:['timeline/','Timeline'],
  designs:['alternatives-studied/','Alternatives studied'],
  speakers:['who-said-what/','Who said what'],
  data:['evidence-and-limits/','Evidence & limits'],
  photograph:['','Photograph'],
  dedication:['','In memory']
};
function destination(slot){
  if (['netting','landscaping','staffing','technology'].includes(slot))
    return ['alternatives-studied/'+slot+'/',slot[0].toUpperCase()+slot.slice(1)];
  if (['delays','forecasts'].includes(slot)||slot.startsWith('timeline-')) return sections.chronology;
  if (['funding','spending'].includes(slot)) return sections.budget;
  if (['evidence','research'].includes(slot)) return sections.data;
  if (['questions','exchanges','members'].includes(slot)) return sections.speakers;
  if (!Object.hasOwn(sections,slot)) throw Error('Invalid placement '+slot);
  return sections[slot];
}
function plain(html){
  return html.replace(/<\/p>/g,' ').replace(/<[^>]*>/g,'').replace(/&amp;/g,'&').replace(/\s+/g,' ').trim();
}
if(notes.length!==labels.length)throw Error('Missing source label');
const sources=notes.map((html,i)=>({number:i+1,title:'Source '+(i+1)+' · '+labels[i],text:plain(html),html}));
const seen=new Set(), keys=new Set(), figures=new Set();
const legacy={all:{sources:'sources/'},sources:{}};
for(const group of groups){
  if(keys.has(group.anchor)||!/^[a-z0-9-]+$/.test(group.anchor))throw Error('Invalid key '+group.anchor);
  keys.add(group.anchor);
  [group.path, group.label]=destination(group.slot);
  for(const entry of group.entries){
    const link=group.path+'#'+entry.ids[0];
    if(!entry.text&&!entry.covered)throw Error('Missing copy for '+link);
    for(const image of entry.images||[]){
      if(!images[image-1]||figures.has(image))throw Error('Check image '+image);
      figures.add(image);
    }
    entry.cites=[];
    for(const id of entry.ids){
      if(!passages[id]||seen.has(id))throw Error('Unknown or duplicate passage '+id);
      seen.add(id);
      const {section,links,also=[]}=passages[id];
      const aliases=legacy[section] ||= {};
      for(const alias of [id,...also]){
        aliases[alias]=link;
        legacy.all['all-'+section+'-'+alias]=link;
      }
      for(const [oldId,number] of Object.entries(links)){
        if(!sources[number-1]||!entry.text)throw Error('Missing reference at '+id);
        const unique='ref-'+section+'-'+oldId;
        entry.cites.push({id:unique,number});
        // Repeated references to the same source in one paragraph use a single visible link.
        const first=entry.cites.find(c=>c.number===number);
        aliases[oldId]=legacy.all['all-'+section+'-'+oldId]=group.path+'#'+first.id;
      }
    }
  }
}
// Previous Overview links include both paragraph IDs and citation IDs.
const fenceHistory='timeline/#full-length-fence';
const moved={'what-the-fence-means':fenceHistory};
const alternativeMoves={'keeping-the-temporary-fence':fenceHistory};
for(const group of groups)for(const entry of group.entries){
  for(const id of entry.ids){
    const {section,links}=passages[id];
    if(section!=='where-that-leaves-pasadena')continue;
    for(const alias of [id,...(passages[id].also||[])])moved[alias]=legacy[section][alias];
    for(const oldId of Object.keys(links))moved['ref-'+section+'-'+oldId]=legacy[section][oldId];
  }
}
// Preserve shared links to moved sections, individual passages and citations.
const timelineMoves={'who-decides':'#who-decides',history:'bridge-history/','bridge-history-heading':'bridge-history/'};
const evidenceMoves={
  '3':'evidence-and-limits/#design-criteria','interpreting-local-counts':'evidence-and-limits/#local-counts',
  surveys:'surveys/','surveys-title':'surveys/','survey-limits':'surveys/#survey-limits',
  funding:'budget/','funding-title':'budget/',
  '8':'surveys/#surveys/8','4':'surveys/#surveys/4','6':'budget/#budget/6'
};
// Retired paragraphs have no search entries or source backlinks. Old bookmarks
// open the relevant record. Citation bookmarks go directly to the source notes.
function retirePassages(ids,redirects,destination){
  for(const id of ids){
    if(seen.has(id))throw Error('Retired passage assigned to a group: '+id);
    seen.add(id);
    const {section,links,also=[]}=passages[id];
    function forward(key,bookmark,link){
      legacy[section][key]=legacy.all['all-'+section+'-'+key]=link;
      moved[bookmark]=redirects[bookmark]=link;
    }
    for(const key of [id,...also])forward(key,key,destination);
    for(const [oldId,number] of Object.entries(links)){
      if(!sources[number-1])throw Error('Missing retired reference at '+id);
      forward(oldId,'ref-'+section+'-'+oldId,'sources/#csb-source-'+number);
    }
  }
}
retirePassages(['passage-140','passage-142','passage-147'],evidenceMoves,evidenceMoves['interpreting-local-counts']);
retirePassages(['passage-139','passage-143','passage-146'],alternativeMoves,fenceHistory);
if(seen.size!==Object.keys(passages).length||figures.size!==images.length)
  throw Error('Unassigned material: '+Object.keys(passages).filter(id=>!seen.has(id)));
function forwardGroup(map,group){
  map[group.anchor]=group.path+'#'+group.anchor;
  for(const entry of group.entries){
    for(const id of [...entry.ids,...entry.cites.map(cite=>cite.id)])map[id]=group.path+'#'+id;
  }
}
for(const group of groups){
  if(['district-three-2022','public-safety-members','design-budget-and-spending','research-on-place'].includes(group.anchor)||['photograph','history'].includes(group.slot))forwardGroup(timelineMoves,group);
  if(['surveys','funding','spending'].includes(group.slot))forwardGroup(evidenceMoves,group);
}
const guideData={groups,sources,images,intro,credits,moved,timelineMoves,evidenceMoves,alternativeMoves};
const defaults={
  opening:'bridge-history/','2017-2018':'timeline/#timeline/0','2018-2019':'timeline/#timeline/1',
  '2021':'timeline/#timeline/4','2022':'timeline/#timeline/5','2023':'timeline/#timeline/6',
  '2024':'timeline/#timeline/7','2025-2026':'timeline/#timeline/8',questions:'who-said-what/#questions-across-meetings',
  forecasts:'timeline/#forecast-heading',delays:'timeline/#project-delays','where-that-leaves-pasadena':moved['what-the-fence-means'],
  'in-memory':'#in-memory',all:'bridge-history/',sources:'sources/'
};
for(const [slug,link] of Object.entries(defaults))legacy.all['section-'+slug]=link;
for(const {number} of sources)legacy.all['csb-source-'+number]=legacy.sources['csb-source-'+number]='sources/#csb-source-'+number;
legacy.about={...legacy['in-memory'],'in-memory':'#in-memory',corrections:'#corrections','about/corrections':'#corrections',sources:'sources/'};
function writeRedirects(){
  // Only precomputed destinations may be opened. Never copy an arbitrary hash into a URL.
  const js="'use strict';\nconst routes="+JSON.stringify(legacy)+";\n"+fs.readFileSync(path.join(__dirname,'legacy.js'),'utf8');
  fs.writeFileSync(path.join(root,'guide/legacy.js'),js);
  for(const [slug,destination] of Object.entries({...defaults,about:'#about'})){
    const dir=slug==='about'?'about/':slug==='opening'?'paper/':'paper/'+slug+'/';
    const base=slug==='opening'||slug==='about'?'../':'../../';
    const href=base+destination;
    const html=secureHtml('<!doctype html>\n<html lang="en" data-section="'+slug+'" data-root="'+base+'"><head><meta charset="utf-8">\n'+
      '<meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex, follow">\n'+
      '<title>Colorado Street Bridge project guide</title><link rel="canonical" href="https://coloradostreetbridgeproject.com/'+destination.split('#')[0]+'">\n'+
      '<script defer src="'+base+'guide/legacy.js"></script></head><body><main><h1>Colorado Street Bridge project guide</h1>\n'+
      '<p>This material is now part of the guide.</p><p><a id="destination" href="'+href+'">Continue to the guide</a></p></main></body></html>\n');
    fs.mkdirSync(path.join(root,dir),{recursive:true});
    fs.writeFileSync(path.join(root,dir,'index.html'),html);
  }
}
module.exports={guideData,legacy,defaults,writeRedirects};
