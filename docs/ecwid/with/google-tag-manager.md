---
title: Google Tag Manager on Ecwid
summary: "A free Ecwid app installs the container, but it sees only the store when Ecwid is embedded in an iframe."
status: reviewed
checked: 2026-12-16
sources:
  - https://support.ecwid.com/hc/en-us/articles/8922278664860-Adding-Google-Tag-Manager-to-your-Ecwid-site-and-store
  - https://support.ecwid.com/hc/en-us/articles/207100449-Enabling-Google-Analytics-for-your-Ecwid-store
---

Install the free **Google Tag Manager** app from Ecwid's App Market. Then go to **Settings > Google Tag Manager** in the store admin, click **Connect Google Tag Manager**, paste the container ID and save. It works for Instant Site and for a store embedded in another site.

## Iframe embeds

If the store was added to your site through an iframe, the app's container runs inside that frame. It tracks the store and nothing else on the site. To cover the whole site, put a container in the host page as well, and expect two separate contexts that do not share a data layer.

If the host page already loads the same container and the store is embedded without an iframe, do not install the app too. The container could load twice.

## Page views

The storefront changes views without a page load, so the **Page View** trigger fires once. Use Ecwid's `OnPageLoaded` callback to push an event of your own, as shown in [add scripts and tags](doc:ecwid/setup/add-scripts#views-change-without-a-page-load).

## Do you need it for Google Analytics?

Often not. Ecwid's own [Google Analytics](doc:ecwid/with/google-analytics) field already sends the store events. Use Tag Manager for other vendors, and let only one of the two send Analytics data.

Ecwid's help page does not say which data layer events the app pushes, if any. Check in Tag Manager's preview mode before you build triggers on them.
