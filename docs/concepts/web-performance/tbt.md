---
title: "Total Blocking Time (TBT)"
group: "Other measurements"
order: 3
terms: ["Total Blocking Time", "TBT"]
summary: "How TBT is added up, what it can and cannot say about INP, and how to find the script behind it."
status: proven
checked: 2026-12-22
sources:
  - url: https://web.dev/articles/tbt?hl=en
    quotes:
      - "measures the total amount of time after First Contentful Paint (FCP) where the main thread was blocked for long enough to prevent input responsiveness"
      - "The blocking time of a given long task is its duration in excess of 50 milliseconds."
      - "By default, Lighthouse stops monitoring TBT after Time to Interactive (TTI)"
      - "three, 51 ms tasks would have a TBT of 3 milliseconds"
      - "a single, 10-second long tasks would have a TBT of 9950 milliseconds"
      - "TBT may be a reasonable proxy metric for INP for the lab but it's not a substitute for INP in and of itself."
      - "It is possible to measure TBT in the field, but we don't recommend this"
      - "TBT can flag potential problems were there may be no issues for users"
  - url: https://developer.chrome.com/docs/lighthouse/performance/lighthouse-total-blocking-time?hl=en
    quotes:
      - "0–200 Green (fast) 200-600 Orange (moderate) Over 600 Red (slow)"
      - "0–150 Green (fast) 150-350 Orange (moderate) Over 350 Red (slow)"
      - "Unnecessary JavaScript loading, parsing, or execution is usually a much bigger opportunity for improvement on most sites."
  - url: https://developer.chrome.com/docs/lighthouse/performance/performance-scoring?hl=en
    quotes:
      - "Total Blocking Time 30%"
  - url: https://github.com/GoogleChrome/lighthouse/blob/main/docs/throttling.md
    quotes:
      - "By default, Lighthouse uses **a constant 4x CPU multiplier**"
      - "CPU throttling is expressed relative to the performance of the host device"
  - url: https://web.dev/articles/lab-and-field-data-differences?hl=en
    quotes:
      - "This means a page may have poor INP despite having very good TBT scores."
  - url: https://developer.chrome.com/docs/devtools/performance/reference?hl=en
    quotes:
      - "Long tasks are also highlighted with a red triangle"
  - url: https://developer.chrome.com/docs/devtools/network/reference?hl=en
    quotes:
      - "To test this, you can use the Request conditions tab (formerly Network request blocking) in the drawer."
---

TBT adds up how long the browser's main thread was too busy to react while the page loaded. It is a lab number, used where [INP](doc:concepts/web-performance/inp) cannot be measured because nobody is clicking. It has the largest weight in the [Lighthouse](doc:concepts/web-performance/lighthouse-performance) performance score, 30%.[^3]

## How it adds up

Only the part of a task beyond 50 ms counts. Three tasks of 51 ms give a TBT of 3 ms, while a single 10-second task gives 9,950 ms.[^1] Splitting one large task into small ones can therefore bring TBT close to zero without removing any work.

Counting starts at [First Contentful Paint](doc:concepts/web-performance/fcp) and in Lighthouse stops at Time to Interactive.[^1] A script that starts later is not seen.

| Lighthouse test | Good | Moderate | Slow |
|---|---|---|---|
| Mobile | up to 200 ms | up to 600 ms | over 600 ms |
| Desktop | up to 150 ms | up to 350 ms | over 350 ms |

The table gives Lighthouse's own limits.[^2]

## What it does not tell you

TBT can be high while real visitors notice nothing, because they had not yet tried to click. It can also be low while a menu is slow, since nobody opened the menu in the test.[^1] If your INP is good in the field, a poor TBT is not urgent. If INP is poor and TBT is fine, test the interactions themselves.[^5]

Google advises against collecting TBT from real visitors, because their clicks change the result.[^1]

The number also depends on the computer. On mobile tests Lighthouse slows the processor down by a fixed factor of four,[^4] so a slow laptop gives a worse TBT than a fast one. Compare results from the same machine only.

## Find the script

1. Record a page load in the Performance panel of Chrome DevTools.
2. Look in the Main track for tasks with a red triangle, which marks long tasks,[^6] and see which file they come from.
3. Block that file in the Request conditions tab of DevTools (formerly Network request blocking)[^7] and test again. The drop in TBT is roughly what the script costs you.

Removing script beats tuning it: Lighthouse's documentation calls unnecessary JavaScript the bigger opportunity on most sites.[^2] Start with tags nobody uses, then see [third-party scripts](doc:concepts/web-performance/third-party-scripts), [JavaScript execution](doc:concepts/web-performance/javascript-execution) and [long tasks](doc:concepts/web-performance/long-tasks).
