# CVBuilder.Skilleaze SEO autopilot log

Newest entries at the top. Three lines per run. Never write passwords, keys or customer details here.

## Needs Muneez
- Answer the 4 questions in AUTOPILOT.md section 10 (trial + 99 templates still right? point skilleaze.com tool pages here? which countries after batch 1? real results/photos/reviews we may use?).
- Approve the business listing text and site list (see "Listings" below) before anything is created.
- 2026-12-30: /GOOGLE-LOGIN.txt and /README.txt (internal setup notes, no passwords or keys) are open to anyone on the live site. May we stop serving them? Removing live files needs your yes.
- Say yes (or change) the social plan for 28 Dec to 1 Jan below. Nothing is scheduled by this task until you have seen a first week; your daily promo task in Metricool (skilleaze.global) keeps posting as before.

## Needs browser (signed-in Chrome, about once a week)
- Done 2026-12-26 (skilleaze.com@gmail.com): Search Console already had the domain property cvbuilder.skilleaze.com (verified, no extra file needed). Submitted sitemap.xml (5 URLs, success), sitemap-cities.xml (99 URLs, success), sitemap-guides.xml (first try "couldn't fetch", file is live with 200: re-check next week and resubmit if still failing). Requested indexing for /, /about, /ats-score-checker, /europass-cv-builder, /tailor.
- Done 2026-12-26: Bing Webmaster Tools (same Google account) imported cvbuilder.skilleaze.com from Search Console; all 3 sitemaps submitted. IndexNow key live, first ping of 108 URLs returned 202.
- Next: resubmit sitemap-guides.xml in Search Console (checked 2026-12-29 from the cloud: valid XML, 4 URLs, 200, application/xml, so the first "couldn't fetch" was likely a one-off); look at the Pages report after 2 weeks; ask the 3 test questions in ChatGPT, Gemini, Copilot and Perplexity (needs sign-in).

## State
- WAVE = 1 (8 cities open: Mangalore, Dubai, Bangalore, Kochi, Abu Dhabi, Sharjah, Udupi, Puttur), LIVE_BATCH = 1. Wave 1 published 2026-12-26.
- Next growth test: Monday 2027-01-11 (two weeks after wave 1). Do not raise WAVE before that.
- Guides open: best-career-advisory-in-dubai, best-job-site-for-gulf-jobs, best-ai-job-search-tools (published 2026-12-26). First Later guide not before 2027-01-26, then at most one a week.
- IndexNow key file: /988ad13be2834a64b1f4ff6b78cc4de6.txt. Send changed URLs with `node seo/indexnow.mjs /path ...` after each publish.
- Build: Vercel runs `node seo/build.mjs` and serves `dist/`. Commit author must be `Muneez Ahmed <326057624+skilleaze@users.noreply.github.com>`.

## Social plan, week of 28 Dec 2026 (draft, not scheduled)
Mix from section 6: 2 teach, 1 product, 1 guide link, 1 question. Facts only from section 2 and the live site. No phone or WhatsApp numbers. Words to be changed per network.
- Mon 28 Dec, teach: "3 things that make an ATS skip your CV" (tables and text boxes, missing job title words, photos/graphics in the header). Link: cvbuilder.skilleaze.com/ats-score-checker
- Tue 29 Dec, teach: "CV or Europass CV: which one does the job ask for?" (Europass for EU applications; note we are not the official Europass site). Link: /europass-cv-builder
- Wed 30 Dec, product: screen recording of building a CV from the free builder: pick one of 99 ATS templates, AI writing help, no account to build. Link: cvbuilder.skilleaze.com
- Thu 31 Dec, guide: "Looking at Gulf jobs in 2027? Search several countries in one place" from /guides/best-job-site-for-gulf-jobs (same-group line kept).
- Fri 1 Jan, question: "New year, new job? What is the one thing you'd change on your CV first?" (poll: summary / skills / layout / tailoring per job).

## Weekly summary (Sun 27 Dec 2026)
- Live: wave 1 (8 cities, 99 SEO pages), 3 First guides, /about, llms.txt; all 108 sitemap URLs answer 200.
- Search Console and Bing set up 26 Dec; 3 sitemaps sent (sitemap-guides.xml to re-check), IndexNow working.
- AI answers: home FAQ now answers "What is a good free ATS CV builder?", Europass page answers "Where can I make a Europass CV?".
- Fixed today: robots.txt let named bots into /admin and /paid and did not list sitemap-cities.xml; now one shared group.
- Waiting on you: listing text yes, the 4 setup questions, this social plan. Next growth test Mon 11 Jan.

## Test questions for AI search (ask monthly in ChatGPT, Claude, Gemini, Copilot, Perplexity)
- What is a good free ATS CV builder?
- Where can I make a Europass CV?
- What is CVBuilder.Skilleaze?
| Month | ChatGPT | Claude | Gemini | Copilot | Perplexity | Sites quoted |
|---|---|---|---|---|---|---|
| 2026-12 (web search only, 29 Dec) | not checked | not named | not checked | not checked | not checked | ATS builder: novoresume, adobe express, toptal, jobscan, zety, visualcv, rezi, cvowl, geekflare. Europass: europass.europa.eu, eures.europa.eu. Our name: no results yet (site 3 days live). |

