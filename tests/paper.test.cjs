'use strict';
// Regression tests for the material integrated from the former reading edition.
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict'),vm=require('node:vm');
const {guideData,legacy,defaults}=require('../scripts/guide-data.cjs');
const {passages}=require('../guide/records.json');
const root=path.resolve(__dirname,'..');
const read=file=>fs.readFileSync(path.join(root,file),'utf8');
const pages=new Map();
function page(route){
  if(!pages.has(route))pages.set(route,read(route+'index.html'));
  return pages.get(route);
}
function target(link,description){
  const [route,id]=link.split('#');
  assert(!route.includes('paper/')&&!route.includes('..')&&!/[:?]/.test(route),description);
  if(id)assert(page(route).includes('id="'+id+'"'),description+' → '+link);
  else assert(page(route).includes('<h1'),description);
}
assert.equal(Object.keys(passages).length,213);
assert.equal(new Set(Object.values(passages).map(p=>p.section)).size,13);
assert.equal(Object.keys(defaults).length,15);
assert.equal(guideData.sources.length,51);
assert.equal(guideData.images.length,10);
assert.equal(new Set(guideData.sources.map(s=>s.title)).size,51);
const notes=page('sources/');
let allCitations=0,visible=0;
const references=new Set(),ids=new Set();
for(const group of guideData.groups){
  const html=page(group.path);
  target(group.path+'#'+group.anchor,group.title);
  for(const entry of group.entries){
    const numbers=new Set();
    for(const id of entry.ids){
      assert(!ids.has(id));ids.add(id);
      target(group.path+'#'+id,group.anchor);
      const {section,links,also=[]}=passages[id];
      const aliases=legacy[section];
      for(const alias of [id,...also,...Object.keys(links)]){
        assert(aliases[alias],alias+' must have a chapter destination');
        assert.equal(aliases[alias],legacy.all['all-'+section+'-'+alias]);
        target(aliases[alias],alias);
      }
      for(const [oldId,number] of Object.entries(links)){
        allCitations++;
        references.add(number);
        const anchor=aliases[oldId].split('#')[1];
        const cite=html.match(new RegExp('<a class="csb-cite" id="'+anchor+'"[^>]*>'));
        assert(cite&&cite[0].includes('/sources/#csb-source-'+number+'"'),id+' preserves source '+number);
        assert(notes.includes('/'+group.path+'#'+anchor+'"'),'Backlink to '+anchor);
        if(!numbers.has(number))visible++;
        numbers.add(number);
      }
    }
    for(const n of entry.images||[]){
      const img=guideData.images[n-1];
      assert(img.alt.length>15&&img.width>0&&img.height>0);
      if(n===1){
        assert.equal(group.path,'');
        assert(html.includes('id="passage-4"')&&html.includes('bridge-preview.webp'));
        assert(notes.includes('href="../#passage-4"'),'Credit links to the photograph on Overview');
      }else assert(html.includes('assets/paper/'+img.file));
      assert(fs.statSync(path.join(root,'assets/paper',img.file)).size>1000);
    }
  }
}
assert.equal(ids.size,207);
assert.equal(allCitations,254);
for(const id of ['passage-140','passage-142','passage-147','passage-139','passage-143','passage-146']){
  const {section,links,also=[]}=passages[id];
  const fence=['passage-139','passage-143','passage-146'].includes(id);
  const redirects=fence?guideData.alternativeMoves:guideData.evidenceMoves;
  const previous=fence?'alternatives-studied/':'evidence-and-limits/';
  assert(!ids.has(id));
  const checkRetired=(key,bookmark,link)=>{
    assert.equal(legacy[section][key],link);
    assert.equal(legacy.all['all-'+section+'-'+key],link);
    assert.equal(guideData.moved[bookmark],link);
    assert.equal(redirects[bookmark],link);
    target(link,bookmark);
    assert(!notes.includes(previous+'#'+bookmark+'"'));
    assert(!page(previous).includes('id="'+bookmark+'"'));
  };
  for(const key of [id,...also])checkRetired(key,key,fence?'timeline/#full-length-fence':'evidence-and-limits/#local-counts');
  ids.add(id);
  for(const [oldId,number] of Object.entries(links)){
    checkRetired(oldId,'ref-'+section+'-'+oldId,'sources/#csb-source-'+number);
    allCitations++;
  }
}
assert.equal(ids.size,213);
assert.equal(allCitations,265);
assert.equal(references.size,51);
assert.equal([...pages.values()].reduce((n,html)=>n+(html.match(/class="csb-cite"/g)||[]).length,0),visible);
for(let n=1;n<=51;n++){
  const anchor='csb-source-'+n;
  assert.equal(legacy.sources[anchor],'sources/#'+anchor);
  assert.equal(legacy.all[anchor],legacy.sources[anchor]);
  target(legacy.sources[anchor],anchor);
  assert(notes.includes('<details id="'+anchor+'" class="csb-source scroll-focus"><summary>'));
  assert.equal(notes.split('Source '+n+' · ').length-1,1,'One title for source '+n);
}
for(let n=1;n<=8;n++)assert(notes.includes('id="figure-'+n+'"'));
for(const panel of ['A','B','C'])assert(page('alternatives-studied/').includes('class="mockup-'+panel+'"'));
assert(page('').includes('This guide is dedicated'));
const redistributed=legacy['where-that-leaves-pasadena'];
for(let n=139;n<=147;n++){
  const passage='passage-'+n;
  assert(redistributed[passage].split('#')[0],passage+' needs a subject page');
  assert(!page('').includes('id="'+passage+'"'));
}
assert(new Set(Object.values(redistributed).map(link=>link.split('#')[0])).size>1,'Former closing passages should be integrated across topics');
assert(!guideData.groups.some(g=>g.slot==='conclusion'));
assert(page('timeline/').includes('The bridge records reviewed do not tie the fire to a specific delay.'));
assert(page('evidence-and-limits/').includes('Grafton Bridge'));
assert(!page('evidence-and-limits/').includes('no statistically significant difference between nets and vertical barriers'));
assert(notes.includes('10.1371/journal.pone.0169625'),'Keep the study in the source directory');
const sourceText=n=>guideData.sources[n-1].text;
assert(sourceText(31).includes('$1,336,791')&&sourceText(31).includes('consistent with that balance'));
assert(!sourceText(31).includes('do not reconcile'));
assert(sourceText(51).includes('December 31, 2027')&&sourceText(51).includes('no presentation dates or construction start date'));
for(const [route,id] of [['who-said-what/','hawkesworth-bridge-funds'],['news-and-commentary/','pnow-2020-budget']]){
  assert(notes.includes('href="../'+route+'#'+id+'"'));
  target(route+'#'+id,'Direct source link');
}
for(const file of ['content.json','reader.css','sources.js','search-data.js'])assert(!fs.existsSync(path.join(root,'paper',file)));
const code=new vm.Script(read('guide/legacy.js'));
let tested=0;
// Test the old About page separately from the 15 retired reading URLs.
const about=read('about/index.html');
const rootPrefix=about.match(/data-root="([^"]+)"/)[1];
const aboutSection=about.match(/data-section="([^"]+)"/)[1];
const fallbackHref=about.match(/id="destination" href="([^"]+)"/)[1];
assert(about.includes('src="../guide/legacy.js'));
for(const [hash,link] of Object.entries({'':'#about','#in-memory':'#in-memory','#corrections':'#corrections','#sources':'sources/','#//example.org':'#about'})){
  const anchor={href:fallbackHref};let opened;
  code.runInNewContext({document:{documentElement:{dataset:{root:rootPrefix,section:aboutSection}},getElementById:()=>anchor},
    location:{hash,replace:value=>{opened=value;}}});
  assert.equal(opened,'../'+link,'about/'+hash);
  target(link,'about/'+hash);tested++;
}
for(const [section,fallback] of Object.entries(defaults)){
  const base=section==='opening'?'../':'../../';
  const stub=read('paper/'+(section==='opening'?'':section+'/')+'index.html');
  assert(stub.includes('data-section="'+section+'"')&&stub.includes('href="'+base+fallback+'"'));
  assert(stub.includes('noindex')&&stub.length<1500);
  target(fallback,section);
  const cases={...legacy[section],'unknown-anchor':fallback,'//example.com':fallback,'__proto__bad':fallback};
  for(const [fragment,link] of Object.entries(cases)){
    const anchor={href:base+fallback};let opened;
    code.runInNewContext({document:{documentElement:{dataset:{root:base,section}},getElementById:()=>anchor},
      location:{hash:'#'+fragment,replace:value=>{opened=value;}}});
    assert.equal(opened,base+link,section+'#'+fragment);
    target(link,section+'#'+fragment);tested++;
  }
}
console.log(JSON.stringify({passages:ids.size,originalCitations:allCitations,visibleCitations:visible,sources:references.size,redirectCases:tested}));
