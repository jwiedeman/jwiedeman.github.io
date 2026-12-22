---
title: Track success events
summary: Configure each custom event as counter, numeric or currency in report suite settings, send it in s.events or its XDM field, and serialize the ones that must not double count.
status: proven
checked: 2026-12-22
sources:
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/vars/page-vars/events/events-overview.md
    quotes:
      - '`event1` - `event1000`: Custom events, set however you''d like.'
      - 'The number of available events depends on your organization''s Analytics contract.'
      - 'make sure that you create and configure them under [Success events]'
      - 'Events created in report suite settings are counter events by default.'
      - 'Counter events do not support currency or decimal values.'
      - 'Currency events automatically convert to the report suite''s currency if the report suite currency and the `currencyCode` variable do not match.'
      - 'They are useful to help calculate shipping costs, discounts, or refunds.'
      - 'except they do not use currency conversion'
      - 'This variable is case-sensitive.'
      - 's.events = "event1=2,event2";'
      - 'An optional text field for serialization.'
      - 'An optional text field for an event value.'
      - '`eventx.value` is used to specify the amount to increment. `eventx.id` is used for [serialization]'
      - 'any events set in the XDM object are overwritten and not sent to Adobe Analytics'
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/vars/page-vars/events/event-serialization.md
    quotes:
      - '`event1:ABC` and `event2:ABC` are both counted in reporting'
      - 'De-duplication happens globally across all visitors.'
      - 'De-duplication does not expire.'
      - 'Valid values are alpha-numeric characters up to 20 bytes in length.'
      - 'then the system truncates it to the first 20 bytes'
      - 'the event is always counted'
      - 'Data Sources does not support event serialization or de-duplication.'
      - 'use the [`purchaseID`](../purchaseid.md) variable instead'
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/admin/tools/manage-rs/edit-settings/conversion-var-admin/c-success-events/success-event.md
    quotes:
      - '**[!UICONTROL Edit Settings]** > **[!UICONTROL Conversion]** > **[!UICONTROL Success Events]**'
      - 'You can change the event type between counter and numeric without losing access to previously captured data.'
      - 'Different event types use separate data tables, and cannot be used simultaneously.'
      - 'such as the number of coupons used in an order'
      - 'Subsequent counts to a given event in the same visit are ignored. This type of event serialization does not require any implementation changes.'
      - 'Subsequent counts to a given event with the same event ID are ignored.'
      - 'it gives full attribution credit to all dimension items in the visit'
      - 'You can enable participation for up to 100 custom events.'
      - 'consider it good or bad if a given custom event (metric) goes up'
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/vars/config-vars/linktrackevents.md
    quotes:
      - 'The following three criteria must be met to include metrics in link tracking hits'
      - 'If this variable is not defined, all events are included in link tracking image requests.'
      - 'If you set events in Analytics extension''s custom code editor, you must include the event in `linkTrackEvents` using custom code as well.'
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/vars/config-vars/linktrackvars.md
    quotes:
      - 'However, Adobe provided AppMeasurement code in the Code Manager where this variable is set to `"None"`.'
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/technotes/latency.md
    quotes:
      - 'Implementing more than 20 events on the same page'
      - 'More than 20 values in the products variable'
      - 'The more features enabled on a report suite, the more difficult it is to recover from latency.'
order: 5
---

In Adobe Analytics a metric you define is a **success event**: `event1` to `event1000`, as many as your contract allows,[^1] plus the built-in commerce events in [the events reference](doc:adobe-analytics/reference/events). Configure each event before you send it.[^1]

## 1. Configure the event

1. Open [[fact:adobe-analytics#rs_settings_path]] → **Conversion → Success Events**.[^3]
2. Find the event number, tick the row and enter a **Name**, such as "Newsletter sign-ups". Analysts see this name, not `event7`.
3. Choose the **Type**:

| Type | Holds | Example |
|---|---|---|
| Counter | Whole numbers; the default. `event1=3` counts three[^1] | Sign-ups, video starts |
| Numeric | Decimals, no currency conversion[^1] | Coupons used in an order[^3] |
| Currency | Decimals, converted from `currencyCode` to the report suite currency[^1] | Shipping, discounts, refunds[^1] |

4. Optionally set **Polarity** (whether up is good), **Visibility**, a **Description**, **Unique Event Recording** and **Participation**.[^3]
5. Click **Save**.

Switching between counter and numeric keeps history. Switching to or from currency makes earlier data unavailable in reports, because the types use separate data tables.[^3] Settle the type before launch.

## 2. Send it

AppMeasurement and the Analytics extension's custom code take a comma-separated, case-sensitive string.[^1] These examples follow Adobe's and were not run here:

```js
s.events = "event1";                    // count once
s.events = "event1=3,event2";           // count event1 three times
s.currencyCode = "USD";
s.events = "event5=9.99";               // currency event
s.events = "event7:ORD12345";           // serialized: counted once per ID
```

The Analytics extension has an **Events** section in the **Set Variables** action, with fields for a value and an event ID.[^1]

With the Web SDK, custom events sit in blocks of a hundred: `xdm._experience.analytics.event1to100.event1.value`, then `event101to200`, and so on to `event901to1000`. The `id` beside `value` is the serialization ID. With the `data` object, use `data.__adobe.analytics.events` in the string format above; it replaces any events set in XDM.[^1]

On a link-tracking hit (`s.tl()`), AppMeasurement can filter events out. If both `s.linkTrackVars` and `s.linkTrackEvents` are set, an event is sent only when `events` is listed in the first and the event itself in the second.[^4] Adobe's Code Manager file sets `linkTrackVars` to `"None"`,[^5] so an event can work on page views and vanish on clicks. The Analytics extension fills the lists for you, except for events set in custom code.[^4] See [link tracking](doc:adobe-analytics/setup/link-tracking).

## Stop double counting

A refresh of a confirmation page counts the event again. Two settings prevent it, under **Unique Event Recording**:

- **Record Once Per Visit**: later copies in the same visit are ignored. No code change.[^3]
- **Use Event ID**: send `event7:ID`. Adobe ignores every later hit with the same event and ID, from any visitor, forever. IDs are letters and numbers, up to 20 bytes. Longer ones are cut to 20, so two IDs that share their first 20 bytes count as one. An event without an ID is always counted.[^2]

Deduplication is per event: `event1:ABC` and `event2:ABC` both count. Data Sources uploads ignore serialization. For orders, use `purchaseID` instead;[^2] see [ecommerce](doc:adobe-analytics/setup/ecommerce).

## Participation

Turning on **Participation** for an event gives full credit to every page or value in the visit, for questions like "which pages took part in sign-ups". You can enable it for up to 100 events; beyond that, build participation as a calculated metric.[^3] See [calculated metrics](doc:adobe-analytics/use/calculated-metrics).

## Keep the event count per hit modest

Adobe lists more than 20 events on one page, event serialization, and more than 20 values in the products variable among the things that add processing and make a delayed report suite slower to recover.[^6] They are allowed, but do not add them by habit.
