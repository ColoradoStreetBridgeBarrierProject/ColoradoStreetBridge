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
const head = (_n,title,description) => `<div class="section-head"><div><h2>${title}</h2>${description?'<p>'+description+'</p>':''}</div></div>`;

const topics = {
  netting: {
    name:'Horizontal netting',sub:'Could a net work at this bridge?',
    title:'How the City reviewed netting',
    answer:'In 2018, the task force rated netting relatively high for effectiveness but raised concerns about how it would look and how crews would carry out rescues. In July 2024, City staff said all the experts who reviewed the proposal recommended against a net at this bridge. The engineering work was still preliminary.',
    steps:[
      {date:'2017–2018',title:'The task force compares the options',text:'The City presented a safety net concept in 2017. The next year, the task force rated it higher for effectiveness than for appearance or its effect on emergency services.',result:'The Council’s adopted direction centered on a physical barrier that kept people from reaching the edge.',page:16,refs:'2, 5–7, 17',links:[['2018 comparison · p. 29',urls.p2018+'#page=29']]},
      {date:'Nov 2023',title:'Steve Madison asks about a net',text:'Councilmember Steve Madison asked about horizontal netting and landscaping. Staff said the City had studied both ideas. They explained how the bridge’s shape, the loads it could carry and the distance to a net affected the proposal. They also discussed how a net would look beneath the arches.',result:'No permanent design was selected. Further reviews and a survey continued.',page:13,refs:'14–15',links:[['November 2023 recording',urls.v2023]]},
      {date:'Jan 2024',title:'The Design Commission revisits netting',text:'Chair Julianna Delgado asked whether a horizontal net or another measure could be used. Someone speaking off camera described the earlier review and the Council’s decision to pursue a vertical barrier. The records give neither the speaker’s name nor their role.',result:'The commission did not reach consensus on a design.',page:15,refs:'33',links:[['January 2024 minutes',urls.mjan24],['Recording · go to ~00:41:27',urls.vjan24]]},
      {date:'Jul 2024',title:'Staff explain their recommendation',text:'Staff described the early engineering work and their discussions with Golden Gate Bridge officials. They raised concerns about rescues. Fire Chief Chad Augustin said he could not recommend netting for public safety reasons.',result:'Staff recommended against netting, but it remained in the committee’s discussion. No permanent design was sent to the full Council.',page:16,refs:'16, 18, 20–22',links:[['2024 presentation · p. 48',urls.p2024+'#page=48'],['Recording · Fire at ~00:34:00',urls.v2024]]}
    ],
    limit:'Engineers had not designed the connections for the net. In 2024 they still needed to study whether the bridge itself would need changes.',limitPage:29,limitRefs:'16–17'
  },
  landscaping: {
    name:'Trees & landscaping',sub:'What could planting below the bridge do?',
    title:'What residents and officials proposed',
    answer:'Several people at a public meeting suggested planting trees below the bridge. The task force found no scientific evidence that trees would cushion a fall or discourage an attempt. Its 2018 report said trees could still supplement a barrier.',
    steps:[
      {date:'2017–2018',title:'The task force reviews planting',text:'Public speakers and Councilmember Tyron Hampton supported planting below the bridge. The task force reviewed the idea alongside fencing, netting, patrols, and technology.',result:'The 2018 report identified both an evidence gap and areas where planting could not occur.',page:5,refs:'2, 5, 7',links:[['Task-force report · p. 3',urls.r2018+'#page=3']]},
      {date:'Nov 2023',title:'The committee revisits landscaping',text:'As the committee reviewed three new barrier designs, Councilmember Steve Madison asked about horizontal netting and landscaping below the bridge. Staff said both approaches had already been studied.',result:'The new design process continued without selection of a permanent design.',page:13,refs:'5, 14',links:[['Recording · trees at ~00:33:24',urls.v2023]]},
      {date:'Jan 2024',title:'Julianna Delgado asks about other uses of the land',text:'Design Commission Chair Julianna Delgado asked about landscaping, suggested cacti, and relayed a public suggestion for apartment buildings below the bridge. Speakers discussed the buildings already there and why the City wanted to keep people safe on the bridge deck.',result:'The commission reached no consensus on the presented designs. These suggestions were discussion, not adopted safety measures.',page:15,refs:'33',links:[['Recording · cacti at ~00:47:03',urls.vjan24],['Design Commission minutes',urls.mjan24]]},
      {date:'Jul 2024',title:'Madison asks about ground cover and layered netting',text:'Madison asked about ground cover, physical obstacles and layers of netting. Staff and consultants discussed the distance of a fall, the bridge’s structure, cost and appearance.',result:'The below-bridge alternatives remained part of the discussion while the permanent design was unresolved.',page:19,refs:'18, 22',links:[['Recording · alternatives exchange at 01:06:24',urls.v2024]]}
    ],
    limit:'The 2018 task force assessed planting below the bridge. Its findings do not address Madison’s later suggestion about ground cover and layers of netting.',limitPage:26,limitRefs:'5'
  },
  staffing: {
    name:'Staffing & patrols',sub:'What would 24-hour patrols cost?',
    title:'How the City assessed patrols',
    answer:'In July 2024, City staff estimated the minimum yearly cost of round-the-clock patrols at about $600,000 for private security or $1.16 million for law enforcement. Training and mental health support would cost extra. Staff recommended using patrols alongside a barrier.',
    steps:[
      {date:'2017–2018',title:'The task force compares patrols with other options',text:'The task force’s review included police presence, patrols, technology, and physical barriers. Some options would limit access to the edge. Others would make it more likely someone could step in to help.',result:'The Council adopted a direction centered on a physical barrier.',page:5,refs:'2, 5–7',links:[['2018 task-force report',urls.r2018]]},
      {date:'Aug 2021',title:'Tyron Hampton proposes 24-hour staffing',text:'Councilmember Tyron Hampton proposed staffing the bridge 24 hours a day. City Manager Steve Mermell said the idea had come up before. He estimated it would cost several hundred thousand dollars a year and said it could not replace a barrier. Mayor Victor Gordo suggested using Old Pasadena’s hosts and guides as a model. People at the bridge could watch for problems, report concerns, and tell visitors about its history.',result:'Further examination of staffing alongside a barrier remained in the discussion.',page:10,refs:'11',links:[['Recording · staffing at ~01:26:44',urls.v2021]]},
      {date:'Nov 2023',title:'Staff explain the need for continuous coverage',text:'Kris Markarian, deputy director of Public Works and city engineer, explained why the City would need several people to cover all hours. She also discussed liability and incidents outside normal working hours. Gordo asked for more work on trained security and a daytime human presence. Councilmember Steve Madison questioned response speed.',result:'The committee requested additional staffing analysis.',page:14,refs:'15',links:[['Recording · response at ~00:47:01',urls.v2023]]},
      {date:'Jul 2024',title:'Justin Jones asks about cost and effectiveness',text:'Staff presented their annual estimates for private security and law enforcement. Councilmember Justin Jones asked whether staff had ruled out patrols alone because of cost, effectiveness or both. Staff said both.',result:'Staff continued to recommend a physical barrier as the primary measure.',page:17,refs:'16, 18',links:[['July 2024 patrol estimates · slide 22',urls.p2024+'#page=22'],['Recording · Jones at ~01:16:54',urls.v2024]]}
    ],
    limit:'Staff considered coverage, response time, liability and training. The estimates covered a year of patrols and excluded training and mental health support.',limitPage:29,limitRefs:'15–18'
  },
  technology: {
    name:'Cameras & technology',sub:'Who would monitor cameras and respond?',
    title:'How the proposals changed',
    answer:'Mayor Victor Gordo asked whether someone watching a camera could speak with a person on the bridge during a crisis. Staff raised questions about privacy and cost. The records I reviewed don’t say who would monitor the cameras or how the City would pay for the service.',
    steps:[
      {date:'2017–2018',title:'The task force reviews cameras and phones',text:'The task force considered cameras, motion sensors, crisis phones, signs and lighting alongside physical barriers and patrols.',result:'The adopted direction centered on a physical barrier, with other measures potentially playing a supporting role.',page:5,refs:'2, 5–7',links:[['2018 safety presentation',urls.p2018]]},
      {date:'Jul 2024',title:'Staff raise questions about monitoring',text:'While reviewing horizontal netting, staff also considered cameras and lights. They raised questions about remote monitoring, ongoing costs, and privacy. Councilmember Tyron Hampton suggested cameras and motion detection could also help protect people alongside a barrier.',result:'The technology discussion continued alongside the two remaining staff design options.',page:18,refs:'16, 20–21',links:[['July 2024 presentation',urls.p2024],['July 2024 minutes',urls.m2024]]},
      {date:'Jul 2024',title:'Victor Gordo asks about speaking to someone on the bridge',text:'Gordo asked whether a camera system could let someone offer help from a distance. Staff discussed how the City could use this system alongside a physical barrier.',result:'The committee discussed remote intervention as a possible addition to a barrier.',page:19,refs:'18',links:[['Recording · proposal at ~01:14:21',urls.v2024]]}
    ],
    limit:'The records describe a proposal. They do not explain how the system would work in practice.',limitPage:19,limitRefs:'16, 18, 20–21'
  }
};

