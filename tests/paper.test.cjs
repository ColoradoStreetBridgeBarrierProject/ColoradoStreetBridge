'use strict';
const fs = require('node:fs'), path = require('node:path'), vm = require('node:vm'), assert = require('node:assert/strict');
const root = path.resolve(__dirname, '..');
const read = file => fs.readFileSync(path.join(root, file), 'utf8');
const paper = JSON.parse(read('paper/content.json'));
const routes = paper.sections.map(s => 'paper/' + (s.slug ? s.slug + '/' : ''));
const files = [...routes, 'paper/all/', 'paper/sources/'].map(route => route + 'index.html');
const rendered = new Map(files.map(file => [file, read(file)]));
const descriptions = JSON.parse(read('scripts/paper-descriptions.json'));
assert.deepEqual(Object.keys(descriptions).sort(), [...routes, 'paper/sources/'].sort(), 'Every chapter and Sources has a maintained description');
assert.equal(new Set(Object.values(descriptions)).size, routes.length + 1, 'Paper descriptions are page-specific');
const escapeDescription = text => text.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
for (const [route, description] of Object.entries(descriptions)) {
  assert(description.trim(), route + ': nonempty description');
  assert(!description.includes(' · The fence everyone can see, an analytical history'), route + ': no title-template description');
  for (const attribute of ['name="description"', 'property="og:description"', 'name="twitter:description"']) {
    assert(rendered.get(route + 'index.html').includes('<meta ' + attribute + ' content="' + escapeDescription(description) + '">'), route + ': synchronized ' + attribute);
  }
}
const ids = html => [...html.matchAll(/\bid="([^"]+)"/g)].map(m => m[1]);
const decode = text => text.replaceAll('&amp;', '&');
assert.equal(routes.length, 13);
assert.equal((rendered.get('paper/sources/index.html').match(/class="csb-source"/g) || []).length, 51);
for(const text of ['I checked these passages and timestamps against the official recording','I checked Markarian’s wording against the official recording']){
 assert(paper.sources.includes(text));
 assert(rendered.get('paper/sources/index.html').includes(text));
}
assert(!/Manually checked (?:these passages|Markarian’s wording)/.test(paper.sources));
assert.equal((paper.sources.match(/data-docx-paragraph=/g) || []).length,
  (rendered.get('paper/sources/index.html').match(/data-docx-paragraph=/g) || []).length);
