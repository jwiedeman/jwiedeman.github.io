---
title: Google Analytics on SITE123
summary: "SITE123 lists two Google Analytics plugins and its help page still describes the retired one."
status: reviewed
checked: 2026-12-16
sources:
  - https://www.site123.com/support/9259491-add-the-google-analytics-plugin
  - https://www.site123.com/app-market/google-analytics-4
  - https://www.site123.com/support/7168957-add-plugins-or-custom-code
---

The app market has two entries: **Google Analytics** and **Google Analytics 4**. Choose **Google Analytics 4**.

SITE123's help page for the older entry tells you to create a [Universal Analytics](doc:universal-analytics) property and copy an ID that starts with `UA`. Google has shut Universal Analytics down. An old ID collects nothing.

1. In the editor, go to **Settings > Plugins**.
2. Click **Add New > Add New Plugin** and add **Google Analytics 4**.
3. Enter the Measurement ID, which starts with `G-`.
4. Set **Enable** to **Yes**, save, and publish the site.

If the older plugin is still enabled, switch it off.

SITE123's help does not describe any events beyond what the Google tag collects by itself. For store or form events, add [your own code](doc:site123/setup/add-scripts) or use the Google Tag Manager plugin. In that case, let only one of them send page views.