const august2023Schedule = 'https://www.cityofpasadena.net/public-works/wp-content/uploads/sites/29/2023-08-29-Community-Engagement-Presentation.pdf#page=42';
const timeline = [
  {id:'0',date:'Jul 2017',title:'Pasadena fences the seating areas',text:'Later in 2017, Public Works brought together a task force to study how to protect people on the bridge.',result:'An emergency response began while a permanent approach was being developed.',page:4,refs:'2, 4–5',links:[['2017 City presentation',urls.p2017]]},
  {id:'1',date:'Apr 2018',title:'The City Council agrees to pursue a permanent barrier',text:'On April 18, the Public Safety Committee voted unanimously to send the task force’s recommendations to the City Council. On April 23, the Council unanimously approved the recommendations, including a permanent vertical barrier. Steve Madison made the motion and Tyron Hampton seconded it. The Council asked staff to return with a project recommendation and an environmental review.',result:'The decision set the direction for the design work that followed.',page:7,refs:'5–7',links:[['April 18 Public Safety minutes · p. 2',resourceUrls.minutes20180418+'#page=2'],['Council minutes',urls.m2018],['Task-force report',urls.r2018]]},
  {id:'2',date:'Sep 2018',title:'Crews extend the fence along the entire bridge',text:'On August 27, Public Works asked for a bid to extend the temporary fence along the entire bridge. On September 2, first responders helped a person return to safety. The City Manager then issued an emergency purchase order. The contractor began fabricating the fence on September 4.',result:'The emergency measure remained while the design process continued.',page:5,refs:'4, 28',links:[['September 17, 2018 Public Works report · p. 1',urls.fenceReport2018+'#page=1'],['City’s 2022 account',urls.r2022]]},
  {id:'3',date:'May 2019',title:'The Council approves the first design contract',text:'Public Works moved its target for finishing the design from February 2021 to April 2020. It reduced the proposed contract from $700,000 to $500,000. On May 20, the City Council approved the contract with Donald MacDonald Architects. Public Works expected to ask the City Council to approve the barrier concept in December 2019. Construction could begin in August 2020 if the City approved additional funding.',result:'The Public Safety Committee reviewed mockups in August 2021. It did not select a permanent design.',page:8,refs:'8',links:[['May 2019 staff report · PDF p. 4',urls.r2019+'#page=4'],['August 2021 staff report',urls.r2021]]},
  {id:'4',date:'Aug 2021',title:'The committee asks for more design work',text:'On August 18, the Public Safety Committee asked for more design work, public feedback and analysis. It declined to recommend any of the three designs.',result:'The committee did not recommend a permanent design.',page:8,refs:'9, 11',links:[['August 2021 staff report · Models on p. 2',urls.r2021+'#page=2'],['August 18 committee minutes',urls.m2021],['Meeting recording · August 18, 2021',urls.v2021]]},
  {id:'5',date:'2022–2023',title:'Pasadena hires a new design team',text:'In September 2022, Public Works expected to return to the Public Safety Committee in September 2023. No one submitted a proposal when the City first sought a new design consultant. By February 2023, the City expected to return by the end of the year. The City invited proposals again and awarded the contract to Apexx Architecture on April 14, 2023.',result:'The committee-return forecast had moved from September to the end of 2023 before the new concepts were presented.',page:12,refs:'4, 13, 24',links:[['City project page · April 14, 2023 contract award',urls.project],['Public Safety · September 21, 2022 · Schedule · PDF p. 3',urls.r2022+'#page=3'],['City Manager · February 9, 2023 · Newsletter · PDF p. 2',urls.rfp]]},
  {id:'6',date:'Nov 2023',title:'The committee reviews three new designs',text:'On November 15, staff presented three options to the Public Safety Committee. The City called them canted webmesh, vertical webmesh and metal pickets. Members asked about netting, landscaping, staffing and whether deaths would move elsewhere. The committee left the choice open. Commission reviews and a public survey followed.',result:'The return came after the original September 2023 target but within the later year-end forecast. Commission reviews and a survey continued. No permanent design was selected.',page:13,refs:'13–15',links:[['Public Safety · November 15, 2023 · Concepts',urls.p2023],['February 2023 forecast · PDF p. 2',urls.rfp],['Meeting recording · November 15, 2023',urls.v2023]]},
  {
    id:'2023-12-05',date:'Dec 2023',title:'The schedule changes',
    text:'In August 2023, Public Works expected the Public Safety Committee to recommend a design in January 2024. Staff expected City Council approval in February. On December 5, Hayden Melbourn, a principal engineer with Public Works, spoke to the Historic Preservation Commission. He said staff would probably return to the committee in May or June 2024 with public comments. He gave no new date for Council approval. He did not say who changed the schedule or why.',
    links:[
      ['December 5 recording · Forecast starts at 24:21',urls.dec2023Forecast],
      ['August 29 presentation · Schedule on slide 42',august2023Schedule]
    ]
  },
  {id:'7',date:'Jan–Jul 2024',title:'Two designs remain under review',text:'The Design Commission did not agree on a design in January. In July, staff presented the two remaining designs to the Public Safety Committee. One used vertical mesh and the other used metal pickets. Staff also reported on patrol costs, netting, rescue concerns and survey results. Members asked staff to look into federal grants. The committee agreed to receive and file the update. It sent neither design to the City Council.',result:'Staff proposed returning to the committee in early 2025 after further design work, public outreach, and commission reviews.',page:15,refs:'16–22, 33',links:[['January minutes',urls.mjan24],['July minutes · p. 3',urls.m2024+'#page=3']]},
  {id:'8',date:'2025–2026',title:'The City moves the design target to June 2028',text:'Pasadena moved its target for finishing the design phase to June 30, 2028. In the report covering work through June 30, 2026, the City said it was still evaluating the designs.',result:'June 2028 was a design-phase target. It was not a funded construction-completion commitment.',page:19,refs:'26',links:[['Year-end project row · p. 184',urls.q426]]},
  {id:'2026-11-10-finance',date:'Nov 2026',title:'The City revises the design target to December 2027',text:'The City moved its target for finishing the design phase from June 30, 2028, to December 31, 2027. The report posted for the November 10 Finance Committee meeting listed project 73324 under “Planning.” Staff still needed guidance on which design to pursue. The report gave no dates for presentations.',result:'The staff report left presentation dates and the design and construction schedule open.',links:[['First-quarter project row · PDF p. 77',urls.q127],['Earlier year-end project row · PDF p. 184',urls.q426]]},
  {id:'9',date:'Reviewed record',title:'What still needs to happen?',text:'The City funded design work. As of November 6, 2026, I found no record that the City Council had approved a final design, that the City had secured construction funding or that it had awarded a construction contract.',result:'This describes the reviewed records. It is not a new live-status check.',page:20,refs:'26–28, 31, 34',links:[['City project page',urls.project],['April 2026 funding discussion',urls.v2026]]}
];

// Explicit IDs keep every published numeric timeline URL stable after future insertions.
timeline.splice(4,0,{"id":"2020-02-03","date":"Feb 2020","title":"The committee reviews four options","text":"On February 3, staff presented four options. They included straight mesh, pickets, curved mesh and a hybrid design. Staff expected crews to install full-size models in March and the commissions to review them in April. The schedule called for a committee recommendation and Council approval in May. Councilmember John Kennedy asked what it would cost to enclose the bridge with a roof before the Council considered that option.","result":"The minutes record that the committee received and filed the information. The March–May dates were forecasts, not completed approvals.","page":8,"refs":"10","note":"The February 3, 2020 presentation separates the task force’s recommended minimum height from the consultant’s broader design criteria. Those criteria included height, resistance to climbing, historic preservation, appearance, and emergency access. Slides 10–27 show the design options and their different dimensions.\n\nSlide 30 ranks curved mesh highest among the options shown, but it does not identify the final mesh type.\n\nSlide 31 gives the projected schedule for March through May. Kennedy’s request for a roof over the barrier appears in the meeting minutes on page 2, not in the presentation. Page 3 says the committee received and filed the information. The minutes do not record a vote to approve a permanent design.",links:[['February 2020 presentation · Schedule · Slide 31',urls.p2020+'#page=31'],['Preserved February 2020 minutes · PDF',urls.minutes20200203],['Preserved February 2020 agenda packet · PDF',urls.agenda20200203]]});

