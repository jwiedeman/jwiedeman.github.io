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

Test by hand once, then let a script repeat the events that matter most. Playwright can observe outgoing requests.[^5] This example watches one GA4 destination during a staging checkout. Replace the measurement ID, URL, button labels and expected merchandise value with your test fixtures. Use a checkout that cannot charge a real payment method.

```javascript
const { test, expect } = require('@playwright/test');

function purchaseValues(address, body, measurementId) {
  const url = new URL(address);
  if (url.pathname !== '/g/collect') return [];
  const query = url.searchParams;
  const rows = query.has('en')
    ? [query]
    : (body || '').split(/\r?\n/).map(line => new URLSearchParams(line));
  return rows
    .filter(row => (row.get('tid') ?? query.get('tid')) === measurementId)
    .filter(row => row.get('en') === 'purchase')
    .map(row => row.get('epn.value'));
}

test('a test order sends one purchase with the right total', async ({ page }) => {
  const purchases = [];
  page.on('request', (request) => {
    purchases.push(...purchaseValues(request.url(), request.postData(), 'G-XXXXXXX'));
  });

  await page.goto('https://staging.example.com/checkout/test-order');
  await page.getByRole('button', { name: 'Accept all' }).click();
  await page.getByRole('button', { name: 'Place order' }).click();
  await page.waitForTimeout(8000); // Observe duplicates within this window only.

  expect(purchases).toHaveLength(1);
  expect(purchases[0]).toBe('109.97');
});
```

We tested the parser on synthetic requests. We have not run the complete Playwright test against a live shop. It assumes either one event in the query string or one URL-encoded event per body line. Check the path and the fields `tid`, `en` and `epn.value` against a captured test request. These are assumptions about the wire format and may change.

### Why check one event at a time?

Consider a batch with two lines for the same destination.

```text
en=begin_checkout&epn.value=109.97
en=purchase&epn.value=89.97
```

Searching the entire request for both `purchase` and `109.97` would pass even though the order value is wrong. The helper returns only `89.97`, so the assertion fails. A second purchase line also fails the count check, even when both values agree.

If requests are missing, check for a service worker. Playwright documents the `serviceWorkers: 'block'` option for this case.[^5] An outgoing hit still needs a separate [destination check](doc:google-analytics/troubleshoot/debugging).

Run a separate test with the banner declined. Define the expected requests from your [consent configuration](doc:google-analytics/setup/consent#basic-or-advanced) first. A test that expects complete silence would flag an intentionally configured cookieless ping as a failure.

## Watch production

A test covers the paths you thought of. To catch the rest, compare each day's tracked orders with the shop's own count and raise an alarm when the ratio moves. The ratio is never 100%; a sudden change is the signal.

Some pipelines check every event against its definition. Snowplow lets only valid events through,[^6] Segment records a violation when an event does not match the [tracking plan](doc:concepts/tracking/event-tracking#write-a-tracking-plan),[^7] and Amplitude flags invalid and missing ones.[^8] They catch a wrong type or a missing property. They cannot tell that a price is wrong but well-formed.
