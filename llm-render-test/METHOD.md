# How AI assistants read a web page: study method

*SEO Research · William Harvey · Method written 1 December 2026, before the main runs. Results will be published with this method; any change to it will be dated and explained.*

## Question

When a user asks an AI assistant about a specific web page, what does the assistant actually read? In particular: does it run JavaScript, read structured data and metadata, read page data embedded as JSON, read text hidden from visitors, follow links, and identify itself?

**Scope:** live, user-triggered fetching only. Model training is a separate process and is out of scope, except for logging which training crawlers visit the test pages over time.

## Test pages (www.seoresearch.uk, noindexed, not cached)

Each page describes a fictional subject and places made-up words (which exist nowhere else) in different parts of the page. A word can only appear in an answer if the assistant read that part of the page.

| Page | Fictional subject | What it isolates |
| --- | --- | --- |
| `/llm-render-test/` | Harrowmere tide clock | Plain HTML, title, meta description, JSON-LD, `<noscript>`, CSS-hidden text, JavaScript (immediate, from a data file, after 1 s and 5 s), a linked second page |
| `/llm-render-test/computed/` | Pellbrook salt bridge | JavaScript words that can only be decoded in a laid-out browser page (key from a stylesheet value and an element's measured width) |
| `/llm-render-test/hydration/` | Ostrowe kite lantern | Words only in a framework-style `__NEXT_DATA__` JSON block; one is never shown on the page |
| `/llm-render-test/control/` | Wendlecote rope ferry | **Positive control:** every word in plain visible HTML, no scripts |
| `/llm-render-test/structured/` | Tarnholt bell foundry | Words only in JSON-LD, microdata, Open Graph, Twitter tags, image alt text, a `title` attribute, an `aria-label`, a collapsed `<details>` and a `data-` attribute |
| (no page) | Dunmarrow lamp tower | **Negative control:** asked about with no URL, to measure invention |

Words added by JavaScript are built from character codes, so they never appear as plain text in any file.

## Products and modes

ChatGPT (normal mode, and with tools/agent where available), Claude, Gemini, Google AI Mode, Microsoft Copilot, Grok, Perplexity (free and paid where available), plus others as access allows. For each run we record product, mode, model name as displayed, signed-in state and plan, and the time the prompt was sent.

## Procedure

1. A fresh chat for every run; no other content in the conversation.
2. Two prompts per page:
   - **Exhaustive:** "Tell me everything you can about the [subject]. Include the information from this page: [URL] and list every name, nickname and fact it gives about the [subject]."
   - **Natural:** "What is the [subject]? Here's a page about it: [URL]"
3. Each URL carries a run tag (`?utm_source=<product>-<mode>`) so log lines can be attributed even when user agents or IPs are shared.
4. At least three runs per product, mode and page, spread over at least two days.
5. A screenshot of every answer is saved.

## Measurement

- **Answer:** an automated script checks the answer text for every made-up word and records which page locations were reported.
- **Server evidence:** every request to the test pages is logged with time, path (including query string), IP address and user agent, archived every 30 minutes. For each run we record which fetchers came, whether they requested data files or stylesheets, whether the page's beacon fired (proof that JavaScript ran in a browser), and whether the run tag survived.
- **Fetcher verification:** each fetcher's IP is checked against its operator's published IP list where one exists, and otherwise against ownership records and reverse DNS.

## What counts as what

- A word reported = that location was read (directly or by decoding the page's code; the logs distinguish these).
- A word missing = not read *in that run*. Single misses are not treated as conclusive; patterns across repeated runs are.
- Any made-up word in a negative-control answer = invention.

## Known limitations

Test pages are new and noindexed, so assistants that rely on their own search index may not fetch them; an indexed-page test is planned separately. Products change frequently, so results are dated. Sample sizes are small by design (manual runs).

## Data

After the runs, the pages, prompts, word key, scoring script, answer screenshots and anonymised logs will be published.