// Milestone annotations belong to the chronology records. Both views use these
// same objects, titles, dates, and source destinations, not a second timeline.
const milestoneNotes = {
  '0':['Jul 2017','Crews put up temporary fencing around the 20 seating alcoves, the recessed areas with benches.',true],
  '1':['Apr 2018','The seating areas still had temporary fencing.'],
  '2':['Sep 2018','Crews extended the temporary fence along the entire bridge in September.',true],
  '4':['Aug 2021','In March 2021, crews installed three full-size models on the bridge for public review.',true],
  '6':['Nov 2023','The temporary fence remained in place while the City reviewed the new designs.'],
  '7':['Jan–Jul 2024','The temporary fence remained in place.'],
  '8':['2025–2026','The temporary fence remained in place.'],
  '2026-11-10-finance':['Nov 2026','The City gave no date to start building the barrier.',true]
};
for(const entry of timeline){
  if(Object.hasOwn(milestoneNotes,entry.id)){
    const [label,bridge,includeInChronology=false]=milestoneNotes[entry.id];
    entry.milestone={label,bridge,includeInChronology};
  }
}
function milestoneDetail(entry){return `<p class="milestone-date">${esc(entry.date)}</p><h3 class="milestone-title">${esc(entry.title)}</h3><div class="milestone-tracks"><div><p class="milestone-track-label">On the bridge</p><p>${esc(entry.milestone.bridge)}</p></div><div><p class="milestone-track-label">Project decisions and work</p><p>${esc(entry.text)}</p></div></div><a class="milestone-record-link" href="${esc(routeHref('timeline/'+entry.id))}" data-route="timeline/${esc(entry.id)}">Read this milestone’s full record and sources →</a>${entry.id==='7'?`<a class="milestone-record-link" href="${esc(routeHref('alternatives'))}" data-route="alternatives">See the City’s design illustrations →</a>`:''}`;}
function milestoneExplorer(){
  const entries=timeline.filter(entry=>entry.milestone);
  return `<section class="milestone-explorer" aria-labelledby="milestone-heading"><h2 id="milestone-heading">Explore the key milestones</h2><p class="milestone-intro">See what changed on the bridge and what the City decided.</p><div id="milestone-controls" class="milestone-controls" role="group" aria-label="Choose a project milestone" hidden>${entries.map((entry,index)=>`<button type="button" class="milestone-button" data-milestone="${esc(entry.id)}" aria-controls="milestone-detail" aria-pressed="${index===0?'true':'false'}">${esc(entry.milestone.label)}</button>`).join('')}</div><div id="milestone-detail" class="milestone-detail" role="region" aria-label="Selected milestone" aria-live="polite" aria-atomic="true">${milestoneDetail(entries[0])}</div><p class="milestone-scope">The full chronology below includes the supporting records for each milestone.</p></section>`;
}
function selectMilestone(id){
  const entry=timeline.find(item=>item.id===id&&item.milestone);
  const panel=document.getElementById('milestone-detail');
  if(!entry||!panel)return;
  panel.innerHTML=milestoneDetail(entry);
  document.querySelectorAll('[data-milestone]').forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.milestone===id)));
}
const decisionProcess = Object.freeze({
  title:'Who decides what?',
  intro:'Several groups review each proposal before the Council decides.',
  roles:[
    ['Public Works and the design team','Public Works develops the designs with architects and engineers. They revise them after technical review and public feedback.'],
    ['Historic Preservation Commission and Design Commission','The commissions review the designs and advise the committee and the Council.'],
    ['Public Safety Committee','The committee reviews the proposals, advises staff and can recommend a design to the Council.'],
    ['City Council','The Council decides whether to approve the design in principle.']
  ],
  remaining:'After that decision, the City still has to finish the detailed plans and environmental review, fund construction and approve a contract.',
  status:'I found no confirmed date for the next decision in the records I reviewed through November 6, 2026.'
});
function decisionProcessView(){return `<details id="who-decides" class="decision-process scroll-focus" tabindex="-1"><summary>${esc(decisionProcess.title)}</summary><div role="region" aria-label="Who decides what?"><p>${esc(decisionProcess.intro)}</p><dl>${decisionProcess.roles.map(([role,text])=>`<dt>${esc(role)}</dt><dd>${esc(text)}</dd>`).join('')}</dl><p>${esc(decisionProcess.remaining)}</p><p>${esc(decisionProcess.status)}</p>${citations(null,'',[
  ['November 2023 presentation · PDF p. 34 · Decision process',urls.p2023+'#page=34'],
  ['August 2021 report · PDF p. 4 · Work after concept approval',urls.r2021+'#page=4'],
  ['August 2026 project report · PDF p. 184',urls.q426],
  ['November 2026 project report · PDF p. 77',urls.q127],
  ['City project page · Design team and funding',urls.project]
])}</div></details>`;}
const bridgeHistory = Object.freeze({"title": "Before the barrier project", "paragraphs": ["The Colorado Street Bridge opened on December 13, 1913. Travelers could cross above the Arroyo Seco without making the steep descent to the older Scoville Bridge. The curve helped the builders find firmer ground for the foundations. The bridge later carried Route 66 and reopened after restoration in 1993.", "Preserving the bridge’s historic character is one of the City’s goals for the barrier."]});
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
  const figure=[1,2,2,3,4,5,6,7,8,8][entry.images[0]-1];
  const illustrations=entry.images.map(n=>{
    const {file,alt,width,height}=GuideData.images[n-1];
    const image=esc(siteBase+'assets/paper/'+file);
    return `<a href="${image}" target="_blank" rel="noopener noreferrer"><img src="${image}" width="${width}" height="${height}" loading="eager" decoding="async" alt="${esc(alt)}"><span>Open full image ↗</span></a>`;
  }).join('');
  const details=figure===6?mockupDetails(esc(siteBase+'assets/paper/image-07.webp')):'';
  return `<figure ${attrs}>${anchors}${illustrations}<figcaption>${text} <a href="${esc(siteBase)}sources/#figure-${figure}">Figure ${figure} credit</a></figcaption></figure>${details}`;
}
function extras(slot) {
  const groups=GuideData.groups.filter(g=>g.slot===slot);
  if (!groups.length)return '';
  return '<!--guide-extra-->'+groups.map(group=>{
    const {anchor:key,title,entries}=group;
    const body=entries.map(guideEntry).join('');
    if(slot==='dedication'||key==='questions-across-meetings'){
      return `<section id="${key}" class="guide-section scroll-focus"><h2>${esc(title)}</h2>${body}</section>`;
    }
    return `<details id="${key}" class="guide-detail scroll-focus"><summary>${esc(title)}</summary>${body}</details>`;
  }).join('')+'<!--/guide-extra-->';
}
function sourceView(){
  const {groups,sources,intro,credits}=GuideData;
  const local=html=>html.replaceAll('href="#csb-source-',`href="${esc(siteBase)}sources/#csb-source-`)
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
  let from;
  try {from=sessionStorage.getItem('guide-citation');}catch{}
  const notes=sources.map(({number,title,html})=>{
    const refs=citeMap.get(number)||[];
    const previous=refs.find(ref=>ref.id===from);
    const back=previous?`<p class="source-back"><a href="${esc(siteBase+previous.path)}#${previous.id}">← Return to passage</a></p>`:'';
    const links=refs.map(ref=>`<li><a href="${esc(siteBase+ref.path)}#${ref.id}">${esc(ref.title)} · ${esc(ref.text.length>94?ref.text.slice(0,94).replace(/\s+\S*$/,'')+'…':ref.text)}</a></li>`).join('');
    const passages=refs.length?`<details class="source-passages"><summary>Where this record is used (${refs.length})</summary><ul>${links}</ul></details>`:'';
    return `<section id="csb-source-${number}" class="csb-source scroll-focus" tabindex="-1"><h2>${esc(title)}</h2>${back}${local(html)}${passages}</section>`;
  }).join('');
  const jump=sources.map(({number,title})=>`<li><a href="${esc(siteBase)}sources/#csb-source-${number}">${esc(title)}</a></li>`).join('');
  let n=0;
  const illustrated=groups.flatMap(g=>g.entries.filter(e=>e.images).map(e=>({n:e.images[0],href:siteBase+g.path+'#'+e.ids[0]}))).sort((a,b)=>a.n-b.n);
  const figures=local(credits).replace(/<h3>Figure (\d+)<\/h3>/g,(_,number)=>{
    const item=illustrated[n++];
    return `<h3 id="figure-${number}" class="scroll-focus" tabindex="-1"><a href="${esc(item.href)}">Figure ${number}</a></h3>`;
  });
  return head('','Sources','Find a report, meeting recording or study and see how it supports the guide.')+
    `<div class="source-notes"><details class="guide-detail"><summary>Browse the ${sources.length} numbered sources</summary><ul>${jump}</ul></details>
    <details class="guide-detail"><summary>How I checked these records and what I couldn’t verify</summary><p>I reviewed the project records through ${formatDate(reviewDates.baseline)}. I’ve dated later additions and checks separately.</p>${local(intro)}</details>
    <p class="quick-links"><a href="${esc(siteBase)}sources/#illustrations">Illustration sources</a></p>${notes}<section id="illustrations" class="scroll-focus" tabindex="-1">${figures}</section></div>`;
}

function timelineView(){return head('02','Agreeing to a barrier was only the first step','Follow the City’s decisions about the temporary fence, a permanent design and how to pay for it.')+`<p class="quick-links timeline-shortcuts"><a href="${esc(routeHref('timeline'))}#chronology">Full chronology</a><a href="${esc(routeHref('timeline'))}#forecast-heading">Schedule changes</a></p>`+milestoneExplorer()+decisionProcessView()+`<section class="bridge-history-note" aria-labelledby="bridge-history-heading"><h2 id="bridge-history-heading" class="scroll-focus" tabindex="-1">${esc(bridgeHistory.title)}</h2>${bridgeHistory.paragraphs.map(text=>`<p>${esc(text)}</p>`).join('')}${extras('history')}<nav aria-label="Bridge history"><a href="https://www.pbssocal.org/shows/lost-la/colorado-street-bridge-the-birth-of-a-pasadena-landmark" target="_blank" rel="noopener noreferrer">Explore the archival photographs at PBS SoCal ↗</a><a href="https://www.nps.gov/places/colorado-street-bridge.htm" target="_blank" rel="noopener noreferrer">National Park Service history ↗</a></nav></section>`+'<h2 id="chronology" class="scroll-focus" tabindex="-1">The full chronology</h2><p class="timeline-key">Open “Read the supporting record” under any entry to see the sources.</p>'+steps(timeline,true)+forecastComparison()+`<section id="project-delays" class="scroll-focus" tabindex="-1"><h2>What delayed the project?</h2>${extras('delays')}</section>`;}
function steps(items, year=false){return `<div class="timeline ${year?'year-timeline':''}">${items.map(s=>`<article class="timeline-item"${year?` id="timeline/${esc(s.id)}" tabindex="-1"`:''} data-timeline-id="${esc(s.id??'')}"><div class="timeline-date">${esc(s.date)}</div><div class="timeline-entry"><h3>${esc(s.title)}</h3>${s.milestone?.includeInChronology?`<p>${esc(s.milestone.bridge)}</p>`:''}<p>${esc(s.text)}</p><details><summary>Read the supporting record</summary>${s.note?s.note.split('\n\n').map(p=>`<p>${esc(p)}</p>`).join(''):''}${citations(s.page,s.refs,s.links)}</details>${year?extras('timeline-'+s.id):''}</div></article>`).join('')}</div>`;}

