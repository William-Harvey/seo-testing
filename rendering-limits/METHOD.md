# The limits of Googlebot's rendering engine, beyond JavaScript file count: study method

*SEO Research · William Harvey · written 1 December 2026, before the first run. Changes will be dated here.*

> **Amendment, 1 December 2026, 16:57 UTC (before any test was run):** after an external methodology review, the runs described below are on hold. They will be replaced by a versioned protocol (1.0) with: matched controls per family; a clean measurement track without telemetry beacons and a separate diagnostic track; separate execution-start and content-insertion markers; independent Chromium validation of every variant before Google sees it; separate URL and marker sets for live inspection, requested indexing and natural discovery; balanced (not prioritised) indexing requests; a pre-defined failure taxonomy, outcome measures and sample sizes; and link-discovery tests. The 56 v1 pages remain online but are not part of the study's dataset.

## Question

Under what conditions does Google stop discovering JavaScript-generated content, even on pages with relatively few
JavaScript files? Earlier work tested file count (Google's testing tools stop at about 249 files; Googlebot skipped some
files at random on every page tested). This study holds the file count at 30 and varies how the files are delivered.

## Test pages

`https://www.seoresearch.uk/rendering-limits/<run>/<variant>/` - 56 variants per run, all built from one template.

| Family | Variants | What changes |
|---|---|---|
| Control | `control` | 30 fast 1 KB scripts. Repeated every eighth test to measure drift |
| Slow file | `slow-{1,3,5,10,15,30,60}s-mid`, `slow-10s-first`, `slow-10s-last` | One of 30 scripts responds late; its position |
| Dependency waterfalls | `wf-{par,c5x6,c1x30}-{0,250,1000}ms` | 30 parallel files vs five chains of six vs one chain of 30 (each file loads the next), with 0, 250 or 1,000 ms per response. Same files, sizes and count |
| CPU pressure | `cpu-{0,100,500,1000,3000,5000,10000}ms` | Same transfer, more computation (calibrated on a laptop; Google's real time is recorded) |
| Delayed insertion | `delay-timers`, `delay-timers-chained` | Script runs at once; content inserted at 0-60 s |
| Render-blocking CSS | `css-slow-{classic,defer,async,module}`, `css-fast-classic` | A 200 KB stylesheet that takes 5 s, then 30 scripts of each loading type |
| Slow API | `api-{0,1,3,5,10,30}s` | The content's API responds late |
| Hydration | `hyd-{control,add,remove,replace,mismatch,delay}` | Server HTML that the client bundle adds to, removes, replaces, re-renders, or replaces after 3 s |
| Unfinished requests | `pend-{img,api,css,js}` | One request takes 90 s while 30 scripts load normally |
| Total weight | `weight-{1,10,50,100,250,500,1000}kb` | 30 scripts of increasing size (30 KB to 30 MB, random padding) |

Each run (`v1`, `v2`, `v3`) uses new URLs for every page and resource, so cached copies can't carry results over.

## Evidence on every page

1. A made-up word in the static HTML (the document was processed).
2. A unique made-up word from each script or response (that piece of code ran). Words are sent as character codes, so
   they never appear as text in any file.
3. Timestamps for every insertion, using two clocks. Headless Chrome's virtual time made a 1-second API call look like
   0.6 s in our own check, so real durations come from the server logs, not the page clock.
4. A completion word, added only when every expected task has finished.
5. All of this as JSON in `<pre id="rl-evidence">`, readable from Search Console's rendered HTML.
6. Server logs: every page request; every resource request's start and finish; fetch beacons at load, 10 s, 30 s and 65 s
   reporting how many tasks had finished. Every Google IP is checked against Google's published ranges.

## Procedure

- **Live rendering:** Search Console "Test live URL" for every variant, in a randomised order, at least 5 minutes apart on
  the same host (a host-level slowdown was seen when tests ran back to back). Each test saves the result screenshot,
  the rendered-page screenshot and the extracted evidence.
- **Indexing pipeline:** Request indexing for as many variants as the daily quota allows, in priority order; then the
  indexed copy ("View crawled page") and `site:` searches for three words per page. Live testing and indexing are
  reported separately.
- **Repeats:** three runs (v1-v3) on different days.

## What would count as a finding

- A family where content goes missing while the control, on the same day, renders fully.
- In particular: two pages with identical content, file count and file sizes that render differently because of their
  architecture (the waterfall family).
- A threshold (for example a delay, CPU time or weight) above which content stops appearing, consistent across runs.

## Expected results (hypotheses, stated before the runs)

- Waterfalls: chains will lose content sooner than parallel loading as per-file delay rises.
- Delayed insertion, slow file and slow API: Google may wait for network activity to settle; virtual time may make timers
  fire early, so timer-based content may appear while network-delayed content past some limit does not.
- CPU: moderate work should be fine; very long tasks may cut the render short.
- Hydration: the indexed copy should reflect the client's final DOM (removed text gone, replaced text new).
- Unfinished requests: a 90-second request may delay or cut the snapshot.
- Weight: Google documents a size limit per fetched file (checked and quoted in the report); whether a total limit exists is open. Our largest file is 1 MB, below any documented per-file limit.
- Any of these may show nothing: a clean null result is also reported.

## Limitations

Live tests and the indexing pipeline can behave differently. Request-indexing quota limits how many pages reach the
index per day. Results are dated; Google changes its renderer. Small samples per variant (three runs).
