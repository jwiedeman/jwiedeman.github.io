---
title: Track conversions
summary: Create each conversion in Realize under Tracking → New Conversion as URL-based, event-based, engagement or codeless; event-based ones need a _tfa.push call with the exact event name, plus revenue and orderid for purchases.
status: reviewed
checked: 2026-12-16
sources:
  - https://developers.taboola.com/pixel/docs/defining-conversions
  - https://developers.taboola.com/pixel/docs/add-event-pixels-manually
  - https://developers.taboola.com/pixel/docs/track-dynamic-conversion-values
  - https://developers.taboola.com/pixel/docs/make-purchase-event
  - https://developers.taboola.com/pixel/docs/automatic-event-tracking
  - https://developers.taboola.com/pixel/docs/submitting-first-party-data
  - https://realize.com/help/en/articles/3878110-defining-and-creating-conversions
  - https://realize.com/help/en/articles/10441626-tracking-dynamic-conversion-values
  - https://realize.com/help/en/articles/8890419-implementing-the-taboola-pixel-using-google-tag-manager
order: 2
---

A conversion is a rule in Realize. Data arriving from the pixel or a server counts only once a rule matches it. Create rules under **Tracking → + New Conversion**.

## Choose a type

| Type | Counts when | Needs code |
|---|---|---|
| **URL-based** | A page whose address equals or contains your text loads | No, the base pixel is enough |
| **Event-based** | Your page or server sends an event with this rule's event name | Yes |
| **Engagement** | A visitor passes a time-on-site or session-depth threshold | No |
| **Codeless** | A click, form or page you picked in Taboola's point-and-click tool happens | No |
| **Import from GTM** | Realize scans your GTM container and offers the events it finds | No |

Taboola is also rolling out **automatic event tracking**, which records clicks on your landing page as events named `auto_...` under **Tracking → Active Events**. You can turn any of them into a conversion.

## Settings on each rule

| Setting | What it does |
|---|---|
| Category | Required. Purchase, lead, registration and so on. For an event rule it suggests an event name such as `make_purchase` or `complete_registration` |
| Event name | Must match your code exactly, including case |
| Value | A fixed value per conversion. Leave it empty if you send a dynamic value |
| Click-through window | [[fact:taboola#click_window]] |
| View-through window | [[fact:taboola#view_window]] |
| Include in total conversions | Only included rules feed the **Conversions** column and automatic bidding. Changing it rewrites the last 30 days of reports |
| Include in total value | The same for revenue |
| Aggregation type | How repeated events are combined. Taboola's deduplication notes mention a "last value" rule; we did not find the full list of options |

## Send the event

On the page or in the callback where the action completes:

```html
<script>
  _tfa.push({notify: 'event', name: 'complete_registration', id: <account_id>});
</script>
```

For a purchase, use the `make_purchase` event name and add the order details:

```html
<script>
  _tfa.push({
    notify: 'event',
    name: 'make_purchase',
    id: <account_id>,
    revenue: '49.90',
    currency: 'USD',
    orderid: 'ORDER-12345',
    quantity: 1
  });
</script>
```

Neither sample was run. `revenue` is a plain number without thousands separators. `currency` is needed when it differs from the account currency; accepted codes are [[fact:taboola#currencies]]. Send `orderid` so that repeated firings of the same order can be [deduplicated](doc:taboola/use/attribution#duplicate-conversions).

In GTM, create a **Taboola Pixel** tag, choose **Event Pixel** and the event name, fill revenue and currency from variables, and set it to fire **once per event**.

## Hashed email and demographics

You can add a SHA-256 hash of the lowercased email as `unified_id`, and age and gender as `demo`, to the `page_view` call. Taboola says not to send anything for people under 18 and to send demographics only with consent. This improves matching; it is optional.
