---
title: Google Analytics on Webflow
summary: Webflow's native field works on free plans, routes through Google tag gateway and sends three store events; pasted gtag code gets neither.
status: reviewed
checked: 2026-12-16
sources:
  - https://help.webflow.com/hc/en-us/articles/33961293143059
  - https://webflow.com/blog/google-tag-gateway-now-on-webflow
  - https://support.google.com/analytics/answer/13739349
  - https://webflow.com/integrations/google-site-tools-for-webflow
---

Use the native field unless you need to change the tag's configuration. It beats pasted code in three ways: it works without a paid plan, it goes through Google tag gateway, and it sends store events.

1. Open **Site settings → Apps & Integrations** (some Webflow help pages still call it **Integrations**).
2. Under the Google tag or Google Analytics setting, paste the measurement ID. IDs are case sensitive.
3. Save, then publish.

## What you get

- **Google tag gateway.** Measurement traffic goes through your own domain, so fewer blockers stop it, and it does not count toward site bandwidth. An older integration needs one republish to switch on. Exported or self-hosted sites do not get it.
- **Store events.** With Webflow Ecommerce enabled, Webflow sends product views, adds to cart and purchases.

## What you do not get

Webflow documents only those three store events. It lists no checkout-start, shipping, payment or remove-from-cart event, so a checkout funnel needs your own code. Some store owners on Webflow's forum report that the built-in events never arrived. Place a test order and look for it in GA4's Realtime report before relying on the numbers.

## Double counting

Page views double when the ID is in more than one of these places:

- the native field
- a gtag snippet in **Custom code**
- a Google Analytics tag inside a [Tag Manager container](doc:webflow/with/google-tag-manager)
- the Google site tools app; Webflow says to delete the old measurement ID after installing it

When you move from pasted code to the native field, delete only the part that loads the tag and sets the ID. Keep any event snippets you still use, such as form conversions.
