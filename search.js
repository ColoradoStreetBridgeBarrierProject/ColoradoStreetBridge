'use strict';
const SearchText = (() => {
  const normalize = value => String(value).toLocaleLowerCase('en-US').replace(/[–—−]/g, '-').replace(/[’‘]/g,"'").replace(/\s+/g, ' ').trim();
  const queryParts = query => normalize(query).split(' ').map(word=>word.replace(/^["“'(]+|[.,"”'?!:)]+$/g,'')).filter(Boolean);
  const terms = query => [...new Set(queryParts(query))];

  // Inflect topic words explicitly. Keep names, timestamps, source numbers and
  // filenames literal. The same patterns drive ranking, excerpts and marks.
  const forms = new Map();
  const register = variants => variants.forEach(word=>forms.set(word,'(?:'+variants.join('|')+')'));
  for(const word of 'alternative barrier bridge budget camera comment contract cost date death decision delay design document estimate fence guard meeting model month net officer option patrol picket plan proposal record recording report response result shrub speaker study survey target tree video year'.split(' ')){
    register([word,word==='study'?'studies':word+'s']);
  }
  register(['cactus','cacti']);
  const months = 'january february march april may june july august september october november december'.split(' ');
  for(const month of months){
    if(month!=='may')register([month,month.slice(0,3),...(month==='september'?['sept']:[])]);
  }
  const pattern = word => {
    if(forms.has(word))return forms.get(word);
    // A whole dollar amount can be entered with or without thousands separators.
    if(/^\$?\d{1,3}(?:,?\d{3})+$/.test(word))return word.replace(/[$,]/g,'').replace(/\B(?=(\d{3})+$)/g,',?');
    return word.replace(/[.*+?^${}()|[\]\\]/g,'\\$&').replace(/-/g,'[-–—−]').replace(/'/g,"['’‘]");
  };
  // Consume the left separator instead of requiring regexp lookbehind.
  const bounded = (source,flags='iu') => new RegExp('(?:^|[^\\p{L}\\p{N}])('+source+')(?![\\p{L}\\p{N}])',flags);
  const ranges = (value,words) => {
    if(!words.length)return [];
    const re=bounded([...words].sort((a,b)=>b.length-a.length).map(pattern).join('|'),'giu');
    return Array.from(String(value).matchAll(re),match=>{
      const end=match.index+match[0].length;
      return {start:end-match[1].length,end};
    });
  };
  // Keep a calendar query in one place. December 2022 and May 2019
  // in separate paragraphs do not describe an event in December 2019.
  const calendarPattern = parts => {
    const [month,day]=parts;
    const year=parts.at(-1);
    if(!/^\d{4}$/.test(year)||!(parts.length===2||parts.length===3&&/^\d{1,2}$/.test(day)))return null;
    if(!months.some(name=>name===month||name.slice(0,3)===month)&&month!=='sept')return null;
    const middle=parts.length===2?'(?:[0-9]{1,2},?\\s+)?':day+',?\\s+';
    return bounded(pattern(month)+'[.]?\\s+'+middle+year);
  };
  // Reuse the primary and related expressions while walking the index.
  const compiled = new WeakMap();
  const matchers = (words,query) => {
    const previous=compiled.get(words);
    if(previous?.query===query)return previous;
    const parts=queryParts(query);
    const tests=words.map(word=>bounded(pattern(word)));
    const phrase=parts.length>1?bounded(parts.map(pattern).join('[.,]?\\s+')):null;
    const calendar=calendarPattern(parts);
    const result={query,tests,phrase,calendar};
    compiled.set(words,result);
    return result;
  };
  // textContent joins adjacent block elements. Separate them in the detached
  // search copy, while leaving inline markup and its punctuation untouched.
  const separateBlocks = html => String(html).replace(/(<\/(?:p|h[1-6]|div|li|dt|dd|ul|ol|dl|section|article|aside|details|summary|tr|th|td)\s*>|<br\b[^>]*>|<hr\b[^>]*>)/gi, '$1 ');
  const score = (item, words, query = words.join(' ')) => {
    if(item.pageOnly)return 0; // Only explicit page names use navigation results.
    // A reader looking up Source 1 should not have to sift through 10–19.
    const lookup = normalize(query).match(/^source #?(\d+)$/);
    if (lookup) return Number(lookup[1]) === item.sourceNumber ? 1 : 0;
    // A source's topic is descriptive metadata. Keep it searchable alongside
    // the note, reserving the title boost for its explicit source number.
    const title = item.sourceNumber ? 'Source '+item.sourceNumber : [item.title, ...(item.aliases || [])].join(' ');
    const body = item.sourceNumber ? item.title+' '+item.text : item.text;
    const all = title+' '+body;
    const {tests,phrase,calendar} = matchers(words,query);
    if (!tests.length || !tests.every(test=>test.test(all)) || (calendar&&!calendar.test(all))) return 0;
    return 1 + (phrase?.test(all) ? tests.length * 10 + 1 : 0) + tests.reduce((total,test)=>total+(test.test(title)?10:0),0);
  };
  // Prefer explanatory sentences over headings and display statistics. Keep the
  // full indexed text available when a query matches a source label or detail.
  const snippet = (item, words) => {
    const summary = item.summary || '';
    const title = normalize([item.title, ...(item.aliases || [])].join(' '));
    if (summary && words.every(word=>{const test=bounded(pattern(word));return test.test(summary)||test.test(title);})) return summary;
    const text = String(item.text).trim();
    return text.startsWith(item.title) ? text.slice(item.title.length).trim() : text;
  };
  const excerpt = (text, words, length = 260) => {
    const clean = String(text).replace(/\s+/g, ' ').trim();
    if(clean.length<=length)return clean;
    const {phrase,calendar}=matchers(words,words.join(' '));
    const match = phrase?.exec(clean)?.index ?? calendar?.exec(clean)?.index ?? ranges(clean,words)[0]?.start ?? 0;
    let start = Math.max(0, match - 75);
    if (start > 0) {
      const space = clean.indexOf(' ', start);
      if (space >= 0 && space < match) start = space + 1;
    }
    let end = Math.min(start + length, clean.length);
    if (end < clean.length) {
      const space = clean.lastIndexOf(' ', end);
      if (space > start + length - 40) end = space;
    }
    return (start ? '…' : '') + clean.slice(start, end) + (end < clean.length ? '…' : '');
  };
  const preview = (item, words) => {
    if (item.explanationMatch) return {label:'',text:excerpt(item.summary||item.text,[])};
    if (item.entries) return {label:'',text:excerpt(item.summary||item.text,words)};
    if (!item.previewFields) return {label:'',text:excerpt(snippet(item,words),words)};
    // Metadata remains searchable, but does not get spliced into the prose.
    const metadata=normalize([item.title,...(item.aliases||[]),...(item.metadata||[])].join(' '));
    const contentWords=words.filter(word=>!bounded(pattern(word)).test(metadata));
    const fields=item.previewFields.filter(field=>field.text);
    const matchCount=text=>contentWords.filter(word=>bounded(pattern(word)).test(text)).length;
    const field=fields.reduce((best,next)=>matchCount(next.text)>matchCount(best.text)?next:best,fields[0]);
    if(!field)return {label:'',text:excerpt(snippet(item,words),words)};
    const sentences=typeof Intl.Segmenter==='function'?[...new Intl.Segmenter('en',{granularity:'sentence'}).segment(field.text)].map(part=>part.segment.trim()):[field.text];
    const sentence=sentences.reduce((best,next)=>matchCount(next)>matchCount(best)?next:best,sentences[0]);
    return {label:field.label,text:excerpt(sentence,contentWords)};
  };
  // Show one result per guide section. Its excerpt and link should point at
  // the same passage. A section-title match keeps the section's own anchor.
  const guideResult = (item, words, query = words.join(' ')) => {
    const {tests,phrase,calendar} = matchers(words,query);
    if ((phrase||tests[0])?.test(item.title)) return {...item};
    let best = null, highest = 0;
    for (const entry of item.entries) {
      if (!entry.text || (calendar&&!calendar.test(entry.text))) continue;
      const rank = tests.filter(test=>test.test(entry.text)).length * 2 +
        (phrase?.test(entry.text)?1:0);
      if (rank > highest) { best = entry; highest = rank; }
    }
    if (!best) return {...item};
    return {...item, href:best.ids?.[0] ? item.path+'#'+best.ids[0] : item.href, summary:best.text};
  };
  return {normalize, terms, ranges, separateBlocks, score, snippet, excerpt, preview, guideResult};
})();
