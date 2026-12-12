'use strict';

// An editorial update does not advance the verification date of older evidence.
const reviewDates = Object.freeze({baseline:'2026-09-01',siteUpdated:'2026-12-11',statusCheck:'2026-11-06',projectPage:'2026-10-05',heightFAQ:'2026-10-05',scannedReports:'2026-09-13',financeRow:'2026-09-13'});
const financePeriod = '2026-06-30';

// Summaries and locators follow the authenticated sent baseline and preserved City records.
const urls = {
  ...resourceUrls,
  p2020: "https://www.cityofpasadena.net/public-works/wp-content/uploads/sites/29/2020-02-03-Public-Safety-Committee-Presentation.pdf",
  cip2027: 'https://www.cityofpasadena.net/public-works/wp-content/uploads/sites/29/Tab-04-Streets-and-Streetscapes-1.pdf#page=10',
  fundingRecords: 'https://coloradostreetbridgeproject.com/preserved-records/tables.html#appropriations',
  p2017: 'https://www.cityofpasadena.net/public-works/wp-content/uploads/sites/29/2017-07-19-Public-Safety-Committee-Suicide-Mitigation-Proposals.pdf',
  p2018: 'https://www.cityofpasadena.net/public-works/wp-content/uploads/sites/29/2018-04-18-Colorado-Bridge-Safety-Comm.pdf',
  r2018: 'https://ww2.cityofpasadena.net/2018%20Agendas/Apr_23_18/AR%208.pdf',
  m2018: 'https://ww2.cityofpasadena.net/2018%20Agendas/May_07_18/2018%2004%2023%20CC%20MIN.pdf',
  v2018: 'https://pasadena.granicus.com/MediaPlayer.php?view_id=25&clip_id=4287',
  fenceReport2018: 'https://ww2.cityofpasadena.net/2018%20Agendas/Sep_17_18/AR%207.pdf',
  r2019: 'https://ww2.cityofpasadena.net/2019%20Agendas/May_20_19/AR%207.pdf',
  r2021: 'https://www.cityofpasadena.net/public-works/wp-content/uploads/sites/29/2021-08-18-Public-Safety-Committee-Agenda.pdf',
  v2021: 'https://pasadena.granicus.com/MediaPlayer.php?view_id=35&clip_id=5742',
  r2022: 'https://www.cityofpasadena.net/public-works/wp-content/uploads/sites/29/2022-09-21-Public-Safety-Committee-Agenda.pdf',
  p2023: 'https://www.cityofpasadena.net/public-works/wp-content/uploads/sites/29/2023-11-15-Public-Safety-Committee-Presentation.pdf',
  v2023: 'https://pasadena.granicus.com/MediaPlayer.php?view_id=35&clip_id=7033',
  vjan24: 'https://pasadena.granicus.com/MediaPlayer.php?view_id=35&clip_id=7088',
  mjan24: 'https://www.cityofpasadena.net/commissions/wp-content/uploads/sites/31/2024-01-09-Design-Commission-Minutes.pdf',
  p2024: 'https://www.cityofpasadena.net/public-works/wp-content/uploads/sites/29/2024-07-17-Public-Safety-Committee-Presentation.pdf',
  v2024: 'https://pasadena.granicus.com/MediaPlayer.php?view_id=35&clip_id=7415',
  m2024: 'https://www.cityofpasadena.net/commissions/wp-content/uploads/sites/31/2024-07-17-PSC-MIN.pdf',
  q426: 'https://www.cityofpasadena.net/commissions/wp-content/uploads/sites/31/2026-08-24-Finance-Audit-Committee-Agenda.pdf#page=184',
  q127: 'https://www.cityofpasadena.net/commissions/wp-content/uploads/sites/31/2026-11-10-Finance-Committee-Agenda.pdf#page=77',
  financeExcerpt: 'https://coloradostreetbridgeproject.com/preserved-records/2026-08-24-finance-p184.pdf',
  transcriptions: 'https://coloradostreetbridgeproject.com/preserved-records/tables.html',
  ocr2021: 'https://coloradostreetbridgeproject.com/preserved-records/2021-08-18-searchable.pdf',
  ocr2022: 'https://coloradostreetbridgeproject.com/preserved-records/2022-09-21-searchable.pdf',
  hpc2021: 'https://www.cityofpasadena.net/public-works/wp-content/uploads/sites/29/2021-04-20-Historic-Preservation-Commission-Minutes.pdf#page=2',
  v2026: 'https://pasadena.granicus.com/MediaPlayer.php?clip_id=8492&view_id=35',
  balance2026: 'https://www.cityofpasadena.net/commissions/wp-content/uploads/sites/31/2026-04-20-Finance-Committee-and-or-City-Council-Agenda-Supplemental-Correspondence-Item-1-FY26-CIP-Available-Balance.pdf',
  project: 'https://www.cityofpasadena.net/public-works/engineering-and-construction/construction/colorado-street-bridge/',
  rfp: 'https://www.cityofpasadena.net/city-manager/wp-content/uploads/sites/2/2023-02-09-CM-Weekly-Newsletter.pdf#page=2',
  hemmer: 'https://doi.org/10.1371/journal.pone.0169625',
  review: 'https://www.cochrane.org/evidence/CD013543_means-restriction-prevent-suicide-jumping',
  too: 'https://doi.org/10.1017/S0033291725100792',
  clifton: 'https://academic.oup.com/eurpub/article/21/2/204/498489',
  grafton: 'https://pubmed.ncbi.nlm.nih.gov/19440879/',
  house: 'https://www.govinfo.gov/content/pkg/CRPT-119hrpt686/pdf/CRPT-119hrpt686.pdf#page=207'
};
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const externalLink = url => /^https?:\/\//i.test(url) && new URL(url).hostname !== 'coloradostreetbridgeproject.com';
const linkArrow = url => externalLink(url) ? ' <span aria-hidden="true">↗</span>' : '';
const locatorLabel = label => label.replace(/^Council ·/,'City Council ·').replace(/^Public Safety ·/,'Public Safety Committee ·').replace(/^Finance & Audit ·/,'Finance/Audit Committee ·');
const link = (label, url) => `<a class="source-link" href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(locatorLabel(label))}${linkArrow(url)}</a>`;

const sourceRecords = {
  2:['Public Safety · July 19, 2017 · Presentation', urls.p2017], 3:['Public Safety · August 18, 2021 · Staff report · PDF p. 2', urls.r2021+'#page=2'],
  4:['Public Safety · September 21, 2022 · Staff report · Scanned PDF', urls.r2022], 5:['Council · April 23, 2018 · Task-force recommendation', urls.r2018],
  6:['Council · April 23, 2018 · Minutes · PDF pp. 4–5', urls.m2018+'#page=4'], 7:['Council · April 23, 2018 · Recording', urls.v2018],
  8:['Council · May 20, 2019 · Staff report', urls.r2019], 9:['Public Safety · August 18, 2021 · Report and attachments · Scanned PDF', urls.r2021],
  10:['Public Safety · February 3, 2020 · Presentation', urls.p2020],
  41:['Capital budgets and approved 2025 transfers', urls.fundingRecords],
  11:['August 2021 recording', urls.v2021], 13:['November 2023 design presentation', urls.p2023],
  14:['November 2023 recording', urls.v2023], 15:['November 2023 recording', urls.v2023],
  16:['July 2024 staff presentation', urls.p2024], 17:['2018 comparison · p. 29', urls.p2018+'#page=29'],
  18:['July 2024 recording', urls.v2024], 19:['July 2024 presentation', urls.p2024],
  20:['July 2024 minutes', urls.m2024], 21:['July 2024 recording', urls.v2024], 22:['July 2024 recording', urls.v2024],
  24:['City Manager · February 9, 2023 · Newsletter · PDF p. 2', urls.rfp], 26:['Finance & Audit · August 24, 2026 · Full packet · PDF p. 184', urls.q426],
  28:['City project page', urls.project], 29:['Bennewith, Nowers & Gunnell · 2011 · European Journal of Public Health', urls.clifton], 30:['2025 systematic review', urls.too],
  31:['April 2026 Finance recording', urls.v2026], 33:['January 2024 Design Commission recording', urls.vjan24],
  34:['House committee report · printed p. 203 · PDF p. 207', urls.house]
};
function sourceNumbers(value) {
  return String(value).split(',').flatMap(part => {
    const [a,b] = part.trim().split(/[–-]/).map(Number);
    if (!a) return [];
    return b ? Array.from({length:b-a+1},(_,i)=>a+i) : [a];
  });
}
function citations(page, numbers, supplied=[]) {
  const entries = [...supplied, ...sourceNumbers(numbers).map(n=>sourceRecords[n]).filter(Boolean)];
  const byUrl = new Map();
  // Prefer a document locator to its generic label; retain distinct page locators.
  for (const item of entries) {
    const previous=byUrl.get(item[1]);
    if(!previous || item[0].split(' · ').length>previous[0].split(' · ').length)byUrl.set(item[1],item);
  }
  const unique=[...byUrl.values()].filter(([,url])=>url.includes('#') || !entries.some(([,other])=>other.startsWith(url+'#')));
  if (!unique.length) return '';
  const inlineCount=unique.length===4?4:3;
  const primary=unique.slice(0,inlineCount).map(item=>link(...item)).join('');
  const rest=unique.slice(inlineCount).map(item=>link(...item)).join('');
  return `<div class="evidence-links">${primary}</div>${rest?`<details class="more-records"><summary>More supporting records</summary><div class="evidence-links">${rest}</div></details>`:''}`;
}
const printOptions = `<div class="print-options" role="group" aria-label="Print options">
  <button type="button" data-print="current"><svg width="18" height="18" aria-hidden="true" viewBox="0 0 24 24"><path d="M6 8V3h12v5M6 17H3V8h18v9h-3M6 14h12v7H6zM17 11h1"/></svg>Print current view</button>
  <button type="button" data-print="all">Print with all details</button>
</div>`;
const head = (_n,title,description,printable=false) => `<div class="section-head"><div><h2>${title}</h2>${description?'<p>'+description+'</p>':''}${printable?printOptions:''}</div></div>`;

const topics = {
  netting: {
    name:'Horizontal netting',sub:'Why did the City advise against a net?',
    title:'How the City reviewed netting',
    answer:'Pasadena studied a net below the bridge several times. In July 2024, City staff reported that every expert they consulted advised against a net here. One concern was how to reach someone who needed help.',
    steps:[
      {date:'2017–2018',title:'The task force compares a net with a fence',text:'The task force rated a net relatively high for effectiveness and low for appearance and the effect on emergency services. In April 2018, the City Council chose to pursue a vertical barrier.',
        note:'A July 2017 presentation included a new concept and an earlier net design from around 1932.',refs:'2, 6, 17'},
      {date:'Apr 2021',title:'Pasadena Beautiful asks for another look',text:'After seeing the full-size barrier models, Pasadena Beautiful’s president, Brad Hanson, urged the City to reconsider netting. He was concerned about the views and the experience of walking across the bridge.',
        links:[['Brad Hanson’s opinion piece · April 1',newsRecords.find(r=>r.id==='pnow-2021-hanson').url]]},
      {date:'Nov 2023',title:'Steve Madison asks about a net again',text:'Councilmember Steve Madison asked about netting and landscaping. Staff said they had studied both. They explained how the bridge’s curve and the weight of a net would affect the design.',
        note:'Staff and the consultant also discussed how far below the roadway the net would hang and how it would look beneath the arches.',refs:'14',remarks:['madison-trees']},
      {date:'Jan 2024',title:'Delgado asks about the Golden Gate Bridge net',text:'Design Commission Chair Julianna Delgado asked if the public had seen a net design. A speaker off camera said yes and referred to the 2018 vote. Delgado replied that it was “a previous City Council and a long time ago.”',
        groups:['delgado-golden-gate-comparison'],refs:'33',links:[['Design Commission minutes',urls.mjan24]],remarks:['delgado-alternatives','delgado-previous-council']},
      {date:'Jul 2024',title:'The Fire Department explains the rescue risks',text:'Fire Chief Chad Augustin said a rescue could tie up both ladder trucks for hours. When Mayor Victor Gordo asked about vertical mesh, Augustin clarified that his concern was with nets. He said, “We absolutely are in support of a barrier.”',
        groups:['netting-rescue-questions'],links:[['Recording · July 17',urls.v2024],['Equipment list · May 2026',urls.fire2026]],remarks:['augustin-rescue','gordo-rescue-clarification','augustin-vertical']},
      {date:'Jul 2024',title:'Did any reviewer recommend a net?',text:'Councilmember Justin Jones asked that question after staff had consulted Golden Gate Bridge officials. Kris Markarian of Public Works said no. Councilmember Tyron Hampton still wanted the City to consider one.',
        groups:['netting-concepts-2017-2024'],refs:'18',links:[['Staff presentation · p. 48',urls.p2024+'#page=48']],remarks:['jones-netting-review','hampton-netting']}
    ],
    limit:'Engineers had not designed the connections for the net. In 2024 they still needed to study whether the bridge itself would need changes.',limitPage:29,limitRefs:'16, 18'
  },
  landscaping: {
    name:'Trees & landscaping',sub:'What did Pasadena learn about planting below the bridge?',
    title:'How the planting ideas changed',
    answer:'Residents suggested trees in 2017. Over the next seven years, officials asked about shrubs, cacti and ground cover. The task force saw a possible role for trees alongside a barrier.',
    steps:[
      {date:'Jul 2017',title:'Residents suggest trees',text:'Several people at the Public Safety Committee meeting proposed planting trees below the bridge. Councilmember Tyron Hampton supported the idea.',
        links:[['Committee minutes · July 19, p. 3',urls.minutes20170719+'#page=3']]},
      {date:'Apr 2018',title:'The task force reports its findings',text:'The task force found no scientific evidence that trees would cushion a fall or discourage an attempt. Public Works Director Ara Maloyan said the City could not plant trees along about a fifth of the span.',
        links:[['Task force report · p. 3',urls.r2018+'#page=3']],refs:'7',remarks:['maloyan-landscape']},
      {date:'Nov 2023',title:'Steve Madison asks about dense planting',text:'Councilmember Steve Madison asked if “thick trees and shrubs and bushes” could help. City Engineer Kris Markarian said the task force had studied landscaping and looked at what other places had tried.',
        groups:['trees-and-netting-2023'],refs:'14',remarks:['madison-trees']},
      {date:'Jan 2024',title:'Julianna Delgado suggests cacti',text:'Design Commission Chair Julianna Delgado suggested planting cacti below the bridge. A speaker off camera said it would be safer to keep people on the bridge deck.',
        note:'Delgado also passed along a suggestion from a member of the public to build apartments below the bridge. A speaker pointed out that bungalows already stood there. The commission adopted neither proposal.',refs:'33',links:[['Design Commission minutes',urls.mjan24]],remarks:['delgado-cacti']},
      {date:'Jul 2024',title:'Madison asks about combining approaches',text:'Eight months after asking about trees, Madison proposed dense ground cover, obstacles and layers of netting. Markarian explained why the distance between the bridge and the ground limited what planting could do.',
        note:'The architect described the added cost, the engineering work and how the nets would look. Madison asked whether anyone had studied how well the combination would work.',refs:'18',remarks:['madison-ground-cover','markarian-exhausted','madison-layered-nets']}
    ],
    limit:'The 2018 report assessed trees. It did not evaluate the combination of ground cover and nets that Madison proposed in 2024.',limitPage:26,limitRefs:'5, 18'
  },
  staffing: {
    name:'Staffing & patrols',sub:'Could people on duty take the place of a barrier?',
    title:'How the City assessed patrols',
    answer:'The Public Safety Committee considered trained guides, volunteers and paid patrols. Members asked whether having someone on duty could prevent an attempt and how quickly that person could help.',
    steps:[
      {date:'2017–2018',title:'The task force considers patrols',text:'In July 2017, Councilmember Tyron Hampton supported patrols and cameras. The next spring, the task force recommended a physical barrier and saw a role for patrols as extra protection.',
        note:'Pasadena had stationed police at the bridge in the 1930s. The City’s 2017 presentation put the cost at $20,000 a year at the time.',refs:'2, 5',links:[['Committee minutes · July 19, p. 3',urls.minutes20170719+'#page=3']]},
      {date:'Aug 2021',title:'Gordo suggests a role for guides',text:'Hampton asked what it would cost to have two people on duty around the clock. Mayor Victor Gordo suggested guides who could keep watch, report concerns and tell visitors about the bridge. He also asked staff to study how guides could work alongside a barrier.',
        groups:['guides-and-patrols-2021'],refs:'11',remarks:['hampton-24-hours','mermell-staffing','gordo-host-program','gordo-hybrid']},
      {date:'Nov 2023',title:'Gordo asks about different teams by day and night',text:'Gordo returned to his 2021 proposal. He asked about docents or volunteers during the day, Park Safety specialists in the evening and trained security at night. City Engineer Kris Markarian said covering the whole bridge would take several people.',
        groups:['day-and-night-coverage-2023'],refs:'15',links:[['Shift options · Open the recording, then skip to 00:51:10',urls.v2023]],remarks:['markarian-staffing','gordo-staffing','madison-response','gordo-presence']},
      {date:'Jul 2024',title:'Staff put a yearly cost on 24-hour patrols',text:'Staff estimated at least $600,000 a year for private security or about $1.16 million for law enforcement. Training and mental health support would cost extra.',
        note:'The Public Safety Committee requested this review in November 2023. Each estimate covered one type of patrol for all shifts.',refs:'16',links:[['Patrol cost estimates · slide 22',urls.p2024+'#page=22']]},
      {date:'Jul 2024',title:'Jones asks why staff ruled out patrols alone',text:'Councilmember Justin Jones asked whether staff were concerned about cost or effectiveness. Markarian said both. Hampton still wanted the committee to consider continuous patrols.',
        note:'Markarian also raised questions about training and liability. Hampton acknowledged the cost and asked the committee to keep patrols and horizontal netting under consideration.',refs:'18',remarks:['jones-patrol','hampton-patrol-again']}
    ],
    limit:'Staff recommended using patrols alongside a barrier. The estimates cover paid patrols around the clock. Gordo’s proposal also included daytime volunteers.',limitPage:29,limitRefs:'15–16, 18'
  },
  technology: {
    name:'Cameras & technology',sub:'Who would monitor cameras and respond?',
    title:'How the proposals changed',
    answer:'Councilmembers asked whether cameras could alert police or let a trained person speak to someone in crisis. Staff said the City could use cameras along with a physical barrier.',
    steps:[
      {date:'2017–2018',title:'The task force studies cameras and sensors',text:'Councilmember Tyron Hampton supported cameras in July 2017. The task force later reviewed cameras, motion sensors, crisis phones, signs and lighting.',
        refs:'5, 7',links:[['Committee minutes · July 19, p. 3',urls.minutes20170719+'#page=3'],['2018 safety presentation',urls.p2018]]},
      {date:'Jun 2021',title:'Residents ask for more study',text:'The West Pasadena Residents’ Association asked the City to study technology and other options further before installing a permanent barrier.',
        links:[['Association letter · June 8',newsRecords.find(r=>r.id==='wpra-2021-letter').url]]},
      {date:'Jul 2024',title:'Hampton proposes alerts to police',text:'Hampton again raised cameras. This time he proposed a live video feed around the clock and motion detectors that would alert police. He favored using them with vertical mesh.',
        refs:'18, 20',remarks:['hampton-cameras']},
      {date:'Jul 2024',title:'Gordo asks about speaking to someone on the bridge',text:'Mayor Victor Gordo asked whether someone watching the video could speak to a person on the bridge in real time. He said, “I’d ask the experts to look at that technology.”',
        note:'Kris Markarian of Public Works questioned how well technology alone would protect people. Staff also raised concerns about privacy and the ongoing cost of monitoring the cameras.',refs:'16, 18',remarks:['gordo-remote-intervention']}
    ],
    limit:'The records describe a proposal. They do not say who would monitor the cameras, who would respond or how the City would pay for the service.',limitPage:19,limitRefs:'16, 18, 20'
  }
};

