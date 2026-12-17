---
title: Common problems
summary: Questions people still have about Universal Analytics, such as lost data, missing properties, old links that stopped working and numbers that do not match GA4.
status: reviewed
checked: 2026-12-16
sources:
  - https://support.google.com/analytics/answer/11583528
  - https://support.google.com/analytics/answer/11986666
  - https://support.google.com/analytics/answer/11091026
  - https://developers.google.com/analytics/legacy/universal-analytics
  - https://web.archive.org/web/20230103082623/https://support.google.com/analytics/answer/3437719
  - https://www.google-analytics.com/analytics.js
order: 2
---

## Can I get my old data back?

No. Google says data that was not exported was permanently deleted and cannot be recovered. Look for copies instead:

- BigQuery tables named `ga_sessions_...`, if the company had [360](doc:universal-analytics/admin/analytics-360#the-bigquery-export).
- Spreadsheets filled by the Google Analytics add-on. Make a copy before you touch them, and do not run the report again.
- CSV and PDF exports, scheduled report emails, old slide decks.
- Other tools that copied the data, such as a data warehouse, a dashboard service or an SEO tool.

Check the files for [sampling, filters and (other) rows](doc:universal-analytics/use/reports#before-you-use-an-old-export) before you rely on them.

## My property has disappeared

That is expected. If the account shows no property at all, it never had a GA4 one. [Create one](doc:google-analytics/setup/install).

## I have a GA4 property I never made

From March 2023 Google created GA4 properties for customers who had not done it or opted out, often reusing the old tags. Such a property may have a thin setup, goals copied as events, and a tag that is really the [old UA tag](doc:universal-analytics/troubleshoot/remove-old-code#2-check-whether-ga4-depends-on-it).

## Requests to google-analytics.com succeed, so is it working?

No. The server answers `200` to almost anything. Look at the ID: `tid=UA-` goes nowhere, `tid=G-` is GA4.

## A dashboard or script has failed

Anything that used the old reporting API stopped in July 2024, including Looker Studio charts built on a `UA-` property. It must be rebuilt on GA4. The names of fields changed too, so changing the property is not enough.

## "ga is not defined"

The tag was removed and the calls were left behind. See [links and forms](doc:universal-analytics/troubleshoot/remove-old-code#4-links-and-forms-that-depend-on-it).

An ad blocker gives a different result. The standard snippet defines `ga` itself, so calls are accepted and simply wait for ever. Code that relies on a callback still fails.

## A documentation link goes to "page isn't available"

Google removed the developer guides for Universal Analytics. Its help center still has many articles, marked **[UA]** and **[Legacy]**. For the developer guides, put the old address into the Internet Archive and pick a date in 2022 or early 2023. This book's sources link to those copies.

## GA4 shows fewer sessions or conversions than before

Often correct. The rules changed. See [Sessions and metrics](doc:universal-analytics/reference/sessions-and-metrics). If the gap is much more than 20%, check that the GA4 tag is on every page.
