'use strict';
const fs=require('fs'),path=require('path'),vm=require('vm'),assert=require('assert');
const root=path.resolve(__dirname,'..'),read=file=>fs.readFileSync(path.join(root,file),'utf8');
const key='csb-reading-theme';
function themeContext(saved,blocked=false,systemLight=false){
  const events={},storage=new Map([[key,saved]]),buttons=[{compact:true},{}],meta={};
  for(const button of buttons){button.hidden=true;button.removeAttribute=k=>delete button.attrs[k];button.attrs={};button.setAttribute=(k,v)=>button.attrs[k]=v;button.addEventListener=(event,fn)=>button[event]=fn;}
  for(const button of buttons){
    button.label={};
    button.hasAttribute=name=>name==='data-compact'&&button.compact;
    button.querySelector=selector=>selector==='span'?button.label:selector==='svg path'?{setAttribute:(_,path)=>button.icon=path}:null;
  }
  const document={documentElement:{dataset:{}},querySelector:()=>({setAttribute:(k,v)=>meta[k]=v}),querySelectorAll:()=>buttons,addEventListener:(event,fn)=>events[event]=fn};
  const media={matches:systemLight,addEventListener:(event,fn)=>events['system-'+event]=fn};
  const context={document,matchMedia:()=>media,localStorage:{getItem:k=>{if(blocked)throw Error('Storage denied');return storage.get(k);},setItem:(k,v)=>{if(blocked)throw Error('Storage denied');storage.set(k,v);}},addEventListener:(event,fn)=>events[event]=fn};
  vm.runInNewContext(read('theme.js'),context);return{document,buttons,events,storage,meta,media};
}
for(const initial of [undefined,'dark','light','untrusted-value']){
  const app=themeContext(initial);assert.equal(app.document.documentElement.dataset.theme,initial==='light'?'light':'dark');
  app.events.DOMContentLoaded();assert(app.buttons.every(b=>!b.hidden));
  const before=app.buttons[0].icon;app.buttons[0].click();
  const expected=initial==='light'?'dark':'light';
  assert.equal(app.storage.get(key),expected);
  const [mobile,sidebar]=app.buttons;
  const action=expected==='light'?'Use dark mode':'Use light mode';
  assert.equal(mobile.label.textContent,expected==='light'?'Dark':'Light');
  assert.equal(mobile.attrs['aria-label'],action);
  assert.equal(sidebar.label.textContent,action);
  assert(mobile.icon&&mobile.icon===sidebar.icon&&mobile.icon!==before,'Both icons change with the action');
  assert(app.buttons.every(b=>!('aria-pressed' in b.attrs)));
  assert.equal(app.meta.content,expected==='light'?'#f7f8fa':'#0c1420');
  assert.equal(themeContext(app.storage.get(key)).document.documentElement.dataset.theme,expected,'Choice survives a new document');
  app.events.storage({key,newValue:'light'});assert.equal(app.document.documentElement.dataset.theme,'light');
  app.events.storage({key:null,newValue:null});assert.equal(app.document.documentElement.dataset.theme,'dark');
}
const blocked=themeContext(undefined,true);blocked.events.DOMContentLoaded();blocked.buttons[1].click();assert.equal(blocked.document.documentElement.dataset.theme,'light','Blocked storage must not prevent switching');
for(const saved of [undefined,'untrusted-value','light','dark']){
 const app=themeContext(saved,false,true);assert.equal(app.document.documentElement.dataset.theme,saved==='dark'?'dark':'light','Saved choice overrides system light');
 app.events.DOMContentLoaded();app.media.matches=false;app.events['system-change']();
 assert.equal(app.document.documentElement.dataset.theme,saved==='light'?'light':'dark','System changes only govern an unsaved preference');
 app.buttons[0].click();const choice=app.document.documentElement.dataset.theme;app.media.matches=true;app.events['system-change']();assert.equal(app.document.documentElement.dataset.theme,choice);
 app.events.storage({key:null,newValue:null});assert.equal(app.document.documentElement.dataset.theme,'light','Cleared preference returns to system');
}
assert.equal(themeContext(undefined,true,true).document.documentElement.dataset.theme,'light','System works with blocked storage');

