'use strict';
// Dependency-free build. Source records remain readable and unchanged.
const fs=require('fs'),path=require('path'),vm=require('vm'),crypto=require('crypto'),zlib=require('zlib');
const {secureHtml}=require('./security.cjs');
const root=path.resolve(__dirname,'..');
const read=name=>fs.readFileSync(path.join(root,name),'utf8');
const hash=text=>crypto.createHash('sha256').update(text).digest('hex').slice(0,12);
const {guideData,writeRedirects}=require('./guide-data.cjs');
const guideScript="'use strict';\n// Generated from guide/*.json.\nconst GuideData="+JSON.stringify(guideData)+";\n";
fs.writeFileSync(path.join(root,'guide/data.js'),guideScript);
const data=vm.createContext({});
for(const name of ['speakers.js','other-speakers.js','resources.js'])vm.runInContext(read(name),data,{filename:name});
const declarations=['speakerTopics','speakers','otherSpeakers','resourceUrls','meetingRecords','newsRecords'];
const compact=declarations.map(name=>'const '+name+'='+vm.runInContext('JSON.stringify('+name+')',data)+';').join('\n');
const script=read('search.js')+'\n'+guideScript+'\n'+compact+'\nconst speakerDirectory={...speakers,...otherSpeakers};\n'+read('app.js')+'\n'+read('print.js');

