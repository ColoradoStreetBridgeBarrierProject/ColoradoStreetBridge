'use strict';
const fs=require('fs'),path=require('path'),vm=require('vm'),assert=require('assert');
const root=path.resolve(__dirname,'..');
const read=file=>fs.readFileSync(path.join(root,file),'utf8');
const pages=['','timeline/','alternatives-studied/','evidence-and-limits/','surveys/','budget/','who-said-what/','meetings-and-documents/','news-and-commentary/','bridge-history/','search/','sources/',...['netting','landscaping','staffing','technology'].map(key=>'alternatives-studied/'+key+'/')];
const noop=()=>{};
function load(url,html){
  const nodes={},events={};
  const node=key=>nodes[key]??={innerHTML:'',value:'',dataset:{},attributes:{},setAttribute(k,v){this.attributes[k]=v;},getAttribute(k){return this.attributes[k];},addEventListener(name,fn){events[key+' '+name]=fn;},querySelector:()=>node('heading'),querySelectorAll:()=>[],focus(){this.focused=true;},scrollIntoView(){this.scrolled=true;}};
  const links=[...html.matchAll(/<(a|img)\b([^>]+)>/g)].map(([,tag,attrs])=>{const element={...node('link-'+Object.keys(nodes).length),tagName:tag.toUpperCase(),attributes:{}};for(const [,name,value] of attrs.matchAll(/([\w-]+)="([^"]*)"/g))element.attributes[name]=value.replaceAll('&amp;','&');return element;});
  const menu=links.filter(link=>link.attributes['data-view']).map(({attributes})=>{
    const element=node(attributes.id);element.dataset.view=attributes['data-view'];return element;
  });
  const document={getElementById:node,querySelector:node,querySelectorAll:selector=>selector==='a[href],img[src]'?links:selector==='.view-nav [data-view]'?menu:[],createElement:()=>({innerHTML:'',querySelector:()=>null,querySelectorAll:()=>[]}),addEventListener:(name,fn)=>{events[name]=fn;},documentElement:{dataset:{siteRoot:html.match(/data-site-root="([^"]+)"/)[1]},style:{setProperty:noop},classList:{add:noop,remove:noop,toggle:noop}}};
  const location=new URL(url),replacements=[];
  location.replace=href=>replacements.push(new URL(href,location).href);
  const context={document,location,URL,URLSearchParams,addEventListener:(name,fn)=>{events[name]=fn;},history:{pushState(_,__,href){context.location=new URL(href,context.location);}}};
  vm.createContext(context);vm.runInContext(read('assets/guide.js'),context);
  return {context,nodes,events,links,replacements,run:code=>vm.runInContext(code,context)};
}
function checkFooter(html,page,base){
 const footer=html.match(/<footer\b[\s\S]*?<\/footer>/)[0];
 assert(footer.includes('aria-label="Sources and contact"'),page+': footer navigation label');
 assert(!/About this guide|Around 2021, I began following|I’m Christopher Clark|href="[^"]*#about"/i.test(html),page+': removed About text or link');
 assert(!/\bAbout\b/i.test(footer.replace(/<[^>]+>/g,'')),page+': removed About footer label');
 const required=['In memory','This guide is dedicated to the people who died by suicide at the Colorado Street Bridge','href="tel:988"','href="sms:988"','988 Suicide &amp; Crisis Lifeline'];
 if(pages.includes(page))required.push('id="in-memory"');
 for(const token of required){
  assert(footer.includes(token),page+': missing footer content '+token);
  assert.equal(html.split(token).length,2,page+': only one occurrence of '+token);
 }
 for(const [label,destination] of [['Sources','sources/'],['Email','mailto:contact@coloradostreetbridgeproject.com']]){
  const href=[...footer.matchAll(/<a\b[^>]*href="([^"]+)"[^>]*>([^<]+)<\/a>/g)].find(([,_,text])=>text===label||(label==='Email'&&['Email with questions or corrections','contact@coloradostreetbridgeproject.com'].includes(text)))?.[1];
  assert(href&&new URL(href,base+page).href===new URL(destination,base).href,page+': direct footer link to '+label);
 }
}
let checkedLinks=0;
for(const base of ['https://coloradostreetbridgeproject.com/','https://example.org/ColoradoStreetBridge/']){
 for(const page of pages){
  const html=read(page+'index.html');
  const url=base+page;
  assert(!/__[A-Z_]+__/.test(html));
  assert(html.includes('rel="canonical" href="https://coloradostreetbridgeproject.com/'+page+'"'));
  assert(!html.includes('role="tab"'),'Navigation is ordinary links');
  const guideNav=html.match(/<nav class="view-nav" aria-label="Guide sections">([\s\S]*?)<\/nav>/)[1];
  assert.deepEqual([...guideNav.matchAll(/<a id="([^"]+)"/g)].map(match=>match[1]),['tab-overview','tab-timeline','tab-alternatives','tab-evidence','tab-surveys','tab-budget','tab-speakers','tab-meetings','tab-news','tab-history'],'The guide menu contains the ten project sections in reading order');
  assert(!guideNav.includes('About'),'The retired About link must stay out of navigation');
  const main=html.match(/<main\b[\s\S]*?<\/main>/)[0];
  assert(!/mailto:|id="corrections"|id="about"|href="[^"]*\/sources\/">Sources<|id="in-memory"|href="(?:tel|sms):988"/.test(main),'Footer tools must stay out of the article on '+page);
  assert.equal((html.match(/href="mailto:/g)||[]).length,1);
  assert.equal((html.match(/>Sources<\/a>/g)||[]).length,1);
  assert.equal((html.match(/data-view="/g)||[]).length,10);
  assert.equal((guideNav.match(/aria-current="page"/g)||[]).length,['search/','sources/'].includes(page)?0:1);
  assert.equal(html.match(/<footer\b[\s\S]*?<\/footer>/)[0].includes('aria-current="page"'),page==='sources/','Only the Sources page marks its footer link as current');
  assert.equal(html.includes('<header class="intro">'),page==='');
  checkFooter(html,page,base);
  assert(!html.includes('data-route="changes">Changes</a>'),'The Changes link must not appear in the footer');
  const app=load(url,html),route=JSON.parse(app.run('JSON.stringify(readRoute())'));
  const prefix=page?'../'.repeat(page.split('/').filter(Boolean).length):'./';
  const expected=app.run('viewMarkup(readRoute())').replace(/<h([12])>/,'<h$1 id="view-heading">').replace(new RegExp('(?:href|src)="'+new URL(base).pathname.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'(?!/)','g'),(match)=>match.startsWith('src')?'src="'+prefix:'href="'+prefix);
  // Cloudflare's no-script email exemption does not change rendered content.
  assert(html.replace(/<!--\/?email_off-->/g,'').includes(expected),page+': static content differs from the interactive renderer');
  assert.equal(app.run('siteBase'),new URL(base).pathname,page+': deployment root');
  if(page.startsWith('alternatives-studied/')&&page.split('/')[1])assert.equal(route.arg,page.split('/')[1]);
  for(const [,attr,raw] of html.matchAll(/(href|src)="([^"]+)"/g)){
   const value=raw.replaceAll('&amp;','&');
   if(/^(?:https?:|data:|mailto:|tel:|sms:)/.test(value))continue;
   const resolved=new URL(value,url);
   assert(resolved.pathname.startsWith(new URL(base).pathname),page+': escaped project root '+value);
   const file=resolved.pathname.slice(new URL(base).pathname.length);
   const target=path.join(root,file.endsWith('/')?file+'index.html':file);
   assert(fs.existsSync(target),page+': broken '+attr+' '+value);
   assert(!file.startsWith('paper/')&&!file.startsWith('about/'),page+': links must go directly to the new section, without a redirect');
   checkedLinks++;
  }
  const persistent=app.links.filter(link=>link.attributes['data-view']||link.attributes.id==='sources');
  const before=persistent.map(link=>link.attributes.href);
  app.run('navigate("timeline")');
  app.run('navigate("alternatives/landscaping")');
  app.run('navigate("overview")');
  assert.deepEqual(persistent.map(link=>link.attributes.href),before,'Persistent links changed after history navigation');
  assert(before.every(href=>href.startsWith(new URL(base).pathname)),'Persistent links must be rooted');
  const previous=base+'who-said-what/';
  app.context.location=new URL(previous);app.events.popstate();
  assert.equal(app.run('readRoute().view'),'speakers','Back/forward must read the pathname');
  assert.equal((app.nodes.content.innerHTML.match(/class="remark-card"/g)||[]).length,76);
  const beforeClick=app.context.location.href;
  app.events.click({ctrlKey:true,target:{closest(){throw new Error('Modified click was intercepted');}}});
  assert.equal(app.context.location.href,beforeClick);
 }
}
checkFooter(read('404.html'),'404.html','https://coloradostreetbridgeproject.com/');
const overview=read('index.html');
assert(!overview.includes('Research baseline:'));
assert(!overview.includes('Later source checks are identified with the material they support.'));
assert(overview.includes('Site updated: December 12, 2026'));
for(const [legacy,view,id] of [['#timeline/2020-02-03','timeline'],['#speakers/delgado/delgado-cacti','speakers','delgado-cacti'],['#meetings/meeting-2024-01-09','meetings','meeting-2024-01-09'],['#news/lat-1989','news','lat-1989'],['#alternatives/landscaping','alternatives']]){
 const app=load('https://coloradostreetbridgeproject.com/'+legacy,overview);
 assert.equal(app.run('readRoute().view'),view,'Legacy route '+legacy);
 if(id)assert(app.nodes[id].scrolled,'Legacy entry focus '+id);
}
const who=read('who-said-what/index.html');
// Skip links must move focus without changing routes, results, or active filters.
const skipCases=[
 ['#meetings/source-folder','index.html'],
 ['#speakers/delgado/delgado-cacti','index.html'],
 ['who-said-what/#speakers/all?topic=netting&year=2024','who-said-what/index.html'],
 ['meetings-and-documents/#meetings?year=2024&order=newest','meetings-and-documents/index.html'],
 ['search/#search?q=netting','search/index.html'],
 ['timeline/#timeline/2020-02-03','timeline/index.html'],
 ['#about','index.html'],
 ['surveys/#surveys/4','surveys/index.html'],
 ['budget/#budget/6','budget/index.html'],
 ['bridge-history/#seating-alcoves','bridge-history/index.html'],
 ['sources/#csb-source-30','sources/index.html']
];
for(const base of ['https://coloradostreetbridgeproject.com/','https://example.org/ColoradoStreetBridge/']){
 for(const [suffix,file] of skipCases){
  const app=load(base+suffix,read(file));
  const before={url:app.context.location.href,route:app.run('JSON.stringify(readRoute())'),html:app.nodes.content.innerHTML};
  app.nodes.content.focused=false;app.nodes.content.scrolled=false;
  app.run('menuOpen=true');
  let prevented=false;
  app.events.click({button:0,target:{closest:selector=>selector==='a.skip[href="#content"]'?{}:null},preventDefault(){prevented=true;}});
  assert(prevented,'Skip link must prevent a hash-route change: '+suffix);
  assert.equal(app.context.location.href,before.url,'Skip must preserve the complete URL');
  assert.equal(app.run('JSON.stringify(readRoute())'),before.route,'Skip must preserve filters and search');
  assert.equal(app.nodes.content.innerHTML,before.html,'Skip must not replace content or reset disclosures');
  assert(app.nodes.content.focused&&app.nodes.content.scrolled,'Skip must focus and reveal the reading area');
  assert.equal(app.run('menuOpen'),false,'Skip must close an open phone menu');
 }
 // The first unified guide put the closing paragraphs on Overview. Existing
 // bookmarks, including source links, should open their new subject page.
 const moved=load(base,overview);
 const redirects=JSON.parse(moved.run('JSON.stringify(GuideData.moved)'));
 for(const id of ['what-the-fence-means','passage-139','passage-140','passage-142','passage-143','passage-145','passage-146','passage-147','ref-where-that-leaves-pasadena-citation-2026-next-milestone'])assert(redirects[id],id);
 for(const [anchor,link] of Object.entries(redirects)){
  moved.context.location.hash='#'+anchor;
  moved.events.hashchange();
  assert.deepEqual(moved.replacements.splice(0),[base+link],'Forward old Overview bookmark '+anchor);
  const [path,id]=link.split('#');
  assert(path&&id&&read(path+'index.html').includes('id="'+id+'"'),'Destination must exist for '+anchor);
 }
 for(const hash of ['#2023-12-05','#timeline/2023-12-05']){
  const december=load(base+'timeline/'+hash,read('timeline/index.html'));
  assert.equal(december.run('readRoute().arg'),'2023-12-05');
  assert.equal(december.run('readRoute().anchor'),'');
 }
 const decision=load(base+'#who-decides',overview);
 assert.equal(decision.run('readRoute().view'),'overview');
 assert(decision.nodes['who-decides'].focused&&decision.nodes['who-decides'].scrolled,'The decision process opens on Overview');
 assert.equal(decision.run('routeHref("timeline/who-decides")'),new URL(base).pathname+'#who-decides');
 for(const hash of ['#who-decides','#timeline/who-decides']){
  const oldDecision=load(base+'timeline/'+hash,read('timeline/index.html'));
  assert.deepEqual(oldDecision.replacements,[base+'#who-decides'],'Forward old Timeline bookmark '+hash);
 }
 for(const [id,path] of [['passage-4',''],['passage-72','who-said-what/'],['passage-129','who-said-what/'],['passage-59','evidence-and-limits/'],['passage-122','budget/'],['passage-history-crossing','bridge-history/']]){
  const prior=load(base+'timeline/#'+id,read('timeline/index.html'));
  assert.deepEqual(prior.replacements,[base+path+'#'+id]);
  assert(!read('timeline/index.html').includes('id="'+id+'"')&&read(path+'index.html').includes('id="'+id+'"'));
 }
 const source=load(base+'sources/#csb-source-30',read('sources/index.html'));
 assert.equal(source.run('readRoute().view'),'sources');
 assert(source.nodes['csb-source-30'].focused&&source.nodes['csb-source-30'].scrolled,'A direct source link reveals its record');
 const native=load(base+'#sources',read('index.html'));
 assert.equal(native.run('readRoute().view'),'overview');
 assert(native.nodes.sources.focused&&native.nodes.sources.scrolled,'Reveal the original Overview #sources anchor');
 for(const hash of ['#sources','#evidence/sources','#evidence/7']){
  const moved=load(base+'evidence-and-limits/'+hash,read('evidence-and-limits/index.html'));
  assert.deepEqual(moved.replacements,[base+'sources/#using-sources'],'Forward the previous Evidence link '+hash);
 }
 const help=load(base+'sources/#using-sources',read('sources/index.html'));
 assert(help.nodes['using-sources'].focused&&help.nodes['using-sources'].scrolled,'Reach the source guide directly');
 assert.equal(source.nodes.sources.attributes['aria-current'],'page');
 source.run('navigate("timeline")');
 assert.equal(source.nodes.sources.attributes['aria-current'],'false','The source label must not stay selected after navigation');
 const historical=load(base+'search/#search?q=Scoville',read('search/index.html'));
 historical.run('navigate("timeline/history")');
 assert.equal(historical.context.location.href,base+'bridge-history/');
 assert(historical.nodes.content.focused&&historical.nodes.content.scrolled,'The history search match brings the reading area into view');
 historical.run('render()');
 assert.equal(historical.run('readRoute().view'),'history','History destination survives route reload');
 assert.equal(historical.nodes['tab-history'].attributes['aria-current'],'page');
 for(const [from,to] of [
  ['alternatives-studied/#keeping-the-temporary-fence','timeline/#full-length-fence'],
  ['alternatives-studied/#passage-144','timeline/#full-length-fence'],
  ['alternatives-studied/#ref-where-that-leaves-pasadena-citation-12','sources/#csb-source-28'],
  ['timeline/#bridge-history-heading','bridge-history/'],['timeline/#timeline/history','bridge-history/'],
  ['evidence-and-limits/#surveys','surveys/'],['evidence-and-limits/#evidence/surveys','surveys/'],
  ['evidence-and-limits/#funding','budget/'],['evidence-and-limits/#evidence/funding','budget/'],
  ['evidence-and-limits/#evidence/8','surveys/#surveys/8'],['evidence-and-limits/#evidence/4','surveys/#surveys/4'],
  ['evidence-and-limits/#evidence/6','budget/#budget/6'],
  ['evidence-and-limits/#evidence/3','evidence-and-limits/#design-criteria'],
  ['evidence-and-limits/#interpreting-local-counts','evidence-and-limits/#local-counts'],
  ['evidence-and-limits/#passage-147','evidence-and-limits/#local-counts'],
  ['evidence-and-limits/#ref-where-that-leaves-pasadena-citation-14','sources/#csb-source-3'],
  ['evidence-and-limits/#passage-108','surveys/#passage-108'],['evidence-and-limits/#passage-122','budget/#passage-122']
 ]){
  const prior=load(base+from,read(from.split('#')[0]+'index.html'));
  assert.deepEqual(prior.replacements,[base+to],'Forward old bookmark '+from);
  const [page,fragment]=to.split('#'),html=read(page+'index.html');
  if(fragment)assert(html.includes('id="'+fragment+'"'),'Forwarded fragment exists without JavaScript at '+to);
  const target=load(base+to,html);
  assert.deepEqual(target.replacements,[],'No second redirect for '+to);
  assert.equal(target.run('readRoute().view'),page==='bridge-history/'?'history':page==='evidence-and-limits/'?'evidence':page.split('/')[0]);
  if(fragment?.startsWith('passage-'))assert(target.nodes[fragment].scrolled,'Reach the original passage at '+to);
  if(fragment?.includes('/'))assert.equal(target.run('readRoute().arg'),fragment.split('/')[1],'Restore the original selection at '+to);
 }
 for(const [route,page,id] of [['alternatives/gallery','alternatives-studied/','design-gallery-title'],['about','','about'],['about/corrections','','corrections']]){
  const destination=load(base+'search/',read('search/index.html'));
  destination.run('navigate('+JSON.stringify(route)+')');
  assert.equal(destination.context.location.href,base+page+'#'+id);
  assert(destination.nodes[id].focused&&destination.nodes[id].scrolled,route+': search focuses the destination heading');
  const direct=load(base+page+'#'+id,read(page+'index.html'));
  assert(direct.nodes[id].focused&&direct.nodes[id].scrolled,route+': direct link survives reload');
  if(id==='corrections')assert(read(page+'index.html').includes('<details id="corrections" class="scroll-focus">'));
  else assert(read(page+'index.html').match(new RegExp('id="'+id+'" class="(?:[^"]+ )?scroll-focus" tabindex="-1"')),route+': static heading remains available without scripts');
 }
}
assert(read('preserved-records/tables.html').includes('href="../meetings-and-documents/#source-folder"'));
for(const [id,destination] of [['survey-2021','surveys/'],['police-2021','evidence-and-limits/#local-counts'],['fiscal-2021','budget/'],['schedule-2022','timeline/#forecast-heading'],['appropriations','budget/'],['finance-2026','budget/']]){
 const section=read('preserved-records/tables.html').split('<section id="'+id+'">')[1]?.split('</section>')[0];
 assert(section?.includes('<p class="guide-context"><a href="../'+destination+'">'),id+': direct arrivals can reach the explanation');
 for(const base of ['https://coloradostreetbridgeproject.com/','https://example.org/ColoradoStreetBridge/'])assert.equal(new URL('../'+destination,base+'preserved-records/tables.html').href,base+destination);
}
assert(read('preserved-records/tables.css').includes('.guide-context a{display:inline-flex;align-items:center;min-height:44px;max-width:100%;overflow-wrap:anywhere}'));
assert(read('index.template.html').includes('class="skip" href="#content"'),'Native skip fallback must remain available');
console.log('Skip-link route/filter preservation and decision-process destination checks passed');
assert(!/Christopher Clark’s perspective|The fence everyone can see|Where I think that leaves Pasadena|What does December 2027 mean/i.test(overview));
assert(!overview.includes('class="author-view"'));
assert(overview.indexOf('id="about"')>overview.indexOf('<header class="intro">'));
const about=overview.match(/<footer\b[\s\S]*?<\/footer>/)[0];
assert(/<section\b[^>]*id="who-decides"/.test(overview),'The decision process is a section on Overview');
assert(/<details\b[^>]*id="corrections"[^>]*>\s*<summary>Questions or corrections<\/summary>/.test(about));
assert(about.includes('href="mailto:contact@coloradostreetbridgeproject.com"'));
assert(about.includes('id="sources"')&&about.includes('href="./sources/"'),'Keep the old anchor and avoid repeating the footer source link');
assert(!read('sitemap.xml').includes('/about/'));
const oldAbout=read('about/index.html');
assert(oldAbout.includes('noindex')&&!oldAbout.includes('I’m Christopher Clark'));
assert(oldAbout.includes('href="../#about"'),'Without scripts the old About page links to the new section');
assert(!about.includes('Updating the website does not mean every claim has been checked again.'));
assert(!about.includes('Please identify the passage and include a supporting source when available.'));
assert(about.includes('If I’ve missed a decision, misquoted someone, or overlooked a record, please contact me at'));
assert(!fs.existsSync(path.join(root,'changes/index.html')),'The Changes page must not be published');
assert(!read('assets/guide.js').includes('Changes to this guide'),'Removed page content must not remain in the bundle');
assert(!read('sitemap.xml').includes('/changes/'),'Removed page must not remain in the sitemap');
const removedRoute=load('https://coloradostreetbridgeproject.com/#changes',overview);
assert.equal(removedRoute.run('readRoute().view'),'overview','Old hash links must not render the removed page');
assert.equal(removedRoute.run('Object.hasOwn(sectionPaths,"changes")'),false);
assert.equal(removedRoute.run('typeof changesView'),'undefined');
assert.equal((who.match(/class="remark-card"/g)||[]).length,76);
assert.equal((read('meetings-and-documents/index.html').match(/class="directory-card"/g)||[]).length,38);
assert.equal((read('news-and-commentary/index.html').match(/class="directory-card news-card"/g)||[]).length,28);
for(const page of pages)assert(!/psn-2018-barriers|psn-2018-fence|psn-2020/i.test(read(page+'index.html')),page+': unreviewed news entry returned');
assert(read('timeline/index.html').includes('Public Safety Committee received and filed'));
assert(read('budget/index.html').includes('$2,874,000'));
const indexable=[...pages.filter(page=>page!=='search/'),'preserved-records/','preserved-records/tables.html'];
assert.equal(indexable.length,17);
assert.deepEqual([...read('sitemap.xml').matchAll(/<loc>([^<]+)<\/loc>/g)].map(m=>m[1]).sort(),indexable.map(name=>'https://coloradostreetbridgeproject.com/'+name).sort());
assert(read('sitemap.xml').includes('/preserved-records/tables.html'));
assert(read('robots.txt').includes('Sitemap: https://coloradostreetbridgeproject.com/sitemap.xml'));
// Check the editorial qualifiers and links preserved in the integrated guide.
const evidenceEditorial=read('evidence-and-limits/index.html');
const budgetEditorial=read('budget/index.html'),surveysEditorial=read('surveys/index.html');
for(const html of [overview,evidenceEditorial,read('assets/guide.js')]){
 assert(!/Planning and building it would take time|These figures alone can’t tell us|We can’t count missing years as zero|What remains unresolved|Unresolved questions|What caused each delay, and how long it lasted|Complete year-by-year death counts for recent years/i.test(html));
}
assert(evidenceEditorial.includes('The police table ends on June 13, 2021.'));
assert(evidenceEditorial.includes('The records reviewed give no counts for 2024 through 2026'));
assert(!/id="(?:surveys|funding|unresolved)"|id="evidence\/(?:surveys|funding|unresolved)"|survey-table|stat-pair|\$2,874,000/.test(evidenceEditorial));
assert(budgetEditorial.includes('$1,475,508')&&budgetEditorial.includes('December 31, 2027'));
assert(!budgetEditorial.includes('The $2,874,000 figure'));
for(const value of ['2,268','1,038','44.5%','678','57%','43%','survey-table'])assert(surveysEditorial.includes(value),'Survey results include '+value);
assert(!surveysEditorial.includes('$2,874,000')&&!budgetEditorial.includes('survey-table'));
assert(evidenceEditorial.includes('7 feet 6 inches above the highest foothold'));
assert(evidenceEditorial.includes('City FAQ, checked October 5, 2026'));
assert(budgetEditorial.includes('Source row checked September 13, 2026'));
assert(read('sources/index.html').includes('City project FAQ</a>, checked October 5, 2026'));
assert(read('sources/index.html').includes('Colorado Street Bridge project page</a>, checked October 5, 2026'));
const comparison=read('timeline/index.html').match(/<table[^>]+aria-labelledby="forecast-heading"[^>]*>([\s\S]*?)<\/table>/)[1];
const rows=[...comparison.matchAll(/<th [^>]*scope="row"[^>]*>([\s\S]*?)<\/th>\s*<td[^>]*>([\s\S]*?)<\/td>/g)];
assert.equal(rows.length,9,'Every schedule comparison must be available without scripts');
const schedulePairs=[
  ['August 2020','when checked on October 5, 2026'],
  ['May 2020','August 2021'],
  ['September 2023','November 15, 2023'],
  ['January 2024','July 17, 2024'],
  ['early 2025','June 2025'],
  ['December 2025','presentations for the following quarter'],
  ['March 2026','back one quarter'],
  ['June 2026','no new date'],
  ['June 30, 2028','December 31, 2027']
];
for(const [index,[plan,result]] of schedulePairs.entries()){
  assert(rows[index][1].includes(plan)&&rows[index][2].includes(result),plan+': keep each forecast paired with its outcome');
}
assert(read('meetings-and-documents/index.html').includes('Consideration of barrier design options'));
assert(!read('meetings-and-documents/index.html').includes('Recommendation of a barrier design option'));
assert(read('timeline/index.html').includes('printed p. 203 · PDF p. 207'));
assert(read('timeline/index.html').includes('CRPT-119hrpt686.pdf#page=207'));
for(const file of ['preserved-records/index.html','preserved-records/tables.html']){
  const html=read(file),nav=html.match(/<nav aria-label="Guide sections"[\s\S]*?<\/nav>/)[0];
  assert(!nav.includes('href="../sources/">Sources'));
  assert(!nav.includes('href="../search/"'));
  assert(!nav.includes('About'));
  checkFooter(html,file,'https://coloradostreetbridgeproject.com/');
  assert(html.includes('<p class="guide-search"><a href="../search/">Search this site</a></p>'));
  const links=(markup,base)=>[...markup.matchAll(/<a[^>]*href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/g)].map(([,href,label])=>[new URL(href,base).pathname,label.replace(/<svg[\s\S]*?<\/svg>/g,'').replace(/<[^>]*>/g,'')]);
  const mainNav=read('index.html').match(/<nav class="view-nav" aria-label="Guide sections">[\s\S]*?<\/nav>/)[0];
  assert.deepEqual(links(nav,'https://coloradostreetbridgeproject.com/preserved-records/'),links(mainNav,'https://coloradostreetbridgeproject.com/'),'Archive primary links must match the main guide in order, text, and destination');
  assert(html.includes('Site updated: December 12, 2026'));
}
// Previous chapter URLs stay reachable without indexing a second copy of the guide.
const retired=['','2017-2018','2018-2019','2021','2022','2023','2024','questions','2025-2026','forecasts','delays','where-that-leaves-pasadena','in-memory','sources','all'];
for(const chapter of retired){
  const route='paper/'+(chapter?chapter+'/':'');
  const stub=read(route+'index.html');
  assert(/name="robots" content="noindex/.test(stub),route+': redirect must stay out of search results');
  assert(!read('sitemap.xml').includes('/'+route));
  assert(!stub.includes('class="csb-book-image"'),route+': legacy pages must not reproduce the retired text');
  for(const base of ['https://coloradostreetbridgeproject.com/','https://example.org/ColoradoStreetBridge/']){
    const fallback=stub.match(/<a [^>]*href="([^"]+)"/)?.[1];
    assert(fallback,route+': readers without scripts need a fallback link');
    const url=new URL(fallback,base+route);
    assert(url.href.startsWith(base)&&!url.href.startsWith(base+'paper/'),route+': fallback must lead directly into the guide');
    const target=read(url.href.slice(base.length).split(/[?#]/)[0]+'index.html');
    if(url.hash)assert(target.includes('id="'+decodeURIComponent(url.hash.slice(1))+'"'),route+': fallback must reach an existing section');
  }
}
assert(!read('robots.txt').includes('Disallow: /paper/'));
const sitemapDates=require('../scripts/page-dates.json');
for(const entry of read('sitemap.xml').matchAll(/<url><loc>https:\/\/coloradostreetbridgeproject.com\/(.*?)<\/loc><lastmod>(.*?)<\/lastmod><\/url>/g)){
  assert.equal(entry[2],sitemapDates[entry[1]]);
  const file=entry[1].endsWith('.html')?entry[1]:entry[1]+'index.html';
  assert(!read(file).includes('content="noindex'));
  assert(read(file).includes('rel="canonical" href="https://coloradostreetbridgeproject.com/'+entry[1]+'"'));
}
assert.equal((read('sitemap.xml').match(/<lastmod>/g)||[]).length,indexable.length);
assert.deepEqual(Object.keys(sitemapDates).sort(),indexable.slice().sort());
assert.equal(sitemapDates['sources/'],'2026-12-11');
console.log(JSON.stringify({staticPages:pages.length,deploymentBases:2,checkedLinks,legacyRoutes:5,checks:'shared static content, relative assets and navigation, direct loads, alternatives, back/forward, modified clicks, full record counts, email, 988, canonical URLs, and sitemap passed'}));

for(const page of pages){
 const html=read(page+'index.html');
 assert(html.includes('property="og:title"'));
 assert(html.includes('property="og:image:alt"'));
 const body=html.match(/<main[^>]*>([\s\S]*?)<\/main>/)[1];
 const headings=[...body.matchAll(/<h([1-6])\b/g)].map(m=>+m[1]);
 assert(headings.every((h,i)=>!i||h<=headings[i-1]+1),page+': heading level jump');
}
assert.equal((read('alternatives-studied/index.html').match(/<img src="[^"]*assets\/illustrations\/[^"]+\.jpeg/g)||[]).length,4);
const alternatives=read('alternatives-studied/index.html');
for(const [key,title] of Object.entries({netting:'Horizontal netting',landscaping:'Trees &amp; landscaping',staffing:'Staffing &amp; patrols',technology:'Cameras &amp; technology'})){
 const detail=read('alternatives-studied/'+key+'/index.html');
 assert(detail.includes('<h1 id="view-heading">'+title+'</h1>'),key+': topic-specific heading');
 assert(!detail.includes('Compare the upright barrier designs'),key+': overview instructions must not appear on a detail page');
}
assert(alternatives.includes('Compare the upright barrier designs'));
assert(alternatives.includes('href="../alternatives-studied/#other-approaches"'));
assert(alternatives.includes('id="other-approaches" class="scroll-focus" tabindex="-1"'));
for(const base of ['https://coloradostreetbridgeproject.com/','https://example.org/ColoradoStreetBridge/']){
 const app=load(base+'alternatives-studied/#other-approaches',alternatives);
 assert.equal(app.run('readRoute().view'),'alternatives');
 assert.equal(app.run('readRoute().anchor'),'other-approaches');
 assert(app.nodes['other-approaches'].scrolled&&app.nodes['other-approaches'].focused,'Gallery shortcut must focus and scroll to the approaches');
}
const galleryRule=read('styles.css').match(/\.design-grid img\s*\{([^}]+)\}/)[1];
assert(/aspect-ratio:\s*auto/.test(galleryRule),'Use the original proportions of each image');
assert(/object-fit:\s*contain/.test(galleryRule),'Never crop design evidence');
assert(read('preserved-records/tables.html').includes('aria-label="Guide sections"'));
console.log('Audit static metadata, illustrations, and heading checks passed');

// Metadata must follow navigation, including search and browser history.
const metadataApp=load('https://coloradostreetbridgeproject.com/',overview);
function assertMetadata(app,description,title,canonical,robots='index, follow'){
 assert.equal(app.context.document.title,title);
 for(const selector of ['meta[name="description"]','meta[property="og:description"]','meta[name="twitter:description"]'])assert.equal(app.nodes[selector].attributes.content,description,selector);
 for(const selector of ['meta[property="og:title"]','meta[name="twitter:title"]'])assert.equal(app.nodes[selector].attributes.content,title,selector);
 assert.equal(app.nodes['link[rel="canonical"]'].attributes.href,canonical);
 assert.equal(app.nodes['meta[property="og:url"]'].attributes.content,canonical);
 assert.equal(app.nodes['meta[name="robots"]'].attributes.content,robots);
}
for(const [route,page] of [['alternatives/landscaping','alternatives-studied/landscaping/'],['evidence','evidence-and-limits/'],['surveys','surveys/'],['budget','budget/'],['history','bridge-history/'],['search','search/'],['sources','sources/'],['overview','']]){
 metadataApp.run('navigate('+JSON.stringify(route)+')');
 const html=read(page+'index.html');
 const decode=s=>s.replaceAll('&amp;','&').replaceAll('&#39;',"'").replaceAll('&quot;','"');
 const desc=decode(html.match(/name="description" content="([^"]+)"/)[1]);
 const title=decode(html.match(/<title>([^<]+)<\/title>/)[1]);
 assertMetadata(metadataApp,desc,title,'https://coloradostreetbridgeproject.com/'+page,page==='search/'?'noindex, follow':'index, follow');
}
metadataApp.context.location=new URL('https://coloradostreetbridgeproject.com/alternatives-studied/staffing/');metadataApp.events.popstate();
assertMetadata(metadataApp,'Compare the Colorado Street Bridge discussions of patrols, staffing costs, response time, and the limits of continuous coverage.','Staffing & patrols | Colorado Street Bridge Project Guide','https://coloradostreetbridgeproject.com/alternatives-studied/staffing/');
const nettingDescription='Follow Pasadena’s reviews of horizontal netting, engineering feasibility, and rescue access for the Colorado Street Bridge.';
assert.equal(metadataApp.run('formatDate("2026 Winter")'),'Winter 2026');
assert(read('news-and-commentary/index.html').includes('Winter 2026 · Sue Mossman commentary'));
assert(metadataApp.run('newsView("2026")').includes('id="wpra-2026"'),'Season label retains its year filter');
assert.equal(metadataApp.run('topics.staffing.steps.find(s=>s.date==="Aug 2021").refs'),'11');
const staffingStep=metadataApp.run('steps([topics.staffing.steps.find(s=>s.date==="Aug 2021")])');
assert(staffingStep.includes('clip_id=5742')&&!staffingStep.includes('clip_id=7033'),'August staffing retains only its own recording');
for(const topic of ['netting','landscaping','staffing','technology']){
 assert(read('alternatives-studied/'+topic+'/index.html').includes('<h2 class="note-heading">Findings and limits</h2>'),'Findings are a native heading for '+topic);
}
assert(read('timeline/index.html').includes('City project page · April 14, 2023 contract award'));
for(const date of ['August 18, 2021','November 15, 2023'])assert(read('timeline/index.html').includes('Meeting recording · '+date));
assert(read('evidence-and-limits/index.html').includes('href="../sources/#csb-source-30">Bloor Viaduct</a>'));
metadataApp.run('navigate("alternatives/netting")');
assertMetadata(metadataApp,nettingDescription,'Horizontal netting | Colorado Street Bridge Project Guide','https://coloradostreetbridgeproject.com/alternatives-studied/netting/');
for(const attribute of ['name="description"','property="og:description"','name="twitter:description"']){
 assert(read('alternatives-studied/netting/index.html').includes('<meta '+attribute+' content="'+nettingDescription+'">'),'Static netting metadata matches the page’s coverage');
}
assert.equal((alternatives.match(/class="approach-card"/g)||[]).length,4);
assert(!alternatives.includes('aria-current="page">Horizontal netting'),'Overview must not silently select one alternative');
assert.equal((who.match(/class="earlier-work"/g)||[]).length,60,'Keep the selected background passages in accessible disclosures');
assert(who.includes('Earlier landscaping findings did not evaluate this exact layered configuration.'),'Retain the scope of the earlier netting review');
assert(who.includes('Hampton had proposed continuous staffing, and Gordo had suggested a host or guide model.'),'Use staffing background for Kennedy’s staffing entry');
assert(!about.includes('Sources and checks</h2>'));
assert(who.includes('Jump to a date'));
assert(!who.includes('for this website update'),'Routine update history belongs in the internal handoff');
assert(!who.includes('No new listening'));
for(const page of pages)assert(!/#page=\d+#page=/.test(read(page+'index.html')),'Duplicate PDF fragment on '+page);
const filtered=metadataApp.run('speakerView("jones","staffing","2024")');
assert(filtered.includes('Clear filters'));assert(filtered.includes('data-route="speakers"'));
const directory=read('meetings-and-documents/index.html');
assert(directory.indexOf('id="meeting-year"')<directory.indexOf('id="source-folder"'));
assert(metadataApp.run('meetingsView("2024","newest")').includes('Reset filters'));
console.log('Route metadata, excerpt preservation, meeting navigation, and disclosure checks passed');

const recordsPage=read("preserved-records/index.html");
assert(recordsPage.includes("<h1>Preserved City records</h1>"));
assert(read("sitemap.xml").includes("https://coloradostreetbridgeproject.com/preserved-records/</loc>"));
for(const item of JSON.parse(read("preserved-records/city-records-manifest.json")))assert(recordsPage.includes(`href="${item.file}"`),item.file+": missing index link");
for(const page of [...pages.map(p=>p+"index.html"),"preserved-records/index.html"])assert(!/dropbox\.com|In that folder, select/.test(read(page)),page+": obsolete Dropbox destination");

// Evidence shortcuts have real static destinations and retain the older routes.
const evidencePage=read('evidence-and-limits/index.html');
const evidenceIds=['local-counts','research','design-criteria'];
assert(!/Using the sources|How to use the sources|data-evidence-id="7"/.test(evidencePage));
for(const base of ['https://coloradostreetbridgeproject.com/','https://example.org/ColoradoStreetBridge/']){
 for(const id of evidenceIds){
  assert(evidencePage.includes('id="'+id+'"'),'Missing native section '+id);
  assert(evidencePage.includes('id="evidence/'+id+'" class="route-anchor"'),'Missing legacy native target '+id);
  const app=load(base+'evidence-and-limits/',evidencePage);
  assert.equal(app.run('routeHref("evidence/'+id+'")'),new URL('evidence-and-limits/#'+id,base).pathname+'#'+id);
  app.run('navigate("evidence/'+id+'")');
  assert(app.nodes[id].focused&&app.nodes[id].scrolled,'Native shortcut must focus its section: '+id);
  const legacy=load(base+'evidence-and-limits/#evidence/'+id,evidencePage);
  legacy.run('render(true)');
  assert(legacy.nodes[id].focused&&legacy.nodes[id].scrolled,'Older shortcut must focus its section: '+id);
 }
}
assert(!/\.route-anchor\s*\{[^}]*(?:display:\s*none|visibility:\s*hidden)/.test(read('styles.css')));
// The metadata describes the whole collection, independently of active filters.
metadataApp.run('speakerDirectory.wilson.remarks.push({...speakerDirectory.wilson.remarks[0],id:"count-only-test"})');
assert(metadataApp.run('pageMetadata({view:"speakers",arg:"jones"}).description').startsWith('Read 77 selected entries'));
metadataApp.run('speakerDirectory.wilson.remarks.pop()');
assert(metadataApp.run('pageMetadata({view:"speakers",arg:"jones"}).description').startsWith('Read 76 selected entries'));
const chronology=read('timeline/index.html');
assert(!/who-decides|Who decides what\?/.test(chronology),'The decision process belongs on Overview');
assert(!/assets\/paper\/image-01\.webp|Figure 1 credit|The bridge after its 1993 restoration/.test(chronology),'Omit the restored bridge photo and caption from Timeline');
const chronologyStart=chronology.indexOf('id="chronology"');
assert(chronology.indexOf('id="early-safety"')<chronology.indexOf('id="timeline/1930s"'));
assert(chronology.indexOf('id="timeline/1993"')<chronologyStart&&chronologyStart<chronology.indexOf('id="timeline/0"'));
assert(read('index.html').includes('data-route="timeline/0">The 2017 fence</a>'),'Distinguish the temporary fence from the 1937 fence');
const bridgeHistoryPage=read('bridge-history/index.html');
assert(bridgeHistoryPage.includes('<h1 id="view-heading">Before the barrier project</h1>'));
for(const id of ['bridge-history','earlier-fences','seating-alcoves']){
 assert(bridgeHistoryPage.includes('id="'+id+'"')&&!chronology.includes('id="'+id+'"'),'History belongs on its own page · '+id);
}
for(const entry of chronology.matchAll(/<article class="timeline-item"[^>]*>([\s\S]*?)<\/article>/g)){
 assert(entry[1].includes('<h3>'),'Chronology entries belong beneath the chronology H2');
 assert(!entry[1].includes('<h2>'));
}
const stableTimelineIds=['1930s','1937','by-1956','1988-plan','1993','0','1','2','3','2020-02-03','4','5','6','2023-12-05','7','8','2026-11-10-finance','9'];
assert.deepEqual(JSON.parse(metadataApp.run('JSON.stringify(timeline.map(t=>t.id))')),stableTimelineIds);
for(const id of stableTimelineIds)assert(chronology.includes('id="timeline/'+id+'"'),'Native timeline destination '+id);
for(const card of alternatives.matchAll(/<article class="approach-card">([\s\S]*?)<\/article>/g))assert(card[1].includes('<h3>'));
for(const record of directory.matchAll(/<article class="directory-card"[^>]*>([\s\S]*?)<\/article>/g))assert(/<h2><time class="meeting-heading-date" datetime="\d{4}-\d{2}-\d{2}">/.test(record[1]),'Meeting heading must include its date');
for(const list of directory.matchAll(/<ul class="directory-links">([\s\S]*?)<\/ul>/g))for(const anchor of list[1].matchAll(/<a\b[^>]*>([\s\S]*?)<\/a>/g))assert(!anchor[1].includes('<small'),'Link notes must sit outside the anchor');
for(const [,id] of directory.matchAll(/aria-describedby="([^"]+-link-note-\d+)"/g))assert(directory.includes('<small id="'+id+'">'),'Each link note must stay programmatically associated');
assert(read('preserved-records/tables.html').includes('Prepared September 13, 2026'));
assert(read('preserved-records/tables.html').includes('Added September 15, 2026'));
for(const route of pages){
  const html=read(route+'index.html');
  assert(html.includes('Site updated: December 12, 2026'));
  assert(!html.includes('Page revised:'));
}
const collectionHtml=read('who-said-what/index.html');
const collectionDescription='Read 76 selected entries about the Colorado Street Bridge project, with earlier work, responses, source notes, and recording timestamps.';
for(const attribute of ['name="description"','property="og:description"','name="twitter:description"'])assert(collectionHtml.includes('<meta '+attribute+' content="'+collectionDescription+'">'),'Keep all three collection descriptions synchronized');
assert.equal(sitemapDates['who-said-what/'],'2026-12-11');
assert.equal(sitemapDates['news-and-commentary/'],'2026-12-11');
console.log('Section targets, native fallbacks, dynamic counts, heading relationships, and link-note checks passed');

assert(directory.includes('aria-describedby="meeting-2023-02-22-link-note-0"'));
assert(directory.includes("Availability checked October 1, 2026. Zoom displayed “This recording does not exist.” No replacement recording was verified."));
assert(directory.includes("April 23 Council report (through April 18 Public Safety Committee) · PDF"));


// Approved October 11 cleanup: ordinary links work in static HTML, while
// filtered routes retain the existing application URLs.
for(const page of pages){
  const html=read(page+'index.html');
  for(const [,raw] of html.matchAll(/href="([^"]+)"/g)){
    const url=new URL(raw.replaceAll('&amp;','&'),'https://coloradostreetbridgeproject.com/'+page);
    if(url.origin!=='https://coloradostreetbridgeproject.com'||!url.hash||url.hash.includes('?'))continue;
    const file=url.pathname.endsWith('/')?url.pathname.slice(1)+'index.html':url.pathname.slice(1);
    if(!file.endsWith('.html'))continue;
    assert(read(file).includes('id="'+decodeURIComponent(url.hash.slice(1))+'"'),page+': missing native target '+raw);
  }
}
const keyboard=load('https://coloradostreetbridgeproject.com/',overview);
for(const [from,key,to,id] of [['history','ArrowRight','overview','tab-overview'],['overview','ArrowLeft','history','tab-history'],['overview','End','history','tab-history'],['evidence','ArrowRight','surveys','tab-surveys'],['surveys','ArrowDown','budget','tab-budget'],['budget','ArrowRight','speakers','tab-speakers']]){
 const selected=keyboard.nodes[id];selected.focused=false;selected.scrolled=false;
 keyboard.events['.view-nav keydown']({key,preventDefault:noop,target:{closest:()=>({dataset:{view:from}})}});
 assert.equal(keyboard.run('readRoute().view'),to);
 assert(selected.focused&&selected.scrolled&&selected.attributes['aria-current']==='page',key+' from '+from+' reveals '+to);
}
keyboard.nodes.content.focused=false;
let refocusedNavigation=false;
keyboard.events.click({button:0,preventDefault:noop,target:{closest:selector=>selector==='[data-view]'?{dataset:{view:'news'},focus(){refocusedNavigation=true;}}:null}});
assert(keyboard.nodes.content.focused&&!refocusedNavigation,'Activating section navigation must leave focus in the new reading area');
assert(overview.includes('href="./evidence-and-limits/#research" data-route="evidence/research"'));
assert(read('who-said-what/index.html').match(/id="tornek-consensus"[\s\S]*?class="remark-kind">Working-transcript excerpt<\/p>/));
assert(!read('news-and-commentary/index.html').includes('Read at the publisher'));
console.log('Native section targets, reading-area focus, transcript label, and direct call/text actions passed');
for(const page of [...pages.map(p=>p+'index.html'),'preserved-records/index.html','preserved-records/tables.html']){
  const html=read(page);
  assert(html.includes('property="og:image" content="https://coloradostreetbridgeproject.com/bridge.jpeg"'),page+': use the larger original for sharing');
  assert(html.includes('property="og:image:width" content="969"'));
  assert(html.includes('property="og:image:height" content="390"'));
}