let citations = 0, checked = 0, images = 0;
for (const [file, html] of rendered) {
  assert.equal(new Set(ids(html)).size, ids(html).length, file + ': duplicate IDs');
  assert.equal((html.match(/<h1\b/g) || []).length, 1, file + ': one page heading');
  assert(!/\bhidden(?:="")?[^>]*data-csb-chapter|data-csb-chapter|guide\.js/.test(html), file + ': no embedded chapter switching');
  assert(!/sandbox:|\/workspace\/|libfile_|file_000000|data:image|private preview/.test(html), file + ': no internal references');
  assert(html.includes('href="tel:988"'));
  assert(html.includes('href="sms:988"'));
  assert(!/Reading edition ·|Main research cutoff|Later checks and additions are dated where they appear/i.test(html));
  assert(html.includes('not an official City website'));
  assert(html.includes('property="og:site_name"'));
  assert(html.includes('name="twitter:card"'));
  for (const [,id,href] of html.matchAll(/<a class="csb-cite" id="([^"]+)" href="([^"]+)"/g)) {
    assert(!href.includes('?'), 'Citations use stable source fragments without query state');
    const source = href.match(/#csb-source-(\d+)$/)[1];
    const entry = rendered.get('paper/sources/index.html').split('<div id="csb-source-'+source+'"')[1].split('</div>')[0];
    assert(entry.includes('../../' + file.replace('index.html', '') + '#' + id), 'Each source retains the exact citing passage');
    if (file === 'paper/all/index.html') {
      assert.equal(href, '#csb-source-' + source, 'Continuous citations stay on the same page');
      const localEntry = html.split('<div id="csb-source-'+source+'"')[1].split('</div>')[0];
      assert(localEntry.includes('href="#' + id + '" data-citation-return'), 'Every continuous citation has an ordinary same-page return');
    }
  }
  const contents = html.match(/<nav aria-label="Paper contents">([\s\S]*?)<\/nav>/)[1];
  assert.equal((contents.match(/<li>/g)||[]).length,13,'Sources is separate from the 13 numbered sections');
  assert(contents.indexOf('contents-sources')>contents.indexOf('</ol>'));
  for (const base of ['https://coloradostreetbridgeproject.com/', 'https://example.org/ColoradoStreetBridge/']) {
    for (const [, attribute, encoded] of html.matchAll(/\b(href|src)="([^"]+)"/g)) {
      const value = decode(encoded);
      if (/^(?:https?:|mailto:|tel:|sms:|data:)/.test(value)) continue;
      const url = new URL(value, base + file.replace('index.html', ''));
      assert(url.pathname.startsWith(new URL(base).pathname), 'Escaped deployment base: ' + value);
      let target = url.pathname.slice(new URL(base).pathname.length);
      if (target.endsWith('/')) target += 'index.html';
      assert(fs.existsSync(path.join(root, target)), file + ': missing ' + value);
      if (url.hash && target.endsWith('.html')) assert(ids(read(target)).includes(decodeURIComponent(url.hash.slice(1))), file + ': missing target ' + value);
      checked++;
    }
  }
  citations += (html.match(/class="csb-cite"/g) || []).length;
  images += (html.match(/class="csb-book-image"/g) || []).length;
}
for (const [index, route] of routes.entries()) {
  const html = rendered.get(route + 'index.html');
  assert(html.includes('Section ' + (index + 1) + ' of 13'));
  assert.equal((html.match(/aria-current="page"/g) || []).length, 1);
  for (const rel of ['prev', 'next']) {
    const href = html.match(new RegExp('rel="' + rel + '" href="([^"]+)"'));
    if (!href) { assert.equal(rel, 'prev'); assert.equal(index, 0); continue; }
    const expected = rel === 'prev' ? routes[index - 1] : routes[index + 1] || 'paper/sources/';
    const actual = new URL(href[1], 'https://example.org/' + route);
    assert.equal(actual.pathname, '/' + expected);
    assert.equal(actual.hash, '#paper-top', 'Page navigation must go to the beginning');
  }
  assert(read('sitemap.xml').includes('/' + route + '</loc>'));
}
assert.equal(images, 20,'The same ten images appear in both reading formats');
for (const number of [14,16,18]) {
  assert(rendered.get('paper/delays/index.html').includes('id="citation-delays-returned-'+number+'" href="../../paper/sources/#csb-source-'+number+'"'), 'Returned-work summary cites Source '+number);
}
const continuous=rendered.get('paper/all/index.html');
assert.equal((continuous.match(/class="csb-cite"/g)||[]).length,citations/2,'Every chapter citation appears in the continuous edition');
assert.equal((continuous.match(/class="continuous-section"/g)||[]).length,13);
assert.equal((continuous.match(/class="csb-source"/g)||[]).length,51,'All notes are included in the continuous edition');
assert(continuous.indexOf('id="sources"') > continuous.indexOf('id="section-in-memory"'),'Notes follow the complete paper');
assert(continuous.includes('class="contents-sources" href="#sources"'),'Contents goes to the notes on this page');
const stripReturns = html => html.replace(/<a class="return-to-passage"[^>]*>[\s\S]*?<\/a>/g,'').replace(/<details class="source-passages">[\s\S]*?<\/details>/g,'');
const localSources = continuous.split('<div class="paper-sources" id="sources"><h2>Sources</h2>')[1].split('</main>')[0];
assert.equal(stripReturns(localSources).trim(),paper.sources+'</div>','Every source note and illustration credit is reproduced without a prose change');
for (const [,href] of localSources.matchAll(/href="([^"]+)" data-citation-return/g)) assert(href.startsWith('#all-'),'Continuous note returns stay in the continuous edition');
for (const [,entry] of continuous.matchAll(/<div id="csb-source-\d+" class="csb-source">([\s\S]*?)<\/div>/g)) {
  assert(entry.indexOf('data-return-to-passage') < entry.indexOf('<p'),'The exact return appears above the note');
}
assert(continuous.includes('By Christopher Clark'));
assert(continuous.includes('About '+require('../scripts/paper-data.cjs').readingMinutes+' minutes, excluding Sources'));
assert(rendered.get('paper/index.html').includes('href="../paper/all/#paper-top">Read on one page'),'Opening the continuous edition starts at its title');
assert(continuous.includes('href="#paper-top"><span>↑ Beginning</span>'),'Continuous beginning link stays in the continuous edition');