function overview(){return `
  <article class="feature-card lead overview-summary">
    <header class="intro">
      <div class="intro-copy">
        <p class="eyebrow">Independent guide to Pasadena’s barrier project</p>
        <h1>Why is the fence still there?</h1>
        <p class="large">In April 2018, the Pasadena City Council voted unanimously to pursue a permanent suicide prevention barrier on the Colorado Street Bridge. That September, crews extended the temporary fence along the entire bridge. Eight years later, Pasadena was still deciding what to build.</p>
        <nav class="shortcut" aria-label="Project topics">
          <a href="${esc(routeHref('timeline'))}" data-go="timeline">Timeline</a>
          <a href="${esc(routeHref('alternatives/gallery'))}" data-route="alternatives/gallery">Designs</a>
          <a href="${esc(routeHref('evidence/funding'))}" data-route="evidence/funding">Funding</a>
        </nav>
      </div>
      <div class="bridge-figure-group">
        <figure class="bridge-image"><a href="${esc(siteBase)}bridge.jpeg" target="_blank" rel="noopener noreferrer" aria-label="Open the larger bridge photograph"><img src="${esc(siteBase)}bridge-preview.webp" alt="The Colorado Street Bridge after its 1993 restoration, with concrete arches following the curve across the Arroyo Seco." width="620" height="250"></a><figcaption>After the 1993 restoration. BCA Associates.</figcaption></figure>
        <div class="figure-links"><a href="${esc(siteBase)}bridge.jpeg" target="_blank" rel="noopener noreferrer">Enlarge photograph</a><a href="https://www.cityofpasadena.net/commissions/wp-content/uploads/sites/31/HRTR-Colorado-Street-Bridge_11072019.pdf#page=20" target="_blank" rel="noopener noreferrer">Image source</a></div>
      </div>
    </header>
    <h2>Why has it taken so long?</h2>
    <p>The pandemic delayed work on three full-size models. Crews installed them on the bridge in March 2021. That August, the Public Safety Committee reviewed the designs and asked for more work.</p>
    <p>When Pasadena first sought a new design consultant, no one submitted a proposal. A new team later developed three more designs. By July 2024, two were still under consideration. The committee sent neither to the Council for approval.</p>
    <div class="overview-links"><a href="${esc(routeHref('timeline/1'))}" data-route="timeline/1">The 2018 vote and records</a><a href="${esc(siteBase)}timeline/#project-delays">Documented delays</a></div>
    <h2>What still needs to happen?</h2>
    <p>The Public Safety Committee can recommend a design to the City Council. The Council decides whether to approve it. <a href="${esc(routeHref('timeline/who-decides'))}" data-route="timeline/who-decides">See each body’s role</a>.</p>
    <p>Pasadena’s ${link('adopted capital plan',urls.cip2027)} sets aside $2.874 million for the design phase. As of ${formatDate(reviewDates.statusCheck)}, I found no record that the City had approved a final design, secured funding for construction or set a date to start building. <a href="${esc(routeHref('evidence/funding'))}" data-route="evidence/funding">See the funding record</a>.</p>
    <h2 class="overview-schedule">What does December 2027 mean?</h2>
    <p>The City moved its target for finishing the design phase from ${link('June 30, 2028',urls.q426)} to ${link('December 31, 2027',urls.q127)}. In the report posted for the November 10, 2026 Finance Committee meeting, staff still needed guidance on which design to pursue. The report gave no construction date.</p>
  </article>
  <nav class="next-cards" aria-label="Explore the project">
    <a class="next-card" href="${esc(routeHref('timeline/forecast-heading'))}" data-route="timeline/forecast-heading"><strong>How did the schedule change?</strong><span>In May 2019, Public Works said construction could begin in August 2020 if the City approved additional funding.</span></a>
    <a class="next-card" href="${esc(routeHref('alternatives'))}" data-go="alternatives"><strong>What else did Pasadena consider?</strong><span>The City also looked at nets, trees, patrols and cameras.</span></a>
    <a class="next-card" href="${esc(routeHref('evidence/research'))}" data-route="evidence/research"><strong>How can a barrier help?</strong><span>Studies at other bridges help explain why time matters in a crisis.</span></a>
  </nav>
  <section class="author-view"><p class="eyebrow">Christopher Clark’s perspective</p><h2>The fence everyone can see</h2>${extras('conclusion')}</section>
  <p class="dek">This independent guide to the Colorado Street Bridge Barrier Enhancements Project draws on City reports, meeting minutes and recordings dating back to 2017. <a href="${esc(routeHref('about'))}" data-route="about">About this guide</a></p>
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
  return `<nav class="related-reading" aria-label="Continue reading"><a href="${esc(href)}" data-route="${esc(route)}">Selected exchanges: ${esc(speakerTopicLabel(key))} →</a></nav>`;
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
    <div class="topic-layout"><div class="topic-main"><h2 id="topic-title" class="scroll-focus" tabindex="-1">${esc(t.title)}</h2>${steps(t.steps)}
      <div class="note"><h2 class="note-heading">Findings and limits</h2><p>${esc(t.limit)}</p>${citations(t.limitPage,t.limitRefs)}</div>${topicExchangeLink(key)}${extras(key)}
    </div>${navigation}</div>`;
}

function localCounts(){return `<section class="evidence-section" id="local-counts" tabindex="-1"><h2 id="counts-title">What do the Pasadena records show?</h2>
<article data-evidence-id="9" data-search-title="Local death counts and gaps in the record" aria-labelledby="counts-title" class="feature-card wide">
<p>The records do not give a complete total for deaths at the bridge since the temporary fence went up. The police table lists fewer deaths in 2019 and 2020 than in 2017. The 2018 count includes the months before and after crews extended the temporary fence along the entire bridge that September.</p>
<p>The police table ends on June 13, 2021. Police Lieutenant Brad May later gave counts for 2022 and part of 2023. I found no counts for 2024 through 2026 in the records I reviewed.</p>
<p>These figures alone can’t tell us how the fence affected deaths at the bridge. We can’t count missing years as zero.</p>
<table class="local-counts-table"><caption>Police Department table presented August 18, 2021</caption><thead><tr><th scope="col">Year or period</th><th scope="col">Deaths</th></tr></thead><tbody><tr><th scope="row">2015</th><td>4</td></tr><tr><th scope="row">2016</th><td>2</td></tr><tr><th scope="row">2017</th><td>10</td></tr><tr><th scope="row">2018</th><td>4</td></tr><tr><th scope="row">2019</th><td>1</td></tr><tr><th scope="row">2020</th><td>0</td></tr><tr><th scope="row">2021 through June 13 only</th><td>1</td></tr></tbody></table>
<p class="quiet">The table covers January 1, 2015 through June 13, 2021. Its last row is not a full-year 2021 count.</p>
<p>The police table lists ten deaths in 2017. Pasadena Now quoted then-City Manager Steve Mermell in September 2018 as saying that nine people had died at the bridge in 2017. I used the police table. <a href="${esc(siteBase)}sources/#csb-source-3">See both accounts in Source 3</a>.</p>
<p>${link('2021 staff report · Police tables · p. 2',urls.r2021+'#page=2')} ${link('Transcribed death and incident tables',urls.transcriptions+'#police-2021')}</p>
<table class="local-counts-table"><caption>Counts reported to the Public Safety Committee on November 15, 2023</caption><thead><tr><th scope="col">Year or period reported</th><th scope="col">Deaths reported</th></tr></thead><tbody><tr><th scope="row">2022</th><td>4</td></tr><tr><th scope="row">2023 as of the November 15 meeting</th><td>2</td></tr></tbody></table>
<p>May distinguished deaths from attempts. Public Works Director Tony Olmos repeated the figures later in the meeting and confirmed they referred to the bridge.</p><p>${link('May’s oral update · go to 00:25:22',urls.v2023)} ${link('Olmos’s clarification · go to 00:56:12',urls.v2023)}</p>
<p class="quiet">The figures and approximate times were checked against the official recording. Adding the report’s separate incident categories to the death counts would give a misleading total.</p></article></section>`;}

