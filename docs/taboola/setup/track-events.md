---
title: Track conversions
summary: Create a rule in Realize under Tracking → + New Conversion, based on a URL, an event, engagement or a point-and-click selection; event rules also need a _tfa.push call with the same event name.
status: proven
checked: 2026-12-22
sources:
  - url: https://developers.taboola.com/content.json#pixel/docs/defining-conversions
    quotes:
      - "modal opens, where you choose how to track the conversion"
      - "Track when a visitor reaches a specific page or URL pattern"
      - "Track on-page behavior, like time on site or session depth"
      - "Point and click to turn buttons, forms, or page visits into conversions, with no code needed"
      - "This can range from 1-30 days; the default is 30 days"
      - "This can range from 1-24 hours; the default is 24 hours"
      - "Changing this setting will affect reports for the past 30 days"
      - "won't bid for these particular conversions"
      - "take approximately 30 minutes from firing until you see the conversion"
  - url: https://developers.taboola.com/content.json#pixel/docs/import-conversions-from-gtm
    quotes:
      - "option appears only when your account has a connected Google Tag Manager container"
  - url: https://developers.taboola.com/content.json#pixel/docs/codeless-conversions
    quotes:
      - "Use the codeless tool for other stores. However, do <strong>not</strong> use it to track <strong>purchase events"
      - "The selectors used to identify elements are based on the page structure at the time the rules were created"
      - "Rules are saved with specific language text and won't work in other languages"
      - "You cannot track events in"
  - url: https://developers.taboola.com/content.json#pixel/docs/automatic-event-tracking
    quotes:
      - "is rolling out gradually and may not be available on your account yet"
      - "it automatically tracks clicks on your landing page and reports them as events"
  - url: https://developers.taboola.com/content.json#pixel/docs/add-event-pixels-manually
    quotes:
      - "Your web page must refer to the"
      - "leave this field blank"
  - url: https://developers.taboola.com/content.json#pixel/docs/make-purchase-event
    quotes:
      - "Include in total value"
      - "Make sure that both fields are checked"
  - url: https://realize.com/help/en/articles/10441626-tracking-dynamic-conversion-values
    quotes:
      - "Revenue should populate with an integer or decimal value, without commas"
      - "If the currency used for the conversion is different to the default for your Realize account, then you must pass it via the currency param"
  - url: https://realize.com/help/en/articles/8890419-implementing-the-taboola-pixel-using-google-tag-manager
    quotes:
      - "select Once per Event under tag firing options"
      - "Choose ‘Event Pixel’ and choose the Event Name you would like to implement from the drop down"
  - url: https://developers.taboola.com/content.json#pixel/docs/optimizing-for-engagement
    quotes:
      - "10 seconds per session and 2 pageviews"
      - "30 seconds per session"
order: 2
---

A conversion is a rule in Realize. An event from your site counts only when a rule matches it. Create one under **Tracking → + New Conversion**, which first asks how you want to track it.[^1]

## Choose a method

| Method | Counts when | Watch out for |
|---|---|---|
| **URL-based** | An address that equals or contains your text loads[^1] | A thank-you page people can reload or bookmark |
| **Event-based** | Your code sends the rule's event name | Needs a developer or a tag manager |
| **Engagement** | A visitor passes a time or page-depth threshold. The ready-made ones are 10 seconds with 2 page views, or 30 seconds[^9] | Easy to reach, so a weak goal to bid on |
| **Codeless** | A button, form or page you clicked in Taboola's tool is used[^1] | See below |
| **Import from Google Tag Manager** | An event found in your container fires | Offered only if the container is connected to Realize[^2] |

Codeless rules break when the page changes, because they depend on its structure, and when it is translated, because they store the button text. They cannot see Heyflow forms or some iframes. Taboola says not to use them for purchases, since the tool cannot tell whether the order went through on the server.[^3]

**Automatic event tracking** is being rolled out account by account. The pixel records clicks by itself and lists them under **Tracking → Active Events**, where you can turn one into a conversion.[^4]

## Settings that change your numbers

- **Conversion windows**: after a click, [[fact:taboola#click_window]]; after a view, [[fact:taboola#view_window]].[^1] See [attribution](doc:taboola/use/attribution).
- **Include in total conversions**: automated bidding ignores rules that are left out. Turning it on or off also rewrites the last 30 days of reports, so note the date.[^1]
- **Include in total value**: keep both this and the setting above on for purchases.[^6]
- **Fixed value**: leave it blank if your code sends the amount.[^5]

Include only the action you would pay for. If page views and purchases both count, bidding chases the page views, because they are cheaper.

## Send the event

Run this where the action completes, on a page that already has the base pixel. The name must match the rule's **Event Name** exactly:[^5]

```html
<script>
  _tfa.push({notify: 'event', name: 'complete_registration', id: <account_id>});
</script>
```

For a purchase, add the order:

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

We have not run either sample. Write `revenue` without commas, and always send `currency` when it differs from the account's.[^7] Send `orderid` so that two real orders of the same amount are [not merged](doc:taboola/use/attribution#duplicate-conversions). The [parameter list](doc:taboola/reference/events#pixel-parameters) has the rest.

In Google Tag Manager, use the **Taboola Pixel** tag type, choose **Event Pixel** and the event name, map revenue and currency to variables, and set the tag to fire **Once per Event**.[^8]

Realize shows a conversion about 30 minutes after the event fires.[^1]