const august2023Schedule = 'https://www.cityofpasadena.net/public-works/wp-content/uploads/sites/29/2023-08-29-Community-Engagement-Presentation.pdf#page=42';
// The dates below distinguish the City's proposals, installed barriers and later accounts.
const historicReport = 'https://www.cityofpasadena.net/commissions/wp-content/uploads/sites/31/HRTR-Colorado-Street-Bridge_11072019.pdf';
const earlyTimeline = [
  {id:'1930s',date:'1930s',title:'Pasadena stations police at the bridge',
    text:'The City spent $20,000 a year to keep officers at the bridge. Around 1932, City engineers drew plans for a fence and a net.',
    note:'In 2017, City staff reported that more than 150 people had died by suicide at the bridge since 1919. They estimated that 79 of those deaths occurred in the 1930s.',
    figureId:'passage-11',summary:'Drawings and sources',refs:'2',history:'earlier-fences'},
  {id:'1937',date:'1937',title:'Crews install a mesh fence',
    text:'Pasadena put up a 7½-foot mesh fence topped with barbed wire. The Glendale News-Press later reported that concerns about the bridge’s appearance had slowed the City’s response.',
    note:'In 1992, the Los Angeles Times reported that no one died by suicide at the bridge in the two years after crews installed the fence. Deaths later resumed.',
    figureId:'passage-18',summary:'Photos and sources',
    links:[['Glendale News-Press · 2013','https://www.latimes.com/socal/glendale-news-press/news/tn-gnp-xpm-2013-06-21-pasadenasu-pasadena-hopes-to-curb-suicides-from-colorado-street-bridge-with-messages-of-hope-20130621-story.html'],['Los Angeles Times · 1992','https://www.latimes.com/archives/la-xpm-1992-11-26-gl-1128-story.html']]},
  {id:'by-1956',date:'By 1956',title:'An iron barrier replaces the mesh fence',
    text:'The iron railing curved toward the sidewalk. Records disagree about whether crews also removed the original seating areas.',
    note:'A 2019 draft report says crews removed the seating alcoves. A 1980 National Register nomination describes seating on both sidewalks. A 1988 federal photo caption identifies the alcoves as original and the iron railing as a later addition.',
    history:'seating-alcoves',links:[['Historical report · 2019 draft · pp. 15–20',historicReport],['National Register nomination · 1980','https://npgallery.nps.gov/GetAsset/e11f37f9-bfe4-47a4-a457-699acb7bd3f8#page=2'],['Federal photo caption · 1988 · CA-58-13','https://tile.loc.gov/storage-services/master/pnp/habshaer/ca/ca1500/ca1502/data/ca1502cap.pdf#page=2']]},
  {id:'1988-plan',date:'1987–1989',title:'A new plan keeps the shape of the seating areas',
    text:'As Pasadena planned to strengthen the bridge against earthquakes, it considered replacing the curved seating areas with a smooth wall. The 1988 plan put a vehicle barrier at the curb so crews could rebuild the alcoves in their original shape.',
    note:'In 1989, the Los Angeles Times reported that Pasadena also planned to change the outer fence to reduce the “tunnel effect.”',
    links:[['Public hearing account · 1987','https://wpra.net/wp-content/uploads/1990/10/1987-9-WPRA-September.pdf#page=5'],['Bridge rehabilitation plan · 1988','https://tile.loc.gov/storage-services/master/pnp/habshaer/ca/ca1500/ca1502/data/ca1502data.pdf#page=16'],['Los Angeles Times · 1989','https://www.latimes.com/archives/la-xpm-1989-09-03-ga-2388-story.html']]},
  {id:'1993',date:'1993',title:'The bridge reopens after restoration',
    text:'Crews rebuilt the seating alcoves and concrete railings, installed wrought-iron fencing above the railings and restored the original lighting design.',
    note:'Crews used original drawings and photographs to reconstruct the concrete railings and seating areas.',
    links:[['Historical report · 2019 draft · pp. 15–20',historicReport],['City presentation · Slide 10',urls.p2017+'#page=10']]}
];
const projectTimeline = [
  {id:'0',date:'Jul 2017',title:'Pasadena fences the seating areas',text:'City staff reported a rise in deaths by suicide and suicide attempts in the first half of 2017. Pasadena put temporary fencing around the bridge’s 20 seating areas.',
    discussion:[
      ['At the July 19 Public Safety Committee meeting, several speakers suggested planting trees below the bridge. Councilmember Tyron Hampton backed the idea, along with cameras and patrols. In August, Public Works formed a task force to study the options.']
    ],
    result:'An emergency response began while a permanent approach was being developed.',page:4,refs:'2, 4–5',links:[['July 2017 presentation · PDF pp. 11–12',urls.p2017+'#page=11'],['July 2017 minutes',urls.minutes20170719],['April 2018 report · Task force · p. 1',urls.r2018+'#page=1']]},
  {id:'1',date:'Apr 2018',title:'The City Council agrees to pursue a permanent barrier',text:'The task force recommended a barrier that could protect people before help arrived. The Public Safety Committee backed the proposal on April 18. On April 23, the City Council voted unanimously to pursue a vertical barrier and asked staff for a design and an environmental review.',
    discussion:[
      ['The task force also reviewed patrols, cameras, netting and trees. It found no scientific evidence that trees would discourage an attempt. It raised concerns about how a net would look and how crews would carry out rescues.', ['netting and trees', 'maloyan-review']],
      ['Councilmembers Andy Wilson and Victor Gordo asked whether a barrier would reduce deaths across the region or shift them elsewhere. Public Health Director Michael Johnson cited research showing an overall decline.', ['reduce deaths across the region', 'gordo-2018-regional'], ['research showing an overall decline', 'johnson-regional']]
    ],
    result:'The decision set the direction for the design work that followed.',page:7,refs:'5–7',note:'Steve Madison made the motion and Tyron Hampton seconded it.',links:[['April 18 Public Safety minutes · p. 2',resourceUrls.minutes20180418+'#page=2'],['Council minutes',urls.m2018],['Task-force report',urls.r2018]]},
  {id:'2',date:'Sep 2018',title:'Crews extend the fence along the entire bridge',text:'By late August, four people had died by suicide at the bridge that year. On August 27, Public Works asked for a bid to extend the fence. On September 2, first responders spent hours helping another person to safety. The City Manager then issued an emergency order. Crews finished the work that month.',result:'The emergency measure remained while the design process continued.',page:5,refs:'4, 28',links:[['September 17, 2018 Public Works report · p. 1',urls.fenceReport2018+'#page=1'],['City’s 2022 account',urls.r2022]]},
  {id:'3',date:'May 2019',title:'The Council approves the first design contract',text:'Mayor Terry Tornek urged staff to move faster. The Public Safety Committee asked staff to review the schedule and costs. Public Works moved the design target from February 2021 to April 2020 and reduced the proposed contract from $700,000 to $500,000. On May 20, the Council approved the contract with Donald MacDonald Architects.',result:'The Public Safety Committee reviewed mockups in August 2021. It did not select a permanent design.',page:8,refs:'8',links:[['April 2019 committee minutes · pp. 2–3',urls.minutes20190417+'#page=2'],['May 2019 staff report · PDF p. 4',urls.r2019+'#page=4'],['August 2021 staff report',urls.r2021]]},
  {id:'4',date:'Aug 2021',title:'The committee asks for more design work',text:'In March 2021, crews installed three full-size models on the bridge. On August 18, the Public Safety Committee declined to recommend any of them. Members asked staff to seek ideas from local designers and get more public feedback.',
    discussion:[
      ['Councilmember John Kennedy was ready to set aside the roof he had proposed in 2020. Mayor Victor Gordo wanted to explore other materials for it. Pasadena Beautiful had also asked the City to reconsider netting.', ['other materials', 'gordo-more-options']],
      ['Councilmember Tyron Hampton asked about staffing the bridge 24 hours a day. “Has that ever even come up?” City Manager Steve Mermell said it had. He estimated a cost of several hundred thousand dollars a year and said staffing could not replace a barrier.', ['“Has that ever even come up?”', 'hampton-24-hours'], ['several hundred thousand dollars a year', 'mermell-staffing']],
      ['Gordo suggested using Old Pasadena’s hosts as a model. They carried radios and could call for help. He asked staff to consider combining guides with a barrier.', ['Old Pasadena’s hosts', 'gordo-host-program'], ['combining guides with a barrier', 'gordo-hybrid']]
    ],
    result:'The committee did not recommend a permanent design.',page:8,refs:'9, 11',note:'The Historic Preservation Commission favored curved mesh. The Design Commission preferred straight panels between the seating areas.\n\nGordo suggested offering tours and involving docents or the City’s ROSE youth employment program. Steve Madison questioned how quickly guides could respond. Kennedy asked how they could intervene safely and who would be liable.',links:[['August 2021 staff report · Models on p. 2',urls.r2021+'#page=2'],['August 18 committee minutes',urls.m2021],['Meeting recording · August 18, 2021',urls.v2021]]},
  {id:'5',date:'2022–2023',title:'Pasadena hires a new design team',text:'Pasadena Heritage brought local architects together to develop new options. No one submitted a proposal when the City first sought a new design consultant. The City invited proposals again and hired Apexx Architecture on April 14, 2023.',result:'The committee-return forecast had moved from September to the end of 2023 before the new concepts were presented.',page:12,refs:'4, 13, 24',links:[['City project page · April 14, 2023 contract award',urls.project],['Public Safety · September 21, 2022 · Schedule · PDF p. 3',urls.r2022+'#page=3'],['City Manager · February 9, 2023 · Newsletter · PDF p. 2',urls.rfp]]},
  {id:'6',date:'Nov 2023',title:'The committee reviews three new designs',text:'On November 15, staff showed the Public Safety Committee three designs. Two used mesh on angled or upright posts. The third used metal pickets. The committee asked staff to revisit several ideas from 2018.',
    discussion:[
      ['Councilmember Steve Madison asked about a net and whether “thick trees and shrubs and bushes” below the bridge could prevent deaths. Staff described the earlier review of both ideas.', ['“thick trees and shrubs and bushes”', 'madison-trees']],
      ['Mayor Victor Gordo returned to his 2021 staffing proposal. He asked about docents or volunteers during the day, Park Safety specialists in the evening and trained security at night.', ['trained security at night', 'gordo-staffing']],
      ['City Engineer Kris Markarian said continuous coverage would take several people. Madison said some incidents “unfold in five minutes.” Gordo asked staff to consult mental health professionals about whether a visible presence could deter an attempt.', ['continuous coverage', 'markarian-staffing'], ['“unfold in five minutes.”', 'madison-response'], ['a visible presence', 'gordo-presence']],
      ['Councilmember Justin Jones returned to a question Wilson and Gordo had asked in 2018. Would a barrier shift attempts elsewhere? Staff agreed to bring health professionals to the next review.', ['Would a barrier shift attempts elsewhere?', 'jones-public-health']]
    ],
    result:'The return came after the original September 2023 target but within the later year-end forecast. Commission reviews and a survey continued. No permanent design was selected.',page:13,refs:'13–15',links:[['Public Safety · November 15, 2023 · Concepts',urls.p2023],['February 2023 forecast · PDF p. 2',urls.rfp],['Meeting recording · November 15, 2023',urls.v2023]]},
  {
    id:'2023-12-05',date:'Dec 2023',title:'The schedule changes',
    text:'In August 2023, Public Works expected the Public Safety Committee to recommend a design in January 2024. Staff expected City Council approval in February. On December 5, Hayden Melbourn, a principal engineer with Public Works, spoke to the Historic Preservation Commission. He said staff would probably return to the committee in May or June 2024 with public comments. He gave no new date for Council approval. He did not say who changed the schedule or why.',
    links:[
      ['December 5 recording · Forecast starts at 24:21',urls.dec2023Forecast],
      ['August 29 presentation · Schedule on slide 42',august2023Schedule]
    ]
  },
  {id:'7',date:'Jan–Jul 2024',title:'Two designs remain under review',text:'On January 9, the Design Commission discussed the three designs. Commissioners asked for more work on the pickets and angled mesh. They also suggested combining pickets and mesh.',
    discussion:[
      ['Chair Julianna Delgado raised netting and landscaping again. She suggested planting cacti beneath the bridge and relayed a public suggestion to build apartments there. The commission did not agree on a design.', ['netting and landscaping', 'delgado-alternatives'], ['planting cacti', 'delgado-cacti']],
      ['On July 17, the Public Safety Committee reviewed the two remaining designs, vertical mesh and metal pickets. Councilmember Steve Madison asked again about protection below the bridge, including dense ground cover and layers of netting.', ['dense ground cover', 'madison-ground-cover'], ['layers of netting', 'madison-layered-nets']],
      ['Mayor Victor Gordo asked which design concerned the Fire Department. Fire Chief Chad Augustin supported a vertical barrier but opposed a net because of the rescue risks.', ['which design concerned the Fire Department', 'gordo-rescue-clarification'], ['opposed a net', 'augustin-rescue']],
      ['Gordo also asked whether someone monitoring a camera could speak directly to a person in crisis. Councilmember Justin Jones asked why staff had ruled out patrols alone. Kris Markarian cited both cost and effectiveness.', ['speak directly to a person in crisis', 'gordo-remote-intervention'], ['patrols alone', 'jones-patrol']],
      ['Councilmember Tyron Hampton still wanted the City to consider patrols and netting. Jones wanted to move ahead with one of the two designs. The committee sent neither to the Council.', ['patrols and netting', 'hampton-patrol-again'], ['move ahead', 'jones-design']]
    ],
    result:'Staff proposed returning to the committee in early 2025 after further design work, public outreach, and commission reviews.',page:15,refs:'16–22, 33',note:'Sandri Kramer of Didi Hirsch Mental Health Services explained how a barrier can give a crisis time to ease and someone a chance to help.\n\nHampton also asked whether the Fire Department could get a higher-capacity rescue cushion. Augustin said he would check.',links:[['January minutes',urls.mjan24],['July minutes · p. 3',urls.m2024+'#page=3']]},
  {id:'8',date:'2025–2026',title:'The City moves the design target to June 2028',text:'Staff had expected to return to the Public Safety Committee in early 2025. By June, crews had only begun building new test panels. Pasadena later moved its target for finishing the design to June 30, 2028.',
    discussion:[
      ['At the April 20, 2026 joint meeting of the Finance Committee and City Council, Councilmember Rick Cole asked whether the remaining money would pay for a finished barrier. City Engineer Brent Maue said it would cover the design. Construction would need separate funding.', ['the remaining money', 'cole-spending-and-completion'], ['cover the design', 'maue-design-not-construction']]
    ],
    result:'June 2028 was a design-phase target. It was not a funded construction-completion commitment.',page:19,refs:'26',links:[['Year-end project row · p. 184',urls.q426]]},
  {id:'2026-11-10-finance',date:'Nov 2026',title:'The City revises the design target to December 2027',text:'The City moved its target for finishing the design phase from June 30, 2028, to December 31, 2027. The report posted for the November 10 Finance Committee meeting listed project 73324 under “Planning.” Staff still needed guidance on which design to pursue. The report gave no dates for presentations. The City gave no date to start building the barrier.',result:'The target covers design. The report gave no presentation dates or construction start date.',links:[['First-quarter project row · PDF p. 77',urls.q127],['Earlier year-end project row · PDF p. 184',urls.q426]]},
  {id:'9',date:'As of Nov. 6, 2026',title:'What still needs to happen?',text:'The City funded design work. The records reviewed through November 6, 2026, give no date for the next decision. They show no final design approval, construction funding or construction contract.',result:'This describes the reviewed records. It is not a new live-status check.',page:20,refs:'26–28, 31, 34',links:[['City project page',urls.project],['April 2026 funding discussion',urls.v2026],['November 2023 presentation · PDF p. 34 · Design review',urls.p2023+'#page=34'],['August 2021 report · PDF p. 4 · Next steps',urls.r2021+'#page=4']]}
];

// Explicit IDs keep every published numeric timeline URL stable after future insertions.
projectTimeline.splice(4,0,{"id":"2020-02-03","date":"Feb 2020","title":"The committee reviews four options","text":"On February 3, the Public Safety Committee reviewed straight mesh, pickets, curved mesh and a hybrid design. Members wanted residents to see full-size models on the bridge. The pandemic delayed the planned March installation.","discussion":[["Councilmember John Kennedy asked what it would cost to add a roof to the barrier. The committee requested a fuller comparison before the Council considered the idea.",["add a roof","kennedy-enclosure"]]],"result":"The minutes record that the committee received and filed the information. The March–May dates were forecasts, not completed approvals.","page":8,"refs":"10","note":"The presentation ranked curved mesh first on slide 30. It did not identify the final mesh type. Slide 31 showed the proposed schedule. The minutes on pages 2–3 record Kennedy’s request and the committee’s decision to receive and file the report.",links:[['February 2020 presentation · Schedule · Slide 31',urls.p2020+'#page=31'],['Preserved February 2020 minutes · PDF',urls.minutes20200203],['Preserved February 2020 agenda packet · PDF',urls.agenda20200203],['September 2022 report · PDF p. 2',urls.r2022+'#page=2']]});

