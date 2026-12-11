'use strict';

// An editorial update does not advance the verification date of older evidence.
const reviewDates = Object.freeze({baseline:'2026-09-01',siteUpdated:'2026-12-10',statusCheck:'2026-11-06',projectPage:'2026-10-05',heightFAQ:'2026-10-05',scannedReports:'2026-09-13',financeRow:'2026-09-13'});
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
    name:'Horizontal netting',sub:'Engineering & rescue',tag:'Studied, but not recommended for this bridge',
    title:'Netting was considered more than once.',
    answer:'Pasadena’s reviewers recommended against a net at this bridge because of engineering, appearance, and rescue concerns. Some engineering work remained preliminary.',
    steps:[
      {date:'2017–2018',title:'Netting was part of the original comparison',text:'The City presented a safety-netting concept in 2017. The 2018 task-force comparison rated horizontal netting relatively highly for effectiveness, but poorly for appearance and its effect on emergency services.',result:'The Council’s adopted direction centered on a physical barrier that kept people from reaching the edge.',page:16,refs:'2, 5–7, 17',links:[['2018 comparison · p. 29',urls.p2018+'#page=29']]},
      {date:'Nov 2023',title:'The question returned with new vertical designs',text:'Councilmember Steve Madison asked about horizontal netting and landscaping. Staff said both had been studied and described difficulties involving the bridge’s geometry, structural demands, remaining fall distance, and the appearance of a net beneath its arches.',result:'No permanent design was selected. Further reviews and a survey continued.',page:13,refs:'14–15',links:[['November 2023 recording',urls.v2023]]},
      {date:'Jan 2024',title:'The Design Commission revisited the alternative',text:'Chair Julianna Delgado asked whether a horizontal net or another measure could be used. Someone speaking off camera described the earlier review and the Council’s decision to pursue a vertical barrier. The records give neither the speaker’s name nor their role.',result:'The commission did not reach consensus on a design.',page:15,refs:'33',links:[['January 2024 minutes',urls.mjan24],['Recording · go to ~00:41:27',urls.vjan24]]},
      {date:'Jul 2024',title:'Staff presented a more detailed review',text:'Staff described the early engineering work, their discussions with Golden Gate Bridge officials, and concerns about rescues. Fire Chief Chad Augustin could not recommend netting from a public-safety standpoint. Staff said the experts who reviewed the proposal unanimously recommended against netting.',result:'Staff recommended against netting, but it remained in the committee’s discussion. No permanent design was sent to the full Council.',page:16,refs:'16, 18, 20–22',links:[['2024 presentation · p. 48',urls.p2024+'#page=48'],['Recording · Fire at ~00:34:00',urls.v2024]]}
    ],
    limit:'The 2024 engineering work was unfinished. Engineers had not designed the connections, and more study was needed to determine whether the bridge itself would need changes.',limitPage:29,limitRefs:'16–17'
  },
  landscaping: {
    name:'Trees & landscaping',sub:'Alongside a barrier or instead of one?',tag:'Considered as an addition to a barrier',
    title:'The task force examined planting below the bridge.',
    answer:'The 2018 report found no scientific evidence that trees below the bridge would cushion a fall or discourage an attempt. It treated trees as a possible addition to a vertical barrier.',
    steps:[
      {date:'2017–2018',title:'Trees were proposed and assessed',text:'Public speakers and Councilmember Tyron Hampton supported planting below the bridge. The task force reviewed the idea alongside fencing, netting, patrols, and technology.',result:'The 2018 report identified both an evidence gap and areas where planting could not occur.',page:5,refs:'2, 5, 7',links:[['Task-force report · p. 3',urls.r2018+'#page=3']]},
      {date:'Nov 2023',title:'Landscaping returned to the discussion',text:'As the committee reviewed three new barrier designs, Councilmember Steve Madison asked about horizontal netting and landscaping below the bridge. Staff said both approaches had already been studied.',result:'The new design process continued without selection of a permanent design.',page:13,refs:'5, 14',links:[['Recording · trees at ~00:33:24',urls.v2023]]},
      {date:'Jan 2024',title:'The commission discussed planting and buildings below the bridge',text:'Design Commission Chair Julianna Delgado asked about landscaping, suggested cacti, and relayed a public suggestion for apartment buildings below the bridge. Speakers discussed the buildings already there and why the City wanted to keep people safe on the bridge deck.',result:'The commission reached no consensus on the presented designs. These suggestions were discussion, not adopted safety measures.',page:15,refs:'33',links:[['Recording · cacti at ~00:47:03',urls.vjan24],['Design Commission minutes',urls.mjan24]]},
      {date:'Jul 2024',title:'Ground cover and layered netting came back',text:'Madison asked about ground cover, physical impediments, and layered netting. Staff and consultants again discussed limits involving fall distance, structure, cost, and appearance.',result:'The below-bridge alternatives remained part of the discussion while the permanent design was unresolved.',page:19,refs:'18, 22',links:[['Recording · alternatives exchange at 01:06:24',urls.v2024]]}
    ],
    limit:'The assessment concerned planting below the bridge to cushion a landing or discourage an attempt.',limitPage:26,limitRefs:'5'
  },
  staffing: {
    name:'Staffing & patrols',sub:'Coverage, cost & response',tag:'Staff advised against replacing a barrier with patrols',
    title:'Staffing was discussed at several meetings.',
    answer:'City staff studied what patrols would cost and how much coverage they could provide. Staff saw a role for patrols alongside a physical barrier and repeatedly advised against relying on patrols alone.',
    steps:[
      {date:'2017–2018',title:'The task force compared patrols with other options',text:'The task force’s review included police presence, patrols, technology, and physical barriers. Some options would limit access to the edge. Others would make it more likely someone could step in to help.',result:'The Council adopted a direction centered on a physical barrier.',page:5,refs:'2, 5–7',links:[['2018 task-force report',urls.r2018]]},
      {date:'Aug 2021',title:'Around-the-clock staffing was proposed',text:'Councilmember Tyron Hampton proposed staffing the bridge 24 hours a day. City Manager Steve Mermell said the idea had come up before. He estimated it would cost several hundred thousand dollars a year and said it could not replace a barrier. Mayor Victor Gordo suggested using Old Pasadena’s hosts and guides as a model. People at the bridge could watch for problems, report concerns, and tell visitors about its history.',result:'Further examination of staffing alongside a barrier remained in the discussion.',page:10,refs:'11',links:[['Recording · staffing at ~01:26:44',urls.v2021]]},
      {date:'Nov 2023',title:'Staff explained the coverage problem',text:'Deputy Director of Public Works and City Engineer Kris Markarian described continuous coverage, multiple personnel, liability concerns, and incidents outside ordinary working hours. Gordo asked for more work on trained security and a daytime human presence. Councilmember Steve Madison questioned response speed.',result:'The committee requested additional staffing analysis.',page:14,refs:'15',links:[['Recording · response at ~00:47:01',urls.v2023]]},
      {date:'Jul 2024',title:'Annual cost estimates were presented',text:'In July 2024, City staff estimated that round-the-clock patrols would cost at least about $600,000 a year for private security or $1.16 million for law enforcement. Staff listed training and mental health support as additional costs. Councilmember Justin Jones asked whether staffing was being ruled out because of cost, effectiveness, or both. Staff answered both.',result:'Staff continued to recommend a physical barrier as the primary measure.',page:17,refs:'16, 18',links:[['July 2024 patrol estimates · slide 22',urls.p2024+'#page=22'],['Recording · Jones at ~01:16:54',urls.v2024]]}
    ],
    limit:'Staff assessed coverage, cost, response time, liability, and training. They recommended using patrols alongside a physical barrier.',limitPage:29,limitRefs:'15–18'
  },
  technology: {
    name:'Cameras & technology',sub:'Recognizing a crisis and responding',tag:'Discussed as ways to add protection alongside a barrier',
    title:'Technology was part of the review from the beginning.',
    answer:'The City considered cameras, sensors, and phones to help people spot or respond to a crisis. Later, officials discussed ways to speak remotely to someone on the bridge. The City considered these tools as additions to a physical barrier.',
    steps:[
      {date:'2017–2018',title:'The task force reviewed detection and communication',text:'The reviewed options included cameras, motion sensors, crisis phones, signs, and lighting, alongside physical barriers and patrols.',result:'The adopted direction centered on a physical barrier, with other measures potentially playing a supporting role.',page:5,refs:'2, 5–7',links:[['2018 safety presentation',urls.p2018]]},
      {date:'Jul 2024',title:'Staff discussed monitoring, cost, and privacy',text:'While reviewing horizontal netting, staff also considered cameras and lights. They raised questions about remote monitoring, ongoing costs, and privacy. Councilmember Tyron Hampton suggested cameras and motion detection could also help protect people alongside a barrier.',result:'The technology discussion continued alongside the two remaining staff design options.',page:18,refs:'16, 20–21',links:[['July 2024 presentation',urls.p2024],['July 2024 minutes',urls.m2024]]},
      {date:'Jul 2024',title:'Remote intervention was proposed',text:'Mayor Victor Gordo asked about cameras and a way to communicate remotely with a person in crisis. Staff continued to treat those tools as possible supplements to a physical barrier.',result:'The committee discussed remote intervention as a possible addition to a barrier.',page:19,refs:'18',links:[['Recording · proposal at ~01:14:21',urls.v2024]]}
    ],
    limit:'The records reviewed here do not say how the City would pay for the proposed system, who would staff it, or how it would operate.',limitPage:19,limitRefs:'16, 18, 20–21'
  }
};

