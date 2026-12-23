---
title: "Regression testing"
group: "Testing"
order: 4
summary: "How to catch tracking that breaks in a release: an automated test of the requests your key events send, and a daily check on the live counts."
status: proven
checked: 2026-12-22
sources:
  - url: https://playwright.dev/docs/network
    quotes:
      - "Any requests that a page does, including XHRs and fetch requests, can be tracked, modified and handled."
      - "answers it without touching the network"
      - "it appears network events are missing, disable Service Workers by setting serviceWorkers to 'block'"
  - url: https://github.com/microsoft/playwright/issues/6479
    quotes:
      - "the request.postData() contains null in Chromium and WebKit. In Firefox it's filled."
      - "closed this as not planned"
  - url: https://playwright.dev/docs/browsers
    quotes:
      - "Playwright can run tests on Chromium, WebKit and Firefox browsers as well as branded browsers such as Google Chrome and Microsoft Edge."
---

Tracking breaks without an error message. Someone renames a button, the click trigger stops matching, and the page works perfectly while the event disappears. Protect the handful of events that money depends on with a test that runs before each release, and watch the live counts for whatever the test cannot see.

## Choose what to protect

Write a short list, usually five to ten events: purchase, lead, sign-up, add to cart, page view, and the consent choice. For each, note what triggers it, which vendors must receive it, and the fields that must be filled in. That list is the test plan. Testing every event makes a suite that fails for trivial reasons and gets ignored.

Then remove the most common cause. Triggers tied to a CSS class or button text break when design or copy changes. Have the site push a named event to [the data layer](doc:concepts/tracking/data-layers) instead, so that breaking it takes a deliberate change to code.

## Test the request, not the tag

Playwright can record and answer any request a page makes.[^1] This test counts what is sent to GA4 and answers each request itself, so nothing reaches the live property. Other vendors' tags still send. Add a route for each of them before you point the test at a live site.

```javascript
// tracking.spec.js
const { test, expect } = require('@playwright/test');

test('add to cart sends exactly one event, with a value', async ({ page }) => {
  const hits = [];

  // Record each GA4 request, then answer it here so nothing reaches Google.
  await page.route(/\/g\/collect/, async (route) => {
    const request = route.request();
    hits.push(request.url() + '\n' + (request.postData() ?? ''));
    await route.fulfill({ status: 204 });
  });

  await page.goto('https://staging.example.com/products/blue-mug');
  await page.getByRole('button', { name: 'Add to cart' }).click();

  // gtag.js waits a few seconds and may send several events together.
  await page.waitForTimeout(8000);

  const sent = hits.join('\n').match(/\ben=add_to_cart\b/g) ?? [];
  expect(sent).toHaveLength(1);
  expect(hits.join('\n')).toContain('epn.value=');
});
```

We ran this in December 2026 with Playwright 1.64 in Chromium, against Google's real gtag.js on a stand-in product page. It passed with one event and failed with two. We did not run it in Firefox or WebKit.

Three details came from those runs. The event left about five seconds after the click, so a test that checks at once finds nothing. A single event had its name in the address, as `en=`, while several events sent together had theirs in the request body, so the test searches both. And `epn.` marked a numeric parameter. We know this format only from watching it, and Google could change it, so expect to adjust the test one day.

Demand *exactly* one. A test for "at least one" misses [duplicate events](doc:concepts/tracking/duplicate-events), which are as common after a redesign as missing ones and harder to notice.

## Cases to include

- **Consent refused.** The same journey should send only what your policy allows. This is the failure with legal consequences.
- **The second page view** in a single-page app, where the first is often tracked and the rest are not.
- **The purchase**, on staging with the payment provider's test mode, ending on the real thank-you page. [Separating test data](doc:concepts/tracking/qa-environments) explains how to keep it out of reports.

Two faults belong to the test and not the site. If requests seem to be missing, set Playwright's `serviceWorkers` option to `'block'`.[^1] And a request body can come back empty in Chromium and WebKit when it was sent as a file or blob, according to a report in Playwright's issue tracker that was closed without a fix in October 2026.[^2] Check the address or the data layer in that case.

Playwright runs in Chromium, WebKit and Firefox.[^3] One engine is enough for this job. What each browser blocks is a separate question, covered in [cross-browser testing](doc:concepts/tracking/cross-browser-testing).

## Run it when tags change, not only when code does

A tag manager lets people change the live site without a code release, so a test tied to deployments never sees that change. Run the suite in three places: before a code release, after each container is published, and once a day against the live site with every vendor's requests intercepted. The daily run also catches a vendor changing its own script.

## Watch the live counts

A test covers the paths you thought of. For the rest, compare each protected event with something the tag cannot affect, such as purchases in analytics against orders in the shop. A drop in the ratio points to tracking; a drop in both is business.

Compare a day with the same weekday in earlier weeks, and alert on zero as well as on a drop. Keep a dated log of releases and container versions. Without one, finding out what changed on the day the count fell takes longer than the fix.

If data was lost, note the dates where report readers will see them. Most tools cannot fill the gap afterward, so do not promise that they will.
