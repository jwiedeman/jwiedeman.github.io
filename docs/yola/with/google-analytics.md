---
title: Google Analytics on Yola
summary: Sitebuilder+ has a free GA4 connection on every plan; the Classic editor only documents the old Universal Analytics field.
status: reviewed
checked: 2026-12-16
sources:
  - https://helpcenter.yola.com/hc/en-us/articles/21532058838044-Adding-Google-Analytics-4-to-your-website
  - https://helpcenter-classic.yola.com/hc/en-us/articles/21581799660188-Adding-website-analytics
---

## Sitebuilder+

1. Click the menu button at the top left, then **Settings → Integrations**.
2. Click **Connect** beside Google Analytics, paste the GA4 Measurement ID, and click **Submit**.
3. Click **Submit** again in the settings window, then publish.

The connection is free for all Sitebuilder+ users, while custom code needs the Business plan. On a Free or Personal site this is the way to get GA4.

It takes an ID and nothing else. Yola does not document any settings for extra events. To send your own, add the Google tag as [custom code](doc:yola/setup/add-scripts) and disconnect the integration, or page views are counted twice.

## Sitebuilder Classic

Classic has a Google Analytics field under **Settings → Tracking**, but Yola's instructions for it still use a `UA-` ID. Universal Analytics no longer collects data, so a site with a `UA-` ID there records nothing. Yola does not say whether the field accepts a `G-` ID. If it does not work after publishing, use an HTML widget on each page or move the site to Sitebuilder+.

## Yola's own numbers

Yola has [built-in statistics](doc:yola/troubleshoot/common-problems#yolas-statistics-are-missing-or-do-not-match) from the Personal plan up. They are collected separately, so the totals will not match GA4.