const timeline = [
  {id:'0',date:'Jul 2017',title:'Emergency fencing around the seating areas',text:'Pasadena fenced the restored seating alcoves, the recessed areas with benches. A task force with members from several fields then studied longer-term protection.',result:'An emergency response began while a permanent approach was being developed.',page:4,refs:'2, 4–5',links:[['2017 City presentation',urls.p2017]]},
  {id:'1',date:'Apr 2018',title:'The Council agreed on a physical barrier',text:'On April 18, the Public Safety Committee voted unanimously to send the recommendation to the City Council. On April 23, the Council unanimously approved the task force’s measures, including a permanent vertical barrier. It directed staff to return with a project recommendation and an environmental review. Steve Madison made the motion, and Tyron Hampton seconded it.',result:'The decision set the direction for the design work that followed.',page:7,refs:'5–7',links:[['April 18 Public Safety minutes · p. 2',resourceUrls.minutes20180418+'#page=2'],['Council minutes',urls.m2018],['Task-force report',urls.r2018]]},
  {id:'2',date:'Sep 2018',title:'The emergency fence extended along the bridge',text:'On August 27, Public Works asked for a bid to extend the temporary fence along the full length of the bridge. On September 2, first responders helped a person return to safety. The City Manager then issued an emergency purchase order for the fence. The contractor began fabricating the fence on September 4. Crews installed it that September.',result:'The emergency measure remained while the design process continued.',page:5,refs:'4, 28',links:[['September 17, 2018 Public Works report · p. 1',urls.fenceReport2018+'#page=1'],['City’s 2022 account',urls.r2022]]},
  {id:'3',date:'May 2019',title:'The first design contract was approved',text:'Public Works moved its target for finishing the design from February 2021 to April 2020. It reduced the proposed contract from $700,000 to $500,000. The Council approved the contract with Donald MacDonald Architects. Public Works expected to ask the City Council to approve the barrier concept in December 2019. Construction could begin in August 2020 if the City approved additional funding.',result:'The Public Safety Committee reviewed mockups in August 2021. It did not select a permanent design.',page:8,refs:'8',links:[['May 2019 staff report · PDF p. 4',urls.r2019+'#page=4'],['August 2021 staff report',urls.r2021]]},
  {id:'4',date:'Aug 2021',title:'Mockups reached the committee, but no design was selected',text:'After full-scale mockups and advisory reviews, the Public Safety Committee requested further design work, community input, and analysis.',result:'The committee did not recommend a permanent design.',page:8,refs:'9, 11',links:[['August 2021 staff report',urls.r2021],['Meeting recording · August 18, 2021',urls.v2021]]},
  {id:'5',date:'2022–2023',title:'The design process restarted with another consultant',text:'The September 2022 report scheduled a Public Safety Committee return for September 2023. No one submitted a proposal the first time the City asked. A February 2023 newsletter forecast a return by year-end. The City invited proposals again and awarded the Apexx Architecture contract on April 14, 2023.',result:'The committee-return forecast had moved from September to the end of 2023 before the new concepts were presented.',page:12,refs:'4, 13, 24',links:[['City project page · April 14, 2023 contract award',urls.project],['Public Safety · September 21, 2022 · Schedule · PDF p. 3',urls.r2022+'#page=3'],['City Manager · February 9, 2023 · Newsletter · PDF p. 2',urls.rfp]]},
  {id:'6',date:'Nov 2023',title:'Three new concepts, more questions, and further review',text:'Canted webmesh, vertical webmesh, and metal pickets were presented on November 15. Members again asked about netting, landscaping, staffing, and whether deaths would move elsewhere.',result:'The return came after the original September 2023 target but within the later year-end forecast. Commission reviews and a survey continued. No permanent design was selected.',page:13,refs:'13–15',links:[['Public Safety · November 15, 2023 · Concepts',urls.p2023],['February 2023 forecast · PDF p. 2',urls.rfp],['Meeting recording · November 15, 2023',urls.v2023]]},
  {
    id:'2023-12-05',date:'Dec 2023',title:'Public Works expected to return in May or June',
    text:'On December 5, Hayden Melbourn, a principal engineer with Public Works, spoke to the Historic Preservation Commission. He said staff would probably return to the Public Safety Committee in May or June 2024 with public comments. He gave no new date for Council approval.',
    note:'In August, Public Works expected a committee recommendation in January 2024 and Council approval in February. Melbourn did not say who changed the schedule or why.',
    links:[
      ['December 5 recording · Forecast starts at 24:21',urls.dec2023Forecast],
      ['August 29 presentation · Schedule on slide 42','https://www.cityofpasadena.net/public-works/wp-content/uploads/sites/29/2023-08-29-Community-Engagement-Presentation.pdf#page=42']
    ]
  },
  {id:'7',date:'Jan–Jul 2024',title:'Review narrowed the options without a final selection',text:'The Design Commission reached no consensus in January. By July, staff had narrowed the options to vertical webmesh and metal pickets. Staff also reported on patrol costs, netting, rescue concerns, and survey results. Members of the Public Safety Committee asked staff to look into federal grants for the barrier. The committee agreed to receive and file the update.',result:'Staff proposed returning to the committee in early 2025 after further design work, public outreach, and commission reviews.',page:15,refs:'16–22, 33',links:[['January minutes',urls.mjan24],['July minutes · p. 3',urls.m2024+'#page=3']]},
  {id:'8',date:'2025–2026',title:'The design schedule moved again',text:'City project reports moved the target completion date for the design-phase project to June 30, 2028. The report covering work through June 30, 2026 said the options were still being evaluated and design work was continuing.',result:'June 2028 was a design-phase target. It was not a funded construction-completion commitment.',page:19,refs:'26',links:[['Year-end project row · p. 184',urls.q426]]},
  {id:'2026-11-10-finance',date:'Nov 2026',title:'Staff reported a new target while concepts remained under review',text:'The report posted for the November 10 Finance Committee meeting lists project 73324 in planning with a December 31, 2027 target. Staff identified committee direction on a preferred concept as the next milestone.',result:'The staff report left presentation dates and the design and construction schedule open.',links:[['First-quarter project row · PDF p. 77',urls.q127]]},
  {id:'9',date:'Reviewed record',title:'Design and construction remained separate decisions',text:'The reviewed records showed no final permanent-design approval or construction award. The City project page said design was funded and construction funding remained to be identified.',result:'This describes the reviewed records. It is not a new live-status check.',page:20,refs:'26–28, 31, 34',links:[['City project page',urls.project],['April 2026 funding discussion',urls.v2026]]}
];

// Explicit IDs keep every published numeric timeline URL stable after future insertions.
timeline.splice(4,0,{"id":"2020-02-03","date":"Feb 2020","title":"Design alternatives and a March–May forecast","text":"The February 2020 presentation compared straight mesh, pickets, curved mesh, and a hybrid. It projected mockup installation in March, commission reviews in April, and a committee recommendation and Council approval in May. At the meeting, Kennedy requested a cost estimate for enclosing the bridge with a roof before Council consideration.","result":"The minutes record that the committee received and filed the information. The March–May dates were forecasts, not completed approvals.","page":8,"refs":"10","note":"The February 3, 2020 presentation separates the task force’s recommended minimum height from the consultant’s broader design criteria. Those criteria included height, resistance to climbing, historic preservation, appearance, and emergency access. Slides 10–27 show the design options and their different dimensions.\n\nSlide 30 ranks curved mesh highest among the options shown, but it does not identify the final mesh type.\n\nSlide 31 gives the projected schedule for March through May. Kennedy’s request for a roof over the barrier appears in the meeting minutes on page 2, not in the presentation. Page 3 says the committee received and filed the information. The minutes do not record a vote to approve a permanent design.",links:[['February 2020 presentation · Schedule · Slide 31',urls.p2020+'#page=31'],['Preserved February 2020 minutes · PDF',urls.minutes20200203],['Preserved February 2020 agenda packet · PDF',urls.agenda20200203]]});

// Milestone annotations belong to the chronology records. Both views use these
// same objects, titles, dates, and source destinations, not a second timeline.
const milestoneNotes = {
  '0':['Jul 2017','Temporary fencing was placed around the seating alcoves.'],
  '1':['Apr 2018','The Council set a direction for a permanent barrier. The temporary alcove fencing remained.'],
  '2':['Sep 2018','The temporary fence was extended along the bridge.'],
  '4':['Aug 2021','Full-size mockups were installed for review.'],
  '6':['Nov 2023','The new design team presented three barrier concepts.'],
  '7':['Jan–Jul 2024','Staff presented two remaining design options. The temporary fence remained in place.'],
  '8':['2025–2026','The reviewed report described continuing design work.']
};
for(const entry of timeline){
  if(Object.hasOwn(milestoneNotes,entry.id)){
    const [label,bridge]=milestoneNotes[entry.id];
    entry.milestone={label,bridge};
  }
}
function milestoneDetail(entry){return `<p class="milestone-date">${esc(entry.date)}</p><h3 class="milestone-title">${esc(entry.title)}</h3><div class="milestone-tracks"><div><p class="milestone-track-label">On the bridge</p><p>${esc(entry.milestone.bridge)}</p></div><div><p class="milestone-track-label">Project decisions and work</p><p>${esc(entry.text)}</p></div></div><a class="milestone-record-link" href="${esc(routeHref('timeline/'+entry.id))}" data-route="timeline/${esc(entry.id)}">Read this milestone’s full record and sources →</a>${entry.id==='7'?`<a class="milestone-record-link" href="${esc(routeHref('alternatives'))}" data-route="alternatives">See the City’s design illustrations →</a>`:''}`;}
function milestoneExplorer(){
  const entries=timeline.filter(entry=>entry.milestone);
  return `<section class="milestone-explorer" aria-labelledby="milestone-heading"><h2 id="milestone-heading">Explore the key milestones</h2><p class="milestone-intro">Physical changes and project decisions, side by side. The complete chronology remains below.</p><div id="milestone-controls" class="milestone-controls" role="group" aria-label="Choose a project milestone" hidden>${entries.map((entry,index)=>`<button type="button" class="milestone-button" data-milestone="${esc(entry.id)}" aria-controls="milestone-detail" aria-pressed="${index===0?'true':'false'}">${esc(entry.milestone.label)}</button>`).join('')}</div><div id="milestone-detail" class="milestone-detail" role="region" aria-label="Selected milestone" aria-live="polite" aria-atomic="true">${milestoneDetail(entries[0])}</div><p class="milestone-scope">Selected milestones from the reviewed record. The dates above each entry show when the work took place.</p></section>`;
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
  intro:'Four groups help decide what happens next.',
  roles:[
    ['Public Works and the design team','City staff work with architects and engineers to develop the designs. They use technical advice and public feedback to revise them.'],
    ['Historic Preservation Commission and Design Commission','Review the proposed designs and advise the committee and Council.'],
    ['Public Safety Committee','Reviews the work, gives staff direction, and makes a recommendation to the City Council.'],
    ['City Council','Decides whether to approve a barrier concept and the next steps.']
  ],
  remaining:'After concept approval, the City still has to complete detailed design, environmental documents, and construction documents. Building the barrier also requires construction funding and contract authorization.',
  status:'The records reviewed for this guide describe continuing design work and further review, with no confirmed date for the next Bridge decision.'
});
function decisionProcessView(){return `<details id="who-decides" class="decision-process scroll-focus" tabindex="-1"><summary>${esc(decisionProcess.title)}</summary><div role="region" aria-label="Who decides what?"><p>${esc(decisionProcess.intro)}</p><dl>${decisionProcess.roles.map(([role,text])=>`<dt>${esc(role)}</dt><dd>${esc(text)}</dd>`).join('')}</dl><p>${esc(decisionProcess.remaining)}</p><p>${esc(decisionProcess.status)}</p>${citations(null,'',[
  ['November 2023 presentation · PDF p. 34 · Decision process',urls.p2023+'#page=34'],
  ['August 2021 report · PDF p. 4 · Work after concept approval',urls.r2021+'#page=4'],
  ['August 2026 project report · PDF p. 184',urls.q426],
  ['City project page · Design team and funding',urls.project]
])}</div></details>`;}
const bridgeHistory = Object.freeze({"title": "Before the barrier project", "paragraphs": ["The Colorado Street Bridge opened on December 13, 1913. Travelers could cross above the Arroyo Seco without making the steep descent to the older Scoville Bridge. Its curved alignment helped the builders find firmer ground for the foundations. It later carried Route 66 and reopened after restoration in 1993.", "That history helps explain the importance of preserving the bridge’s character as Pasadena considers permanent protection."]});
function timelineView(){return head('02','Agreeing to a barrier was only the first step','Follow the project from emergency fencing to questions about what permanent barrier to build and how to pay for it.')+`<p class="quick-links"><a href="${esc(routeHref('timeline'))}#chronology">Skip to the full chronology</a><a href="${esc(routeHref('timeline'))}#forecast-heading">Compare planned dates with what happened</a></p><section class="bridge-history-note" aria-labelledby="bridge-history-heading"><h2 id="bridge-history-heading" class="scroll-focus" tabindex="-1">${esc(bridgeHistory.title)}</h2>${bridgeHistory.paragraphs.map(text=>`<p>${esc(text)}</p>`).join('')}<p><a href="${esc(siteBase+'paper/')}">Read the bridge’s history in the paper</a> · <a href="https://www.pbssocal.org/shows/lost-la/colorado-street-bridge-the-birth-of-a-pasadena-landmark" target="_blank" rel="noopener noreferrer">Explore the archival photographs at PBS SoCal ↗</a> · <a href="https://www.nps.gov/places/colorado-street-bridge.htm" target="_blank" rel="noopener noreferrer">National Park Service history ↗</a></p></section>`+decisionProcessView()+milestoneExplorer()+'<h2 id="chronology" class="scroll-focus" tabindex="-1">The full chronology</h2><p class="timeline-key">Open the source section under an entry to see its supporting records.</p>'+steps(timeline,true)+forecastComparison();}
function steps(items, year=false){return `<div class="timeline ${year?'year-timeline':''}">${items.map(s=>`<article class="timeline-item"${year?` id="timeline/${esc(s.id)}" tabindex="-1"`:''} data-timeline-id="${esc(s.id??'')}"><div class="timeline-date">${esc(s.date)}</div><div class="timeline-entry"><h3>${esc(s.title)}</h3><p>${esc(s.text)}</p><details><summary>Read the supporting record</summary>${s.note?s.note.split('\n\n').map(p=>`<p>${esc(p)}</p>`).join(''):''}${citations(s.page,s.refs,s.links)}</details></div></article>`).join('')}</div>`;}

