---
title: Common problems
summary: Questions people still have about Universal Analytics, such as lost data, missing properties, old links that stopped working and numbers that do not match GA4.
status: proven
checked: 2026-12-23
sources:
  - url: https://support.google.com/analytics/answer/11583528
    quotes:
      - "your data will be permanently deleted by Google and won't be recoverable"
      - "Install the Google Sheets add-on for Analytics"
      - "Export individual reports into the following formats: CSV TSV TSV for Excel Excel (XLSX) Google Sheets PDF"
      - "If you have not created a GA4 property yet, you will see no property at all in your account."
      - "Starting March 2023: If you didn't manually migrate your active standard Universal Analytics property to a new Google Analytics 4 property and didn't opt out"
      - "Automatically created Google Analytics 4 properties reuse existing site tags whenever possible."
      - "This also means that tools relying on an API, such as Looker Studio, will not show any Universal Analytics data."
  - url: https://support.google.com/analytics/answer/11986666
    quotes:
      - "user and session related discrepancies of up 20% can be expected"
      - "UA cuts a session off at midnight and restarts a session with new campaign parameters; GA4 does not."
  - url: https://support.google.com/analytics/answer/11091026
    quotes:
      - "This option uses a feature called connected site tags"
  - url: https://developers.google.com/analytics/legacy/universal-analytics
    quotes:
      - "The link you clicked was to documentation on the legacy version, Universal Analytics."
      - "Universal Analytics has sunset and is no longer available as of July 1, 2024."
  - url: https://blog.google/products/marketingplatform/analytics/turn-insights-roi-google-analytics/
    quotes:
      - "They'll also enable equivalent basic features such as goals and Google Ads links."
  - url: https://cloud.google.com/bigquery/docs/create-machine-learning-model
    quotes:
      - "bigquery-public-data.google_analytics_sample.ga_sessions sample tables"
  - url: https://support.google.com/analytics/answer/2649553
    quotes:
      - "[UA] About views [Legacy]"
order: 2
---
## Can I get my old data back?

No. Google says data that was not exported was permanently deleted and cannot be recovered.[^1] Look for copies instead:

- BigQuery tables named `ga_sessions_...`,[^6] if the company had [360](doc:universal-analytics/admin/analytics-360#the-bigquery-export).
- Spreadsheets filled by the Google Analytics add-on for Google Sheets.[^1] Make a copy before you touch them, and do not run the report again.
- CSV, Excel and PDF exports,[^1] scheduled report emails, old slide decks.
- Other tools that copied the data, such as a data warehouse, a dashboard service or an SEO tool.

Check the files for [sampling, filters and (other) rows](doc:universal-analytics/use/reports#before-you-use-an-old-export) before you rely on them.

## My property has disappeared

That is expected. If the account shows no property at all, it has no GA4 one.[^1] [Create one](doc:google-analytics/setup/install).

## I have a GA4 property I never made

From March 2023 Google created GA4 properties for customers who had neither made one nor opted out, reusing the old tags where it could.[^1] Such a property may have a thin setup, goals copied from the old property,[^5] and a tag that is really the [old UA tag](doc:universal-analytics/troubleshoot/remove-old-code#2-check-whether-ga4-depends-on-it).[^3]

## Requests to google-analytics.com succeed, so is it working?

No. The server answers `200` to almost anything. It did so for `UA-` IDs when we tried on 16 December 2026, long after the shutdown. Look at the ID: `tid=UA-` goes nowhere, `tid=G-` is GA4.

## A dashboard or script has failed

Anything that used the old reporting API stopped in July 2024, including Looker Studio charts built on a `UA-` property.[^1] It must be rebuilt on GA4. The names of fields changed too, so changing the property is not enough.

## "ga is not defined"

The tag was removed and the calls were left behind. See [links and forms](doc:universal-analytics/troubleshoot/remove-old-code#4-links-and-forms-that-depend-on-it).

An ad blocker gives a different result. The standard [snippet](doc:universal-analytics/setup/tracking-code) defines `ga` itself, so calls are accepted and simply wait for ever. Code that relies on a callback still fails.

## A documentation link goes to "Universal Analytics has sunset"

Google removed the developer guides for Universal Analytics.[^4] Its help center still has many articles, marked **[UA]** and **[Legacy]**.[^7] For the developer guides, put the old address into the Internet Archive and pick a date in 2022 or early 2023. Some pages of this book link to such copies.

## GA4 shows fewer sessions or conversions than before

Often correct. The rules changed.[^2] See [Sessions and metrics](doc:universal-analytics/reference/sessions-and-metrics). Google calls differences of up to 20% in users and sessions normal.[^2] If the gap is much more, check that the GA4 tag is on every page.
