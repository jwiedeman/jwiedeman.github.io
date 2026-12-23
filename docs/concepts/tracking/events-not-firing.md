---
title: "Events not firing and missing data"
group: "When data is missing or wrong"
order: 1
summary: "An event is missing, or totals are too low. Follow the request to the step where it stops, then find which visitors are absent and what can be recovered."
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
      - "Events can be backdated up to 72 hours."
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
  - url: https://ppc.land/fewer-yeses-no-more-noes-eu-cookie-consent-falls-to-65-2/
    quotes:
      - "Built on 17.4 billion Google Analytics 4 events from visitors in the 27 member states"
      - "falling from 71.3% in January to 65.2% in September"
      - "refusals fell to 12.6% while unrecorded choices rose to 9.7%"
      - "The last two often come down to how the cookie banner and the tags are set up"
      - "They come from the traffic of websites that use TAGGRS"
      - "it can happen when a visitor ignores or closes the banner, leaves before making a choice, or when the banner does not load at all"
      - "not set, up 1.6 points from 3.6% to 5.2%"
  - url: https://developers.google.com/analytics/devguides/collection/protocol/ga4/sending-events
    quotes:
      - "accepts the event or user property but overrides its timestamp to 72 hours ago"
---

First find out whether the event fails for you too. If it does, follow the request and find the step where it stops. If it works for you and the totals are still low, [size the gap](#size-the-gap) and find out whose visits are absent.

Test in a clean browser profile without extensions, with the cookie banner accepted. Open the developer tools on the **Network** tab and tick **Preserve log**, or a page change wipes the evidence.[^1] Do the action once, then filter for the tool's collection address.

## Read the request

| In the Network tab | What it means | Next step |
|---|---|---|
| Nothing at all | The code did not run, or decided not to send | [Nothing was sent](#nothing-was-sent) |
| `(blocked:csp)`, or in Firefox only a console message[^2] | The site's security policy forbids that host | Allow it. See [Content Security Policy](doc:concepts/security/csp-violations) |
| `ERR_BLOCKED_BY_CLIENT` | Something on your computer stopped it, usually an extension[^3] | Retest without extensions. Your visitors have [ad blockers](doc:concepts/tracking/ad-blocker-impact) too |
| Started, never finished, and the page changed | The page left too soon | [Lost when the page changes](#lost-when-the-page-changes) |
| Status 200 or 204, right values | It arrived | [Sent but not in the report](#sent-but-not-in-the-report) |
| Wrong or empty values | The page gave the tag bad data | [Data layer problems](doc:concepts/tracking/data-layer-issues) |
| The same event two or more times | Double counting, unless the requests go to different accounts | [Duplicate events](doc:concepts/tracking/duplicate-events) |
| Requests to an account you do not know | Two setups on one page | [Tag conflicts](doc:concepts/tracking/tag-conflicts) |

## Nothing was sent

Work backwards from the tag.

1. **Is the tag's script on this page?** Search the Network tab for it. Checkout, landing pages and error pages are the ones most often forgotten.
2. **Is there a red error in the console?** An error that nothing catches ends the code that was running, including a tracking call further down.[^9]
3. **Did consent hold it back?** Look at the consent state at the moment of the event, not after it. Tags that wait for consent need something to start them when it arrives.
4. **Did the event reach the tag manager?** For an event pushed by code, check the spelling. The name `dataLayer` is case-sensitive, and code that assigns a new array to it instead of pushing overwrites what was there.[^6]
5. **Did the click get out?** Site code that calls `stopPropagation()` keeps the click from bubbling up to listeners higher in the page.[^5] Google Tag Manager listens at the very top, on the document, and `return false` in a jQuery handler has the same effect, as Simo Ahava explains.[^10] Remove the call, or have the site push an event instead.
6. **Is it a page change without a page load?** Then load-based tags run once and never again. See [single-page apps](doc:concepts/tracking/spa-tracking).

In Google Tag Manager, preview shows which condition failed: see [a tag does not fire](doc:google-tag-manager/troubleshoot/events-not-firing).

## Lost when the page changes

A click on a link, or a form that loads a new page, starts a race. When a page is being closed, the browser may not send an ordinary request.[^7]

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

Measure orders and leads on the confirmation page or from the server. A click on the submit button only shows that someone tried.

## Sent but not in the report

A success code means only that the server got the request. Google's Measurement Protocol answers with one even when the payload is malformed or will not be processed.[^4]

Check that the account ID in the request is the one you have open. Then check for a filter that drops your office or test traffic, a parameter that must be registered before it appears, sampling, privacy thresholds and the [processing delay](doc:concepts/tracking/real-time-reporting-delays). The tool's debug view answers faster than its reports. For GA4, see [why the numbers differ](doc:google-analytics/troubleshoot/why-numbers-differ).

## Compare the date with what changed

Plot the number by day. A sudden step means somebody changed something. A slow slide points to the audience instead.

| In the report | Likely causes |
|---|---|
| Dropped to zero on one day | A release, a container version, a changed ID or a new security header |
| Fell by a steady share on one day | A new cookie banner, or a template that lost its tag |
| Doubled on one day | A second copy of the tag |
| Jumped in one city, browser or source | [Bot traffic](doc:concepts/tracking/bot-traffic) |
| Your own domain or a payment site appears as the source | [Cross-domain tracking](doc:concepts/tracking/cross-domain-tracking) |
| Lower or higher than another tool | [Tools that disagree](doc:concepts/tracking/data-discrepancies) |

Check the site's release log, the tag manager's [version history](doc:google-tag-manager/use/publish), the consent tool, plugin updates and the analytics tool's change log. If a container version caused it, roll back first and investigate afterwards.

## Size the gap

Some loss is normal and permanent; the job is to find the part that is a fault. Compare with something that does not depend on the browser: orders in the shop, leads in the CRM, new accounts in the database. Match individual records, not totals, because 10% missing and 10% doubled looks perfect. Then ask what the missing records share.

| The missing records share | Look at |
|---|---|
| One payment method | Buyers who pay on another site and never return to the confirmation page |
| One country or region | A banner shown only there |
| Firefox, or technical audiences | [Ad blockers](doc:concepts/tracking/ad-blocker-impact) |
| One template, subdomain or language | A page without the tag. Crawl the site with a tool that runs JavaScript, and check what it cannot reach, such as checkout. A visit that lands on such a page seems to start on the next one, and its campaign is lost |
| Phones and slow connections | A tag that loads late, after some people have left |
| Nothing | Refused consent, spread over everyone |

## Consent: a choice or a fault

In the EU, consent is often a large part of the gap. TAGGRS, which hosts server-side tagging, looked at 17.4 billion GA4 events from EU visitors on its customers' sites. According to PPC Land, 65.2% of events had full consent in September 2026, down from 71.3% in January.[^11]

In September, 12.6% of events came from people who refused. That is an answer, and nothing here should be used to get around it. Another 9.7% had no choice recorded and 5.2% carried no consent signal. Some of those people ignored the banner or left before choosing, but TAGGRS says both groups often come from the way the banner and tags are set up.[^11] Check that the banner appears on every template, passes the answer on and remembers it on the next page. See [cookie consent](doc:concepts/consent-and-privacy/cookie-consent) and [consent mode](doc:concepts/consent-and-privacy/consent-mode-v2).

## What you can get back

Very little, because a tag cannot collect yesterday's visits. Conversions are the exception: your own systems recorded them. GA4 takes events from a server [backdated up to 72 hours](doc:google-analytics/setup/measurement-protocol#time-limits).[^4] By default it accepts older ones too, but stamps them as 72 hours old,[^12] which puts last month's orders on the wrong day.

Sending every order from the server also cures unfinished payment returns. If the browser keeps sending as well, give both copies [the same ID](doc:concepts/tracking/duplicate-events#which-tools-remove-repeats), and apply the visitor's consent choice on both routes. Mark the gap in your reports with its dates and cause.
