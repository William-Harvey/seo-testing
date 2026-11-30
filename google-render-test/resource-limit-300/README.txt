GOOGLE RENDERING RESOURCE EXPERIMENT

Deploy the entire folder to a public, crawlable HTTPS path. Preserve the js/ and css/ folders.
No build step, framework, external library or database is needed.

index.html   – 300 separate JS resources; each independently changes one square.
css.html     – 300 separate CSS resources; each independently styles one square.
control.html – 300 green squares in static HTML, zero external resource URLs.

All styles used for layout and the measurement code are inline. The favicon is a data URL.
The measurement script is not required to make squares change colour. It records the count at
DOMContentLoaded and window load; an unfinished render may not reach these events.
For JS, look for data-proof="JS-NNN-EXECUTED" in the rendered HTML. For CSS, use the screenshot
and the computed-style counter; stylesheets do not change the HTML DOM directly.

TEST PROTOCOL
1. Open all three public URLs in a normal browser. Expect 300 green squares on each page.
2. Run each URL in https://search.google.com/test/rich-results and in Search Console's live URL
   inspection (for a verified property). The pages deliberately have no rich-result structured data.
   A report saying no rich items were detected is not a rendering failure; inspect the tested page.
3. Save the screenshot, rendered HTML, resource report, console errors and timestamp. Capture edge
   or origin logs for the exact run identifier. Distinguish distinct requested URLs, successful
   HTTP responses, cached responses, and executed/applied resources. Request logs alone do not
   establish execution. If a CDN serves cached files, origin logs may not see those requests.
4. Run again using a fresh version of the resource URLs. Run `python3 fresh_run.py run02` in this
   directory, then redeploy the changed HTML. Use a new token for each independent cold test.
   A cache-busting query parameter helps but does not prove Google has no cached response.
5. If a stable ceiling appears, independently test 248, 249, 250 and 251 resources; test both
   live tools and production crawling/indexing separately. This kit does not prove any Google limit.

LOCAL TEST
From the folder, run `python3 -m http.server 8000` and open http://localhost:8000/.
This local server cannot be reached by Google; use a public deployment for Google testing.
The Python server prints requests to the terminal; production testing needs host/CDN access logs.