// Every static page and the interactive guide share the same view renderer.
const noop=()=>{};
const node=()=>({innerHTML:'',value:'',dataset:{view:'overview'},setAttribute:noop,addEventListener:noop,querySelector:()=>null,querySelectorAll:()=>[],focus:noop,scrollIntoView:noop});
const ctx=vm.createContext({document:{getElementById:node,querySelector:node,querySelectorAll:()=>[],addEventListener:noop},location:{hash:'',pathname:'/',href:'https://coloradostreetbridgeproject.com/'},history:{pushState:noop},URL,URLSearchParams,addEventListener:noop});
vm.runInContext(script,ctx,{filename:'guide.js'});
const get=expression=>vm.runInContext(expression,ctx);
const dedication=get("esc(GuideData.groups.find(group=>group.slot==='dedication').entries[0].text)");
const sections=JSON.parse(get('JSON.stringify(sectionPaths)'));
const labels=JSON.parse(get('JSON.stringify(sectionLabels)'));
const topicNames=JSON.parse(get('JSON.stringify(Object.fromEntries(Object.entries(topics).map(([key,t])=>[key,t.name])))'));
const pages=Object.entries(sections).map(([view,slug])=>({view,path:slug?slug+'/':'',title:labels[view]}));
for(const [arg,title] of Object.entries(topicNames))pages.push({view:'alternatives',arg,path:sections.alternatives+'/'+arg+'/',title});
const output=[];
for(const page of pages){
  const prefix=page.path?'../'.repeat(page.path.split('/').filter(Boolean).length):'./';
  let markup=get('viewMarkup('+JSON.stringify(page)+')').replace(/<h([12])>/,'<h$1 id="view-heading">');
  // Static links are relative to the deployment root, including GitHub project paths.
  markup=markup.replace(/(href|src)="\/(?!\/)([^"]*)"/g,(_,attr,value)=>attr+'="'+prefix+value+'"');
  const meta=JSON.parse(get('JSON.stringify(pageMetadata('+JSON.stringify(page)+'))'));
  const values={CONTACT:get('contactView()'),DEDICATION:dedication,ROOT:prefix,TITLE:get('esc('+JSON.stringify(meta.title)+')'),DESCRIPTION:get('esc('+JSON.stringify(meta.description)+')'),CANONICAL:meta.canonical,ROBOTS:meta.robots,SECTION_LABEL:get('esc('+JSON.stringify(labels[page.view])+')'),STYLE_VERSION:hash(read('styles.css')),THEME_VERSION:hash(read('theme.js')),SCRIPT_VERSION:hash(script),CONTENT:markup,BASELINE_DATE:get('formatDate(reviewDates.baseline)'),SITE_UPDATE_DATE:get('formatDate(reviewDates.siteUpdated)')};
  for(const [view,slug] of Object.entries(sections)){values['LINK_'+view.toUpperCase()]=prefix+(slug?slug+'/':'');values['CURRENT_'+view.toUpperCase()]=view===page.view?'page':'false';}
  const html=secureHtml(read('index.template.html').replace(/__([A-Z_]+)__/g,(match,key)=>values[key]??match));
  if(/__[A-Z_]+__/.test(html))throw new Error('Unresolved build placeholder: '+page.path);
  const target=path.join(root,page.path,'index.html');fs.mkdirSync(path.dirname(target),{recursive:true});fs.writeFileSync(target,html);
  output.push({path:page.path,html});
}
fs.mkdirSync(path.join(root,'assets'),{recursive:true});
fs.writeFileSync(path.join(root,'assets/guide.js'),script);
const errorValues={DEDICATION:dedication,THEME_VERSION:hash(read('theme.js')),STYLE_VERSION:hash(read('styles.css'))};
fs.writeFileSync(path.join(root,'404.html'),secureHtml(read('404.template.html').replace(/__([A-Z_]+)__/g,(_,key)=>errorValues[key])));
const tables=read('preserved-records/tables.html').replace(/href="tables\.css(?:\?v=[^"]+)?"/,'href="tables.css?v='+hash(read('preserved-records/tables.css'))+'"').replace(/src="\.\.\/print\.js(?:\?v=[^"]+)?"/,'src="../print.js?v='+hash(read('print.js'))+'"');
fs.writeFileSync(path.join(root,'preserved-records/tables.html'),secureHtml(tables));
fs.writeFileSync(path.join(root,'preserved-records/index.html'),secureHtml(read('preserved-records/index.html').replace(/href="tables\.css(?:\?v=[^"]+)?"/,'href="tables.css?v='+hash(read('preserved-records/tables.css'))+'"')));
for(const file of ['preserved-records/index.html','preserved-records/tables.html']){
  const html=read(file)
    .replace(/(<p id="in-memory"><strong>In memory<\/strong><br>)[^<]*/,(_,label)=>label+dedication)
    .replace(/src="\.\.\/theme\.js(?:\?v=[^"]+)?"/,'src="../theme.js?v='+hash(read('theme.js'))+'"')
    .replace(/src="records-menu\.js(?:\?v=[^"]+)?"/,'src="records-menu.js?v='+hash(read('preserved-records/records-menu.js'))+'"');
  fs.writeFileSync(path.join(root,file),html.replace(/<p data-site-updated>[^<]*<\/p>/,'<p data-site-updated>Site updated: '+get('formatDate(reviewDates.siteUpdated)')+'</p>'));
}
writeRedirects();
const sitemapPages=[...pages.filter(p=>p.view!=='search'),{path:'preserved-records/'},{path:'preserved-records/tables.html'}];
// Maintained dates of substantive page/content/link changes, not build times.
// Initial historical dates were checked against first-parent page-content diffs.
// Update the affected route when its content changes. Asset hashes and shared
// edition/footer timestamps alone do not advance a page's date.
const pageDates=require('./page-dates.json');
if(Object.keys(pageDates).length!==sitemapPages.length)throw new Error('Sitemap date inventory differs from indexable routes');
const sitemapEntries=sitemapPages.map(p=>{
  const date=pageDates[p.path];
  if(!/^\d{4}-\d{2}-\d{2}$/.test(date||'')||!Number.isFinite(Date.parse(date))||new Date(date).toISOString().slice(0,10)!==date)throw new Error('Missing or invalid sitemap date: '+p.path);
  return '  <url><loc>https://coloradostreetbridgeproject.com/'+p.path+'</loc><lastmod>'+date+'</lastmod></url>';
});
fs.writeFileSync(path.join(root,'sitemap.xml'),'<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+sitemapEntries.join('\n')+'\n</urlset>\n');
const html=output.find(p=>p.path==='').html;
const currentText=[html,read('styles.css'),read('theme.js'),script];
const report={initialRequests:5,initialUncompressedBytes:currentText.reduce((n,s)=>n+Buffer.byteLength(s),0)+fs.statSync(path.join(root,'bridge-preview.webp')).size,gzipTextBytes:currentText.reduce((n,s)=>n+zlib.gzipSync(s).length,0),largerImageClickOnly:true};
console.log(JSON.stringify({...report,staticPages:output.length}));
