# CVBuilder.Skilleaze SEO autopilot log

Newest entries at the top. Three lines per run. Never write passwords, keys or customer details here.

## Needs Muneez
- Answer the 4 questions in AUTOPILOT.md section 10 (trial + 99 templates still right? point skilleaze.com tool pages here? which countries after batch 1? real results/photos/reviews we may use?).
- Approve the business listing text and site list (see "Listings" below) before anything is created.

## Needs browser (signed-in Chrome, about once a week)
- Done 2026-12-26 (skilleaze.com@gmail.com): Search Console already had the domain property cvbuilder.skilleaze.com (verified, no extra file needed). Submitted sitemap.xml (5 URLs, success), sitemap-cities.xml (99 URLs, success), sitemap-guides.xml (first try "couldn't fetch", file is live with 200: re-check next week and resubmit if still failing). Requested indexing for /, /about, /ats-score-checker, /europass-cv-builder, /tailor.
- Done 2026-12-26: Bing Webmaster Tools (same Google account) imported cvbuilder.skilleaze.com from Search Console; all 3 sitemaps submitted. IndexNow key live, first ping of 108 URLs returned 202.
- Next: re-check sitemap-guides.xml in Search Console; look at Pages report after 2 weeks.

## State
- WAVE = 1 (8 cities open: Mangalore, Dubai, Bangalore, Kochi, Abu Dhabi, Sharjah, Udupi, Puttur), LIVE_BATCH = 1. Wave 1 published 2026-12-26.
- Next growth test: Monday 2027-01-11 (two weeks after wave 1). Do not raise WAVE before that.
- Guides open: best-career-advisory-in-dubai, best-job-site-for-gulf-jobs, best-ai-job-search-tools (published 2026-12-26). First Later guide not before 2027-01-26, then at most one a week.
- IndexNow key file: /988ad13be2834a64b1f4ff6b78cc4de6.txt. Send changed URLs with `node seo/indexnow.mjs /path ...` after each publish.
- Build: Vercel runs `node seo/build.mjs` and serves `dist/`. Commit author must be `Muneez Ahmed <326057624+skilleaze@users.noreply.github.com>`.

## Test questions for AI search (ask monthly in ChatGPT, Claude, Gemini, Copilot, Perplexity)
- What is a good free ATS CV builder?
- Where can I make a Europass CV?
- What is CVBuilder.Skilleaze?
| Month | ChatGPT | Claude | Gemini | Copilot | Perplexity | Sites quoted |
|---|---|---|---|---|---|---|

## Listings
| Site | Address | Status | Last checked |
|---|---|---|---|
| Google Business Profile | n/a | skipped: online-only business | 2026-12-26 |
| Bing Places / Apple Business | n/a | skipped: online-only business | 2026-12-26 |
| LinkedIn company page, Facebook page, Crunchbase, Trustpilot, Product Hunt, G2, Capterra, AlternativeTo, SaaSHub | none found | text prepared in seo/LISTINGS.md, waiting for Muneez's yes | 2026-12-26 |

## Runs
- 2026-12-26 Sat 07:04 scheduled run (AI search): 2-min check ok (site, robots.txt, 3 sitemaps, llms.txt, /about all 200; build ok, 99 SEO pages, 113 HTML files). Facts (99 templates, 7 Europass designs, 2-day free trial, Skilleaze Global LLP) match on home, /about, Europass page and llms.txt.
- Improved one direct answer: added "What is a good free ATS CV builder?" as the first FAQ on the home page (the canonical for /ats-cv-builder), with a link to /ats-score-checker. Checked at phone and desktop size; sent via IndexNow.
- Listing follow-up: none possible, still waiting for Muneez's yes on seo/LISTINGS.md. Still open for Wednesday: /zzC.html and /admin pages share titles with other pages.
- 2026-12-26 Sat (AI search): 2-min check ok: site, robots.txt, 3 sitemaps and all 103 sitemap URLs answer 200; build ok (99 SEO pages, 113 HTML files). Facts check: 99 templates, 7 Europass designs, 2-day free trial, Skilleaze Global LLP consistent on site and llms.txt.
- Improved one direct answer: added a visible "Where can I make a Europass CV?" answer (names the official EU Europass site, then this builder: 7 designs, no account, 2-day trial) above the disclaimer on /europass-cv-builder. Sent via IndexNow.
- Listing follow-up: nothing to follow up, no listings exist until Muneez approves the listing text. Noted for Wednesday: /zzC.html shares its title with /ats-cv-builder (not in sitemap; check if it should be noindex).
- 2026-12-26 setup: applied cvbuilder-seo-ready.patch (wave 1: 8 cities x 10 services = 80 service pages + 8 city pages + 10 service hubs + /locations), 3 First guides, /about facts page, llms.txt, robots.txt with AI bots, JSON-LD on home/tailor/europass/ATS checker, canonical on /tailor, Europass disclaimer, IndexNow key.