const timeline = [...earlyTimeline, ...projectTimeline];
// Keep one shortcut for the early years and a native jump target for each project year.
const firstByYear=new Map();
for(const entry of projectTimeline){
  const year=entry.date.match(/\d{4}/)?.[0];
  if(year&&!firstByYear.has(year))firstByYear.set(year,entry.id);
}
const designReview='Public Works develops the plans with architects and engineers. The Historic Preservation Commission and the Design Commission advise the City on the design.';
const designDecision='The committee can recommend a design. The City Council decides whether to approve it.';
const bridgeHistory = Object.freeze({"title": "Before the barrier project", "paragraphs": ["The Colorado Street Bridge opened on December 13, 1913. Travelers could cross the Arroyo Seco without the steep trip down to the Scoville Bridge. The new bridge curved so builders could set its foundations on firmer ground. The bridge later carried Route 66 and reopened after restoration in 1993.", "Preserving the bridge’s historic character is one of the City’s goals for the barrier."]});
// Each passage has one home. Preserve old anchors even when two passages now share a paragraph.
function passageAnchors(entry){
  return entry.ids.slice(1).map(id=>`<span class="guide-alias scroll-focus" id="${esc(id)}"></span>`).join('');
}
function guideCites(entry){
  const shown=new Set();
  if (!entry.cites.length)return '';
  return ' <span class="guide-cites">'+entry.cites.map(({id,number})=>{
    if(shown.has(number))return '';
    shown.add(number);
    return `<a class="csb-cite" id="${id}" href="${esc(siteBase)}sources/#csb-source-${number}" aria-label="Source ${number}">${number}</a>`;
  }).join(' ')+'</span>';
}
// Use the full Figure 6 file for each detail. CSS selects the three panels
// without changing the source asset, the complete figure or the credit.
function mockupDetails(image) {
  const options = [
    ['A', 'Curved-straight mesh', 'Mesh curves over the bridge railing. The A sign is on the right.'],
    ['B', 'Curved-curved mesh', 'The central mesh panel curves on both sides. The B sign is on the left.'],
    ['C', 'Straight pickets', 'Vertical metal bars rise above the balustrade. The C sign is in the center.']
  ];
  return `<div class="mockup-views" role="group" aria-label="Larger views of Figure 6">
    ${options.map(([letter,label,alt])=>`<details><summary>Enlarge ${letter} · ${label}</summary><img class="mockup-${letter}" src="${image}" loading="lazy" alt="${alt}"></details>`).join('')}
  </div>`;
}
function guideEntry(entry) {
  const attrs=`id="${entry.ids[0]}" class="guide-passage scroll-focus"`;
  const anchors=passageAnchors(entry);
  if(!entry.text)return `<span ${attrs}>${anchors}</span>`;
  const text=esc(entry.text)+guideCites(entry);
  if(!entry.images)return `<p ${attrs}>${anchors}${text}</p>`;
  return guideFigure(entry,attrs,anchors,text);
}
// Load guide illustrations even inside closed disclosures so native print has the images ready.
function guideFigure(entry,attrs,anchors,text) {
  const figure=[1,2,2,3,4,5,6,7,8,8][entry.images[0]-1];
  const illustrations=entry.images.map(n=>{
    const {file,alt,width,height}=GuideData.images[n-1];
    const image=esc(siteBase+'assets/paper/'+file);
    return `<a href="${image}" target="_blank" rel="noopener noreferrer"><img src="${image}" width="${width}" height="${height}" loading="eager" decoding="async" alt="${esc(alt)}"><span>Open full image ↗</span></a>`;
  }).join('');
  const details=figure===6?mockupDetails(esc(siteBase+'assets/paper/image-07.webp')):'';
  return `<figure ${attrs}>${anchors}${illustrations}<figcaption>${text} <a href="${esc(siteBase)}sources/#figure-${figure}">Figure ${figure} credit</a></figcaption></figure>${details}`;
}
function extras(slot,anchor) {
  const groups=GuideData.groups.filter(g=>g.slot===slot&&(!anchor||g.anchor===anchor));
  if (!groups.length)return '';
  return '<!--guide-extra-->'+groups.map(group=>{
    const {anchor:key,title,entries}=group;
    const body=entries.map(guideEntry).join('');
    if(slot==='spending')return `<div id="${key}" class="scroll-focus">${body}</div>`;
    if(slot.startsWith('timeline-'))return `<section id="${key}" class="guide-section scroll-focus"><h4>${esc(title)}</h4>${body}</section>`;
    if(key==='questions-across-meetings'){
      return `<section id="${key}" class="guide-section scroll-focus"><h2>${esc(title)}</h2>${body}</section>`;
    }
    return `<details id="${key}" class="guide-detail scroll-focus"><summary>${esc(title)}</summary>${body}</details>`;
  }).join('')+'<!--/guide-extra-->';
}
const sourceHelpPath='sources/#using-sources';
const sourceHelp='Follow a link to read the original record or listen to a meeting. Site search covers the guide and source notes. To search a linked document, open it first.';
function sourceView(){
  const {groups,sources,intro,credits}=GuideData;
  const local=html=>html.replaceAll('href="#csb-source-',`href="${esc(siteBase)}sources/#csb-source-`)
    .replaceAll('href="https://coloradostreetbridgeproject.com/who-said-what/',`href="${esc(siteBase)}who-said-what/`)
    .replaceAll('href="https://coloradostreetbridgeproject.com/preserved-records/',`href="${esc(siteBase)}preserved-records/`);
  const citeMap=new Map();
  for(const group of groups)for(const entry of group.entries){
    const seen=new Set();
    for(const cite of entry.cites){
      if(seen.has(cite.number))continue;
      seen.add(cite.number);
      if(!citeMap.has(cite.number))citeMap.set(cite.number,[]);
      citeMap.get(cite.number).push({id:cite.id,path:group.path,title:group.title,text:entry.text});
    }
  }
  // The news directory links to this note outside the numbered guide passages.
  citeMap.get(47).push({id:'pnow-2020-budget',path:'news-and-commentary/',title:'News & commentary',text:'April 20, 2020 · '+newsHeadings['pnow-2020-budget']});
  let from;
  try {from=sessionStorage.getItem('guide-citation');}catch{}
  const notes=sources.map(({number,title,html})=>{
    const refs=citeMap.get(number)||[];
    const previous=refs.find(ref=>ref.id===from);
    const back=previous?`<p class="source-back"><a href="${esc(siteBase+previous.path)}#${previous.id}">← Return to passage</a></p>`:'';
    const links=refs.map(ref=>`<li><a href="${esc(siteBase+ref.path)}#${ref.id}">${esc(ref.title)} · ${esc(ref.text.length>94?ref.text.slice(0,94).replace(/\s+\S*$/,'')+'…':ref.text)}</a></li>`).join('');
    const passages=refs.length?`<details class="source-passages"><summary>Selected passages (${refs.length})</summary><ul>${links}</ul></details>`:'';
    return `<details id="csb-source-${number}" class="csb-source scroll-focus"><summary>${esc(title)}</summary>${back}${local(html)}${passages}</details>`;
  }).join('');
  let n=0;
  const illustrated=groups.flatMap(g=>g.entries.filter(e=>e.images).map(e=>({n:e.images[0],href:siteBase+g.path+'#'+e.ids[0]}))).sort((a,b)=>a.n-b.n);
  const figures=local(credits).replace(/<h3>Figure (\d+)<\/h3>/g,(_,number)=>{
    const item=illustrated[n++];
    return `<h3 id="figure-${number}" class="scroll-focus" tabindex="-1"><a href="${esc(item.href)}">Figure ${number}</a></h3>`;
  });
  return head('','Sources','Choose a source to see the original record and where the guide uses it.',true)+
    `<div class="source-notes">
    <details class="guide-detail" id="using-sources"><summary>How to use the sources</summary><p>${esc(sourceHelp)}</p><p>The full review covers project records through ${formatDate(reviewDates.baseline)}. Later additions and checks carry their own dates.</p>${local(intro)}</details>
    <p class="quick-links"><a href="${esc(siteBase)}sources/#illustrations">Illustration sources</a></p>${notes}<section id="illustrations" class="scroll-focus" tabindex="-1">${figures}</section></div>`;
}

// Reuse the history images, captions and credits. Passage IDs stay on Bridge history.
function timelineIllustration(id){
  const entry=GuideData.groups.find(g=>g.anchor==='earlier-fences').entries.find(e=>e.ids.includes(id));
  return guideFigure(entry,'class="guide-passage"','',esc(entry.text));
}
function timelineView(){
  const path=esc(routeHref('timeline'));
  const years=Array.from(firstByYear.keys(),year=>`<a href="${path}#year-${year}">${year}</a>`).join('');
  return head('02','Project timeline',`Pasadena has debated how to protect people at the bridge since the 1930s. Officials discussed <a href="${esc(routeHref('alternatives/landscaping'))}" data-route="alternatives/landscaping">landscaping</a> and <a href="${esc(routeHref('alternatives/staffing'))}" data-route="alternatives/staffing">patrols</a> in both 2017 and 2024.`,true)+
    `<nav class="timeline-shortcuts" aria-label="Jump to a year or topic">
      <div class="timeline-years">${years}</div>
      <div class="timeline-topics"><a href="${path}#early-safety">Before 2017</a><a href="${path}#forecast-heading">Schedule changes</a><a href="${path}#project-delays">Delays</a></div>
    </nav>
    <h2 id="early-safety" class="scroll-focus" tabindex="-1">Early safety measures</h2>`+
    steps(earlyTimeline,true)+
    `<h2 id="chronology" class="scroll-focus" tabindex="-1">The current barrier project</h2>`+
    steps(projectTimeline,true)+forecastComparison()+
    `<section id="project-delays" class="scroll-focus" tabindex="-1"><h2>What delayed the project?</h2>${extras('delays')}</section>`;
}
function historyView(){
  const [opening,preservation]=bridgeHistory.paragraphs;
  return head('',esc(bridgeHistory.title),esc(opening))+
    `<div class="bridge-history-note"><p>${esc(preservation)}</p>${extras('history')}<nav aria-label="Bridge history"><a href="https://www.pbssocal.org/shows/lost-la/colorado-street-bridge-the-birth-of-a-pasadena-landmark" target="_blank" rel="noopener noreferrer">Archival photos at PBS SoCal ↗</a><a href="https://www.nps.gov/places/colorado-street-bridge.htm" target="_blank" rel="noopener noreferrer">National Park Service history ↗</a></nav></div>`;
}
function steps(items, year=false){
  return `<div class="timeline ${year?'year-timeline':''}">${items.map(s=>{
    const start=year&&s.date.match(/\d{4}/)?.[0];
    const jump=start&&firstByYear.get(start)===s.id?` id="year-${start}" tabindex="-1"`:'';
    // Keep each paragraph as plain text for search. Link selected phrases to the dated speaker records.
    const discussion=(s.discussion||[]).map(([text,...links])=>{
      let paragraph=esc(text);
      for(const [phrase,id] of links){
        const label=esc(phrase);
        paragraph=paragraph.replace(label,`<a href="${esc(routeHref('speakers')+'#'+id)}" data-route="speakers/all/${esc(id)}">${label}</a>`);
      }
      return `<p>${paragraph}</p>`;
    }).join('');
    const note=s.note?s.note.split('\n\n').map(p=>`<p>${esc(p)}</p>`).join(''):'';
    const illustration=s.figureId?timelineIllustration(s.figureId):'';
    const historyLink=s.history?`<p><a href="${esc(routeHref('history'))}#${esc(s.history)}">${s.history==='earlier-fences'?'Bridge history · Early safety measures':'Bridge history · The original seating areas'}</a></p>`:'';
    const designs=year&&s.id==='7'?`<p><a href="${esc(routeHref('alternatives/gallery'))}" data-route="alternatives/gallery">Compare the designs</a></p>`:'';
    return `<article class="timeline-item"${year?` id="timeline/${esc(s.id)}" tabindex="-1"`:''} data-timeline-id="${esc(s.id??'')}">
      <div class="timeline-date${jump?' scroll-focus':''}"${jump}>${esc(s.date)}</div>
      <div class="timeline-entry"><h3>${esc(s.title)}</h3><p>${esc(s.text)}</p>${discussion}
        <details><summary>${year?esc(s.summary||'Details and sources'):'Read the supporting record'}</summary>${note}${illustration}${historyLink}${s.support || ''}${year&&s.id==='9'?`<p>${designReview}</p><p>After the Council approves a concept, the City still has to finish the plans and environmental review, secure funding and award a construction contract.</p>`:''}${citations(s.page,s.refs,s.links)}${designs}${year?extras('timeline-'+s.id):''}</details>
      </div></article>`;
  }).join('')}</div>`;
}

function overview(){return `
  <article class="feature-card lead overview-summary">
    <header class="intro">
      <div class="intro-copy">
        <p class="eyebrow">Pasadena · Colorado Street Bridge</p>
        <h1>Why is the temporary fence still up?</h1>
        <p class="large">In the first half of 2017, deaths by suicide and suicide attempts rose at the Colorado Street Bridge. That summer, Pasadena put temporary fencing around the bridge’s 20 seating areas.</p>
        <p class="large">The City extended the fence along the entire bridge in September 2018. By November 2026, it still hadn’t chosen a permanent design.</p>
      </div>
      <div class="bridge-figure-group" id="bridge-photograph">
        <figure class="bridge-image" id="passage-4"><a href="${esc(siteBase)}bridge.jpeg" target="_blank" rel="noopener noreferrer" aria-label="Open the larger bridge photograph"><img src="${esc(siteBase)}bridge-preview.webp" alt="The Colorado Street Bridge after its 1993 restoration, with concrete arches following the curve across the Arroyo Seco." width="620" height="250"></a><figcaption>After the 1993 restoration. BCA Associates.</figcaption></figure>
        <div class="figure-links"><a href="${esc(siteBase)}bridge.jpeg" target="_blank" rel="noopener noreferrer">Enlarge photograph</a><a href="https://www.cityofpasadena.net/commissions/wp-content/uploads/sites/31/HRTR-Colorado-Street-Bridge_11072019.pdf#page=20" target="_blank" rel="noopener noreferrer">Image source</a></div>
      </div>
    </header>
    <section class="overview-row">
      <h2>Why did the City extend the fence?</h2>
      <div>
        <p>In April 2018, the City Council voted unanimously to pursue a permanent barrier.</p>
        <p>Four people died by suicide at the bridge in the first eight months of 2018. On August 27, Public Works asked for a bid to extend the fence. On September 2, first responders spent hours helping another person to safety. The City Manager then ordered emergency fencing for the rest of the bridge.</p>
        <div class="overview-links"><a href="${esc(routeHref('timeline/0'))}" data-route="timeline/0">The 2017 fence</a><a href="${esc(routeHref('timeline/2'))}" data-route="timeline/2">The emergency order</a><a href="${esc(routeHref('evidence/research'))}" data-route="evidence/research">How barriers can help</a></div>
      </div>
    </section>
    <section class="overview-row">
      <h2>What delayed the project?</h2>
      <div>
        <p>The City planned to show residents full-size models of the designs. The pandemic delayed the work. In 2021, the Public Safety Committee asked for more options from local architects and more public input. No one applied when the City first sought a new consultant.</p>
        <p>In July 2024, the committee reviewed two designs. Members disagreed on whether to move ahead with one of them or keep looking at other options. The committee sent neither design to the Council.</p>
        <div class="overview-links"><a href="${esc(siteBase)}timeline/#project-delays">See the timeline</a><a href="${esc(routeHref('alternatives/gallery'))}" data-route="alternatives/gallery">Compare the designs</a></div>
      </div>
    </section>
    <section id="who-decides" class="overview-row scroll-focus" tabindex="-1">
      <h2>What still needs to happen?</h2>
      <div>
        <p>In a ${link('November 2026 report',urls.q127)}, City staff said they still needed direction from the Public Safety Committee. ${designDecision}</p>
        <p>Pasadena budgeted $2.874 million for design. City records reviewed through ${formatDate(reviewDates.statusCheck)} show no confirmed funding or start date for construction.</p>
        <div class="overview-links"><a href="${esc(routeHref('budget'))}" data-route="budget">Funding and costs</a></div>
      </div>
    </section>
  </article>
  `;}

const designStatuses = Object.freeze({
  'temporary-fence':'Photograph in the City’s July 2024 presentation',
  'metal-pickets':'Design under review in July 2024',
  'vertical-webmesh':'Design under review in July 2024',
  'canted-webmesh':'Listed as eliminated in the July 2024 review'
});
const designIllustrations=[
['temporary-fence','Temporary chain-link fence',6,1389,525,'Photograph looking along the bridge roadway, with chain-link fencing on both sides.','The presentation does not say when the photograph was taken.'],
['metal-pickets','Metal picket concept',12,734,820,'City concept rendering with closely spaced vertical metal pickets beside the bridge lamps.','The metal pickets are closely spaced upright bars.'],
['vertical-webmesh','Vertical webmesh concept',13,734,820,'City concept rendering with upright posts supporting fine mesh along the balustrade.','Upright posts support the vertical mesh.'],
['canted-webmesh','Canted webmesh concept',14,734,820,'City concept rendering with angled posts supporting mesh over the edge of the sidewalk.','Angled posts support the mesh. The summary of commission feedback on slide 16 says this option was eliminated.']
];
function openIllustration(key,trigger){
  const illustration=designIllustrations.find(item=>item[0]===key);
  // On a phone the native image page supports zoom without a smaller dialog.
  if(!illustration || (typeof matchMedia==='function' && matchMedia('(max-width: 44rem)').matches))return false;
  const dialog=document.createElement('dialog');
  if(typeof dialog.showModal!=='function')return false;
  const [file,title,page,width,height,alt,caption]=illustration;
  const imageUrl=siteBase+'assets/illustrations/'+file+'.jpeg';
  dialog.className='image-viewer';
  dialog.setAttribute('aria-labelledby','image-view-title');
  dialog.setAttribute('aria-describedby','image-view-caption');
  dialog.innerHTML=`<form method="dialog" class="image-view-close"><button type="submit" autofocus>Close image</button></form><h2 id="image-view-title">${esc(title)}</h2><p class="design-status">${esc(designStatuses[file])}</p><figure><img src="${esc(imageUrl)}" width="${width}" height="${height}" alt="${esc(alt)}"><figcaption id="image-view-caption">${esc(caption)}</figcaption></figure><p class="image-view-links"><a href="${esc(imageUrl)}" target="_blank" rel="noopener noreferrer">Open full-size image</a><a href="${esc(urls.p2024+'#page='+page)}" target="_blank" rel="noopener noreferrer">View source presentation · City of Pasadena · July 17, 2024 · Slide ${page}</a></p>`;
  dialog.addEventListener('close',()=>{dialog.remove();if(trigger.isConnected)trigger.focus({preventScroll:true});},{once:true});
  document.body.append(dialog);
  dialog.showModal();
  return true;
}
const designGalleryTitle='Which designs were still under review in July 2024?';
const designGalleryIntro='By July 2024, the City was considering two designs. One used mesh held by upright posts. The other used closely spaced metal bars. The City had set aside a third design that used angled posts. The City’s July 17, 2024 presentation included an undated photo of the temporary fence and illustrations of all three designs.';
function designGallery(){
  const figures=designIllustrations.map(([file,title,page,width,height,alt,caption])=>{
    const image=esc(siteBase+'assets/illustrations/'+file+'.jpeg');
    return `<figure aria-labelledby="design-${file}">
      <p class="design-status">${esc(designStatuses[file])}</p>
      <h3 id="design-${file}">${esc(title)}</h3>
      <a href="${image}" data-enlarge-image="${file}" aria-label="View larger image of ${esc(title)}. ${esc(alt)}"><img src="${image}" width="${width}" height="${height}" loading="lazy" decoding="async" alt="${esc(alt)}"></a>
      <figcaption>${esc(caption)}
        <div class="design-links">
          <a class="image-enlarge-link" href="${image}" aria-label="Full-size image of ${esc(title)}">Full-size image</a>
          <a class="source-link" href="${esc(urls.p2024+'#page='+page)}" target="_blank" rel="noopener noreferrer" aria-label="City presentation, slide ${page}, Pasadena, July 17, 2024">City presentation, slide ${page}</a>
        </div>
      </figcaption>
    </figure>`;
  }).join('');
  return `<section class="design-gallery" aria-labelledby="design-gallery-title"><h2 id="design-gallery-title" class="scroll-focus" tabindex="-1">${designGalleryTitle}</h2><p class="topic-orientation">${designGalleryIntro}</p><div class="design-grid">${figures}</div>
    <p class="locator-note">Images courtesy of the City of Pasadena. The earlier curved-mesh models and the February 2020 request for an enclosure came at different stages of the project. <a href="${esc(routeHref('timeline/2020-02-03'))}" data-route="timeline/2020-02-03">Read the February 2020 record.</a></p></section>`;
}

function topicExchangeLink(key){
  const route='speakers/all?topic='+key;
  // With scripts off, a topic link still leads to the first matching exchange.
  const first=speakerEntries('all',key)[0];
  const href=routeHref('speakers')+'?topic='+encodeURIComponent(key)+(first?'#'+first.remark.id:'');
  return `<nav class="related-reading" aria-label="Continue reading"><a href="${esc(href)}" data-route="${esc(route)}">Read the exchanges on ${esc(speakerTopicLabel(key).toLowerCase())} →</a></nav>`;
}
// Keep each passage and its source anchors with the meeting that prompted it.
function topicSteps(key){
  const groups=GuideData.groups.filter(g=>g.slot===key);
  const entries=speakerEntries();
  return topics[key].steps.map(step=>{
    const passages=(step.groups||[]).map(anchor=>{
      const group=groups.find(g=>g.anchor===anchor);
      return `<!--guide-extra--><div id="${esc(anchor)}" class="scroll-focus">${group.entries.map(guideEntry).join('')}</div><!--/guide-extra-->`;
    }).join('');
    const remarks=(step.remarks||[]).map(id=>{
      const {person,remark}=entries.find(e=>e.remark.id===id);
      return `<a class="source-link" href="${esc(routeHref('speakers')+'#'+id)}" data-route="speakers/all/${esc(id)}">${esc(person.name)} · ${esc(remark.time)}</a>`;
    }).join('');
    const links=remarks?`<p>Selected remarks · approximate recording times</p><div class="evidence-links">${remarks}</div>`:'';
    return {...step,support:passages+links};
  });
}
function alternatives(key){
  if(!Object.hasOwn(topics,key)){
    const cards=Object.entries(topics).map(([id,t])=>`<article class="approach-card"><h3><a class="approach-link" href="${esc(routeHref('alternatives/'+id))}" data-topic="${id}">${esc(t.name)}</a></h3><p>${esc(t.sub)}</p></article>`).join('');
    return head('03','What alternatives were studied?','Compare the upright barrier designs and explore other ways the City considered protecting people on the bridge.')+
      `<p class="quick-links"><a href="${esc(routeHref('alternatives'))}#other-approaches">Skip to netting, landscaping, patrols, and technology</a></p>`+designGallery()+extras("designs")+
      `<h2 id="other-approaches" class="scroll-focus" tabindex="-1">Other approaches studied</h2><div class="approach-grid">${cards}</div>`;
  }
  const t=topics[key];
  const navigation=`<nav class="topic-menu" aria-label="Approaches considered">${Object.entries(topics).map(([id,x])=>`<a href="${esc(routeHref('alternatives/'+id))}" data-topic="${id}" aria-current="${key===id?'page':'false'}">${esc(x.name)}</a>`).join('')}</nav>`;
  return head('03',esc(t.name),esc(t.answer))+
    `<p class="quick-links"><a href="${esc(routeHref('alternatives'))}" data-route="alternatives">← All barrier designs and alternatives</a></p>
    <div class="topic-layout"><div class="topic-main"><h2 id="topic-title" class="scroll-focus" tabindex="-1">${esc(t.title)}</h2>${steps(topicSteps(key))}
      <div class="note"><h2 class="note-heading">Findings and limits</h2><p>${esc(t.limit)}</p>${citations(t.limitPage,t.limitRefs)}</div>${topicExchangeLink(key)}
    </div>${navigation}</div>`;
}

