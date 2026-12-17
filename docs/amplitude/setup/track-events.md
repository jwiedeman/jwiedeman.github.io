---
title: Track events
summary: Send events with track(), set user properties with identify(), record revenue with the Revenue class, and assign accounts with setGroup().
status: reviewed
checked: 2026-12-16
sources:
  - https://amplitude.com/docs/sdks/analytics/browser/browser-sdk-2/track-events
  - https://amplitude.com/docs/sdks/analytics/browser/browser-sdk-2/autocapture
  - https://amplitude.com/docs/get-started/select-events
  - https://amplitude.com/docs/data/limits-and-quotas
order: 3
---

## Send an event

```javascript
amplitude.track("Song Played", { genre: "jazz", source: "playlist" });
```

Keep the number of event names small and use properties for variations. A project holds 2,000 event types, 2,000 event properties and 1,000 user properties by default; anything beyond is stored but cannot be queried. String values over [[fact:amplitude#string_limit]] are cut off. Names are case sensitive.

To set the time, an `insert_id` or other fields, pass an event object: `amplitude.track({ event_type: "Song Played", event_properties: {...}, insert_id: "..." })`.

## Set user properties

User properties describe the person. Amplitude copies their current values onto every later event, so you can segment by the plan someone had at the time.

```javascript
const id = new amplitude.Identify()
  .set("plan", "pro")
  .setOnce("first_plan", "free")
  .add("logins", 1);
amplitude.identify(id);
```

Identify calls are not counted as events for billing. A single user whose properties change more than 1,800 times an hour may have updates dropped.

## Revenue

```javascript
const purchase = new amplitude.Revenue()
  .setProductId("pro-annual")
  .setPrice(120)
  .setQuantity(1)
  .setRevenueType("subscription")
  .setCurrency("USD");
amplitude.revenue(purchase);
```

This sends a `revenue_amount` event. Revenue is `price × quantity` unless you set a total with `setRevenue()`. Without `setCurrency()`, no currency conversion happens. These samples follow Amplitude's reference and were not run.

## Accounts and groups

`amplitude.setGroup("company", "Acme Inc")` attaches the user to a group, which persists like a user property. Reporting by group needs the paid Accounts add-on.

## Campaigns and click IDs

With attribution on (the default), the SDK reads `utm_source`, `utm_medium`, `utm_campaign`, `utm_term`, `utm_content`, `utm_id`, the referrer, and the click IDs `gclid`, `gbraid`, `wbraid`, `dclid`, `fbclid`, `msclkid`, `ttclid`, `twclid`, `li_fat_id`, `rdt_cid` and `ko_click_id`. It records them two ways by default: as user properties (current campaign plus first-touch `initial_*` values) and as properties on each event. Your own domain is excluded as a referrer.

In single-page apps, call `init()` before your router rewrites the address, or the campaign is lost.

## Page views in single-page apps

Autocapture sends `[Amplitude] Page Viewed` on load and whenever the address changes through the History API, so you do not need to add page views yourself. If you do track them manually, turn off `pageViews` to avoid counting twice.

## Change or drop events before sending

Enrichment plugins, added with `amplitude.add({ name, execute })`, receive each event and can change it or return `null` to drop it. Use one to remove a property that should never leave the browser.

The automatic events are listed in the [event reference](doc:amplitude/reference/events).
