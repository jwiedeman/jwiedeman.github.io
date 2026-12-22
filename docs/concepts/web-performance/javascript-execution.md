---
title: "JavaScript execution"
group: "Running"
order: 1
summary: "Why the amount of JavaScript costs more than its download size, and how to ship and split less of it."
status: proven
checked: 2026-12-22
sources:
  - url: https://v8.dev/blog/cost-of-javascript-2019
    quotes:
      - "In 2019, the dominant costs of processing scripts are now download and CPU execution time."
      - "over 6× as long on a low-end device"
      - "if the script is over 1 kB, avoid inlining it"
  - url: https://developer.chrome.com/docs/lighthouse/performance/bootup-time
    quotes:
      - "shows a warning when JavaScript execution takes longer than 2 seconds."
      - "The audit fails when execution takes longer than 3.5 seconds"
  - url: https://raw.githubusercontent.com/GoogleChrome/lighthouse/main/core/config/default-config.js
    quotes:
      - "{id: 'bootup-time', weight: 0, group: 'diagnostics'}"
  - url: https://developer.chrome.com/docs/lighthouse/performance/unused-javascript
    quotes:
      - "flags every JavaScript file with more than 20 kibibytes of unused code"
  - url: https://developer.chrome.com/docs/performance/insights/legacy-javascript
    quotes:
      - "This insight fails if more than 5 KiB of polyfills or transforms are detected"
  - url: https://web.dev/learn/performance/code-split-javascript
    quotes:
      - "JavaScript bundles are still preferable from a loading performance"
      - "configured to split JavaScript bundles into smaller chunks whenever they encounter a dynamic import() call"
      - "bundle can be invalidated if only the framework is updated, but nothing else in"
  - url: https://web.dev/articles/preload-critical-assets
    quotes:
      - "interactions can be delayed if they rely on JavaScript loaded right at the start of the interaction"
  - url: https://web.dev/articles/script-evaluation-and-long-tasks
    quotes:
      - "a limit of 100 kilobytes per individual script is a good target"
      - "Each <script> element kicks off a task to evaluate the requested script"
      - "Chromium-based browsers will execute all loaded scripts with the defer attribute in the same task as the DOMContentLoaded event."
      - "This behavior also takes place with scripts loaded using the type=module attribute"
      - "When scripts are smaller, compression becomes somewhat less efficient."
  - url: https://developer.chrome.com/docs/performance/insights/duplicated-javascript
    quotes:
      - "duplicate modules found across multiple JavaScript bundles"
---

A script costs twice: once to download and once to run. Running it occupies the one thread that also handles clicks and scrolling, and slow phones suffer most. In a 2019 test by Chrome's JavaScript team, a cheap phone took over six times as long as a high-end one to run the same site's code.[^1] A page that feels fine on your laptop proves little.

This page is about how much code you send. For code that has to stay but runs too long in one go, see [long tasks](doc:concepts/web-performance/long-tasks).

## Find what to cut

1. Run Lighthouse with its mobile setting. The JavaScript execution time audit warns above 2 seconds and fails above 3.5,[^2] and lists the time per file. It carries no weight in the score itself,[^3] but the work it measures raises [Total Blocking Time](doc:concepts/web-performance/tbt), which does.
2. Check "Reduce unused JavaScript", which lists files with more than 20 KiB of code the page did not run.[^4]
3. Check the insights for duplicated and legacy JavaScript. The first finds the same module in more than one bundle.[^9] The second fails if it finds more than 5 KiB of polyfills and conversions for features that browsers now support widely.[^5]
4. Sort the list by domain. If most of the time belongs to other companies, go to [third-party scripts](doc:concepts/web-performance/third-party-scripts) instead.

## Load code when it is needed

A dynamic `import()` makes most bundlers put that module in its own file, fetched only when the line runs:[^6]

```js
const form = document.querySelector('#checkout');
form.addEventListener('focusin', async () => {
  const { setUpValidation } = await import('./validation.js');
  setUpValidation(form);
}, { once: true });
```

Load it a moment before it is needed. If the download starts only at the click, the visitor waits for it.[^7] That is why the example uses the first focus on the form, not the submit button.

Split by route first, then by heavy features such as maps, editors and charts. This also helps returning visitors: with one big bundle, a small framework update makes them download everything again.[^6]

## Do not split too far

Each `<script>` element is evaluated in its own task, so several medium files block for shorter stretches than one large file. Google suggests about 100 KB per file as a target. Smaller files compress less well,[^8] and shipping hundreds of unbundled modules is slower than bundling them.[^6]

One exception to know: Chrome runs all `defer` scripts in a single task, so splitting deferred code does not shorten that task.[^8] Module scripts behave the same way.[^8] Give independent scripts `async` instead.

Keep inline scripts under about 1 KB. Larger ones miss out on the browser's cache of compiled code.[^1]