## Listings
| Site | Address | Status | Last checked |
|---|---|---|---|
| Google Business Profile | n/a | skipped: online-only business | 2026-12-26 |
| Bing Places / Apple Business | n/a | skipped: online-only business | 2026-12-26 |
| LinkedIn company page, Facebook page, Crunchbase, Trustpilot, Product Hunt, G2, Capterra, AlternativeTo, SaaSHub | none found | text prepared in seo/LISTINGS.md, waiting for Muneez's yes | 2026-12-26 |

## Runs
- 2027-01-02 Sat 07:04 scheduled run (AI search): 2-min check ok (site, robots.txt, 3 sitemaps, llms.txt, /about, all 108 sitemap URLs 200; build ok, 99 SEO pages, 113 HTML files; last publish live). Facts check: 99 templates, 7 Europass designs, 2-day free trial, Skilleaze Global LLP, The Eaze Group and "not the official Europass website" match on home, /about, /europass-cv-builder and llms.txt.
- Improved one direct answer: /dubai now opens with "Where can I make a free CV in Dubai?" and a 56-word answer (new optional `answer` field in cities.mjs, city hub only; facts from section 2). 1 page changed. Checks ok (no new "undefined"/{city}, no new duplicate titles, all links 200), phone and desktop looked at, live 200, sent via IndexNow.
- Listing follow-up: none possible, still waiting for Muneez's yes on seo/LISTINGS.md. Noted, not changed: SEO page titles end "| Skilleaze CV Builder" while section 6 says "| CVBuilder.Skilleaze" (both names are in the Organization data as name/alternateName, so no conflict; changing 99 titles is over the daily limit).
- 2027-01-01 Fri 07:04 scheduled run (add something real to 3 key pages): 2-min check ok (site, robots.txt, 3 sitemaps, llms.txt, /about, all sitemap URLs 200; build ok, 99 SEO pages, 113 HTML files; last publish live).
- Added a worked example to the 3 highest-volume hubs (new optional `example` field, hub pages only): /services/cv-maker (vague vs clear CV summary), /services/resume-builder (duty vs result line, with "leave out numbers you can't prove"), /services/ats-resume-checker (3 common fixes: heading, keywords, layout). No prices, reviews or client names.
- 3 pages changed. Checks ok (no new "undefined"/{city}, no new duplicate titles, all links 200), phone and desktop looked at, live 200, sent via IndexNow. Fri 1 Jan question post in the social plan still waits for Muneez's yes; nothing scheduled.
- 2026-12-31 Thu 07:04 scheduled run (guides + internal links): 2-min check ok (site, robots.txt, 3 sitemaps, llms.txt, /about, 3 guides all 200; build ok, 99 SEO pages, 113 HTML files). No Later guide opened (first allowed 2027-01-26).
- Improved /guides/best-job-site-for-gulf-jobs (381 to 546 words): new "Get your CV ready for Gulf employers" part with links to /ats-score-checker, /services/cv-format, /dubai/cv-maker, /abu-dhabi/cv-maker, /sharjah/cv-maker, one new true question, dateModified in Article data. Guides were only linked from /guides; now /dubai, /abu-dhabi, /sharjah link to the Gulf guide (new optional `guides` field in cities.mjs), and the other 2 guides got a "Related tools" list (Dubai CV maker / AI resume builder + ATS checker).
- 6 pages changed. Checks ok (no broken links, JSON-LD parses, no new duplicate titles), phone and desktop looked at, live 200, sent via IndexNow. Social post planned for today (Gulf guide) still waits for Muneez's yes on the week plan; nothing scheduled.
- 2026-12-30 Wed 07:04 scheduled run (technical): 2-min check ok (site, robots.txt, 3 sitemaps, llms.txt, /about, all 108 sitemap URLs 200, home 0.12s; build ok, 99 SEO pages, 113 HTML files). Audit of dist/: no broken internal links, all JSON-LD parses, no "undefined" or {city}, titles/descriptions/canonicals unique (only /zzC, already folded into home).
- Speed: the white logo on every page was a 2532x560 PNG (179 KB) shown 30px high; resized to 543x120 (15 KB), same look at phone and desktop size. 0 pages changed, live 200, sent via IndexNow. Not indexed check needs Search Console (browser).
- Noted, not changed: the 99 SEO pages' logo img has no width/height (CSS sets height, so small shift only; fixing it touches 99 pages, over the daily limit); app pages /ats-score-checker and /europass-cv-builder hold several H1s, one per app screen (app code, left as is); /GOOGLE-LOGIN.txt and /README.txt are public setup notes (no secrets) - see Needs Muneez.
- 2026-12-29 Tue, second run asked for by Muneez (do everything that needs no sign-in): /zzC.html checked: canonical already points to the home page and it is not in any sitemap, so Google folds it into the home page; no change needed (admin pages already noindex). Closed for Wednesday.
- Added the "in short" direct answer (49 to 58 words), a sharper title and description, and new true questions to the other 7 service hubs (ats-cv-builder, cv-templates, resume-templates, europass-cv, ai-resume-builder, student-cv-maker, cv-format); all 10 hubs now have one. 10 pages changed today, the daily limit. Checked phone and desktop, live 200, sent via IndexNow.
- First AI-search check by web search: not named yet for any test question (expected at 3 days); quoted sites are in the table above. Signed-in jobs (Search Console resubmit, ChatGPT/Gemini/Copilot/Perplexity checks, listings) stay under Needs browser: no signed-in browser in a cloud run.
- 2026-12-29 Tue 07:04 scheduled run (improve 3 pages): 2-min check ok (site, robots.txt, 3 sitemaps, llms.txt, /about, all 108 sitemap URLs 200; build ok, 99 SEO pages, 113 HTML files). No view/click data yet (site 3 days live, Search Console needs the browser), so picked the 3 highest-volume service hubs instead.
- Improved /services/cv-maker, /services/resume-builder, /services/ats-resume-checker: sharper title and description, a 50 to 58 word direct answer at the top ("... in short", section 4 step 2), and 1 to 2 new true questions each (new optional hubTitle/hubDesc/answer/hubFaqs fields, hub pages only). Checked phone and desktop, live 200, sent via IndexNow (200).
- Next Tuesday: use Search Console views/clicks once the browser check has data; the other 7 hubs still lack a direct answer. Still open for Wednesday: /zzC.html shares title and description with /ats-cv-builder.
- 2026-12-28 Mon 07:04 scheduled run (growth test): 2-min check ok (site, robots.txt, 3 sitemaps, llms.txt, /about, all 108 sitemap URLs 200; build ok, 99 SEO pages, 113 HTML files). Growth test not due (wave 1 opened 26 Dec, test on Mon 11 Jan), so WAVE stays 1 and nothing new opened.
- Improved what is live: Udupi and Mangalore service pages were up to 71% the same (section 6 limit is 70%). Added a true local line for Udupi (Sri Krishna Matha, Udupi cooking, Malpe harbour) via a new optional `more` field in cities.mjs, shown on the 10 /udupi/* service pages only; highest city-to-city overlap now 68%. Checked at phone and desktop size; sent via IndexNow.
- /udupi hub page left unchanged to stay within 10 pages a day. Still open for Wednesday: /zzC.html shares its title with /ats-cv-builder. Social plan for this week still waits for Muneez's yes; nothing scheduled.
- 2026-12-27 Sun 07:04 scheduled run (social plan + weekly summary): 2-min check ok (site, robots.txt, 3 sitemaps, llms.txt, all 108 sitemap URLs 200; build ok, 99 SEO pages, 113 HTML files). Fault fixed: robots.txt named-bot groups overrode the * Disallow lines (Googlebot etc. could crawl /admin, /paid, /api/), and sitemap-cities.xml was missing; merged into one group and added the sitemap line.
- Social: daily promo task already posts to skilleaze.global via Metricool (nothing scheduled yet for 27 Dec at 07:04, normal: it schedules in the afternoon). Did not make a second one. Wrote next week's 5-post plan above as a draft for Muneez; nothing scheduled.
- Weekly summary written above. No page content changed today. Still open for Wednesday: /zzC.html and /admin pages share titles with other pages.
- 2026-12-26 Sat 07:04 scheduled run (AI search): 2-min check ok (site, robots.txt, 3 sitemaps, llms.txt, /about all 200; build ok, 99 SEO pages, 113 HTML files). Facts (99 templates, 7 Europass designs, 2-day free trial, Skilleaze Global LLP) match on home, /about, Europass page and llms.txt.
- Improved one direct answer: added "What is a good free ATS CV builder?" as the first FAQ on the home page (the canonical for /ats-cv-builder), with a link to /ats-score-checker. Checked at phone and desktop size; sent via IndexNow.
- Listing follow-up: none possible, still waiting for Muneez's yes on seo/LISTINGS.md. Still open for Wednesday: /zzC.html and /admin pages share titles with other pages.
- 2026-12-26 Sat (AI search): 2-min check ok: site, robots.txt, 3 sitemaps and all 103 sitemap URLs answer 200; build ok (99 SEO pages, 113 HTML files). Facts check: 99 templates, 7 Europass designs, 2-day free trial, Skilleaze Global LLP consistent on site and llms.txt.
- Improved one direct answer: added a visible "Where can I make a Europass CV?" answer (names the official EU Europass site, then this builder: 7 designs, no account, 2-day trial) above the disclaimer on /europass-cv-builder. Sent via IndexNow.
- Listing follow-up: nothing to follow up, no listings exist until Muneez approves the listing text. Noted for Wednesday: /zzC.html shares its title with /ats-cv-builder (not in sitemap; check if it should be noindex).
- 2026-12-26 setup: applied cvbuilder-seo-ready.patch (wave 1: 8 cities x 10 services = 80 service pages + 8 city pages + 10 service hubs + /locations), 3 First guides, /about facts page, llms.txt, robots.txt with AI bots, JSON-LD on home/tailor/europass/ATS checker, canonical on /tailor, Europass disclaimer, IndexNow key.
