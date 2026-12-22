---
title: Google Analytics on Blogger
summary: "Blogger has a Measurement ID setting; use it instead of editing the theme, and never use both."
status: proven
checked: 2026-12-22
sources:
  - url: https://graphed.com/blog/how-to-install-google-analytics-on-blogger
    quotes:
      - "On the left-hand menu, navigate to Settings."
      - "find the option labeled Google Analytics Measurement ID"
      - "Blogger will automatically add the necessary tracking code to every page of your site."
      - "It might take up to 48 hours for data to start appearing in your GA4 reports"
      - "Paste the Measurement ID (G-XXXXXXXXXX)"
  - url: https://blog.google/products/marketingplatform/analytics/prepare-for-future-with-google-analytics-4/
    quotes:
      - "All standard Universal Analytics properties will stop processing new hits on July 1, 2023"
  - url: https://thingoftheday.blogspot.com/search/label/Cookies%20notification
    quotes:
      - "including use of Google Analytics and AdSense cookies"
      - "You are responsible for confirming this notice actually works for your blog"
---

1. Open **Settings** in the left menu.
2. In the basic settings, click **Google Analytics Measurement ID**.
3. Enter the ID that starts with `G-` and save.[^1]

These steps come from a third-party guide, because Google's help page could not be read when this page was checked. Blogger then adds the tracking code to every page. The standard reports can take a day or two to fill, so test with the Realtime report.[^1]

The setting asks for the ID and nothing else.[^1] If you need extra parameters, custom events or a consent default, leave the field empty and put your own code in the theme, as described in [add scripts and tags](doc:blogger/setup/add-scripts).

Do not do both. An ID in the setting plus a Google tag or Tag Manager container in the theme can send [every page view twice](doc:concepts/tracking/duplicate-events).

The cookie notice that Blogger adds to every blog mentions Google Analytics, but Google leaves it to you to confirm that the notice works for your blog.[^3] What it does and does not cover is under [consent](doc:blogger/setup/add-scripts#consent).

Older guides tell you to enter an ID that starts with `UA-`. Those belonged to [Universal Analytics](doc:universal-analytics), whose standard properties stopped taking in data on July 1, 2023.[^2] If your reports stopped then and nobody changed the field, check it first.