function evidence(){return head('04','What does the evidence tell us?','Read the prevention studies, local surveys, and financial records, with the limits of each.')+`
  <nav class="section-jumps evidence-jumps" aria-label="On this page"><a href="${esc(routeHref('evidence/local-counts'))}" data-route="evidence/local-counts">Local death counts</a><a href="${esc(routeHref('evidence/research'))}" data-route="evidence/research">Research findings</a><a href="${esc(routeHref('evidence/design-criteria'))}" data-route="evidence/design-criteria">Design questions</a><a href="${esc(routeHref('evidence/surveys'))}" data-route="evidence/surveys">Local surveys</a><a href="${esc(routeHref('evidence/funding'))}" data-route="evidence/funding">Funding and schedule</a><a href="${esc(routeHref('evidence/unresolved'))}" data-route="evidence/unresolved">Unresolved questions</a><a href="${esc(routeHref('evidence/sources'))}" data-route="evidence/sources">Using the sources</a></nav><p class="crisis-resource quiet">For support, contact the 988 Suicide &amp; Crisis Lifeline: <a href="tel:988">call 988</a> or <a href="sms:988">text 988</a>.</p>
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
<p>The Swiss study the City cited in its early presentations grouped complete vertical barriers and nets together. It couldn’t tell us whether one worked better than the other.</p>
<p>Pasadena also considered how each design would look, how crews could build it and how it might affect emergency responders. In 2024, engineers still had questions about using netting at this bridge.</p>
${citations(26,'5, 16–17',[['Swiss study',urls.hemmer],['Preliminary assessment · p. 37',urls.p2024+'#page=37']])}</article>
<article data-evidence-id="0" class="feature-card wide"><h3>Height depends on the measurement point</h3><p>In April 2018, the task force recommended a minimum height of 7 feet 6 inches above the highest foothold. The City FAQ, checked ${formatDate(reviewDates.heightFAQ)}, describes a range of 8 to 11 feet above the nearest toehold. It says the designs the City presented use 10 feet.</p>
<p>Both measurements start at a place where someone could put a foot. The wording and dates differ. These records alone don’t tell us whether the City formally changed the height requirement.</p><p>${link('Public Safety · April 18, 2018 · Presentation · PDF p. 34',urls.p2018+'#page=34')} ${link('City height FAQ',urls.project)}</p></article></section>
<section class="evidence-section" id="surveys" tabindex="-1"><h2 id="surveys-title">What did people say in the surveys?</h2>
<article data-evidence-id="8" class="feature-card wide" aria-labelledby="surveys-title">
<p id="survey-limits">Both surveys were voluntary. The people who responded may have had different views from Pasadena residents as a whole. The City asked different questions each time, so we can’t tell whether public opinion changed.</p>
<h3>2021 survey results</h3>
<p>The City received 2,268 responses. Of the 1,038 people who ranked the designs, 462 (44.5%) put Option B first. That design curved inward along the entire bridge.</p>
<div class="ranking-scroll" tabindex="0" role="region" aria-label="2021 design rankings">
<table class="survey-table"><caption>Design rankings from 1,038 respondents</caption><thead><tr><th scope="col">Design</th><th scope="col">Votes</th><th scope="col">Share</th></tr></thead><tbody><tr><th scope="row">Curved-curved mesh (Option B)</th><td>462</td><td>44.5%</td></tr><tr><th scope="row">Pickets (Option C)</th><td>360</td><td>34.7%</td></tr><tr><th scope="row">Curved-straight mesh (Option A)</th><td>216</td><td>20.8%</td></tr></tbody></table>
</div>
<p>Staff also reviewed 622 written comments. They reported that 44% of those comments favored no barriers and a return to the bridge’s original state. Staff counted comments separately from design rankings.</p>
<p>On April 20, 2021, the Historic Preservation Commission voted to recommend Option B with changes. Eight members voted in favor, none voted against and one was absent. The commission’s role was advisory.</p>
${citations(9,'9',[['Public Safety · August 18, 2021 · Survey · PDF p. 3',urls.r2021+'#page=3'],['Historic Preservation · April 20, 2021 · Minutes · PDF p. 2',urls.hpc2021],['Survey table',urls.transcriptions+'#survey-2021']])}</article>
<article data-evidence-id="4" class="feature-card" aria-describedby="survey-limits"><h3>2024 survey results</h3>
<p>The City received 678 responses. The records don’t say how many people answered each question.</p>
<p>Among those who answered whether the bridge needed a vertical barrier, 57% said no and 43% said yes. Asked whether one would help prevent suicides, 40% said yes, 33% said no and 27% were unsure.</p>
<p>Some people skipped the design ranking. Metal pickets ranked first for material and design. The City reported 81% support for added lighting. Separately, the Historic Preservation Commission unanimously supported lighting under the bridge railing.</p>
<p>${link('Public Safety · July 17, 2024 · Survey summary · PDF p. 18',urls.p2024+'#page=18')} ${link('Survey charts · PDF p. 19',urls.p2024+'#page=19')} ${link('Commission feedback · PDF p. 16',urls.p2024+'#page=16')}</p></article>${extras('surveys')}</section>
<section class="evidence-section" id="funding" tabindex="-1"><h2 id="funding-title">What has Pasadena paid for?</h2>
<article data-evidence-id="6" data-search-title="Project funding and the design schedule" aria-labelledby="funding-title" class="feature-card wide">
<p>Pasadena’s capital plan lists an approved project budget of $2,874,000 for the design phase. I found no record that the City had secured funding to build the barrier.</p>
<div class="stat-pair">
  <div><span class="context">Spending through ${formatDate(financePeriod)}</span> <b>$1,475,508</b> <span>The report through September 30, 2026, showed the same budget and spending totals for project 73324.</span></div>
  <div><span class="context">Target for the design phase</span> <b>December 31, 2027</b> <span>The first-quarter report lists the phase as “Planning” and gives no construction start date.</span></div>
</div>
<p>Earlier expenses included temporary fencing and maintenance, full-size models, environmental assessment, design work and public outreach. The 2026 reports give a total without listing each expense. I couldn’t tell how much of the remaining budget the City had already committed.</p>
<p>In April 2026, City Engineer Brent Maue estimated it would cost about $4 million to build the barrier. That estimate covered construction alone. The City’s 2021 estimate of $4 million to $6 million also included finishing the design. We can’t tell from those estimates whether construction costs fell.</p>
<div class="evidence-links">${link('Year-end report through June 30, 2026 · PDF p. 184',urls.q426)}${link('First-quarter report through September 30, 2026 · PDF p. 77',urls.q127)}${link('April 2026 Finance recording',urls.v2026)}</div>
<details class="funding-detail"><summary>Budget details and supporting records</summary>
<p>The approved budget for project 73324, “Colorado Street Bridge Barrier Enhancements – Design Phase,” reached $3,050,000. It included $950,000 from the General Fund, $100,000 in Gas Tax funding and $2 million under the federal American Rescue Plan Act (ARPA).</p>
<p>In 2025, the Council transferred $176,000 to the San Rafael Bridge Seismic Retrofit project. It moved $130,000 on June 9 and $46,000 on July 21. Staff said enough remained to finish design without delaying the work.</p>
<p class="budget-plan">The ${link("adopted FY 2027–2031 capital plan · project 73324 · PDF p. 10",urls.cip2027)} carries the reduced budget forward with no new appropriation. It lists $774,000 from the General Fund, $100,000 in Gas Tax funding and $2 million under ARPA. The plan says design and environmental work will continue in fiscal year 2027.</p>
<p class="quiet">In May 2023, Council assigned the General Fund to cover unpaid ARPA commitments. The federal reports give no spending figure for this bridge. The City’s records do not establish how much is currently available after outstanding commitments. <a href="${esc(siteBase)}sources/#csb-source-41">Funding records in Source 41</a>.</p><p><a class="source-link" href="https://www.cityofpasadena.net/public-works/wp-content/uploads/sites/29/04-Streets-and-Streetscapes-2.pdf#page=8" target="_blank" rel="noopener noreferrer">FY2023 adopted capital budget, project 73324, PDF p. 8</a> <a class="source-link" href="https://ww2.cityofpasadena.net/2025%20Agendas/Jun_09_25/AR%203.pdf#page=2" target="_blank" rel="noopener noreferrer">June 9, 2025 staff report, p. 2</a> <a class="source-link" href="https://ww2.cityofpasadena.net/2025%20Agendas/CC%20MINUTES/2025%2006%2009%20CC%20MIN.pdf#page=4" target="_blank" rel="noopener noreferrer">June 9 approved Council minutes, pp. 4 and 6</a> <a class="source-link" href="https://ww2.cityofpasadena.net/2025%20Agendas/Jul_21_25/AR%2014.pdf#page=2" target="_blank" rel="noopener noreferrer">July 21, 2025 staff report, pp. 2–4</a> <a class="source-link" href="https://ww2.cityofpasadena.net/2025%20Agendas/CC%20MINUTES/2025%2007%2021%20CC%20MIN.pdf#page=8" target="_blank" rel="noopener noreferrer">July 21 approved Council minutes, pp. 8–9 and 12</a></p><p class="quiet">${link("City project page",urls.project)} · Checked ${formatDate(reviewDates.projectPage)}.</p><p class="quiet">Financial activity through ${formatDate(financePeriod)}. Source row checked ${formatDate(reviewDates.financeRow)}.</p>${citations(20,'41',[['Finance & Audit · August 24, 2026 · PDF p. 184 excerpt',urls.financeExcerpt],['Public Safety · August 18, 2021 · Fiscal section · PDF p. 5',urls.r2021+'#page=5'],['Checked financial table',urls.transcriptions+'#finance-2026']])}</details></article>${extras('funding')}</section>
<section class="evidence-section" id="unresolved" tabindex="-1"><h2 id="unresolved-title">What remains unresolved</h2><article data-evidence-id="5" data-search-title="What remains unresolved" aria-labelledby="unresolved-title" class="feature-card wide"><ul class="limit-list"><li><strong>Complete year-by-year death counts for recent years</strong><span>The reviewed records include only partial counts for 2021 and 2023 and do not supply counts for 2024–2026.</span> ${link('2021 staff report · p. 2',urls.r2021+'#page=2')}</li><li><strong>What caused each delay, and how long it lasted</strong><span>The pandemic delayed materials and work on the full-size models. Later, no one submitted a proposal when the City first sought a new consultant. I found no record tying a specific delay to the Eaton Fire. We can’t tell how much time repeated discussions added.</span> ${link('August 2021 recording · 00:14:14',urls.v2021)}</li><li><strong>Construction funding</strong><span>In April 2026, staff discussed a $4.5 million “shortlist.” The records don’t identify the program or explain how it relates to the congressional request.</span> ${link('April 2026 Finance recording',urls.v2026)} · ${link('House committee report',urls.house)}</li></ul></article></section>
<section class="evidence-section" id="sources" tabindex="-1"><h2 id="sources-title">How to use the sources</h2><article data-evidence-id="7" data-search-title="How to use the sources" aria-labelledby="sources-title" class="feature-card wide"><p>Follow the links to read City records and original studies or to hear a meeting. For a recording, the time shown is approximately where each discussion begins.</p><p class="quiet">Selected remarks identify quotations, caption excerpts and transcript excerpts. Each selection explains what I checked. Search covers the guide and its <a href="${esc(siteBase)}sources/">source notes</a>. It skips the contents of linked reports, articles and recordings.</p></article></section></div>`;}