for(const section of paper.sections){
 const key=section.slug||'opening';assert(continuous.includes('id="section-'+key+'"'));
 for(const [,id] of section.html.matchAll(/\bid="([^"]+)"/g))assert(continuous.includes('id="all-'+key+'-'+id+'"'),'Continuous reading preserves a unique form of each passage/citation ID');
}
assert(citations > 380);
// Author-approved October 12 style edits keep evidence, stable links, and the
// selected closing lines while reducing repeated corrective formulations.
const approvedText = new Map([
 ['questions', 'A suicide-prevention specialist explained how restricting access can give an immediate crisis time to ease or give someone a chance to intervene.'],
 ['2024', 'Gordo asked about cameras and real-time remote communication with a person on the bridge during a crisis. Staff considered these tools possible additions to a physical barrier.'],
 ['2017-2018', 'The temporary fence remained in place as Pasadena continued reviewing permanent designs.'],
 ['delays', 'After the Council chose a physical barrier, staff returned with more detailed engineering, cost, and rescue analysis. Some discussions continued to revisit alternatives the City had already studied.'],
 ['where-that-leaves-pasadena', 'Its effect on the bridge is visible every day. The deaths it may prevent are not.']
]);
for (const [slug, text] of approvedText) {
 assert(rendered.get('paper/'+slug+'/index.html').includes(text), 'Approved wording in chapter '+slug);
 assert(continuous.includes(text), 'Approved wording in continuous edition '+slug);
}
const conceptAlt = 'Three Apexx Architecture concept renderings from November 2023. From left to right, angled posts supporting webmesh, upright posts supporting webmesh, and closely spaced vertical metal pickets along the bridge.';
assert(rendered.get('paper/2023/index.html').includes('alt="'+conceptAlt+'"'));
assert(continuous.includes('alt="'+conceptAlt+'"'));
assert(!continuous.includes('This is a proposal, not a photograph of an installed barrier.'));
assert(!continuous.includes('The years that followed were not a rush.'));
assert(rendered.get('paper/where-that-leaves-pasadena/index.html').includes('id="passage-143"><span id="passage-144"></span>'));
const budgetQualification = 'In May 2023, Council assigned the General Fund to cover unpaid ARPA commitments. The federal reports give no spending figure for this bridge. The City’s records do not establish how much is currently available after outstanding commitments.';
for (const file of ['app.js','evidence-and-limits/index.html','preserved-records/tables.html']) assert(read(file).includes(budgetQualification), 'Shared approved funding qualification: '+file);
for (const page of ['paper/2018-2019/index.html', 'paper/forecasts/index.html']) {
  assert(rendered.get(page).includes('Public Works expected to ask the City Council to approve the barrier concept in December 2019. Construction could begin in August 2020 if the City approved additional funding.'));
}
assert(rendered.get('paper/forecasts/index.html').includes('The fiscal year 2026 reports repeatedly moved the expected committee return, then omitted a return date in the year-end report.'));
assert(routes.indexOf('paper/questions/') === routes.indexOf('paper/2024/') + 1);
assert(routes.indexOf('paper/forecasts/') === routes.indexOf('paper/2025-2026/') + 1);
assert(!rendered.get('paper/questions/index.html').includes('rescue cushion'));
assert.equal(paper.sections.filter(s => s.table).length, 2);
assert(read('paper/reader.css').includes('.csb-table { font:inherit;'));
// Check approved revisions in the chapter and the continuous edition.
for (const [slug, oldText, newText] of [
  ['delays', 'shortened the design schedule by 10 months', 'In May 2019, Public Works moved its target for completing design from February 2021 to April 2020, ten months earlier.'],
  ['2024', 'The public survey brought a different kind of answer. It drew 678 responses overall.', 'The public survey drew 678 responses overall.'],
  ['2024', 'Staff saw those results partly as an education problem.', 'Markarian, then acting director of Public Works, said respondents’ doubts about whether a barrier would work suggested a need for “additional education.”'],
  ['delays', 'By the later meetings, the differences were increasingly about what officials did after they got an answer.', 'By July 2024, officials differed over what to do with the answers staff had provided.']
]) {
  const section = paper.sections.find(s => s.slug === slug);
  assert(!section.html.includes(oldText), 'Superseded wording removed from ' + slug);
  assert(section.html.includes(newText), 'Approved wording present in ' + slug);
  assert(rendered.get('paper/' + slug + '/index.html').includes(newText));
  assert(continuous.includes(newText), 'Continuous edition uses the same approved wording');
}
// Exercise citation return behavior with real generated links, including storage
// failures, prior shared URLs, hash navigation, and back/forward restoration.
const sampleHref = 'https://example.org/ColoradoStreetBridge/paper/2024/#citation-2';
function returnContext({url='https://example.org/ColoradoStreetBridge/paper/sources/#csb-source-21', stored, blocked=false, target=sampleHref, otherTargets=[], samePage=false, citeId='citation-2'}={}) {
  const events={}, storage=new Map(stored ? [['csb-paper-return:csb-source-21',stored]] : []);
  const back={hidden:true,setAttribute(k,v){this[k]=v;}};
  const fallbacks=[target,...otherTargets].map(href=>({href,getAttribute(){return samePage?new URL(href).hash:href;}}));
  const source={id:'csb-source-21',classList:{contains:()=>true},querySelectorAll:()=>fallbacks,querySelector:()=>back};
  const citation={href:samePage?new URL('#csb-source-21',url).href:'https://example.org/ColoradoStreetBridge/paper/sources/#csb-source-21',id:citeId,addEventListener(k,fn){this[k]=fn;}};
  const context={URL,URLSearchParams,location:new URL(url),sessionStorage:{getItem(k){if(blocked)throw Error('Denied');return storage.get(k);},setItem(k,v){if(blocked)throw Error('Denied');storage.set(k,v);}},addEventListener(k,fn){events[k]=fn;},document:{querySelectorAll(s){return s==='.csb-cite'?[citation]:[back];},getElementById(id){return id===source.id?source:null;}}};
  vm.runInNewContext(read('paper/sources.js'),context);
  return {context,back,citation,events,storage};
}
const expected = '/ColoradoStreetBridge/paper/2024/#citation-2';
const active=returnContext({stored:expected});assert(!active.back.hidden);assert.equal(active.back.href,sampleHref);
active.context.location.hash='';active.events.hashchange();assert(active.back.hidden);
active.context.location.hash='#csb-source-21';active.events.pageshow();assert(!active.back.hidden);
const reader=returnContext({url:sampleHref});reader.citation.click();assert.equal(reader.storage.get('csb-paper-return:csb-source-21'),expected);
for(const options of [{blocked:true},{stored:'/other-site/#citation-2'},{url:'https://example.org/ColoradoStreetBridge/paper/sources/?from=../../other&cite=citation-2#csb-source-21'}])assert(returnContext(options).back.hidden);
const denied=returnContext({url:sampleHref,blocked:true});assert.doesNotThrow(()=>denied.citation.click());
const legacy=returnContext({url:'https://example.org/ColoradoStreetBridge/paper/sources/?from=2024&cite=citation-2#csb-source-21'});assert(!legacy.back.hidden);assert.equal(legacy.back.href,sampleHref);
const continuousIds=[...continuous.matchAll(/id="([^"]+)" href="#csb-source-21"/g)].map(m=>m[1]);
const continuousId=continuousIds[0];
const fullTarget='https://example.org/ColoradoStreetBridge/paper/all/#'+continuousId;
const full=returnContext({url:fullTarget,target:fullTarget,citeId:continuousId});full.citation.click();
const fullReturn=returnContext({stored:full.storage.get('csb-paper-return:csb-source-21'),target:fullTarget});assert(!fullReturn.back.hidden);assert.equal(fullReturn.back.href,fullTarget,'Return stays in the continuous edition at the exact citation');
// Same-document fragment navigation must return to the clicked occurrence even
// when session storage is denied or a source is cited more than once.
assert(continuousIds.length > 1);
const otherTarget='https://example.org/ColoradoStreetBridge/paper/all/#'+continuousIds[1];
for (const blocked of [false,true]) {
  const local=returnContext({url:fullTarget,target:fullTarget,otherTargets:[otherTarget],citeId:continuousId,samePage:true,blocked});
  for (const id of continuousIds.slice(0,2)) {
    local.citation.id=id;
    local.citation.click();
    local.context.location.hash='#csb-source-21';
    local.events.hashchange();
    assert(!local.back.hidden);
    assert.equal(local.back.href,'#'+id,'The note returns to the exact clicked citation');
    local.context.location.hash='#'+id;
    local.events.hashchange();
    assert(local.back.hidden,'Return controls reset on leaving the source');
    local.context.location.hash='#csb-source-21';
    local.events.pageshow();
    assert.equal(local.back.href,'#'+id,'Back/forward restores the current return');
  }
}
console.log(JSON.stringify({readingSections: 13, sourceEntries: 51, images, citations, checkedLocalLinks: checked, result: 'Reader navigation, citations, source returns, deployment roots, and retained qualifications passed'}));
