GOOGLE RENDERING RESOURCE EXPERIMENT

Deploy the entire folder to a public, crawlable HTTPS path. Preserve the js/ and css/ folders.
No build step, framework, external library or database is needed.

js.html      – 300 separate JS resources; each independently changes one square.
css.html     – 300 separate CSS resources; each independently styles one square.
control.html – 300 green squares in static HTML, zero external resource URLs.
js-absolute.html – 300 JS files referenced by full HTTPS URLs on www.seoresearch.uk.
css-absolute.html – 300 CSS files referenced by full HTTPS URLs on www.seoresearch.uk.
js-third-party.html – 300 JS files hosted on www.williamharvey.uk.
css-third-party.html – 300 CSS files hosted on www.williamharvey.uk.

Third-party variants reference https://www.williamharvey.uk/seo-research/google-render-250-test/js/
and https://www.williamharvey.uk/seo-research/google-render-250-test/css/.
Serve these HTML pages on www.seoresearch.uk for a cross-origin test. Ensure the remote files return 200, appropriate content types and matching content. Classic scripts and stylesheet links do not normally need CORS for execution/application; CSP, CORP, COEP and other security policies can block them. Compare network conditions, HTTP status and server logs before attributing failures to a resource limit. CSS is measured through computed styles, not CSSOM access.

The absolute variants assume js/ and css/ are deployed at the domain root:
https://www.seoresearch.uk/js/ and https://www.seoresearch.uk/css/.
If deploying in a subdirectory, update the absolute resource URLs accordingly.
When served from that same origin and directory, relative and absolute URLs resolve
to the same resource paths. Separate run tokens reduce cross-variant cache reuse.

All styles used for layout and the measurement code are inline. The favicon is a data URL.
The measurement script is not required to make squares change colour. It records the count at
DOMContentLoaded and window load; an unfinished render may not reach these events.
For JS, look for data-proof="JS-NNN-EXECUTED" in the rendered HTML. For CSS, use the screenshot
and the computed-style counter; stylesheets do not change the HTML DOM directly.

TEST PROTOCOL
1. Open all seven public URLs in a normal browser. Expect 300 green squares on each page.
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
From the folder, run `python3 -m http.server 8000` and open http://localhost:8000/js.html.
This local server cannot be reached by Google; use a public deployment for Google testing.
The Python server prints requests to the terminal; production testing needs host/CDN access logs.