const views = ['overview','timeline','alternatives','evidence','speakers','meetings','news','about'];
const sectionPaths = Object.freeze({overview:'',timeline:'timeline',alternatives:'alternatives-studied',evidence:'evidence-and-limits',speakers:'who-said-what',meetings:'meetings-and-documents',news:'news-and-commentary',search:'search',about:'about',sources:'sources'});
const sectionLabels = Object.freeze({overview:'Overview',timeline:'Timeline',alternatives:'Alternatives studied',evidence:'Evidence & limits',speakers:'Who said what',meetings:'Meetings & documents',news:'News & commentary',search:'Search results',about:'About this guide',sources:'Sources'});
const evidenceSections = Object.freeze(['local-counts','research','design-criteria','surveys','funding','unresolved','sources']);
const descriptions={sources:'Read the source notes, meeting references, research and image credits for the Colorado Street Bridge project guide.',overview:'An independent guide to Pasadena’s Colorado Street Bridge barrier project, with a decision timeline and links to City records and recordings.',timeline:'Follow the Colorado Street Bridge barrier project’s decisions, planned dates, and what happened next, with links to supporting City records.',alternatives:'Read the local reviews of netting, landscaping, staffing, and cameras for the Colorado Street Bridge.',evidence:'Read the prevention evidence, local surveys, funding records, and their limits for the Colorado Street Bridge project.',meetings:'Find the Colorado Street Bridge project’s meeting records, presentations, minutes, recordings, and preserved City documents.',news:'Read historical reporting, project coverage, interviews, and commentary about the Colorado Street Bridge.',search:'Search the Colorado Street Bridge guide and its sources by name, date or topic. JavaScript is required for search.',about:'Learn why Christopher Clark created this independent guide to the Colorado Street Bridge project and how to contact him with questions or corrections.'};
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
  if(view==='timeline' && arg==='who-decides' && !query)return base+'#who-decides';
  if(view==='timeline' && arg==='forecast-heading' && !query)return base+'#forecast-heading';
  if(view==='timeline' && arg==='history' && !query)return base+'#bridge-history-heading';
  if(view==='alternatives' && arg==='gallery' && !query)return base+'#design-gallery-title';
  if(view==='about' && arg==='corrections' && !query)return base+'#corrections';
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
// The menu is a disclosure. Tabbing beyond it must reveal the next focused item.
document.addEventListener('focusin',e=>{
  if(!menuOpen || e.target===menuToggle || e.target.closest('#site-sidebar'))return;
  closeMenu();
  const rect=e.target.getBoundingClientRect();
  if(rect.top<mobileHeaderHeight || rect.bottom>innerHeight)e.target.scrollIntoView({block:'center',behavior:'instant'});
});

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
    const label = item.label + (item.time ? ' · ' + item.time : item.page ? ' · p. ' + item.page : '');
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
    "earlier": "Earlier in the same discussion, Wilson had asked whether deaths would move to another location. Public Health Director Michael Johnson had begun explaining the research."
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
    "response": "The later discussion separated immediate response from a possible deterrent effect of human presence."
  },
  "markarian-staffing": {
    "response": "Gordo asked for a closer look at trained security at night and Park Safety specialists, docents, or volunteers during the day."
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
function remarkCard(key, person, remark) {
  remark=readableRemark(remark);
  const outcome=outcomeParts(remark), sourceNote=readableSourceNote(remark.basis,remark);
  return `<article class="remark-card" id="${esc(remark.id)}" tabindex="-1">
    <div class="remark-top"><p class="remark-person">${esc(person.name)}<span class="speaker-role">${esc(speakerRole(person,remark))}</span></p><time class="remark-date" datetime="${esc(remark.sortDate)}">${esc(remark.date)}</time></div>
    <h4>${esc(remark.title)}</h4>
    <div class="remark-labels"><p class="remark-kind">${esc(sourceType(remark))}</p><span class="remark-topic">${esc(speakerTopicLabel(remark.topic))}</span></div>
    ${remarkExcerpt(remark)}
    <p>${esc(remark.context)}</p>
    ${remark.meeting ? `<div class="recording-link">${link(remark.recordingLabel||'Open recording · go to '+remark.time,urls[remark.meeting])}${remark.recordingLabel?'':'<span class="approx-label">Approximate start time</span>'}</div>` : '<p class="recording-link">Written source. Open the supporting records below.</p>'}
    ${remark.response?`<p class="remark-response">${esc(remark.response)}</p>`:''}
    ${remark.earlier?`<details class="earlier-work"><summary>Background</summary><p>${esc(remark.earlier)}</p></details>`:''}
    ${outcome.event?`<p class="remark-followup"><strong>Later</strong> ${esc(outcome.event)}</p>`:''}
    <details class="exchange-records"><summary>Sources</summary><ul>${remarkLinks(remark)}</ul>${sourceNote?`<p class="source-note">${esc(sourceNote)}</p>`:''}</details>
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
  return head('05','Questions, answers, and decisions','Follow questions about the bridge through meeting recordings, minutes and interviews.')+`
    <details class="speaker-controls scroll-focus" id="speaker-controls" tabindex="-1"${activeFilters.length?' open':''}>
    <summary>Filter by speaker, topic or year</summary>
    <div class="filter-bar">
    <div class="speaker-filter speaker-filter-person"><label for="speaker-person">Choose a speaker</label><select id="speaker-person"><option value="all">All ${Object.keys(speakerDirectory).length} speakers</option>${key==='other'?'<option value="other" selected>Other speakers (legacy selection)</option>':''}${Object.entries(speakerDirectory).sort((a,b)=>a[1].name.localeCompare(b[1].name)).map(([id,p])=>`<option value="${id}" ${id===key?'selected':''}>${esc(p.name)} · ${esc(speakerRole(p))}</option>`).join('')}</select></div>
    <div class="speaker-filter speaker-filter-topic"><label for="speaker-topic">Follow a topic</label><select id="speaker-topic">${Object.keys(speakerTopics).map(id=>`<option value="${id}" ${id===topic?'selected':''}>${esc(speakerTopicLabel(id))}</option>`).join('')}</select></div>
    <div class="speaker-filter speaker-filter-year"><label for="speaker-year">Choose a year</label><select id="speaker-year"><option value="all">All years</option>${years.map(y=>`<option value="${y}" ${year===y?'selected':''}>${y}</option>`).join('')}</select></div></div>
    </details>
    <p class="filter-actions">${activeFilters.length?`<span class="active-filter-summary">Showing: ${esc(activeFilters.join(' · '))}</span><a href="${esc(routeHref('speakers'))}" data-route="speakers">Clear filters</a>`:''}${Object.hasOwn(topics,topic)?`<a href="${esc(routeHref('alternatives/'+topic))}" data-route="alternatives/${esc(topic)}">Read the ${esc(topics[topic].name.toLowerCase())} overview →</a>`:''}</p>
    ${groups.length>1?`<details class="meeting-jumps scroll-focus" id="meeting-index" tabindex="-1"><summary>Jump to a date (${groups.length})</summary><nav aria-label="Selected dates">${groups.map(g=>{const entry=g.items[0];const params=new URLSearchParams();if(topic!=='all')params.set('topic',topic);if(year!=='all')params.set('year',year);const route='speakers/'+key+'/'+entry.remark.id+(params.toString()?'?'+params:'');return `<a href="${esc(routeHref('speakers')+'#'+entry.remark.id)}" data-route="${esc(route)}">${esc(g.date)} · ${esc(g.body)} (${g.items.length})</a>`;}).join('')}</nav></details>`:''}
    ${activeFilters.length?'':`<details class="guide-detail question-list"><summary>Five questions that came up at more than one meeting</summary>${extras('questions')}${extras('exchanges')}</details>`}
    ${sourceLegend()}
    <div class="speaker-heading"><h2>${esc(name)}</h2><p role="status">${countLabel(entries.length)} · oldest first</p></div>
    ${key==='other'?'<p class="locator-note">35 entries from 15 people in the former “Other speakers” group.</p>':''}
    ${groups.length?groups.map(g=>`<section class="meeting-group" aria-label="${esc(g.date+' '+g.body)}"><div class="meeting-heading"><h3>${esc(g.date)}</h3><p>${esc(g.body)}</p>${meetingDocumentsLink(g.items[0].remark)}</div><div class="remarks">${g.items.map(({id,person,remark})=>remarkCard(id,person,remark)).join('')}</div><nav class="meeting-tools" aria-label="Continue after ${esc(g.date+' '+g.body)}"><a href="${esc(routeHref('speakers'))}#speaker-controls" data-scroll-target="speaker-controls">↑ Back to filters</a>${groups.length>1?`<a href="${esc(routeHref('speakers'))}#meeting-index" data-scroll-target="meeting-index">Choose another date</a>`:''}</nav></section>`).join(''):'<p class="search-empty">No selected entries for these filters. Choose another speaker, topic, or year.</p>'}`;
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
    `<aside class="record-checks" aria-labelledby="record-checks-title">
      <h2 id="record-checks-title">Recent record checks</h2>
      <details class="record-check scroll-focus" id="record-check-2026-11-06">
        <summary id="finance-record-check-heading">November 6, 2026 record check</summary>
        <p>The Finance Committee’s November 10 agenda listed the quarterly report for information. Staff said they needed guidance on which design to pursue. The report gave no dates for presentations.</p>
        <p class="record-sources">${link('November 10 Finance agenda · Item 5',urls.q127.split('#')[0])} ${link('Bridge project row · PDF p. 77',urls.q127)}</p>
      </details>
      <details class="record-check scroll-focus" id="record-check-2026-11-05">
        <summary id="record-check-heading">November 5, 2026 record check</summary>
        <p>The October 13 budget amendment left bridge funding intact. The City canceled the October 21 Public Safety Committee meeting. The notice gave no reason. As of November 5, I found no bridge item posted for the November 9 special meeting.</p>
        <p class="record-sources">${link('October 13 Council recap · item 8','https://ww2.cityofpasadena.net/2026%20Agendas/Oct_13_26/Agendarecap.asp')} ${link('October 21 cancellation notice','https://www.cityofpasadena.net/commissions/wp-content/uploads/sites/31/2026-10-21-Public-Safety-Committee-Meeting-Cancellation.pdf')} ${link('Public Safety meeting calendar','https://www.cityofpasadena.net/series/public-safety-committee/')} ${link('Adopted capital plan · project 73324',urls.cip2027)}</p>
      </details>
    </aside>
    <h2 id="meeting-directory-title">Meeting directory</h2>
    <div class="meeting-filters speaker-filter" role="group" aria-label="Meeting directory filters"><label for="meeting-year">Meeting year</label><select id="meeting-year"><option value="all">All years</option>${years.map(y=>`<option value="${y}" ${year===y?'selected':''}>${y}</option>`).join('')}</select><label for="meeting-order">Sort by date</label><select id="meeting-order"><option value="oldest" ${order==='oldest'?'selected':''}>Oldest first</option><option value="newest" ${order==='newest'?'selected':''}>Newest first</option></select><span role="status">${countLabel(selected.length,'meeting or related record','meeting and related records')}</span></div>
${year!=='all'||order!=='oldest'?`<p class="filter-actions"><a href="${esc(routeHref('meetings'))}" data-route="meetings">Reset filters</a></p>`:''}
    <details class="directory-notes"><summary>About the directory and preserved records</summary><aside id="source-folder" class="source-folder" tabindex="-1"><div><h3>Preserved City records</h3><p>This guide includes five sets of Public Safety Committee minutes and one agenda packet. These are copies of the City’s original PDFs. On September 13, 2026, I checked the tables against the original reports. You can also read searchable copies of two scanned reports and a page showing the project’s finances.</p>${link('Read the tables and preservation notes',urls.transcriptions)}</div>${link('Browse the preserved City PDFs',urls.dropbox)}</aside>
    <p class="locator-note">The City’s project page lists the original documents. Its “upcoming” meeting list still shows Summer 2024 (checked ${formatDate(reviewDates.projectPage)}). Use the ${link('Public Safety agenda archive','https://www.cityofpasadena.net/commissions/city-council-public-safety-committee/past-agendas/')} for current meeting dates.</p>
    </details>
    <div class="directory-grid">${selected.map(m=>`<article class="directory-card" id="${esc(m.id)}" tabindex="-1"><p class="eyebrow">${esc(m.kind)}</p><p class="directory-date">${esc(m.body)}</p><h3><time class="meeting-heading-date" datetime="${esc(m.date)}">${esc(formatDate(m.date))}</time>${esc(m.title)}</h3>${m.note?'<p>'+esc(m.note)+'</p>':''}${directoryLinks(m.links,m.id)}${meetingExchangesLink(m)}</article>`).join('')}</div>
    <p class="directory-tail">${link('City project page and meeting list',urls.project)} · ${link('Public Safety agenda archive','https://www.cityofpasadena.net/commissions/city-council-public-safety-committee/past-agendas/')}</p>`;
}
// Neutral headings for the guide. Each link keeps the published headline.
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
  'pnow-2020-budget':'The City dropped a proposal to add $2 million to the project. The adopted budget kept the $950,000 the City had already set aside. See Source 47.',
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
      return `<article class="directory-card news-card" id="${esc(n.id)}" tabindex="-1"><p class="eyebrow">${esc(n.publisher)}</p><p class="directory-date">${esc(formatDate(n.date))} · ${esc(n.kind)}</p><h3>${esc(newsHeadings[n.id]||n.title)}</h3>${description?'<p>'+description+'</p>':''}<p class="news-source">${link(n.title,n.url)}</p>${n.note&&n.id!=='pnow-2020-mockups'?'<details class="source-detail"><summary>Source and access note</summary><p>'+esc(n.note)+'</p></details>':''}</article>`;
    }).join('')}</div></section>`).join('');
}