function overview(){return head('01','Why is the fence still there?','')+`
  <article class="feature-card lead overview-summary"><p class="eyebrow">THE SHORT VERSION</p><p class="large">In 2018, Pasadena decided to pursue a permanent suicide prevention barrier on the Colorado Street Bridge. More than eight years later, the temporary fence remains.</p>
  <p>The project has gone through successive design rounds without reaching agreement on a permanent concept. During the pandemic, it took longer to get materials and build mockups. One search for a design consultant drew no proposals. Funding plans also changed. <a href="${esc(routeHref('timeline'))}" data-go="timeline">Follow the chronology</a> and <a href="${esc(siteBase+'paper/delays/')}">read about the documented delays</a>.</p>
  <p><strong>Where it stands</strong> The temporary fence is still in place. Pasadena’s ${link('adopted capital plan',urls.cip2027)} carries forward the existing $2.874 million budget for the design phase and says design and environmental work will continue in fiscal year 2027. As of ${formatDate(reviewDates.statusCheck)}, I found no final design approval, confirmed funding to build the barrier, or construction date. <a href="${esc(routeHref('evidence/funding'))}" data-route="evidence/funding">See the funding record</a>.</p>
  <p><strong>Who decides next</strong> Public Works and the project team develop options. The commissions and Public Safety Committee review them. The City Council then decides whether to approve the concepts. No confirmed date for the next Bridge decision has been found. <a href="${esc(routeHref('timeline/who-decides'))}" data-route="timeline/who-decides">See each body’s role</a>.</p>
  <p class="overview-schedule"><strong>What the new target means</strong> For the design-phase project, the ${link('report posted for the November 10 Finance Committee meeting',urls.q127)} lists the phase as “Planning” and gives December 31, 2027, as the target completion date. The ${link('earlier year-end report',urls.q426)} listed June 30, 2028 for the same project. Staff still needs committee direction on a preferred concept, and the design and construction schedule remains open.</p></article>
  <nav class="next-cards" aria-label="Explore the project"><a class="next-card" href="${esc(routeHref('timeline'))}" data-go="timeline"><strong>How did the schedule change?</strong><span>In May 2019, construction was expected in August 2020 if the City approved the funding. See what happened next.</span><span class="action">The timeline →</span></a><a class="next-card" href="${esc(routeHref('alternatives'))}" data-go="alternatives"><strong>What alternatives were studied?</strong><span>See the upright barrier designs and the reviews of netting, trees, patrols, and cameras.</span><span class="action">The alternatives →</span></a><a class="next-card" href="${esc(routeHref('evidence/research'))}" data-route="evidence/research"><strong>Why would a barrier help?</strong><span>Read what prevention research tells us and what it does not answer.</span><span class="action">The evidence →</span></a></nav>
  <section class="paper-feature"><p class="eyebrow">THE FULL HISTORY</p><h3><a href="${esc(siteBase)}paper/">The fence everyone can see</a></h3><p>How Pasadena arrived at the temporary fence, what happened to the permanent project, and what the record shows about the years in between.</p><a href="${esc(siteBase)}paper/">Read from the beginning →</a></section>
  `;}

