---
title: "Events not firing"
group: "When data is missing or wrong"
order: 2
summary: "An event is missing even when you do the action yourself. Follow it from click to collection server and find the step where it stops."
status: proven
checked: 2026-12-22
sources:
  - url: https://developer.chrome.com/docs/devtools/network/reference
    quotes:
      - "To save requests across page loads, check the Preserve log checkbox on the Network panel."
  - url: https://content-security-policy.com/examples/blocked-csp/
    quotes:
      - "It might show up in the status column as (blocked:csp)"
      - "In FireFox the image request blocked by CSP doesn't show up in the Network tab, but it will output a message to the developer tool console"
  - url: https://blog.openreplay.com/fix-err_blocked_by_client-chrome/
    quotes:
      - "Browser extensions (especially ad blockers and privacy tools) are the most common cause"
      - "The request never reaches the server."
  - url: https://developers.google.com/analytics/devguides/collection/protocol/ga4/reference
    quotes:
      - "The Measurement Protocol returns a 2xx status code if the HTTP request is received."
      - "doesn't return an error code if the payload is malformed, or if the data is incorrect or not processed by Google Analytics"
  - url: https://developer.mozilla.org/en-US/docs/Web/API/Event/stopPropagation
    quotes:
      - "prevents further propagation of the current event in the capturing and bubbling phases"
  - url: https://developers.google.com/tag-platform/tag-manager/datalayer
    quotes:
      - "The dataLayer object name is case-sensitive"
      - "it will overwrite any existing values in the dataLayer"
  - url: https://developer.mozilla.org/en-US/docs/Web/API/Navigator/sendBeacon
    quotes:
      - "the browser may choose not to send asynchronous XMLHttpRequest requests"
      - "In many situations, especially on mobile, the browser will not fire these events."
      - "The most reliable way to do this is to send the data on the visibilitychange event"
      - "The total size of queued data is limited to 64 KiB"
      - "Otherwise, it returns false."
  - url: https://developer.mozilla.org/en-US/docs/Web/API/Request/keepalive
    quotes:
      - "whether the browser keeps the request alive if the page that started it is unloaded before the request completes"
  - url: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/throw
    quotes:
      - "Execution of the current function will stop"
      - "If no catch block exists among caller functions, the program will terminate."
  - url: https://www.simoahava.com/gtm-tips/fix-problems-with-gtm-listeners/
    quotes:
      - "GTM attaches the listener on the top-most document node (the document itself)"
      - "The return false; statement in jQuery combines both preventDefault() AND stopPropagation() on the event object."
---

This page is for an event you can fail to produce yourself. If it works in your browser and the totals are still low, go to [missing data](doc:concepts/tracking/missing-data).

Test in a clean browser profile without extensions, with the cookie banner accepted. Open the developer tools on the **Network** tab and tick **Preserve log**, or a page change wipes the evidence.[^1] Then do the action once.

## Read the request

| In the Network tab | What it means | Next step |
|---|---|---|
| Nothing at all | The code did not run, or decided not to send | [Nothing was sent](#nothing-was-sent) |
| `(blocked:csp)`, or in Firefox only a console message[^2] | The site's security policy forbids that host | Allow it. See [Content Security Policy](doc:concepts/security/csp-violations) |
| `ERR_BLOCKED_BY_CLIENT` | Something on your computer stopped it, usually an extension[^3] | Retest without extensions. Your visitors have [ad blockers](doc:concepts/tracking/ad-blocker-impact) too |
| Started, never finished, and the page changed | The page left too soon | [Lost when the page changes](#lost-when-the-page-changes) |
| Status 200 or 204 | It arrived | [Sent but not in the report](#sent-but-not-in-the-report) |

## Nothing was sent

Work backwards from the tag.

1. **Is the tag's script on this page?** Search the Network tab for it. Templates for checkout, landing pages and errors are the ones most often forgotten.
2. **Is there a red error in the console?** An error that nothing catches ends the code that was running, including a tracking call further down.[^9]
3. **Did consent hold it back?** Look at the consent state at the moment of the event, not after it. Tags that wait for consent need something to start them when it arrives.
4. **Did the event reach the tag manager?** For an event pushed by code, check the spelling. The name `dataLayer` is case-sensitive, and code that assigns a new array to it instead of pushing overwrites what was there.[^6] More under [data layer problems](doc:concepts/tracking/data-layer-issues).
5. **Did the click get out?** Site code that calls `stopPropagation()` keeps the click from bubbling up to listeners higher in the page.[^5] Google Tag Manager listens at the very top, on the document, and `return false` in a jQuery handler has the same effect, as Simo Ahava explains.[^10] Remove the call, or have the site push an event instead.
6. **Is it a page change without a page load?** Then load-based tags run once and never again. See [single-page apps](doc:concepts/tracking/spa-tracking).

In Google Tag Manager, preview shows which condition failed. Use [a tag does not fire](doc:google-tag-manager/troubleshoot/events-not-firing) for that.

## Lost when the page changes

A click on a link, or a form that loads a new page, starts a race. When a page is being closed, the browser may not send an ordinary request.[^7] The event then works on slow pages and vanishes on fast ones.

Custom code should use `navigator.sendBeacon()`, or `fetch()` with `keepalive: true`, which lets the request outlive the page.[^8] Beacons waiting to be sent may hold 64 KiB in total, and `sendBeacon()` returns `false` if the browser would not queue one.[^7]

For something measured at the end of a visit, do not use `unload` or `beforeunload`, which often do not run, above all on phones. Send when the page becomes hidden:[^7]

```js
document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'hidden') {
    navigator.sendBeacon('/collect', JSON.stringify({ event: 'page_hidden' }));
  }
});
```

This can run several times per visit, so the receiver must cope with repeats.

For orders and leads, measure on the confirmation page or from the server. A submit click only shows that someone tried.

## Sent but not in the report

A success code means only that the server got the request. Google's Measurement Protocol answers with a success code even when the payload is malformed or will not be processed.[^4]

Check that the account ID in the request is the one you have open. Then check for a filter that drops your office or test traffic, a parameter that must be registered before it appears, and the [processing delay](doc:concepts/tracking/real-time-reporting-delays). The tool's debug view answers faster than its reports.
