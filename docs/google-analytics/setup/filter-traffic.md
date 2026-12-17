---
title: Filter internal and spam traffic
summary: Mark your own IP addresses as internal, then activate a data filter. Filtered data is gone for good, so test first.
status: reviewed
checked: 2026-12-16
sources:
  - https://support.google.com/analytics/answer/10104470
  - https://support.google.com/analytics/answer/10108813
  - https://support.google.com/analytics/answer/9164320
  - https://support.google.com/analytics/answer/13420269
order: 10
---

A data filter throws events away before GA4 stores them. They will not be in reports or BigQuery, and cannot be restored. To hide data without losing it, use a filter in the report instead.

## Exclude your own visits

You need the Editor role. Marking traffic and filtering it are separate steps, and the second is easy to miss.

**Mark it**

1. Open [[fact:google-analytics#tag_settings_path]].
2. Click **Show more → Define internal traffic → Create**.
3. Keep `traffic_type` as `internal`, add your office IP address or range, and save.

**Filter it**

1. Open [[fact:google-analytics#filters_path]].
2. Click **Create filter → Internal traffic**, choose **Exclude**, and use the same `traffic_type` value.
3. Set it to **Testing**. After 24 to 36 hours, open a free-form exploration with the **Test data filter name** dimension and check that only your visits are marked.
4. Change it to **Active**.

IP rules miss staff at home or on phones, and do not work for apps. For those on the web, set the parameter yourself when an employee is signed in:

```javascript
gtag('set', 'traffic_type', 'internal');
```

## Exclude debug sessions

Create a **Developer traffic** filter. It removes events sent in [debug mode](doc:google-analytics/troubleshoot/debugging) from reports.

## Keep out other sites

Anyone can copy your measurement ID onto their own site. Create a **Web hostname traffic** filter, choose **Include only** and list your domains.

First list every domain that legitimately sends data: the shop, the booking tool, the translated site. Anything you forget is lost. Events without a hostname are blocked too. Measurement Protocol events are not affected.

## Bots

Known bots are removed automatically, using Google's research and an industry list. Others get through. Look for a sudden rise in direct visits with almost no engagement from one city or screen size, and exclude them in reports.

## Limits

Ten filters per property. Include filters run first, then exclude filters. Filters never change past data.
