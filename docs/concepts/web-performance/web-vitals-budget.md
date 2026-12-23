---
title: "Performance budgets"
group: "Other measurements"
order: 5
summary: "Which limits to set, how to enforce them with Lighthouse CI, and why old budget.json guides no longer work."
status: proven
checked: 2026-12-22
sources:
  - url: https://web.dev/articles/performance-budgets-101?hl=en
    quotes:
      - "A performance budget is a set of limits imposed on metrics that affect site performance."
      - "You should have a budget in place for different types of pages on your site since the content will vary."
      - "Optimize an existing feature or asset"
      - "Not add the new feature or asset"
  - url: https://web.dev/articles/inp?hl=en
    quotes:
      - "some lab tools won't report a page's INP because they only observe the loading of a page without any interactions"
  - url: https://github.com/GoogleChrome/lighthouse-ci/blob/main/docs/configuration.md
    quotes:
      - "The number of times to run Lighthouse. [number] [default: 3]"
      - "failure will result in a non-zero exit code"
      - "but failure will not result in a non-zero exit code"
      - "the default options of `{\"aggregationMethod\": \"optimistic\", \"minScore\": 1}` are used"
      - "Use the value that is most likely to pass from all runs."
      - "Budget assertions follow the form `resource-summary:<resourceType>:(size|count)`."
      - "when using the Lighthouse CI style assertions the `maxNumericValue` unit for file size is in _bytes_ while the budget.json unit for file size is in _kilobytes_"
      - "\"resource-summary:third-party:count\": [\"warn\", {\"maxNumericValue\": 5}]"
      - "This option cannot be used in conjunction with any other assert option."
      - "--startServerCommand The command to run to start the server."
  - url: https://github.com/GoogleChrome/lighthouse-ci/blob/main/docs/getting-started.md
    quotes:
      - "npm install -g @lhci/cli@0.18.x"
      - "Next we need to configure the CI provider to run Lighthouse using the `lhci autorun` command."
  - url: https://github.com/GoogleChrome/lighthouse/releases/tag/v12.0.0
    quotes:
      - "remove budgets (#15950)"
  - url: https://web.dev/articles/use-lighthouse-for-performance-budgets?hl=en
    quotes:
      - "LightWallet is available in the command line version of Lighthouse v5+."
      - "Create a file named budget.json."
  - url: https://github.com/GoogleChrome/lighthouse/blob/main/docs/variability.md
    quotes:
      - "When creating your thresholds for failure, either mental or programmatic, use aggregate values like the median"
      - "Free CI environments and “burstable” instances are typically quite volatile."
  - url: https://github.com/GoogleChrome/lighthouse/blob/main/core/audits/resource-summary.js
    quotes:
      - "transferSize: summary[type].transferSize,"
  - url: https://github.com/GoogleChrome/lighthouse/blob/main/core/lib/network-request.js
    quotes:
      - "this.transferSize = data.encodedDataLength;"
---

A performance budget is a set of limits a page may not exceed, for example 300 KB of JavaScript.[^1] It only works if something happens when a limit is broken, so decide in advance: speed up something else, remove something, or do not ship the new part.[^1]

## What to limit

Use two kinds of limit. Sizes and counts are steady and easy to explain: "a new tag goes in only if another comes out". Timings are closer to what visitors feel, but vary from run to run.

Start from what the page does today and set the limit slightly above it, so that it can only get better. Then lower it toward the [Core Web Vitals limits](doc:concepts/web-performance/core-web-vitals). Set separate budgets for each type of page, since a home page and an article differ.[^1]

[INP](doc:concepts/web-performance/inp) cannot go into a build test that only loads the page, as nobody clicks.[^2] Limit [Total Blocking Time](doc:concepts/web-performance/tbt) there, and watch INP in your visitor data.

## Enforce it in the build

Lighthouse CI is Google's open-source tool for this. Save this as `lighthouserc.json`:

```json
{
  "ci": {
    "collect": {
      "url": ["http://localhost:8080/"],
      "startServerCommand": "npm start",
      "numberOfRuns": 5
    },
    "assert": {
      "assertions": {
        "largest-contentful-paint": ["warn", {"maxNumericValue": 2500, "aggregationMethod": "median"}],
        "total-blocking-time": ["warn", {"maxNumericValue": 200, "aggregationMethod": "median"}],
        "cumulative-layout-shift": ["error", {"maxNumericValue": 0.1, "aggregationMethod": "median"}],
        "resource-summary:script:size": ["error", {"maxNumericValue": 300000}],
        "resource-summary:third-party:count": ["error", {"maxNumericValue": 20}]
      }
    }
  }
}
```

Then install it with `npm install -g @lhci/cli@0.18.x` and run `lhci autorun` in the build.[^4] The numbers are examples, and the file was written from the documentation, not run. Change the address and the start command to your own.

- `error` fails the build. `warn` only prints a message.[^3] Keep timings on `warn` until you know how much they vary. Free build servers are especially erratic.[^7]
- Set `aggregationMethod` to `median`. The default, `optimistic`, takes the best of the runs, so a page that passes once in five gets through.[^3]
- Sizes are in bytes here, and count what is sent over the network, so compressed files count at their compressed size.[^8][^9] In the older `budget.json` format they are in kilobytes.[^3]

## Old guides that no longer work

Many tutorials, including one still on web.dev, pass a `budget.json` file to Lighthouse itself.[^6] Lighthouse 12 removed that feature.[^5] Lighthouse CI still documents a `budgetsFile` option of its own, but it cannot be combined with other assertions, so the format above is the better choice.[^3]

## What a build test misses

A budget in the build covers your own code. It does not see a tag that marketing adds in the tag manager on a Friday, or a 4 MB photo an editor uploads. Test the live site on a schedule as well, and give someone the job of reading the result.
