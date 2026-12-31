---
title: Event serialization
summary: Event serialization stops Adobe Analytics counting the same success event twice. Set the event to Use Event ID, then send s.events = "event1:ID" with a unique ID of up to 20 bytes.
status: proven
checked: 2026-12-30
sources:
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/vars/page-vars/events/event-serialization.md
    quotes:
      - "Event serialization is the process of implementing measures to prevent duplicate events from entering Analytics reporting"
      - "You must first set an event's [!UICONTROL Unique Event Recording] to [!UICONTROL Use Event ID] in report suite settings"
      - "`event1:ABC` and `event2:ABC` are both counted in reporting"
      - "De-duplication happens globally across all visitors"
      - "De-duplication does not expire"
      - "Valid values are alpha-numeric characters up to 20 bytes in length"
      - "then the system truncates it to the first 20 bytes"
      - "If an event has serialization enabled but does not contain a serialization ID, the event is always counted"
      - "Data Sources does not support event serialization or de-duplication"
      - "use the [`purchaseID`](../purchaseid.md) variable instead"
      - "set `xdm.commerce.productListAdds.id` to the desired serialization value"
      - "set `xdm._experience.analytics.event1to100.event20.id` to the desired serialization value"
      - "where each event contains an [!UICONTROL Event ID] field"
      - "event serialization uses `data.__adobe.analytics.events`, following AppMeasurement string syntax"
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/admin/tools/manage-rs/edit-settings/conversion-var-admin/c-success-events/success-event.md
    quotes:
      - "**[!UICONTROL Edit Settings]** > **[!UICONTROL Conversion]** > **[!UICONTROL Success Events]**"
      - "Subsequent counts to a given event in the same visit are ignored. This type of event serialization does not require any implementation changes."
      - "Subsequent counts to a given event with the same event ID are ignored."
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/vars/page-vars/purchaseid.md
    quotes:
      - "all conversion data (such as eVars and events) do not show in reporting"
      - "Purchase ID's apply to all visitors and expire after 37 months"
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/export/analytics-data-feed/c-df-contents/datafeeds-reference.md
    quotes:
      - "Lists each event that was counted as a duplicate"
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/technotes/latency.md
    quotes:
      - "The more features enabled on a report suite, the more difficult it is to recover from latency."
order: 5.5
---

Event serialization in Adobe Analytics keeps one action from being counted twice, for example when someone reloads a confirmation page.[^1] You turn it on for each event in the report suite, then either let Adobe count the event once per visit or send an ID that makes each action unique.[^2]

## Choose a method

| Method | Counts | Code change | Use it for |
|---|---|---|---|
| **Record Once Per Visit**[^2] | The first time in each visit | None | "Did this visit reach the form?" |
| **Use Event ID**[^2] | The first time each ID is seen, by anyone, ever[^1] | Send an ID with the event | Sign-ups, leads, applications: anything with its own number |
| **`purchaseID`** | The first time each order ID is seen, for [[fact:adobe-analytics#purchaseid_expiry]][^3] | Send the order number | The `purchase` event. Adobe says to use it there instead of an event ID[^1] |

Once Per Visit is simpler, but it undercounts when a person can honestly do the thing twice in one visit, such as downloading two files.

An event ID removes only that event. A repeated `purchaseID` removes every eVar and event on the hit.[^3] See [stop duplicate orders](doc:adobe-analytics/setup/ecommerce#stop-duplicate-orders).

## Turn it on

1. Open [[fact:adobe-analytics#rs_settings_path]] → **Conversion → Success Events**.[^2]
2. On the event's row, set **Unique Event Recording** to **Use Event ID** or **Record Once Per Visit**.[^2]
3. Click **Save**.

Do this before the code goes live. Adobe requires the setting for event IDs to work.[^1]

## Send the ID

**AppMeasurement**, or custom code in the Analytics extension: put a colon and the ID after the event.[^1]

```js
s.events = "event7:LEAD48213";               // one event
s.events = "event7:LEAD48213,event8:LEAD48213"; // the same ID on two events is fine
```

**Analytics extension:** in the **Set Variables** action, each event has an **Event ID** field.[^1]

**Web SDK:** put the ID in the event's `id` field.[^1]

```json
{
  "xdm": {
    "_experience": {
      "analytics": {
        "event1to100": { "event7": { "value": 1, "id": "LEAD48213" } }
      }
    }
  }
}
```

Commerce events work the same way, such as `commerce.productListAdds.id` for cart additions. With the `data` object, use the string format in `data.__adobe.analytics.events`.[^1] These samples follow Adobe's documentation and were not run against a report suite.

## Rules for the ID

- **Letters and numbers only, up to 20 bytes.** Longer IDs are cut to the first 20.[^1] A 36-character UUID loses its end, and its hyphens are not allowed, so do not use one as it is.
- **It must be the same on a reload.** Take it from the record the server created: a lead number, a ticket number. A random number made in the browser is new each time and stops nothing.
- **It must differ between people.** Adobe compares IDs across all visitors, with no expiry.[^1] If you send `event7:newsletter`, the first sign-up counts and every later one is ignored, for good.
- **Each event has its own list.** `event1:ABC` and `event2:ABC` both count.[^1]
- **No ID means no protection.** An event that arrives without one is always counted.[^1]

## Check that it works

Send the same event and ID twice to a development report suite, then once with a new ID. The report should show two. In a [data feed](doc:adobe-analytics/reference/data-feed-columns), the `duplicate_events` column names the events that were dropped as duplicates.[^4]

Rows uploaded through Data Sources are never deduplicated.[^1] Adobe also counts serialization among the features that make a delayed report suite slower to catch up,[^5] so use it on the events that need it, not on all of them.
