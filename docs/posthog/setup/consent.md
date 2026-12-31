---
title: Consent and privacy
summary: Load the SDK opted out or in cookieless mode and switch it from your consent tool. Watch for reset(), which wipes the consent choice, and for location data that survives IP removal.
status: proven
checked: 2026-12-22
sources:
  - url: https://posthog.com/docs/privacy/data-collection
    quotes:
      - "Don't gate the snippet behind consent"
      - "Always load posthog-js. Control whether it captures data using the opt in and out APIs below."
      - "Initialize PostHog with opt_out_capturing_by_default: true"
      - "Flags still load while the user is opted out. The SDK sends /flags requests that include the distinct ID"
      - "Events already queued on the device can still be sent to PostHog after the user opts out."
      - "By default, the JavaScript SDK stores consent in localStorage, which belongs to one origin."
      - "Don't combine this with opt_out_capturing_by_default: true: PostHog then treats a visitor with no choice as opted out and sends cookieless events right away."
      - "Until one of them runs, PostHog sends no events."
      - 'opt_out_capturing_persistence_type: "cookie"'
      - "Discarding IP data does not remove location data."
      - "To stop location enrichment too, disable the GeoIP transformation in your project's transformations."
      - "Go to Settings > Project > General Find the IP data capture configuration setting"
      - "PostHog EU organizations: Automatically default to IP data capture disabled for GDPR compliance."
  - url: https://posthog.com/docs/libraries/js/1.x.x
    quotes:
      - "calling reset() after opt_in_capturing() silently stops capturing"
      - "Always reset() first, then opt in."
      - "Determines whether PostHog should respect the Do Not Track header when computing consent in ConsentManager. See ConsentManager Default false"
      - "Determines if users should be opted out of browser data storage by this PostHog instance by default, requiring additional logic to opt them into capturing by calling posthog.opt_in_capturing(). Default false"
      - "In this mode, PostHog will not set any cookies, or use session or local storage."
      - "Note that you MUST enable cookieless mode in your PostHog project's settings, otherwise all your cookieless events will be ignored."
      - "Deprecated - THIS OPTION HAS NO EFFECT"
      - "Prevent autocapture from capturing textContent on elements. Default false"
      - "A list of properties that should never be sent with capture calls."
  - url: https://posthog.com/tutorials/cookieless-tracking
    quotes:
      - "it is possible that two different users will generate the same hash"
      - "go to Settings > Project > Web analytics, turn on Enable cookieless tracking, and click Save"
      - "Users that do not give cookie consent appear as different people each day."
      - "Session replay and surveys: Both are disabled if the user has not given cookie consent."
      - "a persistent distinct ID is considered Personal Data under GDPR and other similar privacy regulations, which undoes the privacy benefit of this mode"
      - "The IP address is stripped before these transformations run."
      - "If the user opts out, PostHog stores only that choice in local storage."
      - 'if (posthog.get_explicit_consent_status() === "pending")'
  - url: https://posthog.com/docs/libraries/js/persistence
    quotes:
      - "persistence: 'memory'. Stores everything in page memory for the current page view only."
      - "Update persistence at runtime without reinitializing PostHog by calling posthog.set_config()"
  - url: https://posthog.com/docs/privacy/data-storage
    quotes:
      - "Navigate to Settings > Project > IP data capture configuration and enable the Discard client IP data toggle."
  - url: https://posthog.com/docs/product-analytics/privacy
    quotes:
      - "add the ph-no-capture class name"
      - "You can even reject events by returning null."
  - url: https://posthog.com/docs/session-replay/privacy
    quotes:
      - "As any input element is highly likely to contain sensitive text such as email or password, we mask these by default."
  - url: https://posthog.com/docs/privacy/gdpr-compliance
    quotes:
      - "we recommend using PostHog Cloud EU – a managed version of PostHog that's hosted on servers based in Frankfurt"
      - "you should also use a cookie banner to enable people to give and withdraw their consent for using cookies"
  - url: https://posthog.com/docs/product-analytics/autocapture
    quotes:
      - "To prevent accidental sensitive data capture, we do not automatically capture form values from form submissions."
order: 5
---

