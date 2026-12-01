# Beyond JavaScript file count: an experimental investigation into the reliability and constraints of Google's Web Rendering Service

**Protocol version 1.0.0** · SEO Research · William Harvey · frozen 1 December 2026, before any data collection.
Amendments are dated in the change log at the end. Exploratory findings will be labelled as exploratory.

## 1. Questions

**Primary.** Under controlled conditions, which characteristics of JavaScript delivery, execution, dependency
architecture and content insertion affect the completeness, consistency and reliability of Google's rendered HTML?

**Secondary.** Do those rendering differences carry through to content retrieval and internal-link discovery in
Google Search?

We are not trying to prove that a rendering limit exists. A clean null result for any family will be reported.

## 2. What is already known, and what is open

| Area | Current understanding | Open question here |
|---|---|---|
| File count | Google's testing tools stop at about 249 resources; Googlebot skipped files at random on every page in our earlier tests | Reliability at 30 files |
| Per-file size | Google documents a per-file fetch limit (to be quoted from Google's documentation in the report) | Total weight across files |
| Rendering time | Rendering uses a virtual clock that may pause during network requests (independent experiment, to be verified and cited) | Behaviour under sustained network and CPU pressure |
| Resource selection | Google says its renderer may skip resources it judges unnecessary; our image beacons were never requested by indexing renders | Which conditions lead to omissions |
| Caching | Google caches resources aggressively | Out of scope for 1.0 (all resources cold, unique URLs) |
| Architecture | No documented safe dependency depth or CPU budget | Parallel vs sequential delivery; continuous vs split work |

Claims attributed to third parties are checked against the original source before publication.

## 3. Phases

1. **Calibration and validation.** Prove the system works before Google sees any page (sections 7 and 8).
2. **Isolated-variable experiments.** One factor at a time, each with a matched control (section 5).
3. **Confirmation and interaction.** Repeat effects that pass screening; test registered interactions.
4. **Real-world validation.** React CSR/SSR, Next.js (including streaming) and a headless-CMS-style page.

## 4. Test system

- Pages: `https://www.seoresearch.uk/rl/<segment>/<variant>/` (natural-discovery cohort on `www.seoresearch2.uk`).
  Segment = cohort + replicate + track, for example `L03c`. Pages are generated on request from versioned code
  (`api/_rl/core.js`); content is identical on every request for a given segment and variant.
- Resources: `/rl/r/<segment>/<variant>/<id>.<js|css|json|gif>?…` with server-side delay, streamed bodies,
  deterministic padding, chaining, CPU workloads and deliberate failures. Responses are `Cache-Control: no-store`.
  Delays use non-blocking timers on serverless functions (one request never blocks another); every request's start,
  finish, status, bytes and server duration are logged.
- **Tracks.** *Clean* (`c`, primary): DOM markers, server logs and rendered HTML only; no telemetry requests, timers
  or observers. *Diagnostic* (`d`): adds event timings (two browser clocks), JavaScript errors, long tasks, fetch
  beacons at load/10/30/65 s, per-render navigation IDs and server timestamps in API responses. Whether
  instrumentation changes results is tested by comparing the tracks.
- **Markers.** Each script records separate, non-searchable *execution markers* (`data-rl-x`: start, request sent,
  response received, workload checksum, end) and *content markers* (`data-rl-c`) that contain both a unique
  natural-language sentence and a unique invented word. A *completion marker* appears only when every intended
  insertion has happened. Diagnostic evidence uses marker IDs, never the searchable text.
- **Leakage control.** Searchable text is derived from a private secret and is sent by scripts only as character
  codes. Automated checks confirm that no searchable marker appears as plain text in any raw HTML, script, API
  response or URL unless it is meant to be static HTML. The marker manifest stays private until indexing and
  retrieval observation ends.
- **Page distinctiveness.** Every page has its own title and three static paragraphs that are assigned independently
  of the treatment, plus a self-referencing canonical, HTTP 200 and the same robots directives.

## 5. Variants (140 per segment)

| Family | Variants | Matched control |
|---|---|---|
| G: global references | static HTML; inline script; one external file; 30 external files; known-missing (3 scripts run but insert nothing); known-failure (3 files return HTTP 500); hidden (display:none, visibility:hidden) | as listed |
| W: dependency architecture | depth 1, 2, 3, 6, 10, 15, 30 (30/depth chains, each file discovers the next) × per-response delay 0, 250, 1,000 ms; ordered execution with parallel discovery (async=false) × same delays | same depth at 0 ms; depth 1 |
| S: slow resource | classic first/middle/last, async, deferred, module dependency, non-critical (no content) × 0, 5, 15 s; slow body streaming (5, 15 s) | same position at 0 s |
| L: lifecycle and completion | idle; one timer (0, 10 s); timers at 0–60 s; chained timers; pending promise; pending fetch (0, 90 s); repeated fetches; repeated short CPU tasks; repeated DOM mutation; pending stylesheet, script, image (0, 90 s); unrelated background requests | 0 s versions |
| A: API delivery | content from one API at 0, 1, 3, 5, 10, 30 s; unrelated API (no DOM effect) at 0, 10, 30 s | 0 s |
| C: computation | arithmetic, JSON parsing, DOM construction, sorting × about 1 s and 5 s (laptop-calibrated, fixed operation counts with checksums) × continuous or 50 real tasks | about 10 ms of the same work |
| B: render-blocking CSS | 200 KB stylesheet at 0 or 5 s before 30 classic/defer/async/module scripts | 0 s |
| T: weight | 30 files of 10/100/500 KB × random comment (bytes on the wire), repetitive comment (compresses away), code parsed but not run, code run | 30 × 1 KB |
| H: hydration (plain JavaScript) | SSR no change; CSR; add; remove; replace; delayed replace; mismatch recovery; bundle failure; partial; suspense placeholder; streamed SSR; failed data request with fallback | SSR no change |
| K: link discovery | three links in static HTML, hidden static HTML, inserted at once, at the end of a 30-file chain at 1 s, after a 10 s API, after a 30 s timer; three negative-control destinations never linked | static links |

The full definition (descriptions, expected final state, maximum wait) is in `api/_rl/core.js`.

## 6. Cohorts

Each cohort uses its own segments, so URLs, resources and markers never overlap.

| Cohort | How Google sees it | Segments |
|---|---|---|
| L: live inspection | Search Console "Test live URL" (Google-InspectionTool) | L01–L40 for experiments, L41–L60 for calibration |
| I: requested indexing | Search Console "Request indexing"; never live-tested | I01… |
| N: natural discovery | Linked from a hub page on www.seoresearch2.uk and listed in its sitemap; never inspected or requested | N01 |

Crawler identity is verified for every request (user agent plus Google's published IP ranges, falling back to
reverse DNS). Inspection-tool requests are never counted as ordinary Googlebot.

## 7. Local validation (before Google sees any page)

Every variant, on both tracks, is loaded locally by Puppeteer in standard Chromium, Chromium with 4× CPU throttling,
and Chromium with virtual time (a comparison environment, not a replica of Google's renderer). For each run we record
initial and final HTML, marker insertion order, network waterfall, JavaScript errors, long tasks, real elapsed time
and expected-versus-actual state. A variant may be used only if it reaches its expected final state in standard
Chromium, its deliberate failures are detected, and no searchable marker leaks. Results are stored with the data.

## 8. Calibration (live inspection)

- Ten sessions of the 30-file reference (`g-30`), clean track, on separate calibration segments, to measure
  baseline variability.
- Spacing check: control pairs at 1, 5 and 15 minutes after a heavy page (`w-d30-1000`), to set the minimum gap
  between tests on one host. Until then the gap is 5 minutes.
- The known-missing, known-failure and hidden controls must be classified correctly from Search Console output.

## 9. Procedure and randomisation

- Tests run in randomised blocks. A block holds the matched variants of one family plus its controls plus the
  global `g-30` reference; block order and order within blocks come from a recorded seed (`schedule.py`).
  Families are interleaved across days and times; fast variants are not always tested before slow ones.
- Live inspection: one test at a time, spaced as set in calibration, 09:00–23:00 UK. For each test we save the
  result screenshot, the rendered-page screenshot, the extracted rendered-HTML markers, the "page resources" count
  and the time.
- Requested indexing: variants for the I cohort are chosen by stratified random sampling (equal numbers per family,
  controls included) and requested up to the daily quota in random order.

## 10. Sample sizes and stopping rules

| Stage | Independent sessions per variant | Purpose |
|---|---|---|
| Calibration | 10 (control) | baseline variability |
| Screening | 3 (clean track) + 1 (diagnostic) | find candidate effects |
| Confirmation | 10–20 | repeatability |
| Key findings | 30+ | estimate failure probability |

The unit of analysis is the rendering session, not the 30 scripts inside it. A variant goes forward to confirmation
if, in screening, its completeness is at least 10 percentage points below its matched control in the same blocks,
or any session has a failure while the matched control in the same block is complete. Screening ends after three
sessions per variant; confirmation ends at 20 sessions unless a registered key-finding criterion applies.

## 11. Outcome measures (defined in advance)

1. Content completeness: share of expected content markers present in the rendered HTML.
2. Full completion: whether every expected content marker (and the completion marker) is present.
3. Critical marker missing: whether the variant's treated content is missing (for example the slow file's item,
   the API's items, the client-side replacement, the links).

Execution and content are reported separately, so "script ran but content never inserted" is distinguishable from
"script never ran". Server logs show *server-side response completion*, not confirmed browser receipt.

## 12. Failure classification

Codes can coexist. A missing marker is not given a cause unless the evidence supports one.

| Code | Classification |
|---|---|
| F01 | Initial HTML unavailable |
| F02 | Expected resource not observed in server logs |
| F03 | Server response incomplete |
| F04 | Resource returned an HTTP error (deliberate failures are expected, not failures) |
| F05 | Execution-start marker not observed |
| F06 | JavaScript execution error observed (diagnostic track) |
| F07 | Expected DOM insertion missing |
| F08 | Incorrect DOM content or state |
| F09 | Partial rendered output |
| F10 | No usable rendering result |
| F11 | Expected internal link missing |
| F12 | URL not indexed by the observation deadline |
| F13 | Searchable marker not retrieved |
| F14 | Invalid experiment or instrumentation failure (excluded) |
| F15 | Failure mechanism undetermined |

**Exclusions (F14):** the page did not return 200; a server error or timeout we did not intend; logs missing for
the session's window; the Search Console test itself failed or was interrupted; a test started less than the minimum
gap after the previous one on the same host. Excluded sessions are listed, not deleted.

## 13. Analysis

Session-level results are published in full. Per variant we report the count, median and range of completeness,
the proportion of fully complete sessions with a Wilson 95% interval, and matched differences against the control in
the same blocks. Where significance is reported, p-values are adjusted for multiple comparisons (Holm), and effects
must be at least 10 percentage points in completeness or 20 points in full completion to be called practically
meaningful. Confirmation uses new sessions only; screening data are never reused as confirmation.

## 14. Indexing and discovery observation

For the I and N cohorts, observations at first crawl, 24 h, 72 h, 7, 14 and 28 days (optional 56): crawler identity,
indexing status, Google-selected canonical, the indexed rendered HTML where available, `site:` searches for one
early marker, one late marker and the completion marker, and requests for link destinations. A page not indexed by
day 28 is "not indexed within the observation period". An unsuccessful `site:` search is not proof of absence.

## 15. Infrastructure monitoring

Recorded throughout: request duration versus configured delay, error rates, function timeouts, and the drift of the
`g-30` reference over time. A missing request at the server is treated as missing only after checking that no cache
could have answered it (all responses are `no-store`; resource URLs are unique per segment).

## 16. What we will and will not claim

| Evidence | Defensible conclusion |
|---|---|
| One failed live test | Failure observed under specific test conditions |
| Repeated live failures | Repeatable live-rendering failure |
| Treatment consistently below matched control | An effect associated with the variable |
| Confirmed in new sessions | Stronger evidence of repeatability |
| Reproduced in indexed rendering | Evidence beyond live inspection |
| Reproduced by natural Googlebot crawling | Evidence from the normal crawl pipeline |
| Reproduced on a framework build | Practical engineering relevance |

We will not claim that Google stops rendering after a fixed number of seconds, has a fixed total-weight limit,
deliberately ignores particular files, or that missing rendered content necessarily means missing indexed content,
unless the evidence supports that exact statement.

## 17. Data

On completion: the generator code, this protocol and its change log, local validation results, the session records
(provenance JSON per test), screenshots, anonymised logs and, after observation ends, the marker manifest.

## Change log

- 1.0.0 (1 December 2026): first version, frozen before data collection.
