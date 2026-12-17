---
title: Consent and privacy
summary: Start opted out or in cookieless mode until consent, discard IP addresses per project, mask autocapture text, and keep data in PostHog's EU cloud.
status: reviewed
checked: 2026-12-16
sources:
  - https://posthog.com/docs/product-analytics/privacy
  - https://posthog.com/docs/libraries/js/1.x.x
  - https://posthog.com/docs/libraries/js/persistence
  - https://posthog.com/docs/privacy/data-storage
  - https://posthog.com/docs/settings/organizations
  - https://posthog.com/docs/privacy/gdpr-compliance
order: 5
---

PostHog has no consent banner. You tell the SDK what the visitor agreed to.

## Option 1: track nothing until consent

```javascript
posthog.init("<ph_project_token>", {
  api_host: "https://eu.i.posthog.com",
  defaults: "2026-08-30",
  opt_out_capturing_by_default: true,
});

// in your consent tool's "accepted" callback
posthog.opt_in_capturing();
// if consent is withdrawn
posthog.opt_out_capturing();
```

The choice is stored per site (in localStorage by default) and read on later visits. `respect_dnt: true` also treats the Do Not Track signal as an opt-out; it is off by default.

## Option 2: count without cookies

`cookieless_mode` makes the SDK set no cookies and use no browser storage; PostHog derives a privacy-preserving hash on its servers instead.

| Value | Use when |
|---|---|
| `"always"` | You show no banner |
| `"on_reject"` | You show a banner; cookieless only for people who decline |

You must also turn on cookieless mode in the project's settings, or these events are ignored. In cookieless mode the IP is removed before enrichment, so events get no location.

## Option 3: switch storage after consent

Start with `persistence: 'memory'` and call `posthog.set_config({ persistence: 'localStorage+cookie' })` when the visitor accepts.

## IP addresses

Turn on **Discard client IP data** in Settings → Project → IP data capture configuration. Location lookup and bot detection still use the IP before it is dropped. Organizations can set the default for new projects; EU organizations start with IP capture off. The old `ip: false` SDK option no longer does anything.

## What autocapture and replay collect

Autocapture records element text. Use `mask_all_text: true`, the `ph-no-capture` class, or `property_denylist` to keep data out, or `before_send` to edit events. Session replay has its own masking options.

## Where data is stored

PostHog Cloud runs in the US and the EU (sign up at `eu.posthog.com` for the EU). PostHog recommends EU hosting for GDPR. Moving an existing organization from US to EU is done by PostHog staff and only for the Boost, Scale and Enterprise packages. Self-hosting keeps data entirely on your servers.

Deleting a person's data is covered in [data retention and deletion](doc:posthog/admin/data-retention).
