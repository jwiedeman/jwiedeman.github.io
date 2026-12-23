---
title: Track conversions
summary: Add an Event Pixel with one of Quora's fixed labels where the conversion happens, or define a Custom Event by URL in Ads Manager; use an Event Pixel when you need a value or an event ID.
status: proven
checked: 2026-12-22
sources:
  - url: https://business.quora.com/resources/quora-pixel-explained
    quotes:
      - "installed on the specific page, or inline action event, of your website where a conversion event occurs"
      - "Custom Events measure conversions based on URL page loads. An Event Pixel is not needed, but the Base Pixel is still required"
      - "visit the \"Pixel & Events\" tab in your Ads Manager and click \"Setup Pixel.\" A prompt with instructions will appear"
      - "you can choose from 9 pre-set labels"
      - "Do not install Event Pixels on your landing page"
      - "Do not install Event Pixels on the first page of a form"
  - url: https://a.quora.com/qevents.js
    quotes:
      - 't!==undefined&&null!==t&&t.event_id!==undefined&&(e=t.event_id)'
      - '"number"!=typeof(e=t.value)&&"string"!=typeof e'
      - 'if(!r.length)throw new Error("Quora Pixel Error: Base pixel code is not installed properly.")'
  - url: https://business.quora.com/advertising/setup-guide
    quotes:
      - "filter for q.quora.com, and look for a &v={value} parameter on the request"
      - "qp('track', 'Generic', {event_id: '...'})"
      - "link it to the \"Event ID\" field on your Quora Pixel tag"
      - "a data-layer variable defaulting to an empty string"
  - url: https://newage.agency/en/blog/quora-ads/amp/
    quotes:
      - "Custom Events can also be defined based on matching a particular URL substring"
order: 2
---

Quora has two ways to count a conversion.[^1]

| | Standard event (Event Pixel) | Custom Event |
|---|---|---|
| Set up | Code on the page, or a tag manager tag | A URL rule in Ads Manager, no code |
| Tracks | Page loads and in-page actions | Page loads only |
| Needs the Base Pixel | Yes | Yes |

Choose the Event Pixel for anything with a price, and for anything you also send from your server. A Custom Event is only a URL rule, so there is no call to attach a value or an event ID to.

## Add an Event Pixel

1. On the Pixels & Events tab, click **Setup Pixel**, follow the prompt and pick the [label](doc:quora-ads/reference/events) that fits.[^1]
2. Put the code on the confirmation page, or run it from the action itself, such as a button click.[^1]
3. Keep it off landing pages and off the first page of a form.[^1] There it would count visitors as conversions.

With a value and an order number, the call looks like this. Both fields are read by the pixel script;[^2] we did not run it against a live account.

```html
<script>qp('track', 'Purchase', { value: 25.00, event_id: 'ORDER-10001' });</script>
```

It must come after the Base Pixel on the page. If no pixel has been set up, the script throws "Base pixel code is not installed properly".[^2]

To check the value, filter your browser's network tab for `q.quora.com` and look for `&v=` followed by your amount.[^3]

## Pixel and server together

If the [Conversion API](doc:quora-ads/setup/server-side) sends the same conversion, give the pixel call the same `event_id`. In Google Tag Manager, create a data layer variable that holds the ID, with an empty string as its default, and select it in the **Event ID** field of the Quora Pixel tag.[^3]

Use an ID both sides already know, such as the order number. A random ID made in the browser is useless unless you also pass it to the server.

## Add a Custom Event

In Ads Manager, create a Custom Event and give it the URL that marks the conversion. An agency guide says the rule can match part of a URL.[^4] The page must actually load and carry the Base Pixel,[^1] so a form that shows its thank-you message without a new URL needs an Event Pixel instead.
