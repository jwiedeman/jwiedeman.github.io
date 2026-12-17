---
title: Track success events
summary: Turn on and name each custom event in report suite settings, choose counter, numeric or currency, then send it in s.events or the matching XDM field. Serialize events that must not double count.
status: reviewed
checked: 2026-12-16
sources:
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/vars/page-vars/events/events-overview.md
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/vars/page-vars/events/event-serialization.md
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/admin/tools/manage-rs/edit-settings/conversion-var-admin/c-success-events/success-event.md
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/vars/config-vars/linktrackevents.md
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/vars/config-vars/linktrackvars.md
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/technotes/latency.md
order: 5
---

In Adobe Analytics a metric you define is a **success event**: `event1` to `event1000` (as many as your contract allows), plus the built-in commerce events in [the events reference](doc:adobe-analytics/reference/events). An event only shows in reports once it is configured.

## 1. Configure the event

1. Open [[fact:adobe-analytics#rs_settings_path]] → **Conversion → Success Events**.
2. Find the event number, tick the row and enter a **Name**, such as "Newsletter sign-ups". Analysts see this name, not `event7`.
3. Choose the **Type**:

| Type | Holds | Example |
|---|---|---|
| Counter | Whole numbers; the default. `event1=3` counts three | Sign-ups, video starts |
| Numeric | Decimals, no currency conversion | Coupons per order, rating |
| Currency | Decimals, converted from `currencyCode` to the report suite currency on arrival | Shipping, discount, refund |

4. Optionally set **Polarity** (whether up is good), **Visibility**, a **Description**, **Unique Event Recording** and **Participation**.
5. Click **Save**.

Switching between counter and numeric keeps history. Switching to or from currency hides earlier data, because each type lives in its own table. Settle the type before launch.

## 2. Send it

AppMeasurement and the Analytics extension's custom code take a comma-separated, case-sensitive string:

```js
s.events = "event1";                    // count once
s.events = "event1=3,event2";           // count event1 three times
s.currencyCode = "USD";
s.events = "event5=9.99";               // currency event
s.events = "event7:ORD12345";           // serialized: counted once per ID
```

The Analytics extension has an **Events** section in the **Set Variables** action, with fields for a value and an event ID.

With the Web SDK, custom events sit in blocks of a hundred: `xdm._experience.analytics.event1to100.event1.value`, then `event101to200`, and so on to `event901to1000`. The `id` beside `value` is the serialization ID. With the `data` object, use `data.__adobe.analytics.events` in the string format above.

On a link-tracking hit (`s.tl()`), AppMeasurement filters what it sends. When `s.linkTrackVars` or `s.linkTrackEvents` is set, an event is sent only if `events` is listed in `s.linkTrackVars` and the event itself is listed in `s.linkTrackEvents`. Adobe's Code Manager file sets `linkTrackVars` to `"None"`, so this bites most hand-written implementations: the event works on page views and vanishes on clicks. The Analytics extension fills both lists for you, except for events set in custom code. See [link tracking](doc:adobe-analytics/setup/link-tracking).

## Stop double counting

A refresh of a confirmation page counts the event again. Two settings prevent it, under **Unique Event Recording**:

- **Record Once Per Visit**: later copies in the same visit are ignored. No code change.
- **Use Event ID**: send `event7:ID`. Adobe ignores every later hit with the same event and ID, from any visitor, forever. IDs are alphanumeric, up to 20 bytes; longer ones are truncated, and an event without an ID is always counted.

Deduplication is per event: `event1:ABC` and `event2:ABC` both count. Data Sources uploads ignore serialization. For orders, use `purchaseID` instead; see [ecommerce](doc:adobe-analytics/setup/ecommerce).

## Participation

Turning on **Participation** for an event gives full credit to every page or value seen in the visit before it, for questions like "which pages took part in sign-ups". You can enable it for up to 100 events; beyond that, build participation as a [calculated metric](doc:adobe-analytics/use/calculated-metrics).

## Keep the event count per hit modest

Adobe lists more than 20 events on one page, event serialization and more than 20 products in one hit among the things that slow processing and lengthen recovery when a report suite falls behind. They are allowed, but do not add them by habit.
