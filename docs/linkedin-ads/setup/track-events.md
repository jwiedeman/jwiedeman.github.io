---
title: Track conversions
summary: Create a conversion rule in Campaign Manager, count it by detected action, by URL or by a lintrk call with the rule's ID, and attach it to the ad sets that should get credit.
status: proven
checked: 2026-12-22
sources:
  - url: https://www.linkedin.com/help/lms/answer/a425606
    quotes:
      - "Click the Create conversion button and select Insight Tag conversion."
      - "Click Measure on the left menu, then click Conversion tracking."
      - "A zero value will be used for each conversion event."
      - "This is required in case we don't receive a value from the connected source."
      - "Website Actions automatically collects and tags all the actions potential buyers perform on your website"
      - "Page load conversions are counted when LinkedIn member accounts visit pages on your website."
      - "Add an event-specific code to a link or button on your website to define which actions conversions are counted for."
      - "Event-specific image pixel conversions are less accurate, since they only enable third-party cookies, and you can't use enhanced conversion tracking with image pixel."
      - "Conversions will only be tracked when attached to an ad set."
      - "The source status will show as Unverified until there is traffic on your website"
      - "We'll only automatically associate ad sets that are either Active, Draft, or Paused."
  - url: https://www.linkedin.com/help/lms/answer/a1377941
    quotes:
      - "Website Actions are typically available within 24 hours after you add your Insight Tag to your website."
      - "In some cases, it can take up to 72 hours for Website Actions to become available."
      - "these conversions won't be active until you review and approve them"
      - "We group together different URLs with identical page titles in Campaign Manager"
  - url: https://www.linkedin.com/help/lms/answer/a1464397
    quotes:
      - "Starts with - Use when you have dynamic parameters at the end of your URL."
      - "Use to count conversions when member accounts visit this exact URL on your site."
      - "Only include www if it appears in your URL as a site visitor would see it."
  - url: https://www.linkedin.com/help/lms/answer/a7488563
    quotes:
      - "window.lintrk('track', { conversion_id: add conversion id number, conversion_type: add conversion type, conversion_currency: 'add conversion currency', conversion_value: add conversion value });"
      - "You can send dynamic conversion values for event-specific conversions with your Insight Tag using dynamic parameters."
      - "Three-character currency code corresponding to value"
  - url: https://learn.microsoft.com/en-us/linkedin/marketing/conversions/deduplication
    quotes:
      - "invoke the window.lintrk function by passing in the event_id property along with the conversion_id in the second argument"
      - "Assign the eventId to the _linkedin_event_id property on the global window namespace before the Insight Tag base code executes."
      - "The GTM V2 template is extended to support the Event ID field for deduplication."
  - url: https://www.linkedin.com/help/lms/answer/a489395
    quotes:
      - "Last signal was received in the past three days."
      - "Last signal was received between four and seven days ago."
      - "Last signal was received more than seven days ago."
order: 2
---

LinkedIn does not take free-form event names. Every conversion is a **rule** you create first, with a type, a value and a [window](doc:linkedin-ads/use/attribution). The site then tells LinkedIn when the rule is met. You need the [Insight Tag](doc:linkedin-ads/setup/install) in place.

## Create the rule

1. Open [[fact:linkedin-ads#conversions_path]] and click **Create conversion → Insight Tag conversion**.
2. Name it, and choose a type from the [list](doc:linkedin-ads/reference/events).
3. Set the value: the same for every conversion, or dynamic with a default for when none arrives. "No value" records zero.
4. Choose the click and view windows and the attribution model.
5. Choose the tracking method (next section).
6. Review the ad sets LinkedIn selected, and click **Create**.[^1]

A rule records nothing unless it is attached to an ad set. LinkedIn attaches only Active, Draft and Paused ones by itself.[^1]

## Choose how it is counted

| Method | Counts when[^1] | Use it for |
|---|---|---|
| **Website actions** | LinkedIn detects a click, page visit or form submission that you picked from its list | Setup without code |
| **Page load** | An address matching your rule is visited | Thank-you pages |
| **Event-specific** | Your code calls `lintrk` | Forms that do not change the address, single-page apps, order values |
| **Image pixel** | An image on the page loads | Places where scripts cannot run. Less accurate: third-party cookies only, no enhanced conversion tracking |

**Website actions** usually appear within 24 hours of installing the tag, but can take up to 72. Different pages with the same title are grouped as one, so give your thank-you pages distinct titles. LinkedIn also drafts conversions from what it finds; they stay inactive until you approve them.[^2]

**Page load** rules match an address that starts with, equals or contains your text. "Equals" is exact, so a query string on the thank-you page breaks it; use "Starts with" there. Include `www` only if visitors see it.[^3]

## Event-specific code

Call this when the action succeeds, not when the button is clicked. We have not run it; the fields come from LinkedIn's help and developer pages.[^4][^5]

```js
window.lintrk('track', {
  conversion_id: 12345678,        // from the conversion rule
  conversion_value: 149.00,       // only for a dynamic value
  conversion_currency: 'USD',
  event_id: 'ORDER-10001'         // only if your server sends it too
});
```

LinkedIn documents dynamic values for event-specific conversions only.[^4] For a page-load conversion that your server also reports, set `window._linkedin_event_id` before the base code runs. In Google Tag Manager, fill the template's **Event ID** field.[^5] [Deduplication](doc:linkedin-ads/setup/server-side#deduplication) explains why both sides need the same ID.

## Check it

Trigger the conversion yourself, then look at the **Status** on the Conversion tracking page. It reads Unverified until the site has sent something.[^1] After that:[^6]

| Status | Last signal |
|---|---|
| Active | Within 3 days |
| No recent activity | 4 to 7 days ago |
| Inactive | More than 7 days ago |

A rule for a rare event, such as a demo request, will drift to Inactive without being broken.
