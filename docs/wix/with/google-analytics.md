---
title: Google Analytics on Wix
summary: Connect GA4 by Measurement ID through Marketing Integrations, and know what stops it or makes it count twice.
status: proven
checked: 2026-12-22
sources:
  - url: https://dev.wix.com/docs/overview/site-features-tools/about-custom-code
    quotes:
      - "Tracking scripts for Google Analytics, Google Tag Manager, and Facebook and TikTok pixels don't work through custom code."
  - url: https://dev.wix.com/docs/api-reference/business-management/marketing/marketing-tags/introduction
    quotes:
      - "Only one marketing tag of each type is supported per Wix site."
      - "Both Google Universal Analytics tags and Google Analytics 4 tags are supported."
      - "When the site owner changes the domain of a Wix site, the embedded marketing tags won’t load anymore."
      - "there is no way to sign up for notifications when a site owner changes their domain name"
  - url: https://dev.wix.com/docs/api-reference/business-management/marketing/skills/add-tracking-codes-and-third-party-scripts
    quotes:
      - "Marketing Tags: a tracking ID for a supported service, shown under Marketing Integrations."
      - "A free site answers 428 with NOT_A_PREMIUM_SITE."
      - "A site holds one tag per type (list and delete both work by type), so upserting a new Meta Pixel ID replaces the old one."
      - "When consent keeps the tag from loading, fbq and gtag are undefined, so the call checks first"
      - "instead of adding a second copy, which would count every visit twice"
  - url: https://dev.wix.com/docs/api-reference/business-management/marketing/marketing-tags/tag-object.md
    quotes:
      - "GOOGLE_TAG_MANAGER_CONSENT_MODE, GOOGLE_ANALYTICS_CONSENT_MODE"
      - "Whether the tag is served first-party through the Google tag gateway."
  - url: https://dev.wix.com/docs/velo/api-reference/wix-window-frontend/track-event
    quotes:
      - "The CompleteRegistration event doesn't take any parameters. Facebook Pixel"
      - "The Schedule event doesn't take any parameters. Facebook Pixel"
  - url: https://dev.wix.com/docs/sdk/host-modules/site/events/wix-stores/purchase
    quotes:
      - "Triggered when the Thank You page loads."
  - url: https://dev.wix.com/docs/develop-websites-sdk/get-started/tutorials/monitoring/tutorial-send-tracking-and-analytics-events
    quotes:
      - "you can use the Google Tag Assistant to verify the event is being sent correctly"
---

Enter the GA4 Measurement ID (`G-XXXXXXX`) under **Marketing Integrations** in the site dashboard.[^3] Wix's documentation says Google Analytics scripts do not work when pasted into Custom Code.[^1]

## Limits

- **Premium only.** On a free site Wix refuses the tag with `NOT_A_PREMIUM_SITE`.[^3]
- **One tag.** A site holds one Google Analytics tag.[^2] Connecting a second ID replaces the first,[^3] so you cannot send to two properties this way.
- **Tied to the domain.** When the site moves to a different domain the tag stops loading, and Wix offers apps no notice of it.[^2] Reconnect it after any domain change.
- **Old IDs are accepted.** Wix's tag still takes a `UA-` ID as well as a `G-` one.[^2] A `UA-` ID belongs to [Universal Analytics](doc:universal-analytics), so an old site can look connected and collect nothing.

## Consent

If the visitor's choice keeps the tag from loading, `gtag` is never defined, and code of yours that calls it has to check first.[^3] Wix's API also lists a second kind of Google Analytics tag, for [consent mode](doc:google-analytics/setup/consent).[^4] The documentation we could read does not say which kind the dashboard creates. To find out, refuse the cookie banner and look in the Network panel: no request to Google means the tag was blocked.

The same API has a switch for serving the tag through [Google tag gateway](doc:google-tag-manager/setup/google-tag-gateway).[^4]

## Counted twice

A GA4 tag inside a Google Tag Manager container and the Google Analytics integration both record page views. Use one: a second copy counts every visit twice.[^3] Look in Marketing Integrations and in Custom Code for an existing ID before you add another.

## Store and form events

The [Wix event list](doc:wix/reference/events) shows which events can reach Google Analytics. Two things to know before relying on them:

- `Purchase` depends on the Thank You page loading,[^6] so expect GA4 revenue to be lower than Wix's order total.
- Wix lists registrations and bookings (`CompleteRegistration`, `Schedule`) for Meta only.[^5] Send a [custom event](doc:wix/reference/events#send-an-event-yourself) for those. If it does not show up, Wix suggests checking with Google Tag Assistant.[^7]