function localCounts(){return `<section class="evidence-section" id="local-counts" tabindex="-1"><h2 id="counts-title">What do the Pasadena records show?</h2>
<article data-evidence-id="9" data-search-title="Local death counts and gaps in the record" aria-labelledby="counts-title" class="feature-card wide">
<p>The records do not give a complete total for deaths at the bridge since the temporary fence went up. Police recorded two deaths by suicide in 2016 and ten in 2017. Pasadena fenced the seating areas in 2017 and extended the fence in September 2018. The annual counts for 2017 and 2018 each include months before and after the work.</p>
<p>The police table ends on June 13, 2021. Police Lieutenant Brad May later gave counts for 2022 and part of 2023. The records reviewed give no counts for 2024 through 2026.</p>
<table class="local-counts-table"><caption>Police Department table presented August 18, 2021</caption><thead><tr><th scope="col">Year or period</th><th scope="col">Deaths</th></tr></thead><tbody><tr><th scope="row">2015</th><td>4</td></tr><tr><th scope="row">2016</th><td>2</td></tr><tr><th scope="row">2017</th><td>10</td></tr><tr><th scope="row">2018</th><td>4</td></tr><tr><th scope="row">2019</th><td>1</td></tr><tr><th scope="row">2020</th><td>0</td></tr><tr><th scope="row">2021 through June 13 only</th><td>1</td></tr></tbody></table>
<p class="quiet">The table covers January 1, 2015 through June 13, 2021. Its last row is not a full-year 2021 count.</p>
<p>The ${link('September 2018 Public Works report',urls.fenceReport2018+'#page=1')} lists nine deaths in 2017. The later police table lists ten. The records don’t explain the difference. This guide uses the police count. <a href="${esc(siteBase)}sources/#csb-source-3">See both accounts in Source 3</a>.</p>
<p>${link('2021 staff report · Police tables · p. 2',urls.r2021+'#page=2')} ${link('Transcribed death and incident tables',urls.transcriptions+'#police-2021')}</p>
<table class="local-counts-table"><caption>Counts reported to the Public Safety Committee on November 15, 2023</caption><thead><tr><th scope="col">Year or period reported</th><th scope="col">Deaths reported</th></tr></thead><tbody><tr><th scope="row">2022</th><td>4</td></tr><tr><th scope="row">2023 as of the November 15 meeting</th><td>2</td></tr></tbody></table>
<p>May distinguished deaths from attempts. Public Works Director Tony Olmos repeated the figures later in the meeting and confirmed they referred to the bridge.</p><p>${link('May’s oral update · Open the recording, then skip to 00:25:22',urls.v2023)} ${link('Olmos’s clarification · Open the recording, then skip to 00:56:12',urls.v2023)}</p>
<p class="quiet">The figures and approximate times were checked against the official recording. Adding the report’s separate incident categories to the death counts would give a misleading total.</p></article>${extras('local-counts')}</section>`;}

function evidence(){return head('04','What does the evidence tell us?','Compare local records with research on how barriers can help.')+`
  <nav class="section-jumps evidence-jumps" aria-label="On this page"><a href="${esc(routeHref('evidence/local-counts'))}" data-route="evidence/local-counts">Local death counts</a><a href="${esc(routeHref('evidence/research'))}" data-route="evidence/research">Research findings</a><a href="${esc(routeHref('evidence/design-criteria'))}" data-route="evidence/design-criteria">Design questions</a></nav>
  <div class="evidence-copy">${localCounts()}
<section class="evidence-section" id="research" tabindex="-1"><h2 id="research-title">How can a barrier help?</h2>
<article data-evidence-id="1" data-search-title="How can a barrier help?" aria-labelledby="research-title" class="feature-card lead">
<p>At England’s Clifton Suspension Bridge, staff said they had more time to reach people after the barriers went up. Fewer people died even though the number of incidents didn’t fall.</p>
<p>The bridge also had cameras and patrols. The study couldn’t tell how much of a difference the extra time made on its own. Other studies give no single duration for a crisis that applies to everyone.</p>
${citations(18,'19, 29',[['Bennewith, Nowers & Gunnell · 2011 · European Journal of Public Health',urls.clifton],['2024 presentation · p. 43',urls.p2024+'#page=43']])}</article>
<article data-evidence-id="2" class="feature-card"><h3>Would deaths move elsewhere?</h3>
<p>After Toronto put up a barrier at the <a href="${esc(siteBase)}sources/#csb-source-30">Bloor Viaduct</a>, deaths by suicide at bridges fell across the city. The length of the study mattered. When researchers followed the trend for 17 years, they found no clear rebound.</p>
<p>A 2025 review of several studies found no clear increase at other sites. Overall, fewer people died by the same method. When the researchers counted deaths by all methods together, they found no clear decrease. They also had limited data for some sites.</p>
${citations(32,'30',[['Bloor Viaduct follow-up · 2025','https://pmc.ncbi.nlm.nih.gov/articles/PMC11562882/'],['2025 review',urls.too]])}</article>${extras('research')}</section>
<section class="evidence-section" id="design-criteria" tabindex="-1"><h2 id="design-criteria-title">Can research tell Pasadena which design to choose?</h2>
<article data-evidence-id="3" data-search-title="Choosing a design for Pasadena" aria-labelledby="design-criteria-title" class="feature-card">
<p>The Swiss study Pasadena cited found no statistically significant difference between nets and vertical barriers. That doesn’t prove they work equally well. The researchers found larger reductions in deaths where protection covered the entire site.</p>
<p>Pasadena also considered how each design would look, how crews could build it and how it might affect emergency responders. In 2024, engineers still had questions about using netting at this bridge.</p>
${citations(26,'5, 16–17',[['Swiss study',urls.hemmer],['Preliminary assessment · p. 37',urls.p2024+'#page=37']])}</article>
<article data-evidence-id="0" class="feature-card wide"><h3>Height depends on the measurement point</h3><p>In April 2018, the task force recommended a minimum height of 7 feet 6 inches above the highest foothold. The City FAQ, checked ${formatDate(reviewDates.heightFAQ)}, describes a range of 8 to 11 feet above the nearest toehold. It says the designs the City presented use 10 feet.</p>
<p>Both measurements start at a place where someone could put a foot. The wording and dates differ. These records alone don’t tell us whether the City formally changed the height requirement.</p><p>${link('Public Safety · April 18, 2018 · Presentation · PDF p. 34',urls.p2018+'#page=34')} ${link('City height FAQ',urls.project)}</p></article></section>
</div>`;}

function surveysView(){
  return head('','What did people say in the surveys?','Pasadena asked for feedback on barrier designs in 2021 and again in 2023–2024.')+`
<div class="evidence-copy"><section class="evidence-section" id="surveys" aria-labelledby="view-heading">
<p id="survey-limits">Both surveys were voluntary. The results reflect the views of those who replied. The questions changed between surveys, so the results can’t tell us whether public opinion changed.</p>
<article data-evidence-id="8" data-search-title="2021 survey results" aria-labelledby="survey-2021-title" aria-describedby="survey-limits" class="feature-card wide">
<h2 id="survey-2021-title"><span id="surveys/8" class="route-anchor">2021 survey results</span></h2>
<p>From March 4 to May 31, 2021, the City received 2,268 responses. Of the 1,038 people who ranked the designs, 462 (44.5%) put Option B first. That design curved inward along the entire bridge.</p>
<div class="ranking-scroll" tabindex="0" role="region" aria-label="2021 design rankings">
<table class="survey-table"><caption>Design rankings from 1,038 respondents</caption><thead><tr><th scope="col">Design</th><th scope="col">First choice</th><th scope="col">Share</th></tr></thead><tbody><tr><th scope="row">Curved-curved mesh (Option B)</th><td>462</td><td>44.5%</td></tr><tr><th scope="row">Pickets (Option C)</th><td>360</td><td>34.7%</td></tr><tr><th scope="row">Curved-straight mesh (Option A)</th><td>216</td><td>20.8%</td></tr></tbody></table>
</div>
<p>Staff also reviewed 622 written comments. They reported that 44% of those comments favored no barriers and a return to the bridge’s original state. Staff counted comments separately from design rankings.</p>
<p>On April 20, 2021, the Historic Preservation Commission voted to recommend Option B with changes. Eight members voted in favor, none voted against and one was absent. The commission’s role was advisory.</p>
${citations(9,'9',[['Public Safety · August 18, 2021 · Survey · PDF p. 3',urls.r2021+'#page=3'],['Historic Preservation · April 20, 2021 · Minutes · PDF p. 2',urls.hpc2021],['Survey table',urls.transcriptions+'#survey-2021']])}${extras('surveys','rankings-and-comments-2021')}</article>
<article data-evidence-id="4" data-search-title="2024 survey results" class="feature-card" aria-labelledby="survey-2024-title" aria-describedby="survey-limits"><h2 id="survey-2024-title"><span id="surveys/4" class="route-anchor">2024 survey results</span></h2>
<p>From October 27, 2023 to February 29, 2024, the City received 678 responses. The records don’t say how many people answered each question.</p>
<p>Among those who answered whether the bridge needed a vertical barrier, 57% said no and 43% said yes. Asked whether one would help prevent suicides, 40% said yes, 33% said no and 27% were unsure.</p>
<p>Some people skipped the design ranking. Metal pickets ranked first for material and design. The City reported 81% support for added lighting. Separately, the Historic Preservation Commission unanimously supported lighting under the bridge railing.</p>
<p>${link('Public Safety · July 17, 2024 · Survey summary · PDF p. 18',urls.p2024+'#page=18')} ${link('Survey charts · PDF p. 19',urls.p2024+'#page=19')} ${link('Commission feedback · PDF p. 16',urls.p2024+'#page=16')}</p>${extras('surveys','survey-education-july-2024')}</article></section></div>`;
}

function budgetView(){
  return head('','Project budget','')+`
<div class="evidence-copy"><section class="evidence-section" id="funding" tabindex="-1"><h2 id="funding-title"><span id="budget/6" class="route-anchor">What has Pasadena paid for?</span></h2>
<article data-evidence-id="6" data-search-title="Project funding and the design schedule" aria-labelledby="funding-title" class="feature-card wide">
<p>Pasadena’s capital plan lists an approved project budget of $2,874,000 for the design phase. The records reviewed show no funding commitment for construction.</p>
<div class="stat-pair">
  <div><span class="context">Spending through ${formatDate(financePeriod)}</span> <b>$1,475,508</b> <span>The report through September 30, 2026, showed the same budget and spending totals for project 73324.</span></div>
  <div><span class="context">Target for the design phase</span> <b>December 31, 2027</b> <span>The November 10, 2026 Finance Committee packet lists the project as “Planning.” Staff still needed direction on a design. The report gives no presentation dates or construction start date.</span></div>
</div>
<p>Pasadena used part of the design budget for temporary fencing, full-size models and public outreach. The spending total alone doesn’t show how much of the remaining money the City has already committed.</p>
<h2>How much would construction cost?</h2>
<p>In April 2026, City Engineer Brent Maue estimated it would cost about $4 million to build the barrier. That estimate covered construction alone. The City’s 2021 estimate of $4 million to $6 million also included finishing the design. We can’t tell from those estimates whether construction costs fell.</p>
<div class="evidence-links">${link('Year-end report through June 30, 2026 · PDF p. 184',urls.q426)}${link('First-quarter report through September 30, 2026 · PDF p. 77',urls.q127)}${link('April 2026 Finance recording',urls.v2026)}</div>
<details class="funding-detail"><summary>Budget details and supporting records</summary>
${extras('spending')}
<p class="budget-plan">The ${link("adopted FY 2027–2031 capital plan · project 73324 · PDF p. 10",urls.cip2027)} carries the reduced budget forward with no new appropriation. It lists $774,000 from the General Fund, $100,000 in Gas Tax funding and $2 million under ARPA. The plan says design and environmental work will continue in fiscal year 2027.</p>
<p class="quiet">In May 2023, Council assigned the General Fund to cover unpaid ARPA commitments. The federal reports give no spending figure for this bridge. The City’s records do not establish how much is currently available after outstanding commitments. <a href="${esc(siteBase)}sources/#csb-source-41">Funding records in Source 41</a>.</p><p><a class="source-link" href="https://www.cityofpasadena.net/public-works/wp-content/uploads/sites/29/04-Streets-and-Streetscapes-2.pdf#page=8" target="_blank" rel="noopener noreferrer">FY2023 adopted capital budget, project 73324, PDF p. 8</a> <a class="source-link" href="https://ww2.cityofpasadena.net/2025%20Agendas/Jun_09_25/AR%203.pdf#page=2" target="_blank" rel="noopener noreferrer">June 9, 2025 staff report, p. 2</a> <a class="source-link" href="https://ww2.cityofpasadena.net/2025%20Agendas/CC%20MINUTES/2025%2006%2009%20CC%20MIN.pdf#page=4" target="_blank" rel="noopener noreferrer">June 9 approved Council minutes, pp. 4 and 6</a> <a class="source-link" href="https://ww2.cityofpasadena.net/2025%20Agendas/Jul_21_25/AR%2014.pdf#page=2" target="_blank" rel="noopener noreferrer">July 21, 2025 staff report, pp. 2–4</a> <a class="source-link" href="https://ww2.cityofpasadena.net/2025%20Agendas/CC%20MINUTES/2025%2007%2021%20CC%20MIN.pdf#page=8" target="_blank" rel="noopener noreferrer">July 21 approved Council minutes, pp. 8–9 and 12</a></p><p class="quiet">${link("City project page",urls.project)} · Checked ${formatDate(reviewDates.projectPage)}.</p><p class="quiet">Financial activity through ${formatDate(financePeriod)}. Source row checked ${formatDate(reviewDates.financeRow)}.</p>${citations(20,'41',[['Finance & Audit · August 24, 2026 · PDF p. 184 excerpt',urls.financeExcerpt],['Public Safety · August 18, 2021 · Fiscal section · PDF p. 5',urls.r2021+'#page=5'],['Checked financial table',urls.transcriptions+'#finance-2026']])}</details></article>${extras('funding')}</section>
</div>`;}


const views = ['overview','timeline','alternatives','evidence','surveys','budget','speakers','meetings','news','history'];
const sectionPaths = Object.freeze({overview:'',timeline:'timeline',alternatives:'alternatives-studied',evidence:'evidence-and-limits',surveys:'surveys',budget:'budget',history:'bridge-history',speakers:'who-said-what',meetings:'meetings-and-documents',news:'news-and-commentary',search:'search',sources:'sources'});
const sectionLabels = Object.freeze({overview:'Overview',timeline:'Timeline',alternatives:'Alternatives studied',evidence:'Evidence & limits',surveys:'Surveys',budget:'Budget',history:'Bridge history',speakers:'Who said what',meetings:'Meetings & documents',news:'News & commentary',search:'Search results',sources:'Sources'});
const evidenceSections = Object.freeze(['local-counts','research','design-criteria']);
const descriptions={sources:'Read the source notes, meeting references, research and image credits for the Colorado Street Bridge project guide.',overview:'An independent guide to Pasadena’s Colorado Street Bridge barrier project, with a decision timeline and links to City records and recordings.',timeline:'Trace Pasadena’s efforts to prevent suicide at the Colorado Street Bridge from the 1930s to the current barrier project, with records and meeting excerpts.',alternatives:'Read the local reviews of netting, landscaping, staffing, and cameras for the Colorado Street Bridge.',evidence:'Compare local records for the Colorado Street Bridge with research on suicide prevention barriers.',surveys:'See the results of Pasadena’s 2021 and 2023–2024 surveys on barrier designs for the Colorado Street Bridge.',budget:'Compare the approved design budget, spending and construction estimates for Pasadena’s Colorado Street Bridge barrier.',history:'Explore the history of the Colorado Street Bridge, its restoration and Pasadena’s early prevention efforts before 2017.',meetings:'Find the Colorado Street Bridge project’s meeting records, presentations, minutes, recordings, and preserved City documents.',news:'Read historical reporting, project coverage, interviews, and commentary about the Colorado Street Bridge.',search:'Search the Colorado Street Bridge guide and its sources by name, date or topic. JavaScript is required for search.'};
const topicDescriptions={netting:'Follow Pasadena’s reviews of horizontal netting, engineering feasibility, and rescue access for the Colorado Street Bridge.',landscaping:'Read the Colorado Street Bridge discussions of trees, cacti, and landscaping, including the local terrain and access limits.',staffing:'Compare the Colorado Street Bridge discussions of patrols, staffing costs, response time, and the limits of continuous coverage.',technology:'Read proposals for cameras, motion detection, and ways to speak remotely with someone in crisis as possible additions to a Colorado Street Bridge barrier.'};
function pageMetadata({view,arg}) {
  const isTopic=view==='alternatives'&&Object.hasOwn(topics,arg);
  const person=view==='speakers'&&(arg==='other'||Object.hasOwn(speakerDirectory,arg))?arg:'all';
  const label=isTopic?topics[arg].name:person!=='all'?(person==='other'?'Other speakers':speakerDirectory[person].name):sectionLabels[view];
  const description=view==='speakers'?`Read ${speakerEntries().length} selected entries about the Colorado Street Bridge project, with earlier work, responses, source notes, and recording timestamps.`:isTopic?topicDescriptions[arg]:descriptions[view];
  return {title:view==='overview'?'Colorado Street Bridge Suicide Prevention Barrier | Project Guide':label+' | Colorado Street Bridge Project Guide',description,canonical:'https://coloradostreetbridgeproject.com/'+(sectionPaths[view]?sectionPaths[view]+'/':'')+(isTopic?arg+'/':''),robots:view==='search'?'noindex, follow':'index, follow'};
}
function updateMetadata(route) {
  const meta=pageMetadata(route);
  document.title=meta.title;
  for(const [selector,attribute,value] of [
    ['link[rel="canonical"]','href',meta.canonical],
    ['meta[name="description"]','content',meta.description],
    ['meta[property="og:title"]','content',meta.title],
    ['meta[property="og:description"]','content',meta.description],
    ['meta[property="og:url"]','content',meta.canonical],
    ['meta[name="twitter:title"]','content',meta.title],
    ['meta[name="twitter:description"]','content',meta.description],
    ['meta[name="robots"]','content',meta.robots]
  ]) { const element=document.querySelector(selector);if(element)element.setAttribute(attribute,value); }
}
// Resolve the deployment root once. Relative HTML links also work on GitHub project paths.
const siteBase = new URL(document.documentElement?.dataset?.siteRoot || './', location.href || 'https://coloradostreetbridgeproject.com/').pathname;
function routeHref(route) {
  const [path,query='']=route.split('?');
  const [raw,arg]=path.split('/');
  const view=Object.hasOwn(sectionPaths,raw)?raw:'overview';
  const base=siteBase+(sectionPaths[view]?sectionPaths[view]+'/':'');
  if(view==='alternatives' && Object.hasOwn(topics,arg))return base+arg+'/';
  if(view==='timeline' && arg==='who-decides' && !query)return siteBase+'#who-decides';
  if(view==='timeline' && arg==='forecast-heading' && !query)return base+'#forecast-heading';
  if(view==='timeline' && arg==='history')return siteBase+sectionPaths.history+'/';
  if(view==='evidence' && Object.hasOwn(GuideData.evidenceMoves,arg))return siteBase+GuideData.evidenceMoves[arg];
  if(view==='alternatives' && arg==='gallery' && !query)return base+'#design-gallery-title';
  if(raw==='about')return siteBase+(arg==='corrections'?'#corrections':'#about');
  if(view==='evidence' && (arg==='sources'||arg==='7'))return siteBase+sourceHelpPath;
  if(view==='evidence' && evidenceSections.includes(arg) && !query)return base+'#'+arg;
  return base+(arg||query?'#'+route:'');
}
const content = document.getElementById('content');
const searchInput = document.getElementById('search-input');
const searchForm = document.getElementById('search-form');
const menuToggle = document.getElementById('menu-toggle');
const mobileView = document.getElementById('mobile-view');
const mobileHeader = document.querySelector('.topbar');
let mobileHeaderHeight=null;
function syncHeaderHeight() {
  // Layout is unavailable during the static build. CSS supplies the fallback.
  if(!mobileHeader?.getBoundingClientRect || !document.documentElement?.style)return;
  const height=Math.ceil(mobileHeader.getBoundingClientRect().height);
  if(height===mobileHeaderHeight)return;
  mobileHeaderHeight=height;
  document.documentElement.style.setProperty('--mobile-header-height',height+'px');
}
if(mobileHeader && typeof ResizeObserver!=='undefined')new ResizeObserver(syncHeaderHeight).observe(mobileHeader);
addEventListener('resize',()=>{
  syncHeaderHeight();
  if(menuOpen && mobileHeaderHeight===0)closeMenu();
  checkFocus();
});
let menuOpen=false;
function closeMenu(focus=false) {
  menuOpen=false;
  document.documentElement.classList.remove('menu-open');
  menuToggle?.setAttribute('aria-expanded','false');
  if(focus)menuToggle?.focus();
}
menuToggle?.addEventListener('click',()=>{
  syncHeaderHeight();
  menuOpen=!menuOpen;
  document.documentElement.classList.toggle('menu-open',menuOpen);
  menuToggle.setAttribute('aria-expanded',String(menuOpen));
});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&menuOpen)closeMenu(true);});
// Keep the browser's native summary controls in the tab order, including after
// a deep link. Only non-interactive headings and passages need a tabindex.
function focusDestination(target,query=''){
  for(let el=target;el;el=el.parentElement)if(el.tagName==='DETAILS')el.open=true;
  if(target.tagName==='DETAILS')target=target.querySelector('summary');
  if(!target.matches?.('a[href],summary,input,select,button,[tabindex]'))target.tabIndex=-1;
  target.focus({preventScroll:true});
  target.scrollIntoView({block:'start',behavior:'instant'});
  if(!target.getBoundingClientRect)return;
  // On arrival the return bar may not yet be sticky. Reserve its full height
  // and use the first line of a wrapping inline anchor as the destination.
  const line=matchingLine(target,query);
  const align=()=>{
    if(!target.isConnected)return;
    // Native fragment navigation may clear focus after the deferred script.
    if(document.activeElement===document.body && target.tagName==='SUMMARY'
      && target.parentElement.id && location.hash==='#'+target.parentElement.id){
      target.focus({preventScroll:true});
    }
    if(document.activeElement!==target)return;
    const top=(line||target).getBoundingClientRect().top;
    const y=Math.max(0,scrollY+top-readingInset()-16);
    if(Math.abs(scrollY-y)>1)scrollTo({top:y,behavior:'instant'});
  };
  align();
  requestAnimationFrame(align);
  if(document.readyState!=='complete'){
    addEventListener('load',()=>requestAnimationFrame(align),{once:true});
  }
}
function readingInset(){
  const bar=content.querySelector('.return-search');
  return (mobileHeaderHeight||0)+(bar?.getBoundingClientRect().height||0);
}
// Prefer a line containing the entire query. The search index also matches
// aliases and record metadata, for which the record heading is the best target.
function matchingLine(target,query){
  if(!query||!target.matches||target.matches('summary,h1,h2,h3'))return null;
  const words=SearchText.terms(query);
  if(!words.length)return null;
  const walker=document.createTreeWalker(target,NodeFilter.SHOW_TEXT);
  for(let node=walker.nextNode();node;node=walker.nextNode()){
    const text=node.data;
    if(!text.trim()||node.parentElement.closest('.return-search')||!words.every(word=>SearchText.ranges(text,[word]).length))continue;
    const hit=SearchText.ranges(text,words)[0];
    if(!hit)continue;
    const range=document.createRange();
    range.setStart(node,hit.start);
    range.setEnd(node,hit.end);
    if(!range.getClientRects().length){
      for(let el=node.parentElement;el&&el!==target;el=el.parentElement)if(el.tagName==='DETAILS')el.open=true;
    }
    if(range.getClientRects().length)return range;
  }
  return null;
}
function revealFocus(el){
  if(!el?.closest?.('main,footer')||!el.matches('a,button,input,select,summary,[tabindex="0"]')||el.closest('.return-search')||el!==document.activeElement)return;
  const {top,bottom}=el.getBoundingClientRect();
  const min=readingInset()+9, max=innerHeight-9;
  const dy=top<min?top-min:bottom>max&&bottom-top<=max-min?bottom-max:0;
  if(Math.abs(dy)>1)scrollBy({top:dy,behavior:'instant'});
}
function checkFocus(){
  if(typeof requestAnimationFrame==='function')requestAnimationFrame(()=>revealFocus(document.activeElement));
}
document.addEventListener('focusin',e=>{
  if(menuOpen && e.target!==menuToggle && !e.target.closest('#site-sidebar')){
    closeMenu();
    const rect=e.target.getBoundingClientRect();
    if(rect.top<mobileHeaderHeight || rect.bottom>innerHeight)e.target.scrollIntoView({block:'center',behavior:'instant'});
  }
  checkFocus();
});