// Search aliases supplement the preserved speaker records; quotations and display names stay unchanged.
const speakerNameAliases = Object.freeze({delgado:['Julianna Delgado','J. Delgado','J Delgado']});
function searchDateAliases(value) {
  const match=/^(\d{4})-(\d{2})-(\d{2})$/.exec(value||'');
  if(!match)return [];
  const [,year,month,day]=match;
  return [value,Number(month)+'/'+Number(day)+'/'+year,month+'/'+day+'/'+year];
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
  result.push({type:'Timeline',title:bridgeHistory.title,text:bridgeHistory.paragraphs.join(' '),route:'timeline/history'});
  result.push({type:'Project process',title:decisionProcess.title,text:[decisionProcess.intro,...decisionProcess.roles.flat(),decisionProcess.remaining,decisionProcess.status].join(' '),route:'timeline/who-decides'});
  result.push({type:'Design gallery',title:designGalleryTitle,text:[designGalleryIntro,...designIllustrations.flatMap(([file,title,,,,alt,caption])=>[title,designStatuses[file],alt,caption])].join(' '),summary:designGalleryIntro,route:'alternatives/gallery'});
  result.push({type:'Directory',title:'Meetings & documents',text:meetingsIntro,route:'meetings'});
  result.push({type:'About',title:'About this guide',text:aboutIntro+' '+aboutIdentity,route:'about'});
  result.push({type:'About',title:'Questions or corrections',text:aboutContact+' contact@coloradostreetbridgeproject.com.',route:'about/corrections'});
  for (const [key,t] of Object.entries(topics)) result.push({type:'Topic',title:t.name,text:[t.title,t.answer,...t.steps.flatMap(s=>[s.date,s.title,s.text]),t.limit].join(' '),route:'alternatives/'+key});
  timeline.forEach((t,i)=>result.push({type:'Timeline',title:t.date+' · '+t.title,aliases:searchDateAliases(t.id),text:[t.text,t.note,t.milestone?.bridge].filter(Boolean).join(' '),route:'timeline/'+(t.id??i)}));
  for (const [key,person] of Object.entries(speakerDirectory)) person.remarks.map(readableRemark).forEach(r=>result.push({type:'Selected remark',title:person.name+' · '+r.title,aliases:[...(speakerNameAliases[key]||[]),...searchDateAliases(r.sortDate)],text:[r.date,r.time,r.body,speakerTopicLabel(r.topic),r.quote,r.context,r.earlier,r.response,outcomeParts(r).event,...remarkSourceLinks(r).flatMap(l=>[l.label,l.time]),readableSourceNote(r.basis,r)].join(' '),metadata:[r.date+(r.time?' · '+r.time:''),r.body,speakerTopicLabel(r.topic)],previewFields:[{label:'Summary',text:r.context},{label:sourceType(r),text:r.quote},{label:'Background',text:r.earlier},{label:'Response',text:r.response},{label:'Later',text:outcomeParts(r).event},{label:'Supporting record',text:remarkSourceLinks(r).flatMap(l=>[l.label,l.time]).filter(Boolean).join(' · ')},{label:'Source note',text:readableSourceNote(r.basis,r)}],route:'speakers/'+key+'/'+r.id}));
  meetingRecords.forEach(m=>result.push({type:'Meeting & documents',title:formatDate(m.date)+' · '+m.body,aliases:searchDateAliases(m.date),text:[m.title,m.kind,m.note,...m.links.flatMap(l=>[l.label,...(preservedFileNames[l.source]||[])])].filter(Boolean).join(' · '),summary:[m.title,m.kind,m.note].filter(Boolean).map(text=>/[.!?]$/.test(text)?text:text+'.').join(' '),metadata:meetingSearchMetadata(m),route:'meetings/'+m.id}));
  newsRecords.forEach(n=>result.push({type:'News & commentary',title:n.publisher+' · '+n.title,aliases:searchDateAliases(n.date),text:[formatDate(n.date),n.kind,newsHeadings[n.id],newsRelevance[n.id],n.note].filter(Boolean).join(' '),route:'news/'+n.id}));
  result.push({type:'Source collection',title:'Preserved City records',text:'Agendas, minutes, and preserved official records supporting the project history.',route:'meetings/source-folder'});
  for (const [view,html] of [['evidence',evidence()],['overview',overview()]]) {
    // The expanded sections below have their own search records and anchors.
    const baseHtml=html.replace(/<!--guide-extra-->[\s\S]*?<!--\/guide-extra-->/g,' ');
    const div=document.createElement('div');div.innerHTML=SearchText.separateBlocks(baseHtml);
    const pageHeading=div.querySelector('h1,h2')?.textContent;
    div.querySelectorAll('article.feature-card,aside.feature-card').forEach((a,i)=>{
      const h=a.querySelector('h3,.eyebrow');
      const sectionHeading=a.closest('section')?.querySelector('h2')?.textContent;
      const route=view+'/'+(a.dataset?.evidenceId??i);
      const metadata={'evidence/8':['2021 survey'],'evidence/4':['2024 survey'],'evidence/6':['Spending through '+formatDate(financePeriod)]}[route];
      result.push({type:view==='evidence'?'Evidence & limits':'Overview',title:view==='overview'&&i===0?pageHeading:a.dataset?.searchTitle||(h?h.textContent:'Project overview'),aliases:[i===0?pageHeading:null,sectionHeading].filter(Boolean),text:a.textContent,summary:[...a.querySelectorAll('p')].map(p=>p.textContent).join(' '),metadata,route});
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
  indexCache=result;return result;
}
function highlight(text, words) {
  if (!words.length) return esc(text);
  const escaped=words.map(w=>w.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')).sort((a,b)=>b.length-a.length);
  const re=new RegExp('('+escaped.join('|')+')','gi');
  return String(text).split(re).map((part,i)=>i%2?'<mark>'+esc(part)+'</mark>':esc(part)).join('');
}
// Only these complete broad-topic queries prefer their explanatory destination,
// and only when relevance scores tie. Names, phrases, and dates keep score order.
const searchSummaryRoutes = Object.freeze({funding:'evidence/6',netting:'alternatives/netting',landscaping:'alternatives/landscaping',staffing:'alternatives/staffing',technology:'alternatives/technology'});
// Whole-query reader vocabulary points to existing explanations. These are not
// substring triggers: a speaker name, date or quotation added to a query keeps
// the ordinary relevance rules. No claims or keywords are added to source text.
const searchQuestions = Object.freeze([
  {queries:['the fence everyone can see'],routes:['overview/0'],homepage:true},
  {queries:['delay','delays','project delays','why so long','why is it taking so long','why has it taken so long','why is the fence still there','why is the temporary fence still there',"why haven't they finished",'why have they not finished',"why isn't it finished",'why is it not finished'],routes:['overview/0','timeline/#delays-design-and-funding','evidence/5']},
  {queries:['displacement','displacement effect','move elsewhere','would deaths move elsewhere','do deaths move elsewhere','will people just go somewhere else','they will go somewhere else','substitution'],routes:['evidence/2'],relatedQuery:'displacement'},
  {queries:['do barriers work','do suicide barriers work','does a barrier work','do fences work','barrier effectiveness','barriers effectiveness','why would a barrier help','means restriction','does fencing save lives'],routes:['evidence/1','evidence/2','evidence/3']},
  {queries:['where did the money go','money spent','how much has been spent','who is paying','how much did this cost','how much does it cost','how much will it cost','what is the cost','how much has it cost','who is paying for this','who is paying for it','who pays for this','where is the money coming from'],routes:['evidence/6'],relatedQuery:'funding'},
  {queries:['current status','what happens next','when will it be finished','when will the fence come down','when are they taking the fence down','when is the fence coming down','when will the project be finished','when will it be done','what is the current status','what is next','when will construction start'],routes:['overview/0','timeline/#schedule-forecasts']},
  {queries:['who decides','who decides what','who approves the design','who is responsible'],routes:['timeline/who-decides']},
  {queries:['net','nets','why not a net','why not netting'],routes:['alternatives/netting'],relatedQuery:'netting'},
  {queries:['guard','guards','security guard','security guards'],routes:['alternatives/staffing'],relatedQuery:'patrols'},
  {queries:['statistics','suicide statistics','how many deaths','death count','death counts'],routes:['evidence/9']},
  {queries:['barrier design','barrier designs','what will it look like','metal picket','metal pickets','mesh'],routes:['alternatives/gallery']},
  {queries:['survey result','survey results','poll','polls'],routes:['evidence/8','evidence/4']},
  ...['2021','2024'].map(year=>({queries:['survey result','survey results','survey','surveys','poll','polls'].flatMap(term=>[year+' '+term,term+' '+year]),routes:[year==='2021'?'evidence/8':'evidence/4']})),
  {queries:['meeting recording','meeting recordings','recording','recordings','video','videos','original document','original documents'],routes:['meetings','meetings/source-folder']},
  {queries:['who runs this site'],routes:['about']},
  {queries:['contact','corrections'],routes:['about/corrections','about']}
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
function rankedSearchResults(query) {
  const preferred=searchSummaryRoutes[searchQuestionKey(query)];
  const literalQuery=preferred?searchQuestionKey(query):query;
  const words=SearchText.terms(literalQuery);
  const group=searchQuestionGroup(query);
  const explanations=group?.routes||[];
  const relatedQuery=group?.relatedQuery;
  return searchIndex().map(item=>{
    const position=explanations.indexOf(item.route);
    const relatedScore=relatedQuery?SearchText.score(item,SearchText.terms(relatedQuery),relatedQuery):0;
    const score=Math.max(SearchText.score(item,words,literalQuery),relatedScore)+(position<0?0:(explanations.length-position)*1000);
    const result=score>0 && item.entries && position<0 ? SearchText.guideResult(item,words,literalQuery) : {...item};
    if(position>=0){
      result.explanationMatch=true;
      if(group.homepage)result.href='';
    }
    return {item:result,score};
  }).filter(x=>x.score>0).sort((a,b)=>b.score-a.score || (preferred ? Number(b.item.route===preferred)-Number(a.item.route===preferred) : 0));
}
function searchRecoveryLinks(){return `<nav class="section-jumps" aria-label="Browse topics after an unsuccessful search">${[['evidence/funding','Funding'],['overview/0','Project status'],['alternatives/gallery','Designs'],['evidence/local-counts','Death counts'],['meetings','Meeting records']].map(([route,label])=>`<a href="${esc(routeHref(route))}" data-route="${esc(route)}">${label}</a>`).join('')}</nav>`;}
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
  returnQuery=readRoute().query;
  history.pushState(null,'',link.getAttribute('href'));
  render(true);
});
function readRoute() {
  const relative=(location.pathname||siteBase).slice(siteBase.length).replace(/index\.html$/,'').replace(/\/$/,'');
  const [slug,topic]=relative.split('/');
  const pathView=Object.keys(sectionPaths).find(key=>sectionPaths[key]===slug)||'overview';
  const fallback=pathView+(pathView==='alternatives'&&Object.hasOwn(topics,topic)?'/'+topic:'');
  const hash=(location.hash||'').slice(1);
  const legacy=hash!=='sources'&&Object.hasOwn(sectionPaths,hash.split(/[/?]/)[0]);
  const [path,queryString='']=(legacy?hash:fallback).split('?');
  const [raw,arg,detail]=path.split('/');
  const view=Object.hasOwn(sectionPaths,raw)?raw:'overview';
  const params=new URLSearchParams(queryString || (view==='search'||view==='speakers'?location.search:''));
  const filter=Object.hasOwn(speakerTopics,params.get('topic'))?params.get('topic'):'all';
  const year=(view==='news'?newsRecords:meetingRecords).some(m=>m.date.slice(0,4)===params.get('year'))?params.get('year'):'all';
  const order=params.get('order')==='newest'?'newest':'oldest';
  return {view,arg,detail,filter,year,order,query:(params.get('q')||'').slice(0,200),anchor:legacy?'':hash};
}
const aboutIntro='Around 2021, I began following Pasadena’s plans for a permanent suicide prevention barrier on the Colorado Street Bridge. As I watched public meetings, I heard the same questions and concerns come up again. I researched the project and created this guide to make its progress easier to follow.';
const aboutIdentity='I’m Christopher Clark, a longtime Pasadena resident and registered nurse with experience in urgent care, emergency care, and trauma care for children and adults. This site is independent of the City of Pasadena and the organizations involved in the project.';
const aboutContact='If I’ve missed a decision, misquoted someone, or overlooked a record, please contact me at';
function aboutView() {
  return `<div class="section-head"><div><h2>About this guide</h2></div></div>
    <div class="info-copy" id="sources" tabindex="-1">
      <p>${aboutIntro}</p>
      <p>${aboutIdentity}</p>
      <h2 id="corrections" class="scroll-focus" tabindex="-1">Questions or corrections</h2>
      <p>${aboutContact} <a href="mailto:contact@coloradostreetbridgeproject.com">contact@coloradostreetbridgeproject.com</a>.</p>
      ${extras('dedication')}
    </div>`;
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
  let markup=view==='overview'?overview():view==='timeline'?timelineView():view==='alternatives'?alternatives(Object.hasOwn(topics,arg)?arg:undefined):view==='evidence'?evidence():view==='speakers'?speakerView(person,filter,year):view==='meetings'?meetingsView(year,order):view==='news'?newsView(year,order):view==='about'?aboutView():view==='sources'?sourceView():searchView(query);
  if(view!=='overview')markup=markup.replace('<h2>','<h1>').replace('</h2>','</h1>');
  if(['meetings','search'].includes(view))markup=markup.replace(/<h3([^>]*)>([\s\S]*?)<\/h3>/g,(_,attributes,text)=>`<h2${attributes}>${text}</h2>`);
  if(view==='alternatives' && Object.hasOwn(topics,arg))markup=markup.replace('<h3 id="topic-title"','<h2 id="topic-title"').replace(/(<h2 id="topic-title"[^>]*>[\s\S]*?)<\/h3>/,'$1</h2>');
  // Older shared section URLs retain a visible native target without JavaScript.
  if(view==='evidence')markup=markup.replace(/(<section\b[^>]*\bid="([^"]+)"[^>]*>[\s\S]*?<h2[^>]*>)([^<]+)(<\/h2>)/g,(whole,start,id,title,end)=>evidenceSections.includes(id)?`${start}<span id="evidence/${esc(id)}" class="route-anchor">${title}</span>${end}`:whole);
  return markup;
}
function render(focus=false) {
  const route=readRoute();
  const {view,arg,detail,query,filter,year,anchor}=route;
  document.getElementById('nav-sources')?.setAttribute('aria-current',view==='sources'?'page':'false');
  if(mobileView)mobileView.textContent=sectionLabels[view];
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
  if(view==='timeline'){
    const controls=document.getElementById('milestone-controls');
    if(controls)controls.hidden=false;
    if(arg)selectMilestone(arg);
  }
  updateMetadata(route);
  let target=null;
  if(view==='timeline'&&arg==='who-decides')target=document.getElementById('who-decides');
  if(view==='timeline'&&arg==='forecast-heading')target=document.getElementById('forecast-heading');
  if(view==='timeline'&&arg==='history')target=document.getElementById('bridge-history-heading');
  if(view==='evidence' && evidenceSections.includes(arg))target=document.getElementById(arg);
  if ((view==='timeline' && timeline.some(t=>t.id===arg)) || (['evidence','overview'].includes(view) && /^\d+$/.test(arg||''))) {
    const items=content.querySelectorAll(view==='timeline'?'.timeline-item':'article.feature-card,aside.feature-card');
    target=view==='timeline'?[...items].find(item=>item.dataset.timelineId===arg):view==='evidence'?[...items].find(item=>item.dataset.evidenceId===arg):items[Number(arg)];
    if(view==='evidence' && target?.hasAttribute?.('aria-labelledby') && target.parentElement?.querySelector('article')===target)target=target.parentElement;
    if(target && view==='timeline') {const d=target.querySelector('details');if(d)d.open=true;}
  }
  if(view==='speakers' && detail && speakerEntries(person,filter).some(({remark})=>remark.id===detail)) target=document.getElementById(detail);
  if(view==='meetings'&&(arg==='source-folder'||meetingRecords.some(m=>m.id===arg)))target=document.getElementById(arg);
  if(view==='news'&&newsRecords.some(n=>n.id===arg))target=document.getElementById(arg);
  if(!target && anchor)target=anchor==='site-title'?content:document.getElementById(anchor);
  if(target) {if(target.tagName==='DETAILS')target.open=true;let parent=target.parentElement;while(parent){if(parent.tagName==='DETAILS')parent.open=true;parent=parent.parentElement;}if(target.tagName!=='A')target.tabIndex=-1;target.focus({preventScroll:true});target.scrollIntoView({block:'start'});}
  else if(focus) {content.focus({preventScroll:true});content.scrollIntoView({block:'start'});}
}
let returnQuery='';
function navigate(path,focus=true,keepMenu=false) {
  const previous=readRoute();
  if(previous.view==='search' && path.split(/[/?]/)[0]!=='search')returnQuery=previous.query;
  if(['overview','search'].includes(path.split(/[/?]/)[0]))returnQuery='';
  if(menuOpen&&!keepMenu){closeMenu();focus=true;}
  if(menuOpen&&keepMenu)focus=false;
  const next=routeHref(path);
  if((location.pathname||siteBase)+(location.search||'')+(location.hash||'')!==next)history.pushState(null,'',next);
  render(focus);
}
searchForm.addEventListener('submit',e=>{e.preventDefault();navigate('search?q='+encodeURIComponent(searchInput.value.trim()));});
document.addEventListener('submit',e=>{
  if(e.target.id!=='results-search-form')return;
  e.preventDefault();navigate('search?q='+encodeURIComponent(document.getElementById('results-search-input').value.trim()));
});
document.addEventListener('click',e=>{
  if(e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button>0)return;
  const cite=e.target.closest('a.csb-cite');
  if(cite){try{sessionStorage.setItem('guide-citation',cite.id);}catch{}}
  const illustration=e.target.closest('[data-enlarge-image]');
  if(illustration){if(openIllustration(illustration.dataset.enlargeImage,illustration))e.preventDefault();return;}
  const skip=e.target.closest('a.skip[href="#content"]');
  if(skip){e.preventDefault();if(menuOpen)closeMenu();content.focus({preventScroll:true});content.scrollIntoView({block:'start'});return;}
  const milestone=e.target.closest('[data-milestone]');
  if(milestone){selectMilestone(milestone.dataset.milestone);return;}
  const scrollLink=e.target.closest('[data-scroll-target]');
  if(scrollLink){const target=document.getElementById(scrollLink.dataset.scrollTarget);if(target){e.preventDefault();if(target.tagName==='DETAILS')target.open=true;target.focus({preventScroll:true});target.scrollIntoView({block:'start'});}return;}
  const tab=e.target.closest('[data-view]');if(tab){e.preventDefault();navigate(tab.dataset.view,true);return;}
  const go=e.target.closest('[data-go]');if(go){e.preventDefault();navigate(go.dataset.go);return;}
  const topic=e.target.closest('[data-topic]');if(topic){e.preventDefault();navigate('alternatives/'+topic.dataset.topic);return;}
  const routeLink=e.target.closest('[data-route]');if(routeLink){e.preventDefault();navigate(routeLink.dataset.route);return;}
  const person=e.target.closest('[data-speaker]');if(person){const filter=readRoute().filter;navigate('speakers/'+person.dataset.speaker+(filter==='all'?'':'?topic='+filter));return;}
  const query=e.target.closest('[data-query]');if(query){navigate('search?q='+encodeURIComponent(query.dataset.query));return;}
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
addEventListener('hashchange',()=>render(true));
addEventListener('popstate',()=>render(true));
// Pin persistent relative links before history navigation changes the document URL.
document.querySelectorAll('a[href],img[src]').forEach(element=>{
  const attr=element.tagName==='IMG'?'src':'href';
  const value=element.getAttribute(attr);
  if(value && !/^(?:#|\/|[a-z][a-z0-9+.-]*:)/i.test(value)){
    const url=new URL(value,location.href);element.setAttribute(attr,url.pathname+url.search+url.hash);
  }
});
render();
