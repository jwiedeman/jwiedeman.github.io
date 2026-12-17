---
title: Google Analytics on Blogger
summary: "Blogger has a Measurement ID setting; use it instead of editing the theme, and never use both."
status: reviewed
checked: 2026-12-16
sources:
  - https://support.google.com/analytics/answer/13126712
---

1. Open **Settings** in the left menu.
2. In the **Basic** section, click **Google Analytics Measurement ID**.
3. Enter the ID that starts with `G-` and save.

That is all the setting offers. It takes an ID and has no options for extra parameters, custom events or consent. If you need those, leave the field empty and put your own code in the theme, as described in [add scripts and tags](doc:blogger/setup/add-scripts).

Do not do both. An ID in the setting plus a Google tag or Tag Manager container in the theme can send every page view twice.

Older guides tell you to enter an ID that starts with `UA-`. Those belonged to [Universal Analytics](doc:universal-analytics), which no longer collects data. If your reports stopped in 2023 and nobody changed the field, check it first.
