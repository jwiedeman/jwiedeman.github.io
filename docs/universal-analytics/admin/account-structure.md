---
title: Account, property, view
summary: Universal Analytics had three levels. The account held properties, a property collected data under a UA- ID, and a view held the reports. GA4 replaced views with data streams.
status: reviewed
checked: 2026-12-16
sources:
  - https://support.google.com/analytics/answer/1009618
  - https://support.google.com/analytics/answer/1102152
  - https://web.archive.org/web/20220104023013/https://support.google.com/analytics/answer/7372977
  - https://support.google.com/analytics/answer/2649553
  - https://support.google.com/analytics/answer/11583528
  - https://web.archive.org/web/20211201140250/https://marketingplatform.google.com/about/analytics-360/compare/
---

| Level | What it was | Set here |
|---|---|---|
| Account | Usually a company | Users, [filters](doc:universal-analytics/setup/views-and-filters) |
| Property | A website or app | Tracking ID, [custom dimensions](doc:universal-analytics/setup/custom-dimensions), data retention, product links |
| View | One set of reports | Goals, ecommerce settings, time zone, currency, which filters applied |

## Reading a tracking ID

In `UA-12345-2`, `12345` is the account number and `2` is the property's number within it. If two sites have the same middle number, they were in the same account. This is a quick way to spot an agency's account, or a tag left behind by a previous owner.

A `G-` ID has no such structure.

## Limits

Google's help page gave 2,000 properties per account and 25 views per property by default, with more on request. Its 2021 sales page listed up to 200 views, or 400 in [360](doc:universal-analytics/admin/analytics-360).

## Access

People could be added at any of the three levels, and access passed down from account to property to view. Giving someone a single view was the normal way to share part of the data, with an agency or a regional team for example. GA4 cannot do this, because it has no views.

Old users were not removed by the shutdown. The account still exists if it holds GA4 properties, and anyone given access years ago at account level can still see them. Check the list: [remove users in GA4](doc:google-analytics/admin/remove-users).

## Compared with GA4

| Universal Analytics | GA4 |
|---|---|
| Account | Account |
| Property, for a site or an app | Property, for sites and apps together |
| Tracking ID on the property | Measurement ID on each data stream |
| View | None. See [what replaced views](doc:universal-analytics/setup/views-and-filters#in-ga4) |
