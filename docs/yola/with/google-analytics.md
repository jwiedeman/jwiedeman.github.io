---
title: Google Analytics on Yola
summary: Connect GA4 for free in Sitebuilder+ with your Measurement ID, submit both settings windows and publish the site.
status: proven
checked: 2026-12-30
sources:
  - url: https://helpcenter.yola.com/hc/en-us/articles/21532058838044-Adding-Google-Analytics-4-to-your-website
    quotes:
      - "available for all Sitebuilder+ users for free"
      - "click Settings in the Sidebar"
      - "Integrations tab and click the Google Analytics Connect button"
      - "paste the Measurement ID"
      - "Submit again in the Website settings window and Publish your site"
  - url: https://helpcenter-classic.yola.com/hc/en-us/articles/21581799660188-Adding-website-analytics
    quotes:
      - "Click on Settings > Tracking."
      - "The code will look something like this: UA-23459878-1."
  - url: https://support.google.com/analytics/answer/11583528
    quotes:
      - "Starting July 1, 2023: Standard Universal Analytics properties stopped processing hits"
---

The built-in Google Analytics connection is free for every Sitebuilder+ user.[^1] If you only need GA4, start here before paying for [custom code](doc:yola/setup/add-scripts).

## Sitebuilder+

[Create a GA4 web stream](doc:google-analytics/setup/install) and copy its Measurement ID. Then connect the published site in Yola.[^1]

1. Open **Menu → Settings** in Sitebuilder+.
2. In **Website settings**, select **Integrations** and choose **Connect** beside Google Analytics.
3. Paste the Measurement ID and click **Submit**.
4. In **Website settings**, click **Submit** a second time. Publish the site.

## Sitebuilder Classic

Classic has a Google Analytics field under **Settings → Tracking**, but Yola's instructions still show a `UA-` ID and do not mention GA4.[^2] Universal Analytics no longer processes data,[^3] so a `UA-` ID left there records nothing. If a GA4 ID does not work in that field, [add the Google tag with an HTML widget](doc:yola/setup/add-scripts#sitebuilder-classic) on each page.

## Check the published site

Visit a live page and [check which events reach GA4](doc:google-analytics/troubleshoot/debugging). If a single page load produces two page views for the same stream, check whether a custom script or tag manager already sends one before you change the integration.

If the totals disagree with the dashboard in Yola, [compare how the two tools count visits](doc:yola/troubleshoot/common-problems#yolas-statistics-are-missing-or-do-not-match).
