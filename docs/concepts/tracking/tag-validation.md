---
title: "Validating tags"
group: "Testing"
order: 1
summary: "How to prove that a tag sends the right request, once, with the right values and only with permission, and how to automate the check."
status: proven
checked: 2026-12-22
sources:
  - url: https://developer.chrome.com/docs/devtools/network/reference
    quotes:
      - "To save requests across page loads, check the Preserve log checkbox on the Network panel."
      - "More filters > check_box Blocked requests"
      - "The Requests table highlights blocked requests in red."
      - "HAR (HTTP Archive) is a file format used by several HTTP session tools to export the captured data."
      - "excludes sensitive information such as Cookie, Set-Cookie, and Authorization headers"
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/validate/debugging.md
    quotes:
      - "a request can return success even when the hit is dropped"
      - "Developer tools can label these requests as canceled even when the browser sent them."
  - url: https://developers.google.com/analytics/devguides/collection/protocol/ga4/troubleshooting
    quotes:
      - "confirms only that Google Analytics received the HTTP request"
      - "Neither confirms that the event appears in standard reports"
      - "standard reports can take 24 to 48 hours to process events"
  - url: https://developers.google.com/analytics/devguides/collection/protocol/ga4/validating-events
    quotes:
      - "Events sent to the validation server do not appear in reports."
      - "The validation server does not validate api_secret or firebase_app_id"
  - url: https://playwright.dev/docs/network
    quotes:
      - "You can monitor all the Requests and Responses"
      - "disable Service Workers by setting serviceWorkers to 'block'"
  - url: https://docs.snowplow.io/docs/fundamentals/schemas/
    quotes:
      - "each event is validated against its schema and only valid events are allowed to pass through"
  - url: https://segment.com/docs/protocols/tracking-plan/create/
    quotes:
      - "Violations generate when an event doesn't match the spec'd event in the Tracking Plan."
  - url: https://amplitude.com/docs/data/validate-events
    quotes:
      - "surfacing invalid, missing, and out-of-date events as they occur"
---

A tag manager that says "fired" has only told you that the code ran. Validate the request the browser sent, then check that the vendor kept it.

## Five questions for each event

| Question | How to check |
|---|---|
| Was it sent? | Network tab, filtered by the vendor's address. Repeat the action and watch for the request |
| Once? | Count the requests. Reload the confirmation page and use the back button, then count again |
| With the right values? | Compare the payload with the order or form, field by field. Look at the currency, the decimals and the account ID |
| Only with permission? | Refuse the cookie banner in a private window and repeat. Look for requests that should not exist |
| Did the vendor keep it? | The vendor's debug view first, then a standard report a day or two later |

Do not skip the fourth question. It is the one a regulator would ask. See [tracking without consent](doc:concepts/consent-and-privacy/tracking-without-consent).

## Read the Network tab correctly

Tick **Preserve log** before you start.[^1] Otherwise a request sent just before a page change disappears with the old page.

- **A success code does not prove the data was good.** Adobe Analytics can answer with success and still drop the hit.[^2] Google's Measurement Protocol says a 204 only confirms receipt.[^3]
- **"Canceled" does not prove a loss.** Developer tools can show that label for a `sendBeacon` request the browser did send.[^2] Check at the vendor.
- **Red can mean blocked.** To see only those requests, choose **More filters → Blocked requests**.[^1] An ad blocker in your own browser is a common reason, so test in a clean profile.

To hand the evidence to someone else, export the log as a HAR file. Chrome leaves out cookies and authorization headers by default,[^1] but page addresses and form data can still contain personal details, so read it before sending it.

## Check the vendor's side

Use the platform's own debugging page: [Google Analytics](doc:google-analytics/troubleshoot/debugging), [Google Tag Manager](doc:google-tag-manager/troubleshoot/debugging), [Adobe Analytics](doc:adobe-analytics/troubleshoot/debugging) or [Segment](doc:segment/troubleshoot/debugging). A debug view is not a report. Google says an event in DebugView may still be missing from standard reports, which can take 24 to 48 hours.[^3]

For events sent from your server to Google Analytics there is a separate validation address. It explains what is wrong with a payload and keeps test events out of reports, but it does not check your API secret.[^4]

## Automate the purchase

Test by hand once, then let a script repeat the events that matter most. Playwright can watch every request a page makes.[^5] This example counts Google Analytics purchases during a test order:

```javascript
const { test, expect } = require('@playwright/test');

test('a test order sends one purchase with the right total', async ({ page }) => {
  const purchases = [];
  page.on('request', (request) => {
    if (!request.url().includes('/g/collect')) return;
    // One request can carry several events: one in the URL, or one per line in the body
    const text = request.url() + '\n' + (request.postData() || '');
    const found = text.match(/(?:^|[?&])en=purchase(?=&|$)/gm) || [];
    found.forEach(() => purchases.push(text));
  });

  await page.goto('https://staging.example.com/checkout/test-order');
  await page.getByRole('button', { name: 'Accept all' }).click();
  await page.getByRole('button', { name: 'Place order' }).click();
  await page.waitForTimeout(8000); // long enough for a late duplicate to show

  expect(purchases).toHaveLength(1);
  expect(purchases[0]).toContain('epn.value=109.97');
});
```

We tested the matching pattern but have not run the whole script against a live shop. The names `en` and `epn.value` are what the Google tag sends today. We found no Google documentation for them, so expect to adjust. If requests are missing, set `serviceWorkers` to `'block'`, because a service worker can hide them from Playwright.[^5]

Write the opposite test as well: refuse the banner, place the order, and expect no request from any tag that needs consent.

## Watch production

A test covers the paths you thought of. To catch the rest, compare each day's tracked orders with the shop's own count and raise an alarm when the ratio moves. The ratio is never 100%; a sudden change is the signal.

Some pipelines check every event against its definition. Snowplow lets only valid events through,[^6] Segment records a violation when an event does not match the [tracking plan](doc:concepts/tracking/event-tracking#write-a-tracking-plan),[^7] and Amplitude flags invalid and missing ones.[^8] They catch a wrong type or a missing property. They cannot tell that a price is wrong but well-formed.
