---
title: Track events
summary: Clarity detects nine common actions by itself as smart events; you can define more without code, send your own with clarity('event'), label sessions with clarity('set'), and keep chosen sessions with clarity('upgrade').
status: reviewed
checked: 2026-12-16
sources:
  - https://learn.microsoft.com/en-us/clarity/setup-and-installation/smart-events
  - https://learn.microsoft.com/en-us/clarity/setup-and-installation/clarity-api
  - https://learn.microsoft.com/en-us/clarity/faq
  - https://learn.microsoft.com/en-us/clarity/third-party-integrations/google-tag-manager
order: 5
---

## Smart events, without code

Clarity looks for nine kinds of action and labels sessions that contain them: **Purchase**, **Add to Cart**, **Begin Checkout**, **Contact Us**, **Submit Form**, **Request Quote**, **Sign Up**, **Login** and **Download**. If it finds none on your site, the list is empty.

Admins can add up to 20 more in **Settings → Smart events → New event**, built from button clicks, page visits, auto events or API events. Smart events appear on the dashboard, as filters, in funnels and on the recording timeline. Auto events can be hidden and edited; your own can be deleted.

## Events from code

```js
window.clarity('event', 'newsletter_signup');
```

Each call is logged separately and shows up with the smart events. Events carry a name only, no value or properties. API events cannot be edited or deleted in settings; stop sending them to remove them.

## Custom tags

Tags are key-value labels on a session, used for filtering and segments. A value can be a string or an array of strings.

```js
window.clarity('set', 'plan', 'pro');
window.clarity('set', 'experiment', ['checkout_v2', 'banner_b']);
```

There is no limit on distinct tags across the site, but a single page can carry at most 128; the rest are ignored. New tags take 30 minutes to 2 hours to appear as filters.

## Keep a session's recording

Above [[fact:microsoft-clarity#recordings_per_day]], Clarity samples which recordings it keeps. Marking a session asks Clarity to prefer it:

```js
window.clarity('upgrade', 'reached_checkout');
```

The second argument is your reason, shown for your own reference.

The samples on this page follow Microsoft's API reference and were not run against a live project. With the npm package the same calls are `Clarity.event(name)`, `Clarity.setTag(key, value)` and `Clarity.upgrade(reason)`. In Google Tag Manager, the official Clarity template has fields for custom tags and IDs.

Do not put personal data in event names or tag values. Unlike custom user IDs, they are not hashed.