const designStatuses = Object.freeze({
  'temporary-fence':'Temporary protection shown in July 2024',
  'metal-pickets':'Still under consideration in the July 2024 review',
  'vertical-webmesh':'Still under consideration in the July 2024 review',
  'canted-webmesh':'Listed as eliminated in the July 2024 review'
});
const designIllustrations=[
['temporary-fence','Temporary chain-link fence',6,1389,525,'Photograph looking along the bridge roadway, with chain-link fencing on both sides.','Photograph reproduced on slide 6. The presentation does not say when the photograph was taken.'],
['metal-pickets','Metal picket concept',12,734,820,'City concept rendering with closely spaced vertical metal pickets beside the bridge lamps.','Design illustration, slide 12. Proposed design with closely spaced upright metal bars.'],
['vertical-webmesh','Vertical webmesh concept',13,734,820,'City concept rendering with upright posts supporting fine mesh along the balustrade.','Design illustration, slide 13. Proposed design with mesh held by upright posts.'],
['canted-webmesh','Canted webmesh concept',14,734,820,'City concept rendering with angled posts supporting mesh over the edge of the sidewalk.','Design illustration, slide 14. Shows mesh held by angled posts. Included for comparison. The summary of commission feedback on slide 16 says this option was eliminated.']
];
function openIllustration(key,trigger){
  const illustration=designIllustrations.find(item=>item[0]===key);
  if(!illustration)return false;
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
const designGalleryTitle='The temporary fence and proposed permanent barriers';
const designGalleryIntro='These images come from the City’s July 17, 2024 presentation. The labels identify the temporary fence and show which permanent designs the City was still considering in July 2024.';
function designGallery(){return `<section class="design-gallery" aria-labelledby="design-gallery-title"><h2 id="design-gallery-title" class="scroll-focus" tabindex="-1">${designGalleryTitle}</h2><p class="topic-orientation">${designGalleryIntro}</p><div class="design-grid">
${designIllustrations.map(([file,title,page,width,height,alt,caption])=>`<figure><a href="${siteBase}assets/illustrations/${file}.jpeg" data-enlarge-image="${file}" aria-label="Enlarge image: ${esc(title)}"><img src="${siteBase}assets/illustrations/${file}.jpeg" width="${width}" height="${height}" loading="lazy" decoding="async" alt="${esc(alt)}"></a><figcaption><strong>${esc(title)}</strong><span class="design-status">${esc(designStatuses[file])}</span>${esc(caption)} <a class="image-enlarge-link" href="${siteBase}assets/illustrations/${file}.jpeg" data-enlarge-image="${file}" aria-label="Enlarge image: ${esc(title)}">Enlarge image</a><a class="source-link" href="${esc(urls.p2024+'#page='+page)}" target="_blank" rel="noopener noreferrer">View source presentation · City of Pasadena · July 17, 2024 · Slide ${page}</a></figcaption></figure>`).join('')}
</div><p class="locator-note">Earlier curved-mesh mockups and the February 2020 enclosure request belong to different stages of the project. <a href="${esc(routeHref('timeline/2020-02-03'))}" data-route="timeline/2020-02-03">Read the February 2020 record.</a> Images are included to explain the designs and are credited to the City.</p></section>`;}

const topicIntroductions = Object.freeze({
  netting:'Follow Pasadena’s review of horizontal netting, including engineering, rescue, and preservation concerns.',
  landscaping:'See why people proposed planting below the bridge and what the task force could establish about its effects.',
  staffing:'See what patrols might cost and why City staff considered them alongside a barrier.',
  technology:'Follow proposals for cameras, sensors, and remote communication as additions to physical protection.'
});
function topicExchangeLink(key){
  const route='speakers/all?topic='+key;
  return `<nav class="related-reading" aria-label="Continue reading"><a href="${esc(routeHref(route))}" data-route="${esc(route)}">Selected exchanges: ${esc(speakerTopicLabel(key))} →</a></nav>`;
}
function alternatives(key){
  const selected=Object.hasOwn(topics,key),t=topics[selected?key:'netting'];
  const navigation=`<nav class="topic-menu" aria-label="Approaches considered">${Object.entries(topics).map(([id,x])=>`<a href="${esc(routeHref('alternatives/'+id))}" data-topic="${id}" aria-current="${key===id?'page':'false'}">${esc(x.name)}<small>${esc(x.sub)}</small></a>`).join('')}</nav>`;
  if(!selected)return head('03','What alternatives were studied?','Compare the upright barrier designs, then explore what the City learned about netting, planting, patrols, and cameras.')+`<p class="quick-links"><a href="${esc(routeHref('alternatives'))}#other-approaches">Skip to netting, landscaping, patrols, and technology</a></p>`+designGallery()+`<h2 id="other-approaches" class="scroll-focus" tabindex="-1">Other approaches studied</h2><p class="topic-orientation">The City reviewed these options while it worked on the permanent barrier the Council had requested.</p><div class="approach-grid">${Object.entries(topics).map(([id,x])=>`<article class="approach-card"><h3><a href="${esc(routeHref('alternatives/'+id))}" data-topic="${id}">${esc(x.name)}</a></h3><p>${esc(x.answer)}</p><a class="approach-link" href="${esc(routeHref('alternatives/'+id))}" data-topic="${id}">Read the ${esc(x.name.toLowerCase())} record →</a></article>`).join('')}</div>`;
  return head('03',esc(t.name),esc(topicIntroductions[key]))+`<p class="quick-links"><a href="${esc(routeHref('alternatives'))}" data-route="alternatives">← All barrier designs and alternatives</a></p><article class="topic-answer"><h3 id="topic-title" class="scroll-focus" tabindex="-1">${esc(t.title.replace(/\.$/,''))}</h3><p>${esc(t.answer)}</p></article><div class="topic-layout">${navigation}<div class="topic-main">${steps(t.steps)}<div class="note"><h2 class="note-heading">Findings and limits</h2><p>${esc(t.limit)}</p>${citations(t.limitPage,t.limitRefs)}</div>${topicExchangeLink(key)}</div></div>`;
}

function localCounts(){return `<section class="evidence-section" id="local-counts" tabindex="-1"><h2>What the local death counts show</h2><article data-evidence-id="9" class="feature-card wide"><h3>Available counts, with gaps and partial years</h3><p>The police table and later oral updates cover different periods. Together they do not give a complete total for deaths at the bridge since the full-length temporary fence went up in September 2018.</p>
<table class="local-counts-table"><caption>Police Department table presented August 18, 2021</caption><thead><tr><th scope="col">Year or period</th><th scope="col">Deaths</th></tr></thead><tbody><tr><th scope="row">2015</th><td>4</td></tr><tr><th scope="row">2016</th><td>2</td></tr><tr><th scope="row">2017</th><td>10</td></tr><tr><th scope="row">2018</th><td>4</td></tr><tr><th scope="row">2019</th><td>1</td></tr><tr><th scope="row">2020</th><td>0</td></tr><tr><th scope="row">2021 through June 13 only</th><td>1</td></tr></tbody></table>
<p class="quiet">The table covers January 1, 2015 through June 13, 2021. Pasadena Now quoted then-City Manager Steve Mermell in September 2018 as saying that nine people had died at the bridge in 2017. The 2018 figure covers time both before and after full-length fencing. The final row is not a full-year 2021 count.</p><p>${link('2021 staff report · Police tables · p. 2',urls.r2021+'#page=2')} ${link('Transcribed death and incident tables',urls.transcriptions+'#police-2021')}</p>
<table class="local-counts-table"><caption>Separate oral update at Public Safety on November 15, 2023</caption><thead><tr><th scope="col">Year or period reported</th><th scope="col">Deaths reported</th></tr></thead><tbody><tr><th scope="row">2022</th><td>4</td></tr><tr><th scope="row">2023 as of the November 15 meeting</th><td>2</td></tr></tbody></table>
<p>Police Lieutenant Brad May reported these figures and distinguished deaths from attempts. Public Works Director Tony Olmos later repeated them and specified that they concerned the bridge.</p><p>${link('May’s oral update · go to 00:25:22',urls.v2023)} ${link('Olmos’s clarification · go to 00:56:12',urls.v2023)}</p>
<p class="quiet">The oral figures and approximate times were previously checked against the official recording. Together, the police table and the later oral updates leave gaps in the year-by-year record. The reviewed records include only partial counts for 2021 and 2023 and do not supply counts for 2024–2026. These partial counts cannot give a complete “since the fence” total. Do not count missing years as zero. These figures alone cannot tell us how the fence affected deaths at the bridge. Keep death counts separate from the report’s other incident figures. Adding the separate incident categories to the death counts would give a misleading total.</p></article></section>`;}

function evidence(){return head('04','What does the evidence tell us?','Read the prevention studies, local surveys, and financial records, with the limits of each.')+`
  <nav class="section-jumps" aria-label="On this page"><a href="${esc(routeHref('evidence/local-counts'))}" data-route="evidence/local-counts">Local death counts</a><a href="${esc(routeHref('evidence/research'))}" data-route="evidence/research">Research findings</a><a href="${esc(routeHref('evidence/design-criteria'))}" data-route="evidence/design-criteria">Design questions</a><a href="${esc(routeHref('evidence/surveys'))}" data-route="evidence/surveys">Local surveys</a><a href="${esc(routeHref('evidence/funding'))}" data-route="evidence/funding">Funding and schedule</a><a href="${esc(routeHref('evidence/unresolved'))}" data-route="evidence/unresolved">Unresolved questions</a><a href="${esc(routeHref('evidence/sources'))}" data-route="evidence/sources">Using the sources</a></nav><p class="crisis-resource quiet">For support, contact the 988 Suicide &amp; Crisis Lifeline: <a href="tel:988">call 988</a> or <a href="sms:988">text 988</a>.</p>${localCounts()}
  <div class="evidence-copy"><section class="evidence-section" id="research" tabindex="-1"><h2>What prevention research supports</h2><article data-evidence-id="1" class="feature-card lead"><span class="pill">Why a barrier can help</span><h3>A barrier can create time</h3><p>A barrier can give someone in crisis time to get through it or give another person time to help. At the Clifton Suspension Bridge, deaths fell after the barriers went up. The number of incidents did not fall, but staff said they had more time to reach people.</p><p class="quiet">Clifton also used cameras and patrols. The study cannot tell us how much difference extra time made on its own. Other studies give no single duration for a crisis that applies to everyone.</p>${citations(18,'19, 29',[['Bennewith, Nowers & Gunnell · 2011 · European Journal of Public Health',urls.clifton],['2024 presentation · p. 43',urls.p2024+'#page=43']])}</article>
<article data-evidence-id="2" class="feature-card"><span class="pill">Would deaths move elsewhere?</span><h3>Deaths do not necessarily move to another site</h3><p>Researchers have looked at what happens at other sites after a barrier goes up. At Toronto’s <a href="${esc(siteBase)}paper/sources/#csb-source-30">Bloor Viaduct</a>, the findings changed when researchers tracked deaths over a longer period. After the barrier went up, suicide deaths at bridges fell across Toronto. The researchers found no clear rebound over the next 17 years.</p><p class="quiet">A separate 2025 review combined results from several studies. It found no clear increase at other sites and fewer deaths using the same method overall. When the researchers counted deaths by all methods together, they found no clear decrease. They also had limited data for some of the sites they compared.</p>${citations(32,'30',[['Bloor Viaduct follow-up · 2025','https://pmc.ncbi.nlm.nih.gov/articles/PMC11562882/'],['2025 review',urls.too]])}</article></section>
<section class="evidence-section" id="design-criteria" tabindex="-1"><h2>What the research does not decide about Pasadena’s design</h2><article data-evidence-id="3" class="feature-card"><span class="pill">Local design choice</span><h3>Research does not identify one best design for every bridge</h3><p>The Swiss study cited in the early City presentations grouped complete vertical barriers and nets together. It did not establish that one type was more effective than the other.</p><p class="quiet">Pasadena also weighed how a design would look, how it could be built, and how it would affect emergency responders. In 2024, engineers still had open questions about using netting at this bridge.</p>${citations(26,'5, 16–17',[['Swiss study',urls.hemmer],['Preliminary assessment · p. 37',urls.p2024+'#page=37']])}</article>
<article data-evidence-id="0" class="feature-card wide"><span class="pill">Design dimensions</span><h3>Height depends on the measurement point</h3><p>The April 2018 task-force recommendation specified a minimum of 7 feet 6 inches above the highest foothold. The City FAQ, checked ${formatDate(reviewDates.heightFAQ)}, describes 8–11 feet above the nearest toehold and says its presented options use 10 feet. The wording and dates differ, but these statements alone do not show that the City officially replaced the earlier height requirement. Both measure height from a place someone could put a foot, not from the sidewalk.</p><p>${link('Public Safety · April 18, 2018 · Presentation · PDF p. 34',urls.p2018+'#page=34')} ${link('City height FAQ',urls.project)}</p></article></section>
<section class="evidence-section" id="surveys" tabindex="-1"><h2>What the local surveys show</h2><article data-evidence-id="8" class="feature-card wide"><span class="pill">2021 survey</span><h3>Curved-curved mesh (Option B) led among respondents who ranked the mockups</h3><p>The City received 2,268 survey responses. Of those, 1,038 included a ranking of the three designs.</p><table class="survey-table"><caption>Design rankings from 1,038 respondents</caption><thead><tr><th scope="col">Design</th><th scope="col">Votes</th><th scope="col">Share</th></tr></thead><tbody><tr><th scope="row">Curved-curved mesh (Option B)</th><td>462</td><td>44.5%</td></tr><tr><th scope="row">Pickets (Option C)</th><td>360</td><td>34.7%</td></tr><tr><th scope="row">Curved-straight mesh (Option A)</th><td>216</td><td>20.8%</td></tr></tbody></table><p>Staff also grouped 622 written comments by topic. They reported that 44% of those comments favored no barriers and a return to the bridge’s original state.</p><p>Option B also matched the Historic Preservation Commission’s April 20, 2021 recommendation, with modifications. The minutes record eight votes in favor, none against, and one member absent. This was the commission’s advisory recommendation.</p><p class="quiet">People chose whether to take part. Their answers do not necessarily represent the views of Pasadena residents as a whole. Staff counted the rankings and the comments separately, using different totals. Neither result shows how opinion changed between this survey and the 2024 survey.</p>${citations(9,'9',[['Public Safety · August 18, 2021 · Survey · PDF p. 3',urls.r2021+'#page=3'],['Historic Preservation · April 20, 2021 · Minutes · PDF p. 2',urls.hpc2021],['Survey table',urls.transcriptions+'#survey-2021']])}</article>
<article data-evidence-id="4" class="feature-card"><span class="pill">2024 survey</span><h3>Respondents expressed doubts and design preferences</h3><p>The survey drew 678 responses overall. The City asked two questions about a vertical barrier. Did the bridge need one? The City reported 57% no and 43% yes. Would one help prevent suicides? It reported 40% yes, 33% no, and 27% don’t know. The records do not show that all 678 people answered every question. Some respondents skipped the design ranking.</p><p>Metal pickets ranked first for material and design. The City reported 81% support for added lighting. Separately, the Historic Preservation Commission unanimously supported lighting under the bridge railing.</p><p>${link('Public Safety · July 17, 2024 · Survey summary · PDF p. 18',urls.p2024+'#page=18')} · ${link('Survey charts · PDF p. 19',urls.p2024+'#page=19')} · ${link('Commission feedback · PDF p. 16',urls.p2024+'#page=16')}</p><p class="quiet">People chose whether to take part. Their answers do not necessarily represent the views of Pasadena residents as a whole. The 2021 results grouped written comments by topic, while this survey asked direct questions. Comparing them does not establish a change in opinion.</p></article></section>
<section class="evidence-section" id="funding" tabindex="-1"><h2>What the records say about funding and the schedule</h2><article data-evidence-id="6" class="feature-card wide"><h3>Existing funds are being used, and construction needs more funding</h3><div class="stat-pair"><div><b>$1.48 million</b> <span>Total spending recorded for project 73324 through ${formatDate(financePeriod)}, rounded from $1,475,508.</span></div><div><b>December 2027</b> <span>The first-quarter report lists the phase as “Planning” and gives this target for the design-phase project.</span></div></div><p>The project has recorded $1.48 million in spending, and two transfers in 2025 reduced its approved budget by $176,000. Staff said the remaining budget was enough to finish design. The reviewed records do not show secured funding to build the permanent barrier.</p><p class="quiet">The report covering activity through June 30, 2026, lists an approved project budget of $2,874,000. The August 2021 report lists temporary fencing and maintenance among earlier project expenses. The ${link("first-quarter report through September 30, 2026",urls.q127)} lists the same appropriation and spending totals. It gives December 31, 2027 as the target and leaves the design and construction schedule open.</p><details class="funding-detail"><summary>Budget details and supporting records</summary><p>The ${link("adopted FY 2027–2031 capital plan · project 73324 · PDF p. 10",urls.cip2027)} carries forward the $2,874,000 design-phase budget without a new appropriation for the project. It lists $2 million as ARPA, $774,000 from the General Fund, and $100,000 in Gas Tax funding. It says design and environmental work will continue in fiscal year 2027.</p><p>The report at the end of fiscal year 2026 listed a $2,874,000 approved budget for project 73324, titled “Colorado Street Bridge Barrier Enhancements – Design Phase.” The August 2021 report describes earlier project spending on temporary fencing and maintenance, mockups, environmental assessment, conceptual design, and outreach. The cited 2026 project row does not break down that later spending total by category.</p><p>In 2021, staff estimated $4–6 million to finish the design and build the barrier. Their April 2026 estimate of about $4 million covered construction alone. The two estimates cannot tell us whether costs fell.</p><p>The approved project budget reached $3,050,000. The budget listed $950,000 from the General Fund, $100,000 in Gas Tax funding, and $2 million under ARPA, the federal American Rescue Plan Act. In 2025, the Council transferred $130,000 on June 9 and $46,000 on July 21 to the San Rafael Bridge Seismic Retrofit project, reducing the total to $2,874,000. Staff said enough remained to finish design without affecting its progress. Construction still required additional funding.</p><p class="quiet">In May 2023, Council assigned the General Fund to cover unpaid ARPA commitments. The federal reports give no spending figure for this bridge. The City’s records do not establish how much is currently available after outstanding commitments. <a href="${esc(siteBase)}paper/sources/#csb-source-41">Funding records in Source 41</a>.</p><p><a class="source-link" href="https://www.cityofpasadena.net/public-works/wp-content/uploads/sites/29/04-Streets-and-Streetscapes-2.pdf#page=8" target="_blank" rel="noopener noreferrer">FY2023 adopted capital budget, project 73324, PDF p. 8</a> <a class="source-link" href="https://ww2.cityofpasadena.net/2025%20Agendas/Jun_09_25/AR%203.pdf#page=2" target="_blank" rel="noopener noreferrer">June 9, 2025 staff report, p. 2</a> <a class="source-link" href="https://ww2.cityofpasadena.net/2025%20Agendas/CC%20MINUTES/2025%2006%2009%20CC%20MIN.pdf#page=4" target="_blank" rel="noopener noreferrer">June 9 approved Council minutes, pp. 4 and 6</a> <a class="source-link" href="https://ww2.cityofpasadena.net/2025%20Agendas/Jul_21_25/AR%2014.pdf#page=2" target="_blank" rel="noopener noreferrer">July 21, 2025 staff report, pp. 2–4</a> <a class="source-link" href="https://ww2.cityofpasadena.net/2025%20Agendas/CC%20MINUTES/2025%2007%2021%20CC%20MIN.pdf#page=8" target="_blank" rel="noopener noreferrer">July 21 approved Council minutes, pp. 8–9 and 12</a></p><p class="quiet">${link("City project page",urls.project)} · Checked ${formatDate(reviewDates.projectPage)}.</p><p class="quiet">Financial activity through ${formatDate(financePeriod)}. Source row checked ${formatDate(reviewDates.financeRow)}.</p>${citations(20,'26, 31, 41',[['Finance & Audit · August 24, 2026 · PDF p. 184 excerpt',urls.financeExcerpt],['Public Safety · August 18, 2021 · Fiscal section · PDF p. 5',urls.r2021+'#page=5'],['Checked financial table',urls.transcriptions+'#finance-2026']])}</details></article></section>
<section class="evidence-section" id="unresolved" tabindex="-1"><h2 id="unresolved-title">What remains unresolved</h2><article data-evidence-id="5" data-search-title="What remains unresolved" aria-labelledby="unresolved-title" class="feature-card wide"><ul class="limit-list"><li><strong>Complete year-by-year death counts for recent years</strong><span>Police tables cover an earlier period. Later oral updates are identified separately. The reviewed records include only partial counts for 2021 and 2023 and do not supply counts for 2024–2026.</span> ${link('2021 staff report · p. 2',urls.r2021+'#page=2')}</li><li><strong>What caused each delay, and how long it lasted</strong><span>The pandemic delayed the delivery of materials and work on the full-size mockups. Later, no one submitted a proposal when the City first sought a new consultant. The bridge records reviewed do not attribute a specific delay to the Eaton Fire. Repeated discussions alone do not tell us how many months of delay they caused.</span> ${link('August 2021 recording · 00:14:14',urls.v2021)}</li><li><strong>Construction funding</strong><span>The records reviewed identify no funding to build the barrier. In April 2026, staff discussed a $4.5 million “shortlist”. The records do not say which program it was or how it relates to the congressional request.</span> ${link('April 2026 Finance recording',urls.v2026)} · ${link('House committee report',urls.house)}</li></ul></article></section>
<section class="evidence-section" id="sources" tabindex="-1"><h2 id="sources-title">How to use the sources</h2><article data-evidence-id="7" data-search-title="How to use the sources" aria-labelledby="sources-title" class="feature-card wide"><p>Follow the links to read City records and original studies or to hear a meeting. For a recording, the time shown is approximately where each discussion begins.</p><p class="quiet">Selected remarks distinguish quotations, caption excerpts, and transcript excerpts. Verification details appear with each selection. Search covers the material shown here, including remarks, but does not search inside linked reports or recordings.</p></article></section></div>`;}


const views = ['overview','timeline','alternatives','evidence','speakers','meetings','news'];
const sectionPaths = Object.freeze({overview:'',timeline:'timeline',alternatives:'alternatives-studied',evidence:'evidence-and-limits',speakers:'who-said-what',meetings:'meetings-and-documents',news:'news-and-commentary',search:'search',about:'about'});
const sectionLabels = Object.freeze({overview:'Overview',timeline:'Timeline',alternatives:'Alternatives studied',evidence:'Evidence & limits',speakers:'Who said what',meetings:'Meetings & documents',news:'News & commentary',search:'Search results',about:'About this guide'});
const evidenceSections = Object.freeze(['local-counts','research','design-criteria','surveys','funding','unresolved','sources']);
const descriptions={overview:'An independent guide to Pasadena’s Colorado Street Bridge barrier project, with a decision timeline and links to City records and recordings.',timeline:'Follow the Colorado Street Bridge barrier project’s decisions, planned dates, and what happened next, with links to supporting City records.',alternatives:'Read the local reviews of netting, landscaping, staffing, and cameras for the Colorado Street Bridge.',evidence:'Read the prevention evidence, local surveys, funding records, and their limits for the Colorado Street Bridge project.',meetings:'Find the Colorado Street Bridge project’s meeting records, presentations, minutes, recordings, and preserved City documents.',news:'Read historical reporting, project coverage, interviews, and commentary about the Colorado Street Bridge.',search:'Search the Colorado Street Bridge guide and paper. JavaScript is required for search.',about:'About this independent guide, its research scope, source verification, and corrections contact.'};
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
addEventListener('resize',syncHeaderHeight);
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
    "response": "Staff moved its design completion target from February 2021 to April 2020 and reduced the proposed contract from $700,000 to $500,000. Construction was expected around August 2020, provided the City approved additional construction funding."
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
    "earlier": ""
  },
  "maloyan-consultant-scope": {
    "earlier": ""
  },
  "wilson-substitution": {
    "earlier": "",
    "response": "Public Health Director Michael Johnson said research on bridges that draw people from across a region suggested that barriers could reduce suicide deaths across that region. Mermell joined the discussion at 01:25:58. Wilson called on Public Health at 01:26:46, and Johnson began answering at 01:27:14."
  },
  "madison-two-options": {
    "earlier": ""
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
  "jones-design": {
    "earlier": "",
    "response": "He proposed using the feedback to refine components and variations and return with a plan."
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
function sourceLegend(){return `<p class="source-legend">Each role is the one the speaker held at that meeting. To hear a passage, open the recording and go to the time shown. <a href="${esc(routeHref('about'))}#sources">How I use recordings, captions, and written records</a></p>`;}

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
    <div class="remark-top"><p class="remark-person">${esc(person.name)}<span class="speaker-role">${esc(speakerRole(person,remark))}</span></p><time class="remark-date" datetime="${esc(remark.sortDate)}">${esc(remark.date)}</time><span class="remark-topic">${esc(speakerTopicLabel(remark.topic))}</span></div>
    <h4>${esc(remark.title)}</h4>
    <p class="remark-kind">${esc(sourceType(remark))}</p>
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
  return head('05','Questions, answers, and decisions','Read selected exchanges in date order, with their background, responses, and supporting records.')+`
    <div class="filter-bar scroll-focus" id="speaker-controls" tabindex="-1" aria-label="Speaker filters">
    <div class="speaker-filter speaker-filter-person"><label for="speaker-person">Choose a speaker</label><select id="speaker-person"><option value="all">All ${Object.keys(speakerDirectory).length} speakers</option>${key==='other'?'<option value="other" selected>Other speakers (legacy selection)</option>':''}${Object.entries(speakerDirectory).sort((a,b)=>a[1].name.localeCompare(b[1].name)).map(([id,p])=>`<option value="${id}" ${id===key?'selected':''}>${esc(p.name)} · ${esc(speakerRole(p))}</option>`).join('')}</select></div>
    <div class="speaker-filter speaker-filter-topic"><label for="speaker-topic">Follow a topic</label><select id="speaker-topic">${Object.keys(speakerTopics).map(id=>`<option value="${id}" ${id===topic?'selected':''}>${esc(speakerTopicLabel(id))}</option>`).join('')}</select></div>
    <div class="speaker-filter speaker-filter-year"><label for="speaker-year">Choose a year</label><select id="speaker-year"><option value="all">All years</option>${years.map(y=>`<option value="${y}" ${year===y?'selected':''}>${y}</option>`).join('')}</select></div></div>
    <p class="filter-actions">${activeFilters.length?`<span class="active-filter-summary">Showing: ${esc(activeFilters.join(' · '))}</span><a href="${esc(routeHref('speakers'))}" data-route="speakers">Clear filters</a>`:''}${Object.hasOwn(topics,topic)?`<a href="${esc(routeHref('alternatives/'+topic))}" data-route="alternatives/${esc(topic)}">Read the ${esc(topics[topic].name.toLowerCase())} overview →</a>`:''}</p>
    ${groups.length>1?`<details class="meeting-jumps scroll-focus" id="meeting-index" tabindex="-1"><summary>Jump to a date (${groups.length})</summary><nav aria-label="Selected dates">${groups.map(g=>{const entry=g.items[0];const params=new URLSearchParams();if(topic!=='all')params.set('topic',topic);if(year!=='all')params.set('year',year);const route='speakers/'+key+'/'+entry.remark.id+(params.toString()?'?'+params:'');return `<a href="${esc(routeHref('speakers')+'#'+entry.remark.id)}" data-route="${esc(route)}">${esc(g.date)} · ${esc(g.body)} (${g.items.length})</a>`;}).join('')}</nav></details>`:''}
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
    return `<li><a class="source-link" href="${esc(url)}" target="_blank" rel="noopener noreferrer"${note?` aria-describedby="${esc(noteId)}"`:''}><span class="source-label">${esc(label)}${linkArrow(url)}</span></a>${note?`<small id="${esc(noteId)}">${esc(note)}</small>`:''}</li>`;
  }).join('')+'</ul>';
}
const meetingsIntro='Find meeting recordings, agendas, presentations, minutes, and related funding documents.';
function meetingsView(year='all', order='oldest') {
  const selected=meetingRecords.filter(m=>year==='all'||m.date.startsWith(year));
  if(order==='newest')selected.reverse();
  const years=[...new Set(meetingRecords.map(m=>m.date.slice(0,4)))];
  return head('06','Meetings & documents',meetingsIntro)+
    `<article class="feature-card" id="record-check-2026-11-06" aria-labelledby="finance-record-check-heading">
      <h2 id="finance-record-check-heading">November 6, 2026 record check</h2>
      <p>The agenda for the November 10 special Finance Committee meeting at 3 p.m. listed the fiscal year 2027 first-quarter report as an information item. For the bridge project (73324), the report said the next step was for the committee to give direction on a preferred design. It gave no dates for presentations.</p>
      <p>${link('November 10 Finance agenda · Item 5',urls.q127.split('#')[0])} · ${link('Bridge project row · PDF p. 77',urls.q127)}</p>
    </article>
    <article class="feature-card" id="record-check-2026-11-05" aria-labelledby="record-check-heading">
      <h2 id="record-check-heading">November 5, 2026 record check</h2>
      <p>The October 13 budget amendment did not change the Bridge project’s funding. The October 21 Public Safety Committee meeting was canceled, and the notice did not give a reason. The City calendar lists a special meeting for November 9, but I found no posted Bridge item as of November 5.</p>
      <p>${link('October 13 Council recap · item 8','https://ww2.cityofpasadena.net/2026%20Agendas/Oct_13_26/Agendarecap.asp')} · ${link('October 21 cancellation notice','https://www.cityofpasadena.net/commissions/wp-content/uploads/sites/31/2026-10-21-Public-Safety-Committee-Meeting-Cancellation.pdf')} · ${link('Public Safety meeting calendar','https://www.cityofpasadena.net/series/public-safety-committee/')} · ${link('Adopted capital plan · project 73324',urls.cip2027)}</p>
    </article>
    <div class="meeting-filters speaker-filter"><label for="meeting-year">Choose a year</label><select id="meeting-year"><option value="all">All years</option>${years.map(y=>`<option value="${y}" ${year===y?'selected':''}>${y}</option>`).join('')}</select><label for="meeting-order">Order</label><select id="meeting-order"><option value="oldest" ${order==='oldest'?'selected':''}>Oldest first</option><option value="newest" ${order==='newest'?'selected':''}>Newest first</option></select><span role="status">${countLabel(selected.length,'meeting or related record','meeting and related records')}</span></div>
${year!=='all'||order!=='oldest'?`<p class="filter-actions"><a href="${esc(routeHref('meetings'))}" data-route="meetings">Reset filters</a></p>`:''}
    <details class="directory-notes"><summary>About the directory and preserved records</summary><aside id="source-folder" class="source-folder" tabindex="-1"><div><h3>Preserved City records</h3><p>Six original City PDFs are available directly on this website, including minutes for early meetings where recordings were unavailable. The files retain their original contents and metadata. This guide also provides tables copied and checked by hand, searchable copies of two scanned reports, and a labeled page showing the project’s finances.</p>${link('Read the tables and preservation notes',urls.transcriptions)}</div>${link('Browse the preserved City PDFs',urls.dropbox)}</aside>
    <p class="locator-note">The City’s project page lists the original documents. Its “upcoming” meeting list still shows Summer 2024 (checked ${formatDate(reviewDates.projectPage)}). Use the ${link('Public Safety agenda archive','https://www.cityofpasadena.net/commissions/city-council-public-safety-committee/past-agendas/')} for current meeting dates.</p>
    </details>
    <div class="directory-grid">${selected.map(m=>`<article class="directory-card" id="${esc(m.id)}" tabindex="-1"><p class="eyebrow">${esc(m.kind)}</p><p class="directory-date">${esc(m.body)}</p><h3><time class="meeting-heading-date" datetime="${esc(m.date)}">${esc(formatDate(m.date))}</time>${esc(m.title)}</h3>${m.note?'<p>'+esc(m.note)+'</p>':''}${directoryLinks(m.links,m.id)}${meetingExchangesLink(m)}</article>`).join('')}</div>
    <p class="directory-tail">${link('City project page and meeting list',urls.project)} · ${link('Public Safety agenda archive','https://www.cityofpasadena.net/commissions/city-council-public-safety-committee/past-agendas/')}</p>`;
}
// Relevance notes describe the cited article, not a new verification of its claims.
const newsRelevance={
 'lat-1989':'Background on the bridge’s rehabilitation and the preservation choices that preceded the current barrier project.',
 'lat-1992':'A retrospective account of a child’s survival in 1937 and the public response that followed.',
 'gnp-2013':'Explains the earlier decision to install crisis signs and the discussion of their limits.',
 'lat-2017':'Connects the 2017 emergency fencing with longer-term prevention proposals and an interview with Didi Hirsch’s Kita Curry.',
 'lamag-2018':'Interviews on the tension between prevention measures and historic preservation during the early task-force period.',
 'pnow-2018':'Reports the emergency decision to extend temporary fencing along the bridge in September 2018.',
 'pnow-2024':'Previews the July 2024 review of barrier concepts, commission feedback, surveys, and other prevention measures.',
 'wpra-2026':'Sue Mossman places the lengthy barrier process alongside other unresolved Pasadena preservation projects.',
 "cbs-2017-community":"Residents discuss protection before emergency fencing.",
 "pnow-2019-community":"Reports residents’ and officials’ responses to the October 2019 concepts, including mesh transparency, alcoves, and the balance between protection and appearance.",
 "psn-2019-designs":"Reports preservation commissioners’ mixed reactions to the early designs and requests for full-scale mockups, alongside differing views about netting.",
 "pnow-2020-budget":"Reports the pandemic-era budget proposal to omit a planned new $2 million appropriation for the Bridge. The paper’s Source 47 links the adopted budget outcome.",
 "pnow-2020-mockups":"Covers the Council’s approval of a mockup contract capped at $160,210 and the installation and review schedule anticipated at the time.",
 "pnow-2021-survey":"Describes the launch of public viewing and the survey for the three full-scale mockups, including the different vantage points available to visitors.",
 "pnow-2021-hanson":"Pasadena Beautiful’s president argues for reconsidering horizontal netting and describes the board’s objections to the vertical mockups.",
 "pnow-2021-heritage":"Reports Pasadena Heritage’s reasons for finding none of the three mockups acceptable as presented and its request for more compatible options.",
 "wpra-2021-letter":"WPRA asks the City to delay implementing the proposed vertical barriers while alternatives receive further study, including technology and lower barriers.",
 "pnow-2021-miller":"A former resident recalls the bridge’s place in her life, supports a permanent barrier, and hopes the design will preserve its character.",
 "pnow-2021-deferral":"Reports the committee’s decision to seek further work, along with members’ differing views on enclosure, staffing, design choices, and timing.",
 "pnow-2022-delay":"Reports contemporary frustration with the project’s pace, including comments from Sue Mossman and a resident, four years after the emergency fence.",
 "pnow-2022-reset":"Covers the design reset, the projected 2023 review sequence, construction-funding uncertainty, and Madison’s call to hold to the proposed timetable.",
 "pnow-2023-reset":"Reports removal of the earlier mockups, a second consultant solicitation, and plans for the February community meeting.",
 "laist-2023-designs":"Explains the four concepts shown in August 2023, with design illustrations, the public-feedback invitation, and the City’s anticipated next steps.",
 "pnow-2024-testimony":"Reports Bonnie Tang’s testimony about her son Nicholas and summarizes the committee’s discussion of barriers, netting, patrols, technology, and funding.",
 "pnow-2025-response":"Reports the San Rafael Neighborhoods Association’s call for a decision and Brent Maue’s response about internal mockup testing and anticipated summer and fall reviews.",
 "pbs-2013-history":"Nathan Masters explains the earlier Scoville crossing, construction of the Colorado Street Bridge, its curved alignment, and the 1913 opening, with archival photographs and captions.",
 "pnow-2021-open-house":"Reports the designers’ reasons for favoring mesh and their concerns about the height, light-standard changes, and visual effects of straight pickets.",
 "pnow-2024-design-commission":"Reports the lack of consensus and differing views of Julianna Delgado, Robert Carpenter, Srinivas Rao, and Marie-Claude Fares about the three concepts."
};
function newsView(year='all',order='oldest'){
  const selected=newsRecords.filter(n=>year==='all'||n.date.slice(0,4)===year);
  if(order==='newest')selected.reverse();
  const years=[...new Set(newsRecords.map(n=>n.date.slice(0,4)))].sort();
  const groups=[['news-project','Project reporting and commentary',selected.filter(n=>n.date.slice(0,4)>='2017')],['news-history','Earlier history and prevention efforts',selected.filter(n=>n.date.slice(0,4)<'2017')]].filter(([, ,records])=>records.length);
  return head('07','News & commentary','Browse reporting, interviews, letters from organizations, and personal accounts about the bridge.')+
    `<div class="meeting-filters speaker-filter"><label for="news-year">Choose a year</label><select id="news-year"><option value="all">All years</option>${years.map(y=>`<option value="${y}" ${year===y?'selected':''}>${y}</option>`).join('')}</select><label for="news-order">Sort each section by date</label><select id="news-order"><option value="oldest" ${order==='oldest'?'selected':''}>Oldest first</option><option value="newest" ${order==='newest'?'selected':''}>Newest first</option></select><span role="status">${countLabel(selected.length,'article or letter','articles and letters')}</span></div>`+
    (year!=='all'||order!=='oldest'?`<p class="filter-actions"><a href="${esc(routeHref('news'))}" data-route="news">Reset filters</a></p>`:'')+
    (groups.length>1?`<p class="quick-links"><a href="${esc(routeHref('news'))}#news-history" data-scroll-target="news-history">Earlier history and prevention efforts ↓</a></p>`:'')+
    groups.map(([id,title,records])=>`<section class="news-section scroll-focus" id="${id}" tabindex="-1"><h2>${title}</h2><div class="directory-grid">${records.map(n=>{
      let description=esc(newsRelevance[n.id]||'');
      if(n.id==='pnow-2020-budget')description=description.replace('Source 47',`<a href="${esc(siteBase+'paper/sources/#csb-source-47')}">Source 47</a>`);
      return `<article class="directory-card news-card" id="${esc(n.id)}" tabindex="-1"><p class="eyebrow">${esc(n.publisher)}</p><p class="directory-date">${esc(formatDate(n.date))} · ${esc(n.kind)}</p><h3>${link(n.title,n.url)}</h3>${description?'<p>'+description+'</p>':''}${n.note?'<details class="source-detail"><summary>Source and access note</summary><p>'+esc(n.note)+'</p></details>':''}</article>`;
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
  result.push({type:'About',title:'About this guide',text:aboutIdentity+' '+aboutIntro,route:'about'});
  result.push({type:'About',title:'Questions and corrections',text:'Email contact@coloradostreetbridgeproject.com.',route:'about/corrections'});
  for (const [key,t] of Object.entries(topics)) result.push({type:'Topic',title:t.name,text:[t.title,t.answer,...t.steps.flatMap(s=>[s.date,s.title,s.text]),t.limit].join(' '),route:'alternatives/'+key});
  timeline.forEach((t,i)=>result.push({type:'Timeline',title:t.date+' · '+t.title,aliases:searchDateAliases(t.id),text:[t.text,t.note,t.milestone?.bridge].filter(Boolean).join(' '),route:'timeline/'+(t.id??i)}));
  for (const [key,person] of Object.entries(speakerDirectory)) person.remarks.map(readableRemark).forEach(r=>result.push({type:'Selected remark',title:person.name+' · '+r.title,aliases:[...(speakerNameAliases[key]||[]),...searchDateAliases(r.sortDate)],text:[r.date,r.time,r.body,speakerTopicLabel(r.topic),r.quote,r.context,r.earlier,r.response,outcomeParts(r).event,...remarkSourceLinks(r).flatMap(l=>[l.label,l.time]),readableSourceNote(r.basis,r)].join(' '),metadata:[r.date+(r.time?' · '+r.time:''),r.body,speakerTopicLabel(r.topic)],previewFields:[{label:'Summary',text:r.context},{label:sourceType(r),text:r.quote},{label:'Background',text:r.earlier},{label:'Response',text:r.response},{label:'Later',text:outcomeParts(r).event},{label:'Supporting record',text:remarkSourceLinks(r).flatMap(l=>[l.label,l.time]).filter(Boolean).join(' · ')},{label:'Source note',text:readableSourceNote(r.basis,r)}],route:'speakers/'+key+'/'+r.id}));
  meetingRecords.forEach(m=>result.push({type:'Meeting & documents',title:formatDate(m.date)+' · '+m.body,aliases:searchDateAliases(m.date),text:[m.title,m.kind,m.note,...m.links.flatMap(l=>[l.label,...(preservedFileNames[l.source]||[])])].filter(Boolean).join(' · '),summary:[m.title,m.kind,m.note].filter(Boolean).map(text=>/[.!?]$/.test(text)?text:text+'.').join(' '),metadata:meetingSearchMetadata(m),route:'meetings/'+m.id}));
  newsRecords.forEach(n=>result.push({type:'News & commentary',title:n.publisher+' · '+n.title,aliases:searchDateAliases(n.date),text:[formatDate(n.date),n.kind,newsRelevance[n.id],n.note].filter(Boolean).join(' '),route:'news/'+n.id}));
  result.push({type:'Source collection',title:'Preserved City records',text:'Agendas, minutes, and preserved official records supporting the project history.',route:'meetings/source-folder'});
  for (const [view,html] of [['evidence',evidence()],['overview',overview()]]) {
    const div=document.createElement('div');div.innerHTML=SearchText.separateBlocks(html);
    const pageHeading=div.querySelector('h1,h2')?.textContent;
    div.querySelectorAll('article.feature-card,aside.feature-card').forEach((a,i)=>{
      const h=a.querySelector('h3,.eyebrow');
      const sectionHeading=a.closest('section')?.querySelector('h2')?.textContent;
      const route=view+'/'+(a.dataset?.evidenceId??i);
      const metadata={'evidence/8':['2021 survey'],'evidence/4':['2024 survey'],'evidence/6':['Spending through '+formatDate(financePeriod)]}[route];
      result.push({type:view==='evidence'?'Evidence & limits':'Overview',title:view==='overview'&&i===0?pageHeading:a.dataset?.searchTitle||(h?h.textContent:'Project overview'),aliases:[i===0?pageHeading:null,sectionHeading].filter(Boolean),text:a.textContent,summary:[...a.querySelectorAll('p')].map(p=>p.textContent).join(' '),metadata,route});
    });
  }
  if (typeof PaperSearchData !== 'undefined') result.push(...PaperSearchData);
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
  {queries:['delay','delays','project delays','why so long','why is it taking so long','why has it taken so long','why is the fence still there','why is the temporary fence still there',"why haven't they finished",'why have they not finished',"why isn't it finished",'why is it not finished'],routes:['overview/0','paper/delays/','evidence/5']},
  {queries:['displacement','displacement effect','move elsewhere','would deaths move elsewhere','do deaths move elsewhere','will people just go somewhere else','they will go somewhere else','substitution'],routes:['evidence/2'],relatedQuery:'displacement'},
  {queries:['do barriers work','do suicide barriers work','does a barrier work','do fences work','barrier effectiveness','barriers effectiveness','why would a barrier help','means restriction','does fencing save lives'],routes:['evidence/1','evidence/2','evidence/3']},
  {queries:['where did the money go','money spent','how much has been spent','who is paying','how much did this cost','how much does it cost','how much will it cost','what is the cost','how much has it cost','who is paying for this','who is paying for it','who pays for this','where is the money coming from'],routes:['evidence/6'],relatedQuery:'funding'},
  {queries:['current status','what happens next','when will it be finished','when will the fence come down','when are they taking the fence down','when is the fence coming down','when will the project be finished','when will it be done','what is the current status','what is next','when will construction start'],routes:['overview/0','paper/forecasts/']},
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
    const result=item.type==='Paper'?SearchText.paperResult(item,words,query):{...item};
    if(position>=0)result.explanationMatch=true;
    if(position>=0&&item.type==='Paper'){
      result.href=item.path+'#paper-top';
      result.summary=item.passages.find(p=>p.text.length>100)?.text||item.title;
    }
    return {item:result,score};
  }).filter(x=>x.score>0).sort((a,b)=>b.score-a.score || (preferred ? Number(b.item.route===preferred)-Number(a.item.route===preferred) : 0));
}
function searchRecoveryLinks(){return `<nav class="section-jumps" aria-label="Browse topics after an unsuccessful search">${[['evidence/funding','Funding'],['overview/0','Project status'],['alternatives/gallery','Designs'],['evidence/local-counts','Death counts'],['meetings','Meeting records']].map(([route,label])=>`<a href="${esc(routeHref(route))}" data-route="${esc(route)}">${label}</a>`).join('')}</nav>`;}
function searchView(query) {
  const words=SearchText.terms(query);
  const heading=head('','Search this site','Search the guide and paper by topic, name, date, filename, decision, or phrase. Paper results are grouped by chapter. Select a result to read the matching passage. Search does not cover the contents of linked reports, articles, or recordings.')+`<form id="results-search-form" class="search-form results-search" role="search" aria-label="Search results"><label for="results-search-input">Search terms</label><div class="search-controls"><input id="results-search-input" name="q" type="search" maxlength="200" placeholder="Topic or name" enterkeyhint="search" value="${esc(query)}"><button type="submit">Search</button></div></form>`;
  if (!words.length) return heading+'<p class="search-empty">Try <button class="inline-search" data-query="netting">netting</button>, <button class="inline-search" data-query="funding">funding</button>, or <button class="inline-search" data-query="Madison">Madison</button>.</p>';
  const matches=rankedSearchResults(query);
  const count=`${matches.length} ${matches.length===1?'result':'results'} for “${query}”`;
  return heading+`<p class="result-count" role="status">${esc(count)}</p>`+(matches.length?`<ol class="search-results">${matches.map(({item})=>{const excerptWords=item.titleMatch?[]:words;const preview=SearchText.preview(item,excerptWords);return `<li><p class="result-type">${esc(item.type)}</p><h3><a ${item.type==='Paper'?'':'data-route="'+esc(item.route)+'"'} href="${esc(item.type==='Paper'?siteBase+item.href:routeHref(item.route))}">${highlight(item.title,words)}</a></h3>${item.metadata?`<p class="result-meta">${item.metadata.map(text=>highlight(text,words)).join(' · ')}</p>`:''}<p class="result-excerpt">${preview.label?`<span class="result-excerpt-label">${esc(preview.label)}: </span>`:''}${highlight(preview.text,excerptWords)}</p></li>`;}).join('')}</ol>`:`<div class="search-empty"><p>We couldn’t find a match in the guide or paper. Try fewer words, or browse a topic below.</p>${searchRecoveryLinks()}</div>`);
}
function readRoute() {
  const relative=(location.pathname||siteBase).slice(siteBase.length).replace(/index\.html$/,'').replace(/\/$/,'');
  const [slug,topic]=relative.split('/');
  const pathView=Object.keys(sectionPaths).find(key=>sectionPaths[key]===slug)||'overview';
  const fallback=pathView+(pathView==='alternatives'&&Object.hasOwn(topics,topic)?'/'+topic:'');
  const hash=(location.hash||'').slice(1);
  const legacy=Object.hasOwn(sectionPaths,hash.split(/[/?]/)[0]);
  const [path,queryString='']=(legacy?hash:fallback).split('?');
  const [raw,arg,detail]=path.split('/');
  const view=Object.hasOwn(sectionPaths,raw)?raw:'overview';
  const params=new URLSearchParams(queryString);
  const filter=Object.hasOwn(speakerTopics,params.get('topic'))?params.get('topic'):'all';
  const year=(view==='news'?newsRecords:meetingRecords).some(m=>m.date.slice(0,4)===params.get('year'))?params.get('year'):'all';
  const order=params.get('order')==='newest'?'newest':'oldest';
  return {view,arg,detail,filter,year,order,query:(params.get('q')||'').slice(0,200),anchor:legacy?'':hash};
}
const aboutIdentity='I’m Christopher Clark, a longtime Pasadena resident and registered nurse with a background in urgent care, emergency care, and pediatric and adult trauma.';
const aboutIntro='I research and maintain this independent guide to Pasadena’s effort to develop a permanent suicide prevention barrier for the Colorado Street Bridge. I run and fund the site myself and don’t represent the City or an organization involved in the project. I built it to help readers follow the decisions, alternatives, and schedule, and check the supporting records for themselves. The website brings together the paper, City reports, meeting minutes, presentations, and recordings.';
function aboutView() {
  return `<div class="section-head"><div><h2>About this guide</h2></div></div>
    <div class="info-copy">
      <p>${aboutIdentity}</p>
      <p>I have followed and researched the project since 2021. I wanted to understand why it was taking so long, so I began reading public comments, watching presentations, and going back through earlier meetings. As I continued following the project, I grew frustrated hearing the same questions come up repeatedly, sometimes from people who had participated in the earlier discussions. I wanted to understand what had already been considered, what remained unresolved, and how the decisions fit together.</p>
      <p>${aboutIntro}</p>
      <h2 id="sources" tabindex="-1">Sources and checks</h2>
      <p>I include information that supports my conclusions and information that challenges them. Each entry links to its sources and explains where the wording came from. Notes say when I checked the words against a recording and point out anything missing or unclear. Recording times help you find the discussion but may not be exact.</p>
      <h2 id="corrections" class="scroll-focus" tabindex="-1">Questions and corrections</h2>
      <p>Email <a href="mailto:contact@coloradostreetbridgeproject.com">contact@coloradostreetbridgeproject.com</a>.</p>
    </div>`;
}
function forecastComparison(){return `<section aria-labelledby="forecast-heading"><h2 id="forecast-heading">Planned dates and what happened next</h2><div class="forecast-table" role="region" aria-label="Schedule comparison" tabindex="0"><table role="table" aria-labelledby="forecast-heading"><thead role="rowgroup"><tr role="row"><th role="columnheader" scope="col">What was planned</th><th role="columnheader" scope="col">What happened next</th></tr></thead><tbody role="rowgroup">
<tr><th scope="row">In May 2019, Public Works expected to ask the City Council to approve the barrier concept in December 2019. Construction could begin in August 2020 if the City approved additional funding.</th><td>Mockups reached the committee in August 2021, but no permanent design was selected. ${link('May 2019 report · p. 4',urls.r2019+'#page=4')} ${link('August 2021 report',urls.r2021)}</td></tr>
<tr><th scope="row">In September 2022, staff expected to return to the Public Safety Committee in September 2023. In February 2023, staff expected to return by the end of 2023.</th><td>New designs were presented on November 15, 2023, after the original target but within the revised schedule. ${link('September 2022 report · p. 3',urls.r2022+'#page=3')} ${link('February 2023 newsletter · p. 2',urls.rfp)} ${link('November 2023 presentation',urls.p2023)}</td></tr>
<tr><th scope="row">The fiscal year 2026 year-end report listed June 30, 2028 as the target completion date for the design-phase project.</th><td>The fiscal year 2027 first-quarter report listed the phase as “Planning” and gave December 31, 2027, as the target for the same project. Presentation dates and the design and construction schedule remained open. Construction funding remained unidentified. ${link('Year-end project row · PDF p. 184',urls.q426)} ${link('First-quarter project row · PDF p. 77',urls.q127)}</td></tr>
</tbody></table></div><p><a href="${esc(siteBase)}paper/forecasts/">Compare the project forecasts</a></p></section>`.replaceAll('<tr><th scope="row">','<tr role="row"><th role="rowheader" scope="row"><span class="forecast-cell-label" aria-hidden="true">What was planned</span>').replaceAll('<td>','<td role="cell"><span class="forecast-cell-label" aria-hidden="true">What happened next</span>');}
function viewMarkup({view,arg,filter='all',year='all',order='oldest',query=''}) {
  const topic=Object.hasOwn(topics,arg)?arg:'netting';
  const person=arg==='other'||Object.hasOwn(speakerDirectory,arg)?arg:'all';
  let markup=view==='overview'?overview():view==='timeline'?timelineView():view==='alternatives'?alternatives(Object.hasOwn(topics,arg)?arg:undefined):view==='evidence'?evidence():view==='speakers'?speakerView(person,filter,year):view==='meetings'?meetingsView(year,order):view==='news'?newsView(year,order):view==='about'?aboutView():searchView(query);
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
  document.querySelector('.intro').hidden=view!=='overview';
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
  if(view==='timeline'&&arg==='history')target=document.getElementById('bridge-history-heading');
  if(view==='evidence' && evidenceSections.includes(arg))target=document.getElementById(arg);
  if (['timeline','evidence','overview'].includes(view) && /^(?:\d+|\d{4}-\d{2}-\d{2})$/.test(arg||'')) {
    const items=content.querySelectorAll(view==='timeline'?'.timeline-item':'article.feature-card,aside.feature-card');
    target=view==='timeline'?[...items].find(item=>item.dataset.timelineId===arg):view==='evidence'?[...items].find(item=>item.dataset.evidenceId===arg):items[Number(arg)];
    if(target && view==='timeline') {const d=target.querySelector('details');if(d)d.open=true;}
  }
  if(view==='speakers' && detail && speakerEntries(person,filter).some(({remark})=>remark.id===detail)) target=document.getElementById(detail);
  if(view==='meetings'&&(arg==='source-folder'||meetingRecords.some(m=>m.id===arg)))target=document.getElementById(arg);
  if(view==='news'&&newsRecords.some(n=>n.id===arg))target=document.getElementById(arg);
  if(!target && anchor)target=document.getElementById(anchor);
  if(target) {if(target.tagName==='DETAILS')target.open=true;let parent=target.parentElement;while(parent){if(parent.tagName==='DETAILS')parent.open=true;parent=parent.parentElement;}target.tabIndex=-1;target.focus({preventScroll:true});target.scrollIntoView({block:'start'});}
  else if(focus) {content.focus({preventScroll:true});content.scrollIntoView({block:'start'});}
}
let returnQuery='';
function navigate(path,focus=true,keepMenu=false) {
  const previous=readRoute();
  if(previous.view==='search' && path.split(/[/?]/)[0]!=='search')returnQuery=previous.query;
  if(['overview','search'].includes(path.split(/[/?]/)[0]))returnQuery='';
  if(menuOpen&&!keepMenu){closeMenu();focus=true;}
  const next=routeHref(path);
  if((location.pathname||siteBase)+(location.hash||'')!==next)history.pushState(null,'',next);
  render(focus);
}
searchForm.addEventListener('submit',e=>{e.preventDefault();navigate('search?q='+encodeURIComponent(searchInput.value.trim()));});
document.addEventListener('submit',e=>{
  if(e.target.id!=='results-search-form')return;
  e.preventDefault();navigate('search?q='+encodeURIComponent(document.getElementById('results-search-input').value.trim()));
});
document.addEventListener('click',e=>{
  if(e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button>0)return;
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
  navigate('speakers/'+person+(params.toString()?'?'+params:''),false);document.getElementById(id==='other-speaker'?'speaker-person':id).focus();
});
document.querySelector('.view-nav').addEventListener('keydown',e=>{
  if(!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','Home','End'].includes(e.key))return;
  const current=e.target.closest('[data-view]');if(!current)return;e.preventDefault();
  let i=views.indexOf(current.dataset.view);i=e.key==='Home'?0:e.key==='End'?views.length-1:(i+(['ArrowRight','ArrowDown'].includes(e.key)?1:-1)+views.length)%views.length;
  navigate(views[i],true,true);document.getElementById('tab-'+views[i]).focus({preventScroll:true});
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
