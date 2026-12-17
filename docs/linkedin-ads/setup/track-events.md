---
title: Track conversions
summary: Create a conversion rule in Campaign Manager and count it either when a URL loads or when your code calls lintrk with the conversion's ID; then attach it to the ad sets that should get credit.
status: reviewed
checked: 2026-12-16
sources:
  - https://www.linkedin.com/help/lms/answer/a425606
  - https://www.linkedin.com/help/lms/answer/a528686
  - https://www.linkedin.com/help/lms/answer/a426359
  - https://www.linkedin.com/help/lms/answer/a423304
  - https://learn.microsoft.com/en-us/linkedin/marketing/conversions/deduplication
order: 2
---

LinkedIn does not take free-form event names. Every conversion is a **rule** you create first, with a type, a value and a [window](doc:linkedin-ads/use/attribution). The site then tells LinkedIn when the rule is met.

## Create the rule

1. Open [[fact:linkedin-ads#conversions_path]] and click **Create conversion → Insight Tag conversion**.
2. Name it, and choose a type from the [list of types](doc:linkedin-ads/reference/events).
3. Set the value: the same value every time, a dynamic value from your code, or none. "None" records zero for every conversion.
4. Choose the click and view windows and the attribution model.
5. Choose how it is counted (next section).
6. Review the ad sets LinkedIn selected. Only ad sets associated with a rule can be credited with it.

## Choose how it is counted

| Method | Counts when | Use it for |
|---|---|---|
| **Website actions** | LinkedIn detects the action on your domain; you pick it from a list | Quick setup without code |
| **Page load** | A URL matching your rule loads | Thank-you pages with their own address |
| **Event-specific** | Your code calls `lintrk` | Forms that submit without changing URL, single-page apps, purchases with values |
| **Image pixel** | A 1×1 image loads | Places where scripts cannot run. Third-party cookies only, less accurate, no enhanced conversion tracking |

## Event-specific code

The rule shows a conversion ID. Call this when the action succeeds. Not run by us; the shape follows LinkedIn's developer docs.

```js
window.lintrk('track', {
  conversion_id: 12345678,         // from the conversion rule
  event_id: 'ORDER-10001'          // only if the Conversions API sends it too
});
```

LinkedIn's developer docs show only `conversion_id` and `event_id`. For a dynamic value, use the method LinkedIn shows when you choose dynamic value on the rule; we could not confirm the parameter names from public documentation.

For a page-load conversion that the server also reports, set `window._linkedin_event_id = '...'` before the base code runs.

## Counting repeats

Insight Tag conversions count once per member per window, except **Purchase** and **Add to cart**, which count every time. Conversions from the Conversions API, CRM or CSV count every time, for every type.

## Check it

The rule's **Status** column reads **Unverified** until a tagged page sends it. Trigger the conversion yourself, then check again later.