// Store reading state per history entry, including pages visited more than once.
// Filters and the submitted query live in the URL. Keep transient UI state out
// of shared links. Element positions are relative to the rendered page.
const readingControls='a[href],summary,button,input,select,[tabindex]';
function rememberPage(active=document.activeElement){
  if(!history.replaceState)return;
  const controls=[...document.querySelectorAll(readingControls)];
  const page={y:scrollY,control:controls.indexOf(active),
    open:[...document.querySelectorAll('details')].map(el=>el.open),
    rail:document.getElementById('site-sidebar').scrollTop};
  history.replaceState({...history.state,page},'');
  return page;
}
function restorePage(page){
  document.querySelectorAll('details').forEach((el,i)=>{
    if(i<page.open.length)el.open=page.open[i];
  });
  syncGroupToggle();
  const rail=document.getElementById('site-sidebar');
  rail.scrollTop=page.rail;
  const selected=document.querySelectorAll(readingControls)[page.control];
  const active=selected?.getClientRects().length?selected:content;
  active.focus({preventScroll:true});
  scrollTo({top:page.y,behavior:'instant'});
  checkFocus();
}
function visit(next,focus=true,clicked){
  const previous=readRoute();
  const leavingResults=previous.view==='search' && !next.startsWith(siteBase+'search/');
  const returning=next.startsWith(siteBase+'search/') && previous.view!=='search' && returnQuery
    && next===routeHref('search?q='+encodeURIComponent(returnQuery));
  const position=rememberPage(clicked);
  const state=leavingResults?{query:previous.query,results:position,fromResult:true}:
    returning?{page:history.state?.results}:
    next.startsWith(siteBase+'search/')||next===siteBase?{}:
    {query:returnQuery,results:history.state?.results};
  returnQuery=state.query||'';
  if((location.pathname||siteBase)+(location.search||'')+(location.hash||'')!==next)history.pushState(state,'',next);
  render(focus,state.page);
}

// Document-specific destinations supplement the preserved source records.
const preservedRemarkLinks = Object.freeze({
  'kennedy-enclosure':[{label:'Preserved February 2020 minutes · pp. 2–3',source:'minutes20200203'}],
  'tornek-urgency':[{label:'Preserved April 2019 minutes · pp. 2–3',source:'minutes20190417'},{label:'Preserved May 2019 minutes · pp. 2–3',source:'minutes20190515'}],
  'line-comparison':[{label:'Preserved February 2020 minutes',source:'minutes20200203'}]
});
function remarkSourceLinks(remark) {
  return (remark.links || []).flatMap(item=>item.source==='dropbox'&&preservedRemarkLinks[remark.id]?preservedRemarkLinks[remark.id]:[item]);
}
function remarkLinks(remark) {
  return remarkSourceLinks(remark).map(item => {
    let url = item.url || urls[item.source];
    if (item.page) url = url.split('#')[0] + '#page=' + item.page;
    const label = item.label + (item.time ? ' · Skip to ' + item.time : item.page ? ' · p. ' + item.page : '');
    return '<li>' + link(label,url) + '</li>';
  }).join('');
}
// Only explicit, dated follow-ups use the chronological label. Other existing
// outcomes remain in the source data but are not displayed or searched.
const datedFollowups = {
  'madison-staffing-2021':'first', 'madison-health-expertise':'all',
  'kennedy-enclosure':'first', 'markarian-staffing':'all',
  'olmos-health':'all', 'mossman-preservation':'all',
  'hampton-cushion':'last', 'augustin-cushion':'last'
};
function outcomeParts(remark) {
  const mode=datedFollowups[remark.id], text=remark.outcome, split=text.indexOf('. ')+2;
  if(mode==='all')return {event:text,note:''};
  if(mode==='first')return {event:text.slice(0,split).trimEnd(),note:text.slice(split)};
  if(mode==='last')return {event:text.slice(split),note:text.slice(0,split).trimEnd()};
  return {event:'',note:text};
}
// Roles for the represented meetings; the selector spans both offices.
// City biography: https://www.cityofpasadena.net/mayor/mayor-victor-gordo/
const gordoRolesByDate=Object.freeze({'2018-04-23':'Councilmember','2021-08-18':'Mayor','2023-11-15':'Mayor','2024-07-17':'Mayor'});
function speakerRole(person,remark){return (person===speakers.gordo&&remark&&gordoRolesByDate[remark.sortDate]) || person.role || (person===speakers.gordo?'Councilmember / mayor':'Councilmember');}
// Share these small copy edits between the displayed entries and search, while
// preserving the underlying speaker records and quotation/verification fields.
const remarkCopyEdits=Object.freeze({
  "jones-patrol": {
    "earlier": "The committee had requested further staffing analysis in November 2023. In July 2024, City staff estimated that round-the-clock patrols would cost at least about $600,000 a year for private security or $1.16 million for law enforcement. Staff listed training and mental health support as additional costs."
  },
  "johnson-regional": {
    "title": "Would deaths fall overall or move elsewhere?",
    "earlier": "Wilson had asked whether deaths would move to another location. Gordo followed with a question about deaths across the region at 01:31:15."
  },
  "gordo-2018-regional": {
    "earlier": "Public Health Director Michael Johnson had begun explaining the research in response to Wilson."
  },
  "wilson-timetable": {
    "context": "Wilson called attention to the project’s length, even after staff shortened the proposed design schedule.",
    "response": "Staff moved its design completion target from February 2021 to April 2020 and reduced the proposed contract from $700,000 to $500,000. Construction could begin in August 2020 if the City approved additional funding."
  },
  "mermell-staffing": {
    "response": "Gordo suggested adapting Old Pasadena’s host or guide program. Guides could watch for trouble, report concerns, and tell visitors about the bridge’s history. Members then discussed whether guides could physically intervene."
  },
  "mermell-return": {
    "context": "In his closing summary, Mermell described the further work needed before the project could return to the committee."
  },
  "delgado-three-designs": {
    "context": "Delgado discussed the proposed designs’ materials, appearance, and relationship to the bridge.",
    "earlier": "The replacement design team had developed three concepts through the 2023 review process.",
    "response": ""
  },
  "kennedy-staffing": {
    "earlier": "Hampton had proposed continuous staffing, and Gordo had suggested a host or guide model.",
    "response": ""
  },
  "kennedy-enclosure": {
    "response": "Staff and the design consultant were asked to return with a fuller comparison."
  },
  "line-comparison": {
    "response": "The presentation compared safety, appearance, and the relationship to the historic bridge."
  },
  "gordo-decoupling": {
    "response": "He also said the work remained incomplete."
  },
  "gordo-staffing": {
    "earlier": "Gordo had proposed a guide or host program in August 2021.",
    "response": "Gordo asked if having someone on the bridge could help prevent a crisis, even when there was little time to respond."
  },
  "madison-response": {
    "earlier": "In August 2021, Madison had asked how staff could respond quickly given the bridge’s length and curve."
  },
  "markarian-staffing": {
    "response": "Gordo asked about docents or volunteers during the day, Park Safety specialists in the evening and trained security at night."
  },
  "jones-continue": {
    "earlier": "",
    "response": "Olmos’s closing proposal also included responses to the committee’s questions and health expertise."
  },
  "jones-public-health": {
    "title": "Public Health’s role and whether deaths would move elsewhere"
  },
  "olmos-health": {
    "response": "Staff agreed to include health professionals when the project returned."
  },
  "markarian-buys-time": {
    "response": "She added that it gives notified first responders time to arrive."
  },
  "delgado-alternatives": {
    "response": "An off-camera respondent at 00:42:33 described the earlier alternatives review and the Council’s vertical-barrier direction. The speaker’s name and role remain unidentified."
  },
  "delgado-previous-council": {
    "earlier": "The Council had adopted the task-force recommendation in April 2018."
  },
  "delgado-cacti": {
    "context": "Delgado suggested cacti below the bridge and relayed a public suggestion for an apartment building below it."
  },
  "kramer-education": {
    "earlier": "The survey had shown uncertainty about both the need for a vertical barrier and whether it would work."
  },
  "hampton-netting": {
    "response": "He also said the project needed to move forward. The higher-capacity rescue-cushion question remained unanswered."
  },
  "hampton-mesh": {
    "response": "He also asked staff to return sooner and suggested cameras and motion detectors."
  },
  "hawkesworth-bridge-funds": {
    "response": "Public Works Director Greg de Vinck responded that redirecting the remaining money would leave the City without the matching funds needed for the shortlisted application."
  },
  "devinck-matching-funds": {
    "earlier": "Hawkesworth had just raised possible reallocation and described a $4.5 million federal earmark shortlist.",
    "response": "The April available-balance sheet associates project 73324 with $1,336,791 and a note about retaining funds for a match and final design. The sheet gives no program name, matching amount, or calculation of the balance."
  },
  "cole-spending-and-completion": {
    "earlier": "The meeting’s earlier discussion had addressed possible reallocation and matching funds. The design-phase account also covered earlier fencing, maintenance, mockups, environmental assessment, and outreach.",
    "response": "City Engineer Brent Maue said the remaining money was expected to finish design. Staff described about $1.5 million spent, about $1.3 million remaining for design, and a separate construction estimate of roughly $4 million."
  },
  "maue-design-not-construction": {
    "context": "Maue said the remaining balance was expected to finish design. He then gave a construction estimate of roughly $4 million at 02:00:54 and discussed the $4.5 million shortlist at 02:01:11.",
    "response": "April’s federal program remains unidentified. Its relationship to Rep. Chu’s published $4 million request is unresolved."
  },
  "masuda-access": {
    "title": "Could the City close the bridge to pedestrians?",
    "context": "Councilmember Gene Masuda raised the question. Public Works Director Ara Maloyan said the City would also have to close the bridge to vehicles to keep people off it. He called that impossible.",
    "earlier": "",
    "response": ""
  },
  "maloyan-consultant-scope": {
    "earlier": ""
  },
  "wilson-substitution": {
    "earlier": "",
    "response": "Public Health Director Michael Johnson said research on bridges that draw people from across a region suggested that barriers could reduce suicide deaths across that region. Mermell joined the discussion at 01:25:58. Wilson called on Public Health at 01:26:46, and Johnson began answering at 01:27:14."
  },
  "madison-two-options": {
    "title": "What did Madison want the committee to do?",
    "context": "Madison was not ready to recommend a single design. He proposed choosing two options and asking the community for another round of feedback.",
    "earlier": "",
    "response": "Gordo wanted to see more options before narrowing the choices."
  },
  "kennedy-review": {
    "earlier": "",
    "response": ""
  },
  "hampton-24-hours": {
    "earlier": ""
  },
  "madison-not-ready": {
    "earlier": ""
  },
  "olmos-pause": {
    "earlier": ""
  },
  "markarian-structural": {
    "earlier": "",
    "response": ""
  },
  "mermell-opening": {
    "earlier": "",
    "response": ""
  },
  "olmos-next-steps": {
    "earlier": "",
    "response": ""
  },
  "mossman-preservation": {
    "earlier": "",
    "response": ""
  },
  "jones-netting-review": {
    "title": "Did any of the experts recommend a net?",
    "context": "Councilmember Justin Jones put that question to Kris Markarian of Public Works. She said all the experts who reviewed the proposal recommended against a horizontal net at this bridge.",
    "earlier": "The Fire Department had explained its concerns about access for rescue crews.",
    "response": ""
  },
  "jones-design": {
    "title": "What did Jones want staff to do next?",
    "context": "Jones wanted staff to come back with a plan to pursue one of the two remaining designs. He proposed using the feedback to refine the design.",
    "earlier": "",
    "response": "The committee asked staff to look into federal grants. It sent neither design to the City Council."
  },
  "augustin-cushion": {
    "earlier": ""
  },
  "markarian-procurement": {
    "earlier": "",
    "response": ""
  },
  "tornek-consensus": {
    "kind": "Working-transcript excerpt",
    "response": ""
  },
  "gordo-more-options": {
    "response": ""
  },
  "markarian-netting-recommendation": {
    "title": "The experts’ recommendation on netting",
    "context": "Markarian said all the experts who reviewed the proposal advised against a horizontal net at this bridge.",
    "earlier": "Staff discussed the bridge’s structure, access for rescue crews and what they learned from the Golden Gate Bridge project.",
    "response": ""
  },
  "hampton-urgency": {
    "response": ""
  },
  "augustin-vertical": {
    "response": ""
  }
});
function readableRemark(remark){return {...remark,...remarkCopyEdits[remark.id]};}
function speakerTopicLabel(key){return key==='effectiveness'?'Effectiveness and whether deaths move elsewhere':speakerTopics[key];}
function sourceType(remark){
  if(!remark.quote)return remark.meeting?'Discussion summary':'Written-record summary';
  if(/caption/i.test(remark.kind))return 'Caption excerpt';
  if(/transcript/i.test(remark.kind))return 'Working-transcript excerpt';
  return 'Quotation';
}
// Plain-language notes preserve each check's scope without exposing research bookkeeping.
const publicSourceNotes=Object.freeze({
  "madison-2018-motion": "Council minutes, page 5. The recording time locates the motion and approval.",
  "madison-safety": "",
  "madison-response": "The displayed time starts Madison’s passage. The speaker and timing check covered the handoffs in this exchange.",
  "gordo-decoupling": "",
  "gordo-staffing": "The speaker and timing check covered the handoffs in this exchange.",
  "gordo-rescue-clarification": "City captions, 01:08:36–01:09:40. The speaker is identified from the address to the mayor.",
  "hampton-2018-action": "Council minutes, page 5, document the request and second. The recording time locates the motion and approval. Hampton’s temporary-fencing request is documented in the minutes.",
  "hampton-right": "",
  "hampton-urgency": "The minutes also document the 90-day request.",
  "hampton-cushion": "",
  "jones-continue": "The recording check located the speaker and passage. Caption times differ slightly.",
  "jones-design": "Checked against the recording at 01:18:55–01:19:30.",
  "delgado-cacti": "",
  "delgado-alternatives": "The effectiveness wording at 00:43:59 was manually checked against the recording. The off-camera speaker remains unidentified.",
  "kennedy-review": "",
  "kennedy-staffing": "",
  "kennedy-enclosure": "City Clerk-supplied minutes, pages 2–3. The City Clerk’s Department reported that it did not have a recording.",
  "tornek-consensus": "April 2018 working transcript.",
  "tornek-urgency": "April 17 and May 15, 2019 committee minutes. Recordings were unavailable for review.",
  "wilson-timetable": "The Council report supplies the schedule and contract changes.",
  "markarian-procurement": "Checked against the recording at 00:14:14–00:14:32.",
  "markarian-buys-time": "",
  "markarian-structural": "Checked against the recording at 00:27:24–00:27:57.",
  "mermell-opening": "The opening phrase also appears in the City-hosted captions.",
  "olmos-next-steps": "Speaker and passage at 01:02:09 checked against the recording.",
  "olmos-pause": "Speaker and passage checked against the recording.",
  "olmos-health": "Speaker and passage checked against the recording.",
  "augustin-cushion": "",
  "kramer-education": "Quoted phrase checked in City-hosted captions.",
  "mossman-preservation": "June 18, 2018 Los Angeles magazine interview. The August 2021 minutes and Winter 2026 column provide later context.",
  "madison-ground-cover": "Question wording and exchange times manually checked September 22, 2026: leadership prelude at 01:06:24, question at 01:06:35, and the start of Markarian’s answer at 01:06:45.",
  "markarian-exhausted": "Exchange times checked September 22, 2026. Wording corrected November 12, 2026. The City captions include “looking at” at 01:07:06–01:07:12. The displayed 01:06:45 locates the start of Markarian’s answer. Her introductory account and the Golden Gate discussion are summarized.",
  "hawkesworth-bridge-funds": "Speaker and passage at approximately 00:08:10 checked against the recording.",
  "devinck-matching-funds": "Speaker and passage at approximately 00:09:15 checked against the recording. The project row in the April 20 supplemental sheet, page 2, was checked September 21, 2026.",
  "cole-spending-and-completion": "Speaker and passage at approximately 01:59:13 checked against the recording. Spending and balance figures in this exchange are rounded oral estimates.",
  "maue-design-not-construction": "Speaker and passages checked against the recording: design balance at 02:00:24, construction estimate at 02:00:54, and federal shortlist at 02:01:11."
});
function readableSourceNote(note,remark={}) {
  if(Object.hasOwn(publicSourceNotes,remark.id))return publicSourceNotes[remark.id];
  if(/^(Excerpt read in the preserved City-hosted captions|Wording from the preserved working transcript|Summary of the recorded discussion retained|Discussion summary carried)/.test(note))return '';
  return note;
}
function sourceLegend(){return `<p class="source-legend">Each title reflects the speaker’s role at the time. Recording times are approximate.</p>`;}