const css=read('styles.css');
const tokens=block=>Object.fromEntries([...block.matchAll(/--([a-z-]+):\s*(#[0-9a-f]{6})/g)].map(m=>[m[1],m[2]]));
const dark=tokens(css.match(/:root\s*\{([^}]+)\}/)[1]);
const light={...dark,...tokens(css.match(/:root\[data-theme="light"\]\s*\{([^}]+)\}/)[1])};
function luminance(hex){const c=hex.slice(1).match(/../g).map(v=>parseInt(v,16)/255).map(v=>v<=0.04045?v/12.92:((v+0.055)/1.055)**2.4);return c[0]*.2126+c[1]*.7152+c[2]*.0722;}
function contrast(a,b){const x=luminance(a),y=luminance(b);return(Math.max(x,y)+.05)/(Math.min(x,y)+.05);}
let minimum=99,checks=0;
for(const [theme,palette] of [['dark',dark],['light',light]]){
  for(const background of ['bg','surface'])assert(contrast(palette['input-border'],palette[background])>=3,theme+': search field boundary');
  for(const ink of ['ink','muted','dim','link','accent'])for(const bg of ['bg','surface','raised','sidebar','accent-wash','action-surface']){
    const ratio=contrast(palette[ink],palette[bg]);assert(ratio>=4.5,theme+' '+ink+' on '+bg+': '+ratio);minimum=Math.min(minimum,ratio);checks++;
  }
  for(const [ink,bg] of [['button-ink','accent'],['button-ink','button-hover'],['mark-ink','mark-bg']]){
    const ratio=contrast(palette[ink],palette[bg]);assert(ratio>=4.5,theme+' '+ink+' on '+bg);minimum=Math.min(minimum,ratio);checks++;
  }
}
const template=read('index.template.html');
assert.equal((template.match(/data-theme-toggle hidden/g)||[]).length,2);
const topbar=template.match(/<header class="topbar">([\s\S]*?)<\/header>/)[1];
const sidebar=template.match(/<aside class="site-sidebar"([\s\S]*?)<\/aside>/)[1];
assert(topbar.includes('data-theme-toggle')&&topbar.includes('<span>Light</span>'),'Phone readers can switch themes without opening Menu');
assert(sidebar.includes('data-theme-toggle')&&sidebar.indexOf('data-theme-toggle')<sidebar.indexOf('id="search-form"'),'Desktop theme switch is above search');
assert(sidebar.includes('<span>Use light mode</span>'));
assert(template.indexOf('theme.js')<template.indexOf('styles.css'),'Saved preference applies before stylesheet paint');
for(const file of ['preserved-records/index.html','preserved-records/tables.html','sources/index.html']){
  const page=read(file);
  assert(page.includes('../theme.js'),file+': apply the shared reading preference');
  assert(page.includes('data-theme-toggle'),file+': readers can switch themes');
}
const sources=read('sources/index.html');
assert(sources.indexOf('theme.js')<sources.indexOf('styles.css'),'Apply the saved reading theme before painting Sources');
assert(sources.includes('class="skip" href="#content"'),'Readers can skip directly to the source list');
for(const file of ['2017-07-19_Public_Safety_Committee_Minutes.pdf','2018-04-18_Public_Safety_Committee_Minutes.pdf','2019-04-17_Public_Safety_Committee_Minutes.pdf','2019-05-15_Public_Safety_Committee_Minutes.pdf','2020-02-03_Public_Safety_Committee_Minutes.pdf','2020-02-03_Public_Safety_Committee_Agenda_Packet.pdf'])assert(read('meetings-and-documents/index.html').includes(file));
assert(read('news-and-commentary/index.html').includes('an interview with Didi Hirsch’s Kita Curry'));
assert(read('index.html').includes('I’m Christopher Clark, a longtime Pasadena resident and registered nurse'));
assert(!read('index.html').includes('Certified Crisis Specialist'));
assert(!read('index.html').includes('suicidology.org'));
assert(read('index.html').includes('Around 2021, I began following Pasadena’s plans for a permanent suicide prevention barrier on the Colorado Street Bridge. As I watched public meetings, I heard the same questions and concerns come up again. I researched the project and created this guide to make its progress easier to follow.'));
console.log(JSON.stringify({themeTests:'pre-paint preference, toggle, persistence, storage failure, cross-tab reset',contrastPairs:checks,minimumTextContrast:Number(minimum.toFixed(2)),recordLocators:6,limitations:'Token contrast and source checks are not physical-device or screen-reader tests.'}));