To stop PostHog capturing events until a visitor consents, start it with `opt_out_capturing_by_default` and `opt_out_persistence_by_default`, then call `posthog.opt_in_capturing()` when the visitor accepts.[^1][^2] To count visitors who refuse, use [cookieless mode](#option-2-count-without-cookies) instead.

PostHog says to use a cookie banner if it sets cookies on your site.[^8] The banner is yours to supply. What it must do is on the [cookie banner page](doc:concepts/consent-and-privacy/cookie-consent). This page covers how to pass the answer to PostHog.

## Option 1: track nothing until consent

```javascript
posthog.init("<ph_project_token>", {
  api_host: "https://eu.i.posthog.com",
  defaults: "2026-08-30",
  opt_out_capturing_by_default: true,
  opt_out_persistence_by_default: true,
});

// in your consent tool's "accepted" callback
posthog.opt_in_capturing();
// if consent is refused or withdrawn
posthog.opt_out_capturing();
```

`opt_out_capturing_by_default` stops events. `opt_out_persistence_by_default` stops browser storage. Both are off by default.[^2] This sample was not run against a live project.

PostHog advises loading the SDK for everyone and switching it with these calls, not blocking the script in your consent tool.[^1] That is right for data quality, but the script then contacts PostHog's servers before consent. If your rules forbid that, block the script.

Things that go wrong here:

- **`reset()` clears the consent choice.** With this setup, calling `reset()` after `opt_in_capturing()` stops tracking with no error. Call `reset()` first, then opt in again.[^2] A log-out button is the usual place this bites.
- **Feature flags still load** for people who opted out, and those requests carry the distinct ID.[^1]
- **The choice is stored per origin.** Someone who accepts on `www` is asked again on `app`. Set `opt_out_capturing_persistence_type: "cookie"` on both to share it.[^1]
- **Do Not Track is ignored** unless you set `respect_dnt: true`.[^2]

## Option 2: count without cookies

`cookieless_mode` counts visitors without cookies or browser storage. PostHog's servers make a daily hash instead.[^2][^3] With `"on_reject"`, people who accept get the normal cookies, and for those who refuse the browser stores only that choice.[^3]

| Value | Use when |
|---|---|
| `"always"` | You show no banner |
| `"on_reject"` | You show a banner. Nothing is sent until the visitor chooses; those who refuse are counted without cookies |

First turn on **Enable cookieless tracking** in Settings → Project → Web analytics.[^3] Until you do, PostHog throws these events away.[^2] Do not combine `"on_reject"` with `opt_out_capturing_by_default`: visitors who have not chosen would then be tracked at once in cookieless mode.[^1]

The cost is accuracy. The same visitor is a new person every day, so weekly and monthly visitor counts come out too high. Two people with the same IP address and browser can count as one. Session replay and surveys are off, and events have no location.[^3] Do not call `identify()` in this mode, because a lasting ID undoes the privacy benefit.[^3] Whether a cookieless count needs consent depends on your country's law, not on PostHog's name for it.

## Option 3: switch storage after consent

Start with `persistence: 'memory'`, then call `posthog.set_config({ persistence: 'localStorage+cookie' })` when the visitor accepts.[^4] Events are still sent before consent, and each full page load looks like a new visitor, because memory lasts only for the current page.[^4]

## IP addresses

Turn on **Discard client IP data** under IP data capture configuration in project settings.[^5] EU organizations start with IP capture off.[^1] The old `ip: false` option in `init` does nothing.[^2]

Discarding the IP does not remove location. PostHog works out the country and city first and stores those. To stop that, disable the **GeoIP** transformation too.[^1]

## What autocapture and replay collect

Autocapture does not record the values typed into a submitted form,[^9] but it does record the text of clicked elements. To keep data out:

- Add the class `ph-no-capture` to an element.[^6]
- Set `mask_all_text: true` to drop element text everywhere, or name properties in `property_denylist`.[^2]
- Edit or reject events in [`before_send`](doc:posthog/setup/track-events#change-or-drop-events-before-sending).

Session replay masks input fields by default, but not other text on the page.[^7]

## Where data is stored

PostHog recommends its EU Cloud, in Frankfurt, for GDPR.[^8] Deleting someone's data is covered in [data retention and deletion](doc:posthog/admin/data-retention#delete-one-person).