function remarkExcerpt(remark) {
  if(!remark.quote)return '';
  const verified=['Author-confirmed excerpt','Author-checked quotation'].includes(remark.kind);
  let verification=verified?'Checked against the recording.':'';
  if(remark.id==='jones-continue')verification='Caption wording. Speaker and passage checked against the recording.';
  if(remark.id==='markarian-exhausted')verification='Wording confirmed by the author and supported by City captions.';
  if(['madison-response','gordo-staffing'].includes(remark.id))verification='Speaker and passage checked against the recording.';
  const text=`“${esc(remark.quote)}”`;
  return (verified?`<blockquote><p>${text}</p></blockquote>`:`<p class="remark-excerpt">${text}</p>`)+(verification?`<p class="excerpt-verification">${esc(verification)}</p>`:'');
}
// These exchanges begin before the individual question or cost estimate.
const exchangeStarts={
  'gordo-staffing':['00:51:10','Staffing discussion. Gordo discusses cost at 00:51:52.'],
  'madison-ground-cover':['01:06:16','Ground cover discussion. Madison asks about feasible options at 01:06:35.'],
  'madison-layered-nets':['01:11:27','Discussion of net layers. Madison adds dense ground cover at 01:12:04.']
};
function recordingLink(remark){
  if(!remark.meeting)return '<p class="recording-link">Written source. Open the supporting records below.</p>';
  const [start,note]=exchangeStarts[remark.id]||[remark.time,''];
  const label=remark.recordingLabel||'Open the recording, then skip to '+start;
  return `<div class="recording-link">${link(label,urls[remark.meeting])}${note?`<span class="approx-label">${esc(note)}</span>`:''}</div>`;
}
function remarkCard(key, person, remark) {
  remark=readableRemark(remark);
  const outcome=outcomeParts(remark), sourceNote=readableSourceNote(remark.basis,remark);
  const recordsLabel=remark.earlier?'Background and records':'Supporting records';
  return `<article class="remark-card" id="${esc(remark.id)}" tabindex="-1">
    <div class="remark-top"><p class="remark-person">${esc(person.name)}<span class="speaker-role">${esc(speakerRole(person,remark))}</span></p><time class="remark-date" datetime="${esc(remark.sortDate)}">${esc(remark.date)}</time></div>
    <h4>${esc(remark.title)}</h4>
    <div class="remark-labels"><p class="remark-kind">${esc(sourceType(remark))}</p><span class="remark-topic">${esc(speakerTopicLabel(remark.topic))}</span></div>
    ${remarkExcerpt(remark)}
    <p>${esc(remark.context)}</p>
    ${recordingLink(remark)}
    ${remark.response?`<p class="remark-response">${esc(remark.response)}</p>`:''}
    ${outcome.event?`<p class="remark-followup"><strong>Later</strong> ${esc(outcome.event)}</p>`:''}
    <details class="exchange-records">
      <summary aria-label="${recordsLabel} for ${esc(remark.title)}">${recordsLabel}</summary>
      ${remark.earlier?`<p class="earlier-work">${esc(remark.earlier)}</p>`:''}
      <ul>${remarkLinks(remark)}</ul>
      ${sourceNote?`<p class="source-note">${esc(sourceNote)}</p>`:''}
    </details>
  </article>`.replace(/^[\t ]+$/gm,'');
}
function speakerEntries(key='all', topic='all', year='all') {
  return Object.entries(speakerDirectory).filter(([id])=>key==='all'||key===id||(key==='other'&&Object.hasOwn(otherSpeakers,id)))
    .flatMap(([id,person])=>person.remarks.map(remark=>({id,person,remark})))
    .filter(({remark})=>(topic==='all'||remark.topic===topic)&&(year==='all'||remark.sortDate.startsWith(year)))
    .sort((a,b)=>(a.remark.sortDate+' '+(a.remark.time||'00:00:00')).localeCompare(b.remark.sortDate+' '+(b.remark.time||'00:00:00'))||(a.remark.sortOrder||0)-(b.remark.sortOrder||0)||a.id.localeCompare(b.id));
}
function countLabel(n,one='entry',many='entries'){return n+' '+(n===1?one:many);}
function meetingRecordFor(remark){
  const matches=meetingRecords.filter(record=>record.date===remark.sortDate&&record.body===remark.body);
  return matches.length===1?matches[0]:null;
}
function meetingDocumentsLink(remark){
  const record=meetingRecordFor(remark);
  if(!record)return '';
  const route='meetings/'+record.id;
  return `<a class="meeting-record-link" href="${esc(routeHref('meetings')+'#'+record.id)}" data-route="${esc(route)}" aria-label="Meeting documents for ${esc(formatDate(record.date)+' · '+record.body)}">Meeting documents →</a>`;
}
function meetingExchangesLink(record){
  const entries=speakerEntries().filter(({remark})=>meetingRecordFor(remark)?.id===record.id);
  if(!entries.length)return '';
  const route='speakers/all/'+entries[0].remark.id;
  return `<p class="record-related"><a href="${esc(routeHref('speakers')+'#'+entries[0].remark.id)}" data-route="${esc(route)}">Jump to ${countLabel(entries.length,'selected exchange','selected exchanges')} from this meeting →</a></p>`;
}
const dateTopics={
  '2018-04-23':'The task force, temporary fencing and alternatives',
  '2018-06-18':'An interview about preserving the bridge',
  '2019-04-17':'The urgency of a permanent solution',
  '2019-05-20':'How long design and construction might take',
  '2020-02-03':'Enclosing the bridge',
  '2021-08-18':'Design choices, patrols and a host program',
  '2023-11-15':'Landscaping, staffing and public health advice',
  '2023-12-05':'When staff expected to return to Public Safety',
  '2024-01-09':'The three designs and alternatives below the bridge',
  '2024-07-17':'Netting, rescue access, patrols and the two remaining designs',
  '2026-04-20':'Money for design and the risk of losing matching funds'
};
function syncGroupToggle(){
  const button=content.querySelector('#toggle-dates');
  if(!button||!button.matches?.('button'))return;
  button.textContent=content.querySelector('.meeting-group:not([open])')?'Expand all dates':'Collapse all dates';
}
document.addEventListener('toggle',e=>{
  if(e.target.matches?.('.meeting-group'))syncGroupToggle();
},true);

function speakerView(key='all', topic='all', year='all') {
  const entries=speakerEntries(key,topic,year);
  const name=key==='all'?'All speakers':key==='other'?'Other speakers':speakerDirectory[key].name;
  const activeFilters=[key!=='all'?(key==='other'?'Other speakers':name+' · '+speakerRole(speakerDirectory[key])):'',topic!=='all'?speakerTopicLabel(topic):'',year!=='all'?year:''].filter(Boolean);
  const years=[...new Set(speakerEntries().map(x=>x.remark.sortDate.slice(0,4)))];
  const groups=[];
  for(const item of entries){
    let group=groups[groups.length-1];
    if(!group||group.date!==item.remark.date||group.body!==item.remark.body){group={date:item.remark.date,body:item.remark.body,items:[]};groups.push(group);}
    group.items.push(item);
  }
  return head('05','Questions, answers, and decisions','Follow questions about the bridge through meeting recordings, minutes and interviews.',true)+`
    <details class="speaker-controls scroll-focus" id="speaker-controls"${activeFilters.length?' open':''}>
    <summary>Filter by speaker, topic or year</summary>
    <div class="filter-bar">
    <div class="speaker-filter speaker-filter-person"><label for="speaker-person">Choose a speaker</label><select id="speaker-person"><option value="all">All ${Object.keys(speakerDirectory).length} speakers</option>${key==='other'?'<option value="other" selected>Other speakers (legacy selection)</option>':''}${Object.entries(speakerDirectory).sort((a,b)=>a[1].name.localeCompare(b[1].name)).map(([id,p])=>`<option value="${id}" ${id===key?'selected':''}>${esc(p.name)} · ${esc(speakerRole(p))}</option>`).join('')}</select></div>
    <div class="speaker-filter speaker-filter-topic"><label for="speaker-topic">Follow a topic</label><select id="speaker-topic">${Object.keys(speakerTopics).map(id=>`<option value="${id}" ${id===topic?'selected':''}>${esc(speakerTopicLabel(id))}</option>`).join('')}</select></div>
    <div class="speaker-filter speaker-filter-year"><label for="speaker-year">Choose a year</label><select id="speaker-year"><option value="all">All years</option>${years.map(y=>`<option value="${y}" ${year===y?'selected':''}>${y}</option>`).join('')}</select></div></div>
    </details>
    <p class="filter-actions">${activeFilters.length?`<span class="active-filter-summary">Showing: ${esc(activeFilters.join(' · '))}</span><a href="${esc(routeHref('speakers'))}" data-route="speakers">Clear filters</a>`:''}${Object.hasOwn(topics,topic)?`<a href="${esc(routeHref('alternatives/'+topic))}" data-route="alternatives/${esc(topic)}">Read the ${esc(topics[topic].name.toLowerCase())} overview →</a>`:''}</p>
    ${groups.length>1?`<details class="meeting-jumps scroll-focus" id="meeting-index"><summary>Jump to a date (${groups.length})</summary><nav aria-label="Selected dates">${groups.map(g=>{const entry=g.items[0];const params=new URLSearchParams();if(topic!=='all')params.set('topic',topic);if(year!=='all')params.set('year',year);const route='speakers/'+key+'/'+entry.remark.id+(params.toString()?'?'+params:'');return `<a href="${esc(routeHref('speakers')+'#'+entry.remark.id)}" data-route="${esc(route)}">${esc(g.date)} · ${esc(g.body)} (${g.items.length})</a>`;}).join('')}</nav></details>`:''}
    ${activeFilters.length?'':`<a class="questions-link" href="${esc(routeHref('speakers'))}#questions-across-meetings">Compare recurring questions across meetings</a>`}
    ${sourceLegend()}
    <div class="speaker-heading"><h2>${esc(name)}</h2><p role="status">${countLabel(entries.length)} · oldest first</p></div>
    ${key==='other'?'<p class="locator-note">35 entries from 15 people in the former “Other speakers” group.</p>':''}
    ${groups.length>1?'<button type="button" class="date-toggle" id="toggle-dates">Expand all dates</button>':''}
    ${groups.length?groups.map(g=>`<details class="meeting-group"${groups.length===1?' open':''}>
      <summary class="meeting-heading"><h3><span class="group-date">${esc(g.date)} · ${countLabel(g.items.length)}</span><span class="group-body">${esc(g.body)}</span><span class="group-topic">${esc(activeFilters.length?g.items[0].remark.title:dateTopics[g.items[0].remark.sortDate])}</span></h3></summary>
      ${meetingDocumentsLink(g.items[0].remark)}<div class="remarks">${g.items.map(({id,person,remark})=>remarkCard(id,person,remark)).join('')}</div><nav class="meeting-tools" aria-label="Continue after ${esc(g.date+' '+g.body)}"><a href="${esc(routeHref('speakers'))}#speaker-controls" data-scroll-target="speaker-controls">↑ Back to filters</a>${groups.length>1?`<a href="${esc(routeHref('speakers'))}#meeting-index" data-scroll-target="meeting-index">Choose another date</a>`:''}</nav></details>`).join(''):'<p class="search-empty">No selected entries for these filters. Choose another speaker, topic, or year.</p>'}
    ${activeFilters.length?'':extras('questions')+extras('exchanges')+extras('members')}`;
}

