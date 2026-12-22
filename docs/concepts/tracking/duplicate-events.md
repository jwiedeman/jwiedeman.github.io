---
title: "Duplicate events"
group: "When data is missing or wrong"
order: 4
summary: "How one action gets counted twice, how to tell the causes apart by counting requests, and which ad and analytics tools remove repeats for you."
status: proven
checked: 2026-12-22
sources:
  - url: https://www.analyticsmania.com/post/google-tag-manager-firing-twice/
    quotes:
      - "another reason might be GTM's preview mode"
      - "it sends two requests to Google Tag Manager"
  - url: https://developers.google.com/analytics/devguides/collection/ga4/views
    quotes:
      - "If you send manual pageviews without disabling pageview measurement, you may end up with duplicate pageviews."
      - "will send page_view events based on browser history changes even if you set send_page_view: false"
  - url: https://dom.spec.whatwg.org/
    quotes:
      - "event listener list and is not appended if it has the same type, callback, and capture"
  - url: https://developer.mozilla.org/en-US/docs/Web/API/EventTarget/addEventListener
    quotes:
      - "the second function will also be added to the list of event listeners for that target"
  - url: https://developers.google.com/analytics/devguides/collection/ga4/validate-ecommerce
    quotes:
      - "If the same ecommerce event is triggered twice with the same transaction ID, Google Analytics will only collect the first event and ignore the second event"
  - url: https://developers.facebook.com/docs/marketing-api/conversions-api/deduplicate-pixel-and-server-events/
    quotes:
      - "events are only deduplicated if they are received within 48 hours of when we receive the first event with a given `event_id`"
      - "The `eventID` from the Meta Pixel must match the `event_id` in the corresponding event coming from the Conversions API."
      - "Does not deduplicate events when only using one event source, that is browser-only or server-only."
      - "If you send us two consecutive browser events with the same information, we do not discard either."
  - url: https://developer.chrome.com/docs/devtools/network/reference
    quotes:
      - "To view the initiators and dependencies of a request, hold Shift and hover over the request"
      - "When a JavaScript statement causes a resource to be requested, hover over the Initiator column"
  - url: https://www.owox.com/blog/articles/duplicate-transactions-in-google-analytics.md
    quotes:
      - "The same ID should not be used across different users"
      - "only works for data collected through web streams, not app streams"
      - "With an empty or constant ID, real orders are thrown away."
  - url: https://groups.google.com/g/adwords-api/c/_Uh0sKeWEgk
    quotes:
      - "Google ads recognizes and omits the duplicate if two conversions share the same ID"
  - url: https://www.affiversemedia.com/google-analytics-purchase-deduplication/
    quotes:
      - "Google announced the news on December 11th, 2026, and the feature is in beta at present."
      - "Google is supporting this matching capability across the Google tag, Data Import, Measurement Protocol, and the Data Manager API."
---

Do the action once and count the requests in the browser's Network tab. If there are two, the page sends the event twice and you need to find the second sender. If there is one but the report shows two, the second copy usually comes from a server, or from a page that was loaded again.

Turn Tag Manager's preview off first. In preview it makes two requests for `gtm.js`, which looks like a double installation and is not.[^1]

## Tell the causes apart

| What is doubled | Cause | Fix |
|---|---|---|
| Everything, from the first page view | The tag is installed twice, often by a plugin or theme setting and again by hand or in a tag manager | Remove one. Search the page source and the tag manager for the ID |
| Only page views, in a single-page app | Automatic page views plus your own | [Choose one](#page-views-in-single-page-apps) |
| One kind of click, more each time a pop-up is opened | A listener attached again and again | [Attach it once](#listeners-attached-twice) |
| Purchases, hours or days apart | The confirmation page was reloaded, bookmarked or opened from an email | [Send each order once](#send-each-order-once) |
| Conversions in an ad platform, but not in analytics | Browser and server both report, or two conversion actions count the same sale | [Share an ID](#which-tools-remove-repeats) |

Look at the two requests side by side. The **Initiator** column shows which script sent each,[^7] and differing parameters give away a second setup: one copy has your custom fields, the other does not. If the copies go to different account IDs, that is not duplication. See [tag conflicts](doc:concepts/tracking/tag-conflicts).

## Page views in single-page apps

Google Analytics shows the trap well. Sending your own page views without turning off the automatic ones can double them, and `send_page_view: false` is not enough: enhanced measurement still sends one whenever the browser history changes, until you turn that option off as well.[^2] See [single-page apps](doc:concepts/tracking/spa-tracking).

## Listeners attached twice

The browser ignores a second `addEventListener` call only when the type, the function and the capture setting are all the same.[^3] An anonymous function is a new one every time the line runs, so it is added again.[^4] Code that runs on every render or every pop-up therefore stacks up listeners.

Keep a named function outside the repeated code, or attach one listener to the document when the page loads:

```js
document.addEventListener('click', (e) => {
  if (e.target.closest?.('[data-track="signup"]')) {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ event: 'signup_click' });
  }
});
```

Ignoring clicks for a second after the first hides this fault instead of fixing it.

## Send each order once

The best place is the server: mark the order as reported, and print the tracking code only the first time the confirmation page is shown. If you cannot change the server, remember the order in the browser:

```js
function trackOrderOnce(order) {
  const key = 'tracked_order_' + order.transaction_id;
  try {
    if (localStorage.getItem(key)) return;
    localStorage.setItem(key, '1');
  } catch { /* storage is blocked: send anyway */ }
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event: 'purchase', ecommerce: order });
}
```

This does not cover someone who opens the confirmation email on another device. An order ID catches some of those repeats, as the next section shows; only the flag on the server catches them all. Both samples are plain browser code, not tested in a live shop.

## Which tools remove repeats

| Tool | What it removes |
|---|---|
| Google Analytics | A second ecommerce event with the same transaction ID, even if the values changed.[^5] For purchases, Google limits this to the same user and to websites, not apps, according to OWOX, which quotes its help page.[^8] Matching the tag's orders with those from a server or an import is a beta announced in December 2026[^10] |
| Google Ads | A second conversion with the same transaction ID, from the tag or the API, according to its API support team.[^9] See [stop duplicate conversions](doc:google-ads/setup/track-events#stop-duplicate-conversions) |
| Meta | A browser copy and a server copy with the same event name and ID, received within 48 hours. Meta describes no such check for two browser copies; when matching by browser ID instead, it says it keeps both[^6] |

So an ID protects orders in Google Analytics, but not leads or clicks, and in Meta you cannot count on it to repair a pixel that fires twice. [Deduplicate pixel and server events](doc:meta-ads/setup/deduplication) has the details.

The ID must be the real order number. In Google Analytics, a fixed or empty value makes different orders look like repeats, and sales disappear.[^8]

## Afterwards

Removing a duplicate makes the numbers fall. Tell the people who read the reports before you publish, note the date, and expect automated bidding to need time to adjust to fewer conversions.
