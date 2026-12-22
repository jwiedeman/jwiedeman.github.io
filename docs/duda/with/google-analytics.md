---
title: Google Analytics on Duda
summary: "Enter the G- ID in Google Tools. Duda then loads it through your own domain and sends forms, phone clicks and purchases by itself."
status: proven
checked: 2026-12-22
sources:
  - url: https://www.duda.co/product-updates/5-big-deal-seo-updates
    quotes:
      - "SEO & Site Settings"
      - "Google Tools (formerly Google Analytics)"
      - "June 5, 2023"
  - url: https://www.duda.co/product-updates/two-powerful-new-vibe-updates-form-integration-seo-ai-search-optimization
    quotes:
      - "from the Optimization Center. These Google integrations are available for Editor sites as well, through the site dashboard."
      - "September 4, 2026"
  - url: https://developer.duda.co/reference/sites-update-site
    quotes:
      - "supports all types of Google IDs (such as G-####, GTM-####, AW-####, etc.) and accepts a maximum of 10 IDs"
      - "The google_tracking_id field is obsolete."
  - url: https://www.duda.co/product-updates/updated-google-analytics
    quotes:
      - "conversion events such as form submissions, eCommerce purchases, click-to-call, and more will be sent directly to it"
      - "December 8, 2020"
  - url: https://theomaupile.com/en/blog/freelance-paid-media-google-ads/google-tag-gateway-check-that-yours-is-actually-carrying-your-data/
    quotes:
      - "Webflow and Duda: gateway on by default for tags placed through the native integration."
      - "incompatible with custom-code installs"
      - "verified in August 2026"
  - url: https://business.google.com/us/accelerate/announcements/google-tag-gateway/
    quotes:
      - "content management systems such as Google Cloud (beta), Fastly, Akamai, Webflow, Duda and Cloudflare"
  - url: https://cookiequiet.com/platforms/duda
    quotes:
      - "If you entered a Google Analytics ID in Duda's settings, Duda prints that tag itself and you cannot mark it."
      - "Turning it off stops Duda's own statistics and its Google Analytics integration"
      - "route Google tags through Google Tag Manager with Consent Mode"
  - url: https://converly.io/gtm-recipes/duda
    quotes:
      - "Duda's own event carries no form ID or name"
---

Enter the `G-` ID under **[[fact:duda#google_tools_path]]**, then republish. That is the name Duda gave the place in 2023; before that the section was called Google Analytics.[^1] In 2026 Duda described the Google connections as part of the site dashboard, and in Vibe projects they are in the Optimization Center.[^2] The field takes up to ten IDs of any Google type, including `AW-` and [`GTM-`](doc:duda/with/google-tag-manager).[^3]

## Why the field beats pasted code

Google lists Duda among the platforms with a built-in [Google tag gateway](doc:google-tag-manager/setup/google-tag-gateway),[^6] which passes Google's traffic through the site's own domain. A consultant who checked the integrations in August 2026 found it on by default for IDs entered in Duda's field. It does not work with pasted code.[^5]

## What Duda sends by itself

Duda says the field reports form submissions, store purchases, phone clicks "and more" without any tags from you. The announcement is from 2020,[^4] so confirm the names in GA4's Realtime report before you build on them.

- **Do not add your own tags for the same actions.** Each would be counted twice.
- **Forms are not told apart.** Duda's form event has no form name or ID.[^8] If a page has two forms, separate them by page address or give each its own page.
- **Check the store funnel step by step.** Duda's list of store events is in its help center, which we could not read for this page. Place a test order and write down which events arrive, above all whether `begin_checkout` does. A funnel that starts from an event the store never sends stays empty and looks like a sales problem.

## Consent

Duda writes this tag into the page itself, so you cannot mark it for a consent banner to hold back.[^7] If visitors must agree first, use [Tag Manager](doc:duda/with/google-tag-manager) with consent mode instead, or paste a marked tag and give up the gateway.

## Nothing is recorded

Check in this order: the site was republished, you are looking at the live address, and **Enable cookie tracking on this site** is on in Privacy Settings. Turning that switch off stops Duda's Analytics connection.[^7]

## Page views doubled

The same ID is in the field and somewhere else: Head HTML, Body End HTML, an HTML widget, or a Tag Manager container in the same field. Keep one.

## Setting IDs through the API

Use `googletagmanager_container_id`, even for a `G-` ID. The field called `google_tracking_id` is obsolete.[^3]
