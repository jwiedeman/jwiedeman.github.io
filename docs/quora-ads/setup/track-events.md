---
title: Track conversions
summary: Add an Event Pixel with one of Quora's fixed labels where the conversion happens, or define a Custom Event by URL in Ads Manager; only Event Pixels can track clicks, values and event IDs.
status: reviewed
checked: 2026-12-16
sources:
  - https://quoraadsupport.zendesk.com/hc/en-us/articles/115010466208-How-do-I-install-the-Quora-pixel
  - https://quoraadsupport.zendesk.com/hc/en-us/articles/360029101832-Standard-Events
  - https://quoraadsupport.zendesk.com/hc/en-us/articles/360021496211-What-are-the-differences-between-Standard-Events-and-Custom-Events
  - https://quoraadsupport.zendesk.com/hc/en-us/articles/360029101852-Custom-Events
  - https://quoraadsupport.zendesk.com/hc/en-us/articles/23065751885069-Conversion-API-Overview
  - https://quoraadsupport.zendesk.com/hc/en-us/articles/360001444792-How-do-I-track-multiple-conversion-events
order: 2
---

Quora has two ways to count a conversion.

| | Standard event (Event Pixel) | Custom Event |
|---|---|---|
| Set up | Code on the page, or a GTM tag | A URL rule in Ads Manager, no code |
| Tracks | Page loads and in-page actions such as a button click | Page loads only |
| Name | One of Quora's fixed [labels](doc:quora-ads/reference/events) | Anything you like |
| Conversion value | Yes | No |
| Limit | None stated | [[fact:quora-ads#custom_event_limit]] per account |

Quora recommends standard events where you can use them.

## Add an Event Pixel

1. On the Pixels & Events tab, go through **Setup Pixel** to the Event Pixel step.
2. Under **Event**, choose the label that fits.
3. Copy the code for your case and paste it unchanged:
   - **For Page Load Events:** right after the Base Pixel on the confirmation page.
   - **For Inline Action Events:** inside a click handler.
   - **For events with conversion value:** inside the handler, replacing the sample value with the real one.

To check the value, filter your browser's network tab for `q.quora.com` and look for `&v=` followed by your amount.

The labels are names only: Quora says they all behave the same. Their purpose is to let you choose one as the optimization target. A campaign optimizes for one event, but reports can show them all.

## Pixel and server together

If the [Conversion API](doc:quora-ads/setup/server-side) sends the same conversion, add an `event_id` to the pixel's track call so Quora counts it once. Quora's example (not run by us):

```html
<script>qp('track', 'Generic', {event_id: 'ORDER-10001'});</script>
```

In GTM, put a variable holding the ID into the Quora tag's **Event ID** field.

## Add a Custom Event

On the Pixels & Events tab, click **Create Event**, give it a name, a category and the URL rule that marks the conversion. The URL must be a page that loads and carries the Base Pixel. Name and description can be edited later; the URL rule and category cannot. Custom Event columns must be added to the performance table before they appear.
