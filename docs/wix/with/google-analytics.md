---
title: Google Analytics on Wix
summary: Connect GA4 by Measurement ID through Marketing Integrations, and know what stops it or makes it count twice.
status: reviewed
checked: 2026-12-16
sources:
  - https://dev.wix.com/docs/overview/site-features-tools/about-custom-code
  - https://dev.wix.com/docs/api-reference/business-management/marketing/marketing-tags/introduction
  - https://dev.wix.com/docs/api-reference/business-management/marketing/skills/add-tracking-codes-and-third-party-scripts
  - https://dev.wix.com/docs/velo/api-reference/wix-window-frontend/track-event
---

Enter the GA4 Measurement ID under Marketing Integrations in the site dashboard. Wix's developer documentation says Google Analytics scripts do not work when pasted into Custom Code.

## Limits

- **Premium only.** On a free site Wix's API refuses the tag with `NOT_A_PREMIUM_SITE`.
- **One of each type.** A site holds one Google Analytics tag. Connecting a second ID replaces the first, so you cannot send to two properties this way.
- **Tied to the domain.** The tag is stored with a domain name. When the site moves to a different domain the tag stops loading, and Wix offers apps no notification of it. Reconnect it after any domain change.
- **Subject to the cookie banner.** If the visitor declines analytics cookies, `gtag` is never defined. Any code of yours that calls it has to check first.

## Counted twice

A GA4 tag inside a Google Tag Manager container and the Google Analytics integration both record page views. Use one. Check Marketing Integrations and Custom Code for an existing ID before adding another.

## Store and form events

The [Wix event list](doc:wix/reference/events) shows which events can reach Google Analytics. Two things to know before relying on them:

- `Purchase` depends on the Thank You page loading, so expect GA4 revenue to be lower than Wix's order total.
- Registrations and bookings (`CompleteRegistration`, `Schedule`) are not listed for Google Analytics. Send a custom event for those.
