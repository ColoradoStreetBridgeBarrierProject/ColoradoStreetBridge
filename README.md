# ColoradoStreetBridge

Independent searchable guide to Pasadena’s Colorado Street Bridge suicide prevention project since 2017, featuring a project timeline, speaker quotations, and timestamps, meeting recordings, City documents, and news coverage.

## Explore the guide

The website is titled **Colorado Street Bridge Project Guide**. It is an independent research guide, not an official City website.

- Project highlights and a decision timeline
- Alternatives, four attributed City illustrations, earlier research, responses, and evidence limits
- 76 selected entries for 24 speakers, with an all-speaker selector, topic/year filters, and quotations distinguished from summaries
- 38 dated meeting and related records with links to recordings and corresponding documents
- 28 news, commentary, and organizational-letter links, plus the preserved City-records collection
- Search across the guide and its 51 numbered source notes
- Eight credited figures, including ten images and three enlarged views of the 2021 models

## Reading the guide

The Overview explains why Pasadena put up temporary fencing, what the City decided and what remains open. The footer has the Sources link, corrections contact, dedication and crisis support. Older links to `/about/` still work. The timeline starts with early safety measures from the 1930s through 1993. The project entries begin in 2017 and link recurring proposals to the people who raised them. Alternatives studied follows each proposal across meetings. Evidence & limits covers the local counts and prevention research. Surveys, Budget and Bridge history each have their own page. Who said what compares five recurring questions.

Sources provides numbered references, links to the passages they support and image credits. Readers can open the guide and source notes without JavaScript. Search, filtering and automatic forwarding of old bookmarks require JavaScript. Older pages under `/paper/` contain only a link and a redirect. Keep those paths out of the sitemap. The original image URLs under `assets/paper/` stay available for older links.

## Maintaining the site

Edit `index.template.html`, `app.js`, `styles.css`, `search.js` and the data files for the relevant sections. The build produces the same initial HTML and interactive views. The static site works at the custom domain and under a GitHub Pages project path. Commit the generated pages and assets alongside their sources.

The five subject files in `guide/` assign each active passage to one location. Keep the existing anchors and IDs stable. `guide/records.json` holds the reference associations, source notes, credits and image descriptions. `guide/labels.json` supplies the source headings in order. `scripts/guide-data.cjs` validates the assignments and generates the data and old link destinations. Do not edit `guide/data.js`, `guide/legacy.js` or `assets/guide.js` directly.

The original 13 sections contained 213 indexed passages, including headings and table cells. Several passages now share a paragraph. Repeated references in a paragraph use one visible link. Six retired passages forward to the local counts or the September 2018 timeline entry. Their eleven reference links open the source notes. The build and tests check all 265 original references and preserve both chapter and continuous-reading links. Keep private working files and archives outside the published directory.

## Research scope

The comprehensive research baseline is September 1, 2026, with specific later checks and additions identified in the guide. Each speaker entry describes its quotation or summary provenance and the limits of its timestamp. A listed document is not a claim that it was read in full, and a selected exchange is not a complete record of a speaker’s contributions.

Links open original City records, recordings, publishers, or preserved PDFs hosted on this website. Some sources may require a subscription or become unavailable. Linked and reproduced material retains its original attribution. This repository does not grant a blanket reuse license for third-party material.

## Hosting and checks

GitHub Pages serves the committed files from the repository root. Keep `CNAME` and `.nojekyll` in place. Every HTML document receives a Content Security Policy and a no-referrer policy. Server response headers and account protections depend on the host and domain settings.

Rebuild after editing and run the checks below with Node.js. The suite needs no external packages.

```sh
node scripts/build.cjs
node tests/security.test.cjs
node tests/paper.test.cjs
node tests/print.test.cjs
node tests/site.test.cjs
node tests/site.test.cjs --bundle
node tests/site.test.cjs --no-resize-observer
node tests/site.test.cjs --bundle --no-resize-observer
node tests/pages.test.cjs
node tests/reading.test.cjs
node tests/milestones.test.cjs
node tests/milestones.test.cjs --bundle
node tests/reading-paths.test.cjs
node tests/reading-paths.test.cjs --bundle
```

Test keyboard navigation, both themes, enlarged text and printing. Check a citation in both directions, a saved chapter link and a search result. Turn JavaScript off and check the static pages, fallback links and source notes. Physical devices and screen readers require separate checks.

The optional browser check in `tests/review/guide_navigation.py` uses Python Playwright with Chromium. Run it after building. Use `ENGINE=webkit` for WebKit or set `BROWSER_PATH` to a local browser executable. It serves the current checkout in memory and checks keyboard access, deep links, date groups, filters, search and history at two widths.