function formatDate(date) {
  const season=date.match(/^(\d{4}) (Spring|Summer|Fall|Autumn|Winter)$/);
  if(season)return season[2]+' '+season[1];
  if(!/^\d{4}-\d{2}-\d{2}$/.test(date))return date;
  return new Date(date+'T12:00:00Z').toLocaleDateString('en-US',{month:'long',day:'numeric',year:'numeric',timeZone:'UTC'});
}
const preservedFileNames={
  minutes20170719:['2017-07-19_Public_Safety_Committee_Minutes.pdf'],
  minutes20180418:['2018-04-18_Public_Safety_Committee_Minutes.pdf'],
  minutes20190417:['2019-04-17_Public_Safety_Committee_Minutes.pdf'],
  minutes20190515:['2019-05-15_Public_Safety_Committee_Minutes.pdf'],
  minutes20200203:['2020-02-03_Public_Safety_Committee_Minutes.pdf'],
  agenda20200203:['2020-02-03_Public_Safety_Committee_Agenda_Packet.pdf']
};
function directoryLinks(items,recordId) {
  return '<ul class="directory-links">'+items.map((item,index)=>{
    const url=item.url||urls[item.source];
    const files=preservedFileNames[item.source];
    const label=files?(item.source.startsWith('agenda')?'Open agenda packet (PDF)':'Open minutes (PDF)'):locatorLabel(item.label)+(/\.pdf(?:[?#]|$)/i.test(url)&&! /\bPDF\b/i.test(item.label)?' · PDF':'');
    const noteId=recordId+'-link-note-'+index;
    const note=item.note;
    const unavailable=recordId==='meeting-2023-02-22' && item.label==='Recording on Zoom';
    const visibleLabel=unavailable?'Original Zoom link':label;
    const warning=unavailable?'<strong class="recording-availability">Recording unavailable at the October 2026 check</strong>':'';
    return `<li>${warning}<a class="source-link" href="${esc(url)}" target="_blank" rel="noopener noreferrer"${note?` aria-describedby="${esc(noteId)}"`:''}><span class="source-label">${esc(visibleLabel)}${linkArrow(url)}</span></a>${note?`<small id="${esc(noteId)}">${esc(note)}</small>`:''}</li>`;
  }).join('')+'</ul>';
}
const meetingsIntro='Find meeting recordings, agendas, minutes, presentations and funding records by date.';
function meetingsView(year='all', order='oldest') {
  const selected=meetingRecords.filter(m=>year==='all'||m.date.startsWith(year));
  if(order==='newest')selected.reverse();
  const years=[...new Set(meetingRecords.map(m=>m.date.slice(0,4)))];
  return head('06','Meetings & documents',meetingsIntro)+
    `    <h2 id="meeting-directory-title">Meeting directory</h2>
    <div class="meeting-filters speaker-filter" role="group" aria-label="Meeting directory filters"><label for="meeting-year">Meeting year</label><select id="meeting-year"><option value="all">All years</option>${years.map(y=>`<option value="${y}" ${year===y?'selected':''}>${y}</option>`).join('')}</select><label for="meeting-order">Sort by date</label><select id="meeting-order"><option value="oldest" ${order==='oldest'?'selected':''}>Oldest first</option><option value="newest" ${order==='newest'?'selected':''}>Newest first</option></select><span role="status">${countLabel(selected.length,'meeting or related record','meeting and related records')}</span></div>
${year!=='all'||order!=='oldest'?`<p class="filter-actions"><a href="${esc(routeHref('meetings'))}" data-route="meetings">Reset filters</a></p>`:''}
    <details class="directory-notes"><summary>About the directory and preserved records</summary><aside id="source-folder" class="source-folder" tabindex="-1"><div><h3>Preserved City records</h3><p>This guide includes five sets of Public Safety Committee minutes and one agenda packet. These are copies of the City’s original PDFs. The September 13, 2026 review checked the tables against the original reports. You can also read searchable copies of two scanned reports and a page showing the project’s finances.</p>${link('Read the tables and preservation notes',urls.transcriptions)}</div>${link('Browse the preserved City PDFs',urls.dropbox)}</aside>
    <p class="locator-note">The City’s project page lists the original documents. Its “upcoming” meeting list still shows Summer 2024 (checked ${formatDate(reviewDates.projectPage)}). Use the ${link('Public Safety agenda archive','https://www.cityofpasadena.net/commissions/city-council-public-safety-committee/past-agendas/')} for current meeting dates.</p>
    </details>
    <div class="directory-grid">${selected.map(m=>`<article class="directory-card" id="${esc(m.id)}" tabindex="-1"><p class="eyebrow">${esc(m.kind)}</p><p class="directory-date">${esc(m.body)}</p><h3><time class="meeting-heading-date" datetime="${esc(m.date)}">${esc(formatDate(m.date))}</time>${esc(m.title)}</h3>${m.note?'<p>'+esc(m.note)+'</p>':''}${directoryLinks(m.links,m.id)}${meetingExchangesLink(m)}</article>`).join('')}</div>
    <aside class="record-checks" aria-labelledby="record-checks-title">
      <h2 id="record-checks-title">Recent record checks</h2>
      <details class="record-check scroll-focus" id="record-check-2026-11-06">
        <summary id="finance-record-check-heading">November 6, 2026 record check</summary>
        <p>The Finance Committee’s November 10 agenda listed the quarterly report for information. Staff said they needed guidance on which design to pursue. The target for finishing design was December 31, 2027. The report gave no presentation dates or construction start date.</p>
        <p class="record-sources">${link('November 10 Finance agenda · Item 5',urls.q127.split('#')[0])} ${link('Bridge project row · PDF p. 77',urls.q127)}</p>
      </details>
      <details class="record-check scroll-focus" id="record-check-2026-11-05">
        <summary id="record-check-heading">November 5, 2026 record check</summary>
        <p>The October 13 budget amendment left bridge funding intact. The City canceled the October 21 Public Safety Committee meeting. The notice gave no reason. As of November 5, the posted materials for the November 9 special meeting showed no bridge item.</p>
        <p class="record-sources">${link('October 13 Council recap · item 8','https://ww2.cityofpasadena.net/2026%20Agendas/Oct_13_26/Agendarecap.asp')} ${link('October 21 cancellation notice','https://www.cityofpasadena.net/commissions/wp-content/uploads/sites/31/2026-10-21-Public-Safety-Committee-Meeting-Cancellation.pdf')} ${link('Public Safety meeting calendar','https://www.cityofpasadena.net/series/public-safety-committee/')} ${link('Adopted capital plan · project 73324',urls.cip2027)}</p>
      </details>
    </aside>
    <p class="directory-tail">${link('City project page and meeting list',urls.project)} · ${link('Public Safety agenda archive','https://www.cityofpasadena.net/commissions/city-council-public-safety-committee/past-agendas/')}</p>`;
}
// Keep the exact published titles in the citations, including for sensitive headlines.
const newsLinkLabels = Object.freeze({
  'lat-1992':'Read the Los Angeles Times account of 1937',
  'cbs-2017-community':'Read the CBS report on the community meeting',
  'lat-2017':'Read Steve Lopez’s column on prevention',
  'psn-2019-designs':'Read the report on the design review',
  'pnow-2024-testimony':'Read the report on Bonnie Tang’s testimony'
});
const newsHeadings = Object.freeze({
  'lat-1989':'Plans to restore the bridge',
  'lat-1992':'A personal account from 1937',
  'gnp-2013':'Crisis signs on the bridge',
  'pbs-2013-history':'How the bridge got its curve',
  'cbs-2017-community':'Residents ask for protection',
  'lat-2017':'What could help beyond a temporary fence?',
  'lamag-2018':'Safety and historic preservation',
  'pnow-2018':'The City extends the temporary fence',
  'pnow-2019-community':'What residents thought of the first designs',
  'psn-2019-designs':'Commissioners want to see full-size models',
  'pnow-2020-budget':'A change in the City’s budget plans',
  'pnow-2020-mockups':'When did the models go up?',
  'pnow-2021-survey':'The City asks for feedback on three models',
  'pnow-2021-open-house':'Why the designers favored mesh',
  'pnow-2021-hanson':'Pasadena Beautiful makes a case for netting',
  'pnow-2021-heritage':'Pasadena Heritage asks for other designs',
  'wpra-2021-letter':'A request to study other options',
  'pnow-2021-miller':'A former resident remembers the bridge',
  'pnow-2021-deferral':'The committee asks for more work',
  'pnow-2022-delay':'Four years with the temporary fence',
  'pnow-2022-reset':'A new timetable for design work',
  'pnow-2023-reset':'The City looks for a new design team',
  'laist-2023-designs':'Four ideas for a permanent barrier',
  'pnow-2024-design-commission':'The Design Commission reaches no consensus',
  'pnow-2024':'What was on the July committee agenda?',
  'pnow-2024-testimony':'Bonnie Tang speaks to the committee',
  'pnow-2025-response':'Residents ask the City for a decision',
  'wpra-2026':'The bridge and Pasadena’s preservation work'
});
const newsRelevance={
  'lat-1989':'The article looks at the choices Pasadena faced when it planned to repair the historic bridge.',
  'lat-1992':'The story looks back at a child’s survival in 1937 and how the community responded.',
  'gnp-2013':'The article explains why Pasadena put up signs and what people hoped they could do.',
  'pbs-2013-history':'Nathan Masters uses archival photographs to trace the earlier crossing and the construction of the bridge, which opened in 1913.',
  'cbs-2017-community':'Residents discussed safety before Pasadena installed the emergency fencing.',
  'lat-2017':'Steve Lopez discusses longer-term options in an interview with Didi Hirsch’s Kita Curry.',
  'lamag-2018':'The interviews explore how to protect people and preserve the bridge’s historic character.',
  'pnow-2018':'In September 2018, Pasadena decided to install temporary fencing along the entire bridge.',
  'pnow-2019-community':'Residents and City officials discussed views through the mesh and the design of the seating areas.',
  'psn-2019-designs':'Preservation commissioners differed on the early designs. They asked to see how the barriers would look on the bridge.',
  'pnow-2020-budget':'As the pandemic began, Pasadena dropped a proposed $2 million increase to keep money available for essential services. The project kept the $950,000 the City had already set aside. See Source 47.',
  'pnow-2020-mockups':'The City Council approved up to $160,210 for the full-size models. The City expected to install them in November 2020. They went up in March 2021.',
  'pnow-2021-survey':'People could view the models from several locations and answer a survey.',
  'pnow-2021-open-house':'The designers discussed the height of the pickets, the changes to the lamps and the effect on views.',
  'pnow-2021-hanson':'Brad Hanson explains why the board opposed the proposed barriers and wanted the City to reconsider a horizontal net.',
  'pnow-2021-heritage':'The organization explained why it could not support any of the three designs as presented.',
  'wpra-2021-letter':'The West Pasadena Residents’ Association asked the City to wait while it studied other options, including technology and lower barriers.',
  'pnow-2021-miller':'Kathleen Clary Miller supports a permanent barrier and hopes the design will preserve the bridge’s character.',
  'pnow-2021-deferral':'Committee members differed on the designs, staffing, timing and whether to enclose the bridge.',
  'pnow-2022-delay':'Sue Mossman and a resident discussed how long the project was taking.',
  'pnow-2022-reset':'The City outlined its plans for 2023. Construction funding remained uncertain. Madison urged the City to keep to the schedule.',
  'pnow-2023-reset':'The article covers removal of the models, the second search for a consultant and plans for the February community meeting.',
  'laist-2023-designs':'The article shows the August 2023 designs and explains how the City planned to gather feedback.',
  'pnow-2024-design-commission':'Julianna Delgado, Robert Carpenter, Srinivas Rao and Marie-Claude Fares gave their views on the three designs.',
  'pnow-2024':'The committee planned to review design options, commission comments, surveys and other ways to prevent suicide.',
  'pnow-2024-testimony':'Tang spoke about her son Nicholas. The committee discussed barriers, netting, patrols, technology and funding.',
  'pnow-2025-response':'The San Rafael Neighborhoods Association asked for action. Brent Maue described internal testing of the models and plans for further review.',
  'wpra-2026':'Sue Mossman discusses the barrier alongside other unresolved preservation projects in Pasadena.'
};
function newsView(year='all',order='oldest'){
  const selected=newsRecords.filter(n=>year==='all'||n.date.slice(0,4)===year);
  if(order==='newest')selected.reverse();
  const years=[...new Set(newsRecords.map(n=>n.date.slice(0,4)))].sort();
  const groups=[['news-project','Project reporting and commentary',selected.filter(n=>n.date.slice(0,4)>='2017')],['news-history','Earlier history and prevention efforts',selected.filter(n=>n.date.slice(0,4)<'2017')]].filter(([, ,records])=>records.length);
  return head('07','News & commentary','Browse reporting, interviews, letters from organizations, and personal accounts about the bridge.')+
    `<div class="meeting-filters speaker-filter" role="group" aria-label="Filters for each news section"><label for="news-year">Publication year</label><select id="news-year"><option value="all">All years</option>${years.map(y=>`<option value="${y}" ${year===y?'selected':''}>${y}</option>`).join('')}</select><label for="news-order">Sort by date</label><select id="news-order"><option value="oldest" ${order==='oldest'?'selected':''}>Oldest first</option><option value="newest" ${order==='newest'?'selected':''}>Newest first</option></select><span role="status">${countLabel(selected.length,'article or letter','articles and letters')}</span></div>`+
    (year!=='all'||order!=='oldest'?`<p class="filter-actions"><a href="${esc(routeHref('news'))}" data-route="news">Reset filters</a></p>`:'')+
    (groups.length>1?`<p class="quick-links"><a href="${esc(routeHref('news'))}#news-history" data-scroll-target="news-history">Earlier history and prevention efforts ↓</a></p>`:'')+
    groups.map(([id,title,records])=>`<section class="news-section scroll-focus" id="${id}" tabindex="-1"><h2>${title}</h2><div class="directory-grid">${records.map(n=>{
      let description=esc(newsRelevance[n.id]||'');
      if(n.id==='pnow-2020-budget')description=description.replace('Source 47',`<a href="${esc(siteBase+'sources/#csb-source-47')}">Source 47</a>`);
      const neutral=newsLinkLabels[n.id];
      const note=n.id==='pnow-2020-mockups'?'':n.note;
      const citation=neutral||note?`<details class="source-detail"><summary>${neutral?'Original headline':'Source and access note'}</summary>${neutral?`<p><cite>${esc(n.title)}</cite></p>`:''}${note?`<p>${esc(note)}</p>`:''}</details>`:'';
      return `<article class="directory-card news-card" id="${esc(n.id)}" tabindex="-1"><p class="eyebrow">${esc(n.publisher)}</p><p class="directory-date">${esc(formatDate(n.date))} · ${esc(n.kind)}</p><h3>${esc(newsHeadings[n.id]||n.title)}</h3>${description?'<p>'+description+'</p>':''}<p class="news-source">${link(neutral||n.title,n.url)}</p>${citation}</article>`;
    }).join('')}</div></section>`).join('');
}

// Search aliases supplement the preserved speaker records; quotations and display names stay unchanged.
const speakerNameAliases = Object.freeze({delgado:['Julianna Delgado','J. Delgado','J Delgado']});
function searchDateAliases(value) {
  const match=/^(\d{4})-(\d{2})-(\d{2})$/.exec(value||'');
  if(!match)return [];
  const [,year,month,day]=match;
  const aliases=[value];
  for(const separator of ['/','-']){
    for(const y of [year,year.slice(-2)]){
      aliases.push([Number(month),Number(day),y].join(separator),[month,day,y].join(separator));
    }
  }
  return [...new Set(aliases)];
}
function meetingSearchMetadata(meeting) {
  const kinds=new Set();
  for(const record of meeting.links){
    const label=record.label;
    if(/recording/i.test(label)){
      const checked=record.note?.match(/Availability checked ([^.]+)\./)?.[1];
      kinds.add(checked&&/does not exist/.test(record.note)?'Recording link (unavailable at '+checked+' check)':'Recording link');
    }
    if(/minutes/i.test(label))kinds.add(/approved/i.test(label)?'Approved minutes':'Minutes');
    if(/agenda packet/i.test(label))kinds.add('Agenda packet');
    else if(/agenda/i.test(label)&&!/agenda report/i.test(label))kinds.add('Agenda');
    if(/staff report|agenda report/i.test(label))kinds.add('Staff report');
    if(/memo/i.test(label))kinds.add('Staff memo');
    if(/presentation/i.test(label))kinds.add('Presentation');
    if(/searchable copy/i.test(label))kinds.add('Searchable copy');
    if(/transcription/i.test(label)||record.source==='transcriptions'||/\/preserved-records\/tables\.html(?:#|$)/.test(record.url||''))kinds.add('Transcribed tables');
    if(/single.page excerpt/i.test(label))kinds.add('Page excerpt');
    if(/balance sheet|funding exhibit/i.test(label))kinds.add('Financial record');
    if(/flyer|notice|postcard/i.test(label))kinds.add('Meeting notice');
  }
  return ['Linked records: '+[...kinds].join(', ')];
}
let indexCache;
function searchIndex() {
  if (indexCache) return indexCache;
  const result=[];
  result.push({type:sectionLabels.history,title:bridgeHistory.title,text:bridgeHistory.paragraphs.join(' '),route:'history'});
  result.push({type:'Project process',title:'Who approves the design?',text:'The Public Safety Committee reviews the options. '+designDecision,route:'timeline/who-decides'});
  result.push({type:'Design gallery',title:designGalleryTitle,text:[designGalleryIntro,...designIllustrations.flatMap(([file,title,,,,alt,caption])=>[title,designStatuses[file],alt,caption])].join(' '),summary:designGalleryIntro,route:'alternatives/gallery'});
  result.push({type:'Directory',title:'Meetings & documents',text:meetingsIntro,route:'meetings'});
  result.push({type:'Contact',title:'Questions or corrections',text:aboutContact+' contact@coloradostreetbridgeproject.com.',route:'about/corrections'});
  for (const [key,t] of Object.entries(topics)) result.push({type:'Topic',title:t.name,text:[t.title,t.answer,...t.steps.flatMap(s=>[s.date,s.title,s.text]),t.limit].join(' '),route:'alternatives/'+key});
  timeline.forEach((t,i)=>result.push({type:'Timeline',title:t.date+' · '+t.title,aliases:searchDateAliases(t.id),text:[t.text,t.note,...(t.discussion||[]).map(([text])=>text),t.id==='9'?designReview:''].filter(Boolean).join(' '),route:'timeline/'+(t.id??i)}));
  for (const [key,person] of Object.entries(speakerDirectory)) person.remarks.map(readableRemark).forEach(r=>result.push({type:'Selected remark',title:person.name+' · '+r.title,aliases:[...(speakerNameAliases[key]||[]),...searchDateAliases(r.sortDate)],text:[r.date,r.time,r.body,speakerTopicLabel(r.topic),r.quote,r.context,r.earlier,r.response,outcomeParts(r).event,...remarkSourceLinks(r).flatMap(l=>[l.label,l.time]),readableSourceNote(r.basis,r)].join(' '),metadata:[r.date+(r.time?' · '+r.time:''),r.body,speakerTopicLabel(r.topic)],previewFields:[{label:'Summary',text:r.context},{label:sourceType(r),text:r.quote},{label:'Background',text:r.earlier},{label:'Response',text:r.response},{label:'Later',text:outcomeParts(r).event},{label:'Supporting record',text:remarkSourceLinks(r).flatMap(l=>[l.label,l.time]).filter(Boolean).join(' · ')},{label:'Source note',text:readableSourceNote(r.basis,r)}],route:'speakers/'+key+'/'+r.id}));
  meetingRecords.forEach(m=>result.push({type:'Meeting & documents',title:formatDate(m.date)+' · '+m.body,aliases:searchDateAliases(m.date),text:[m.title,m.kind,m.note,...m.links.flatMap(l=>[l.label,...(preservedFileNames[l.source]||[])])].filter(Boolean).join(' · '),summary:[m.title,m.kind,m.note].filter(Boolean).map(text=>/[.!?]$/.test(text)?text:text+'.').join(' '),metadata:meetingSearchMetadata(m),route:'meetings/'+m.id}));
  newsRecords.forEach(n=>result.push({type:'News & commentary',title:n.publisher+' · '+(newsHeadings[n.id]||n.title),aliases:[...searchDateAliases(n.date),n.title],text:[formatDate(n.date),n.kind,newsRelevance[n.id],n.note].filter(Boolean).join(' '),route:'news/'+n.id}));
  result.push({type:'Guide',title:'How to use the sources',text:sourceHelp,route:sourceHelpPath,href:sourceHelpPath});
  result.push({type:'Source collection',title:'Preserved City records',text:'Agendas, minutes, and preserved official records supporting the project history.',route:'meetings/source-folder'});
  for (const [view,html] of [['evidence',evidence()],['surveys',surveysView()],['budget',budgetView()],['overview',overview()]]) {
    // The expanded sections below have their own search records and anchors.
    const baseHtml=html.replace(/<!--guide-extra-->[\s\S]*?<!--\/guide-extra-->/g,' ');
    const div=document.createElement('div');div.innerHTML=SearchText.separateBlocks(baseHtml);
    const pageHeading=div.querySelector('h1,h2')?.textContent;
    div.querySelectorAll('article.feature-card,aside.feature-card').forEach((a,i)=>{
      const h=a.querySelector('h3,.eyebrow');
      const sectionHeading=a.closest('section')?.querySelector(':scope > h2')?.textContent;
      const route=view+'/'+(a.dataset?.evidenceId??i);
      const metadata={'surveys/8':['2021 survey'],'surveys/4':['2024 survey'],'budget/6':['Spending through '+formatDate(financePeriod)]}[route];
      const paragraphs=[...a.querySelectorAll('p')].map(p=>p.textContent);
      const status=view==='overview'?paragraphs.at(-1):undefined;
      result.push({type:sectionLabels[view],title:view==='overview'&&i===0?pageHeading:a.dataset?.searchTitle||(h?h.textContent:'Project overview'),aliases:[i===0?pageHeading:null,sectionHeading].filter(Boolean),text:a.textContent,summary:paragraphs.join(' '),status,metadata,route});
    });
  }
  for (const {anchor:key,path,label,title,entries} of GuideData.groups) {
    const href=path+'#'+key;
    const text=entries.map(entry=>entry.text).join(' ');
    const summary=entries.find(entry=>entry.text)?.text;
    result.push({type:label,title,text,summary,entries,path,route:href,href});
  }
  for (const {number,title,text} of GuideData.sources) {
    const href='sources/#csb-source-'+number;
    result.push({type:'Sources',title,text,sourceNumber:number,route:href,href});
  }
  // The history and meeting introductions already point to their page roots.
  // Keep a single result per URL, even for exact navigation-label searches.
  for(const [route,title] of Object.entries(sectionLabels)){
    if(route==='search'||result.some(item=>item.route===route))continue;
    result.push({type:'Guide page',title,text:pageMetadata({view:route}).description,route,pageOnly:true});
  }
  indexCache=result;return result;
}
function highlight(text, words) {
  const value=String(text);
  let html='',offset=0;
  for(const {start,end} of SearchText.ranges(value,words)){
    html+=esc(value.slice(offset,start))+'<mark>'+esc(value.slice(start,end))+'</mark>';
    offset=end;
  }
  return html+esc(value.slice(offset));
}
// Only these complete broad-topic queries prefer their explanatory destination,
// and only when relevance scores tie. Names, phrases, and dates keep score order.
const searchSummaryRoutes = Object.freeze({funding:'budget/6',netting:'alternatives/netting',landscaping:'alternatives/landscaping',staffing:'alternatives/staffing',technology:'alternatives/technology'});
// Whole-query reader vocabulary points to existing explanations. These are not
// substring triggers: a speaker name, date or quotation added to a query keeps
// the ordinary relevance rules. No claims or keywords are added to source text.
const searchQuestions = Object.freeze([
  {queries:['why the fence','why did they put up the fence','why did they put the fence up','why did pasadena put up the fence','why was the fence installed','why was the fence put up','why was the fence built','why did they install the fence','why is there a fence'],routes:['timeline/0','timeline/2']},
  {queries:['why did they extend the fence','why did the city extend the fence','emergency order'],routes:['timeline/2']},
  {queries:['delay','delays','project delays','why so long','why is it taking so long','why has it taken so long','why is the temporary fence still up','why is the fence still there','why is the temporary fence still there',"why haven't they finished",'why have they not finished',"why isn't it finished",'why is it not finished'],routes:['overview/0','timeline/#delays-design-and-funding']},
  {queries:['displacement','displacement effect','move elsewhere','would deaths move elsewhere','do deaths move elsewhere','will people just go somewhere else','they will go somewhere else','substitution'],routes:['evidence/2'],relatedQuery:'displacement'},
  {queries:['do barriers work','do suicide barriers work','does a barrier work','do fences work','barrier effectiveness','barriers effectiveness','why would a barrier help','means restriction','does fencing save lives'],routes:['evidence/1','evidence/2','evidence/3']},
  {queries:['where did the money go','money spent','how much has been spent','who is paying','how much did this cost','how much does it cost','how much will it cost','what is the cost','how much has it cost','who is paying for this','who is paying for it','who pays for this','where is the money coming from','how much money','how much has pasadena spent'],routes:['budget/6'],relatedQuery:'funding'},
  {queries:['current status','what happens next','when will it be finished','when will the fence come down','when are they taking the fence down','when is the fence coming down','when will the project be finished','when will it be done','what is the current status','what is next','when will construction start','when will construction begin','when does construction begin','when does construction start','when will the construction start','when will the barrier be built','when will the next meeting be','when is the next meeting','what is the schedule'],routes:['overview/0','timeline/#schedule-forecasts'],showStatus:true},
  {queries:['who decides','who decides what','who approves the design','who is responsible','who is in charge'],routes:['timeline/who-decides']},
  {queries:['net','nets','why not a net','why not netting'],routes:['alternatives/netting'],relatedQuery:'netting'},
  {queries:['guard','guards','security guard','security guards'],routes:['alternatives/staffing'],relatedQuery:'patrols'},
  {queries:['statistics','suicide statistics','how many deaths','death count','death counts'],routes:['evidence/9']},
  {queries:['barrier design','barrier designs','what will it look like','metal picket','metal pickets','mesh'],routes:['alternatives/gallery']},
  {queries:['survey result','survey results','poll','polls'],routes:['surveys/8','surveys/4']},
  ...['2021','2024'].map(year=>({queries:['survey result','survey results','survey','surveys','poll','polls'].flatMap(term=>[year+' '+term,term+' '+year]),routes:[year==='2021'?'surveys/8':'surveys/4']})),
  {queries:['meeting recording','meeting recordings','recording','recordings','video','videos','original document','original documents'],routes:['meetings','meetings/source-folder']},
  {queries:['contact','corrections','who runs this site'],routes:['about/corrections']}
]);
// Normalize only the explicit question vocabulary. Literal matching of names,
// quotations, filenames, and dates still uses the original query unchanged.
const questionContractions=Object.freeze({"who's":'who is',"what's":'what is',"when's":'when is',"why's":'why is',"haven't":'have not',"hasn't":'has not',"isn't":'is not'});
function searchQuestionKey(query) {
  return SearchText.normalize(query).replace(/[’‘]/g,"'").replace(/[?!.]+$/,'').trim().replace(/\b(?:who's|what's|when's|why's|haven't|hasn't|isn't)\b/g,word=>questionContractions[word]);
}
function searchQuestionGroup(query) {
  const key=searchQuestionKey(query);
  return searchQuestions.find(group=>group.queries.some(candidate=>searchQuestionKey(candidate)===key));
}
function searchQuestionRoutes(query) {return searchQuestionGroup(query)?.routes||[];}
function pageSearchKey(query) {
  return searchQuestionKey(query).replace(/\s*&\s*/g,' and ');
}
function rankedSearchResults(query) {
  const pageKey=pageSearchKey(query);
  const page=Object.keys(sectionLabels).find(view=>view!=='search'&&pageSearchKey(sectionLabels[view])===pageKey);
  const preferred=searchSummaryRoutes[searchQuestionKey(query)];
  const literalQuery=preferred?searchQuestionKey(query):query;
  const words=SearchText.terms(literalQuery);
  const group=searchQuestionGroup(query);
  const explanations=group?.routes||[];
  const relatedQuery=group?.relatedQuery;
  const relatedWords=relatedQuery?SearchText.terms(relatedQuery):[];
  return searchIndex().map(item=>{
    if(item.route===page)return {item:{...item,title:sectionLabels[page],explanationMatch:true},score:10000};
    const position=explanations.indexOf(item.route);
    const relatedScore=relatedQuery?SearchText.score(item,relatedWords,relatedQuery):0;
    const score=Math.max(SearchText.score(item,words,literalQuery),relatedScore)+(position<0?0:(explanations.length-position)*1000);
    const result=score>0 && item.entries && position<0 ? SearchText.guideResult(item,words,literalQuery) : {...item};
    if(position>=0)result.explanationMatch=true;
    // The opening paragraphs explain 2017. Status questions belong at the
    // current funding and construction paragraph near the end of Overview.
    if(group?.showStatus && item.route==='overview/0'){
      result.href='#who-decides';
      result.summary=item.status;
    }
    return {item:result,score};
  }).filter(x=>x.score>0).sort((a,b)=>b.score-a.score || (preferred ? Number(b.item.route===preferred)-Number(a.item.route===preferred) : 0));
}
function searchRecoveryLinks(){return `<nav class="section-jumps" aria-label="Browse topics after an unsuccessful search">${[['budget','Funding'],['overview/0','Project status'],['alternatives/gallery','Designs'],['evidence/local-counts','Death counts'],['meetings','Meeting records']].map(([route,label])=>`<a href="${esc(routeHref(route))}" data-route="${esc(route)}">${label}</a>`).join('')}</nav>`;}
function searchView(query) {
  const words=SearchText.terms(query);
  const heading=head('','Search this site','')+`<form id="results-search-form" class="search-form results-search" role="search" aria-label="Search results"><label for="results-search-input">Search terms</label><div class="search-controls"><input id="results-search-input" name="q" type="search" maxlength="200" placeholder="Topic or name" enterkeyhint="search" value="${esc(query)}"><button type="submit">Search</button></div></form><p class="search-scope">Search the guide and its source notes by name, date or topic. Search does not cover the contents of linked reports, articles or recordings.</p>`;
  if (!words.length) return heading+'<p class="search-empty">Try <button class="inline-search" data-query="netting">netting</button>, <button class="inline-search" data-query="funding">funding</button>, or <button class="inline-search" data-query="Madison">Madison</button>.</p>';
  const matches=rankedSearchResults(query);
  const count=`${matches.length} ${matches.length===1?'result':'results'} for “${query}”`;
  const status=`<p class="result-count" role="status">${esc(count)}</p>`;
  if (!matches.length) return heading+status+`<div class="search-empty"><p>We couldn’t find a match. Try fewer words, or browse a topic below.</p>${searchRecoveryLinks()}</div>`;
  const results=matches.map(({item})=>{
    const preview=SearchText.preview(item,words);
    const link=item.href===undefined
      ? `data-route="${esc(item.route)}" href="${esc(routeHref(item.route))}"`
      : `data-guide-result href="${esc(siteBase+item.href)}"`;
    return `<li><p class="result-type">${esc(item.type)}</p><h3><a ${link}>${highlight(item.title,words)}</a></h3>${item.metadata?`<p class="result-meta">${item.metadata.map(text=>highlight(text,words)).join(' · ')}</p>`:''}<p class="result-excerpt">${preview.label?`<span class="result-excerpt-label">${esc(preview.label)}: </span>`:''}${highlight(preview.text,words)}</p></li>`;
  });
  return heading+status+`<ol class="search-results">${results.join('')}</ol>`;
}
// Keep the search return link when following a native section or source URL.
// Modified clicks and opening the link in another tab still use its real href.
content.addEventListener('click',event=>{
  if(event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button>0)return;
  const link=event.target.closest('a[data-guide-result]');
  if(!link)return;
  event.preventDefault();
  visit(link.getAttribute('href'),true,link);
});
function readRoute() {
  const relative=(location.pathname||siteBase).slice(siteBase.length).replace(/index\.html$/,'').replace(/\/$/,'');
  const [slug,topic]=relative.split('/');
  const pathView=Object.keys(sectionPaths).find(key=>sectionPaths[key]===slug)||'overview';
  const fallback=pathView+(pathView==='alternatives'&&Object.hasOwn(topics,topic)?'/'+topic:'');
  const hash=location.hash==='#about/corrections'?'corrections':(location.hash||'').slice(1);
  const sharedSection=(pathView==='evidence'&&hash==='surveys')||(pathView==='timeline'&&hash==='history');
  const legacy=!sharedSection&&hash!=='sources'&&Object.hasOwn(sectionPaths,hash.split(/[/?]/)[0]);
  const [path,queryString='']=(legacy?hash:fallback).split('?');
  const [raw,arg,detail]=path.split('/');
  const view=Object.hasOwn(sectionPaths,raw)?raw:'overview';
  const params=new URLSearchParams(queryString || (view==='search'||view==='speakers'?location.search:''));
  const filter=Object.hasOwn(speakerTopics,params.get('topic'))?params.get('topic'):'all';
  const year=(view==='news'?newsRecords:meetingRecords).some(m=>m.date.slice(0,4)===params.get('year'))?params.get('year'):'all';
  const order=params.get('order')==='newest'?'newest':'oldest';
  return {view,arg,detail,filter,year,order,query:(params.get('q')||'').slice(0,200),anchor:legacy?'':hash};
}
const aboutContact='If I’ve missed a decision, misquoted someone, or overlooked a record, please contact me at';
function contactView() {
  return `<details id="corrections" class="scroll-focus">
          <summary>Questions or corrections</summary>
          <p>${aboutContact} <a href="mailto:contact@coloradostreetbridgeproject.com">contact@coloradostreetbridgeproject.com</a>.</p>
        </details>`;
}
function forecastComparison(){
  const {anchor:key,title,entries}=GuideData.groups.find(g=>g.slot==='forecasts');
  const links={
    0:`${link('May 2019 report · p. 4',urls.r2019+'#page=4')} ${link('August 2021 report · p. 2',urls.r2021+'#page=2')}`,
    2:`${link('September 2022 report · p. 3',urls.r2022+'#page=3')} ${link('February 2023 newsletter · p. 2',urls.rfp)} ${link('November 2023 presentation',urls.p2023)}`,
    3:`${link('August 2023 schedule · slide 42',august2023Schedule)} ${link('December 5 recording · 24:21',urls.dec2023Forecast)} ${link('July 2024 minutes · p. 3',urls.m2024+'#page=3')}`,
    8:`${link('Year-end project row · PDF p. 184',urls.q426)} ${link('First-quarter project row · PDF p. 77',urls.q127)}`
  };
  const rows=[];
  for(let i=1;i<entries.length;i+=2){
    const cell=(entry,label)=>`<span class="forecast-cell-label" aria-hidden="true">${label}</span><span id="${entry.ids[0]}" class="scroll-focus">${passageAnchors(entry)}${esc(entry.text)}${guideCites(entry)}</span>`;
    rows.push(`<tr role="row"><th role="rowheader" scope="row">${cell(entries[i],'What was planned')}</th><td role="cell">${cell(entries[i+1],'What happened next')} ${links[rows.length]||''}</td></tr>`);
  }
  return `<section id="${key}" class="scroll-focus" aria-labelledby="forecast-heading"><h2 id="forecast-heading" class="scroll-focus" tabindex="-1">${esc(title)}</h2>${guideEntry(entries[0])}<div class="forecast-table" role="region" aria-label="Schedule comparison" tabindex="0"><table role="table" aria-labelledby="forecast-heading"><thead role="rowgroup"><tr role="row"><th role="columnheader" scope="col">What was planned</th><th role="columnheader" scope="col">What happened next</th></tr></thead><tbody role="rowgroup">${rows.join('')}</tbody></table></div></section>`;
}
function viewMarkup({view,arg,filter='all',year='all',order='oldest',query=''}) {
  const topic=Object.hasOwn(topics,arg)?arg:'netting';
  const person=arg==='other'||Object.hasOwn(speakerDirectory,arg)?arg:'all';
  let markup=view==='overview'?overview():view==='timeline'?timelineView():view==='alternatives'?alternatives(Object.hasOwn(topics,arg)?arg:undefined):view==='evidence'?evidence():view==='surveys'?surveysView():view==='budget'?budgetView():view==='history'?historyView():view==='speakers'?speakerView(person,filter,year):view==='meetings'?meetingsView(year,order):view==='news'?newsView(year,order):view==='sources'?sourceView():searchView(query);
  if(view!=='overview')markup=markup.replace('<h2>','<h1>').replace('</h2>','</h1>');
  if(['meetings','search'].includes(view))markup=markup.replace(/<h3([^>]*)>([\s\S]*?)<\/h3>/g,(_,attributes,text)=>`<h2${attributes}>${text}</h2>`);
  if(view==='alternatives' && Object.hasOwn(topics,arg))markup=markup.replace('<h3 id="topic-title"','<h2 id="topic-title"').replace(/(<h2 id="topic-title"[^>]*>[\s\S]*?)<\/h3>/,'$1</h2>');
  // Older shared section URLs retain a visible native target without JavaScript.
  if(view==='evidence')markup=markup.replace(/(<section\b[^>]*\bid="([^"]+)"[^>]*>[\s\S]*?<h2[^>]*>)([^<]+)(<\/h2>)/g,(whole,start,id,title,end)=>evidenceSections.includes(id)?`${start}<span id="evidence/${esc(id)}" class="route-anchor">${title}</span>${end}`:whole);
  return markup;
}
function render(focus=false,page=null) {
  renderedURL=location.href;
  const route=readRoute();
  const {view,arg,detail,query,filter,year,anchor}=route;
  if(view==='evidence' && (anchor==='sources'||arg==='sources'||arg==='7')){
    location.replace(siteBase+sourceHelpPath);
    return;
  }
  if(view==='evidence' && Object.hasOwn(GuideData.evidenceMoves,anchor||arg)){
    location.replace(siteBase+GuideData.evidenceMoves[anchor||arg]);
    return;
  }
  if(view==='timeline' && Object.hasOwn(GuideData.timelineMoves,anchor||arg)){
    location.replace(siteBase+GuideData.timelineMoves[anchor||arg]);
    return;
  }
  if(view==='overview' && Object.hasOwn(GuideData.moved,anchor)){
    location.replace(siteBase+GuideData.moved[anchor]);
    return;
  }

  if(mobileView)mobileView.textContent=sectionLabels[view];
  document.getElementById('sources')?.setAttribute('aria-current',view==='sources'?'page':'false');
  // A longer section label can wrap. Measure it before scrolling to the target.
  syncHeaderHeight();
  document.querySelectorAll('.view-nav [data-view]').forEach(b=>{
    const on=b.dataset.view===view;b.setAttribute('aria-current',on?'page':'false');
  });
  if (view==='search') {
    document.querySelector('.view-nav [data-view]').tabIndex=0;
    searchInput.value=query;
  }
  const topic=Object.hasOwn(topics,arg)?arg:'netting';
  const person=arg==='other'||Object.hasOwn(speakerDirectory,arg)?arg:'all';
  content.innerHTML=(view!=='search'&&returnQuery?`<p class="return-search"><a data-route="search?q=${esc(encodeURIComponent(returnQuery))}" href="${esc(routeHref('search?q='+encodeURIComponent(returnQuery)))}" aria-label="Return to search results for ${esc(returnQuery)}">← Return to search results</a></p>`:'')+viewMarkup(route);
  const heading=content.querySelector('h1,h2');if(heading)heading.id='view-heading';
  content.setAttribute('aria-labelledby','view-heading');
  updateMetadata(route);
  if(page){restorePage(page);return;}
  let target=null;
  if(view==='timeline'&&arg==='forecast-heading')target=document.getElementById('forecast-heading');
  if(view==='evidence' && evidenceSections.includes(arg))target=document.getElementById(arg);
  if ((view==='timeline' && timeline.some(t=>t.id===arg)) || (['evidence','surveys','budget','overview'].includes(view) && /^\d+$/.test(arg||''))) {
    const items=content.querySelectorAll(view==='timeline'?'.timeline-item':'article.feature-card,aside.feature-card');
    target=view==='timeline'?[...items].find(item=>item.dataset.timelineId===arg):view==='overview'?items[Number(arg)]:[...items].find(item=>item.dataset.evidenceId===arg);
    if(['evidence','budget'].includes(view) && target?.hasAttribute?.('aria-labelledby') && target.parentElement?.querySelector('article')===target)target=target.parentElement;
    if(target && view==='timeline') {const d=target.querySelector('details');if(d)d.open=true;}
  }
  if(view==='speakers' && detail && speakerEntries(person,filter).some(({remark})=>remark.id===detail)) target=document.getElementById(detail);
  if(view==='meetings'&&(arg==='source-folder'||meetingRecords.some(m=>m.id===arg)))target=document.getElementById(arg);
  if(view==='news'&&newsRecords.some(n=>n.id===arg))target=document.getElementById(arg);
  if(!target && anchor)target=anchor==='site-title'?content:document.getElementById(anchor);
  const resultQuery=history.state?.fromResult?returnQuery:'';
  // A topic page can be several screens long. Use the matching passage when
  // a search result links to that page without a separate fragment.
  if(!target && resultQuery && (view==='history'||view==='alternatives'&&arg)
     && pageSearchKey(resultQuery)!==pageSearchKey(sectionLabels[view])){
    const scope=content.querySelector('.topic-main')||content;
    const range=matchingLine(scope,resultQuery);
    target=range?.startContainer.parentElement.closest('p,h2,h3,li,summary');
  }
  if(target)focusDestination(target,resultQuery);
  else if(focus) {content.focus({preventScroll:true});scrollToTop();}
}
function scrollToTop(){
  content.scrollIntoView({block:'start',behavior:'instant'});
  if(typeof scrollTo==='function')scrollTo({top:0,behavior:'instant'});
}
let renderedURL='';
let returnQuery=history.state?.query||'';
function navigate(path,focus=true,keepMenu=false,clicked) {
  if(menuOpen&&!keepMenu){closeMenu();focus=true;}
  if(menuOpen&&keepMenu)focus=false;
  visit(routeHref(path),focus,clicked);
}
searchForm.addEventListener('submit',e=>{e.preventDefault();navigate('search?q='+encodeURIComponent(searchInput.value.trim()));});
document.addEventListener('submit',e=>{
  if(e.target.id!=='results-search-form')return;
  e.preventDefault();navigate('search?q='+encodeURIComponent(document.getElementById('results-search-input').value.trim()));
});
document.addEventListener('click',e=>{
  if(e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button>0)return;
  if(e.target.id==='toggle-dates'){
    const expand=!!content.querySelector('.meeting-group:not([open])');
    content.querySelectorAll('.meeting-group').forEach(el=>{el.open=expand;});
    syncGroupToggle();
    return;
  }
  const cite=e.target.closest('a.csb-cite');
  if(cite){try{sessionStorage.setItem('guide-citation',cite.id);}catch{}}
  const illustration=e.target.closest('[data-enlarge-image]');
  if(illustration){if(openIllustration(illustration.dataset.enlargeImage,illustration))e.preventDefault();return;}
  const skip=e.target.closest('a.skip[href="#content"]');
  if(skip){e.preventDefault();if(menuOpen)closeMenu();content.focus({preventScroll:true});content.scrollIntoView({block:'start'});return;}
  const scrollLink=e.target.closest('[data-scroll-target]');
  if(scrollLink){const target=document.getElementById(scrollLink.dataset.scrollTarget);if(target){e.preventDefault();focusDestination(target);}return;}
  const tab=e.target.closest('[data-view]');if(tab){e.preventDefault();navigate(tab.dataset.view,true);return;}
  const go=e.target.closest('[data-go]');if(go){e.preventDefault();navigate(go.dataset.go);return;}
  const topic=e.target.closest('[data-topic]');if(topic){e.preventDefault();navigate('alternatives/'+topic.dataset.topic);return;}
  const routeLink=e.target.closest('[data-route]');if(routeLink){e.preventDefault();navigate(routeLink.dataset.route,true,false,routeLink);return;}
  const person=e.target.closest('[data-speaker]');if(person){const filter=readRoute().filter;navigate('speakers/'+person.dataset.speaker+(filter==='all'?'':'?topic='+filter));return;}
  const query=e.target.closest('[data-query]');if(query){navigate('search?q='+encodeURIComponent(query.dataset.query));return;}
  const nativeLink=e.target.closest('a[href]');
  if(nativeLink && !nativeLink.target && nativeLink.origin===location.origin){
    if(nativeLink.hash && nativeLink.pathname===location.pathname && nativeLink.search===location.search){
      e.preventDefault();visit(nativeLink.pathname+nativeLink.search+nativeLink.hash,true,nativeLink);return;
    }
    rememberPage(nativeLink);
  }
  const a=e.target.closest('a[href^="#"]');
  if(a && a.getAttribute('href')!=='#content' && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey && e.button===0){e.preventDefault();navigate(a.getAttribute('href').slice(1));}
});
document.addEventListener('change',e=>{
  const route=readRoute(),id=e.target.id;
  if(['meeting-year','meeting-order','news-year','news-order'].includes(id)){
    const directory=id.startsWith('news-')?'news':'meetings';
    const year=id.endsWith('-year')?e.target.value:route.year,order=id.endsWith('-order')?e.target.value:route.order;
    const params=new URLSearchParams();if(year!=='all')params.set('year',year);if(order==='newest')params.set('order',order);
    navigate(directory+(params.toString()?'?'+params:''),false);document.getElementById(id).focus();return;
  }
  if(!['speaker-person','other-speaker','speaker-topic','speaker-year'].includes(id))return;
  const person=['speaker-person','other-speaker'].includes(id)?e.target.value:(route.arg==='other'||Object.hasOwn(speakerDirectory,route.arg)?route.arg:'all');
  const topic=id==='speaker-topic'?e.target.value:route.filter,year=id==='speaker-year'?e.target.value:route.year;
  const params=new URLSearchParams();if(topic!=='all')params.set('topic',topic);if(year!=='all')params.set('year',year);
  navigate('speakers/'+person+(params.toString()?'?'+params:''),false);
  const controls=document.getElementById('speaker-controls');
  if(controls?.tagName==='DETAILS')controls.open=true;
  document.getElementById(id==='other-speaker'?'speaker-person':id).focus();
});
document.querySelector('.view-nav').addEventListener('keydown',e=>{
  if(!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','Home','End'].includes(e.key))return;
  const current=e.target.closest('[data-view]');if(!current)return;e.preventDefault();
  let i=views.indexOf(current.dataset.view);i=e.key==='Home'?0:e.key==='End'?views.length-1:(i+(['ArrowRight','ArrowDown'].includes(e.key)?1:-1)+views.length)%views.length;
  navigate(views[i],true,true);
  const selected=document.getElementById('tab-'+views[i]);
  selected.focus({preventScroll:true});
  selected.scrollIntoView({block:'nearest',inline:'nearest'});
});
if('scrollRestoration' in history)history.scrollRestoration='manual';
function restoreVisit(){
  returnQuery=history.state?.query||'';
  if(menuOpen)closeMenu();
  render(true,history.state?.page);
}
addEventListener('hashchange',()=>{if(location.href!==renderedURL)restoreVisit();});
addEventListener('popstate',restoreVisit);
// Pin persistent relative links before history navigation changes the document URL.
document.querySelectorAll('a[href],img[src]').forEach(element=>{
  const attr=element.tagName==='IMG'?'src':'href';
  const value=element.getAttribute(attr);
  if(value && !/^(?:#|\/|[a-z][a-z0-9+.-]*:)/i.test(value)){
    const url=new URL(value,location.href);element.setAttribute(attr,url.pathname+url.search+url.hash);
  }
});
render(false,history.state?.page);
