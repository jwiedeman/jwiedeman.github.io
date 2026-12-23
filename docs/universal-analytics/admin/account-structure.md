---
title: Account, property, view
summary: Universal Analytics had three levels. The account held properties, a property collected data under a UA- ID, and a view held the reports. GA4 has no views.
status: proven
checked: 2026-12-23
sources:
  - url: https://support.google.com/analytics/answer/1009618
    quotes:
      - "An account can contain one or more properties."
      - "A view is your access point for reports; a defined view of data from a property."
      - "You can add those users at the account, property, or view level; and you can restrict their access at each level."
  - url: https://support.google.com/analytics/answer/1033162
    quotes:
      - "Filters are account-level objects."
  - url: https://support.google.com/analytics/answer/2709828
    quotes:
      - "There are 20 indices available for different custom dimensions and 20 indices for custom metrics in each property."
  - url: https://github.com/googleapis/google-api-python-client/blob/main/googleapiclient/discovery_cache/documents/analytics.v3.json
    quotes:
      - "The length of time for which user and event data is retained."
      - "Indicates whether ecommerce tracking is enabled for this view (profile)."
      - "The currency type associated with this view (profile), defaults to USD."
      - "Time zone for which this view (profile) has been configured."
      - "inherited permissions from the parent account"
      - "inherited permissions from the parent web property"
  - url: https://support.google.com/analytics/answer/1012040
    quotes:
      - "Goals are configured at the view level."
  - url: https://support.google.com/analytics/answer/1102152
    quotes:
      - "For a property ID UA-10876-1"
      - "10876 is the account number."
      - "1 is a property within the account."
      - "Each Analytics account can have up to 2,000 properties and each property can have up to 25 views."
      - "Contact your support representative if you need more properties or views."
      - "you can also control which view they have access to"
  - url: https://support.google.com/analytics/answer/11583528
    quotes:
      - "Your Google Analytics account will continue to work, but after July 1, you will only see GA4 properties in your account."
  - url: https://support.google.com/analytics/answer/11986666
    quotes:
      - "Google Analytics combines both web and app data in the same property"
  - url: https://support.google.com/analytics/answer/9679158
    quotes:
      - "Subproperties replace the need for views."
      - "provide certain users with access to just that subproperty"
  - url: https://support.google.com/analytics/answer/12270356
    quotes:
      - "A measurement ID in Google Analytics is a unique identifier for a web data stream"
---
| Level | What it was | Set here |
|---|---|---|
| Account | Usually a company. Held one or more properties[^1] | Users, [filters](doc:universal-analytics/setup/views-and-filters)[^2] |
| Property | A website or app | Tracking ID, [custom dimensions](doc:universal-analytics/setup/custom-dimensions),[^3] data retention[^4] |
| View | One set of reports[^1] | [Goals](doc:universal-analytics/setup/goals),[^5] ecommerce settings, time zone, currency,[^4] which filters applied |

## Reading a tracking ID

In `UA-12345-2`, `12345` is the account number and `2` is the property within it.[^6] If two sites have the same middle number, they were in the same account. This is a quick way to spot an agency's account, or a tag left behind by a previous owner.

## Limits

An account could have 2,000 properties and a property 25 views, with more on request.[^6] The paid version is covered under [Analytics 360](doc:universal-analytics/admin/analytics-360).

## Access

People could be added at any of the three levels,[^1] and access passed down from account to property to view.[^4] Giving someone a single view was the way to share part of the data,[^6] with an agency or a regional team for example. GA4 can do this only in 360, with [subproperties](doc:universal-analytics/setup/views-and-filters#in-ga4).[^9]

Old users were not removed by closing the reports. The account still exists,[^7] so anyone given access years ago at account level may still reach the GA4 properties in it. Check the list: [remove users in GA4](doc:google-analytics/admin/remove-users).

## Compared with GA4

| Universal Analytics | GA4 |
|---|---|
| Account | Account |
| Property, with apps kept in properties of their own | Property, for sites and apps together[^8] |
| Tracking ID on the property | Measurement ID on each web [data stream](doc:google-analytics/setup/install)[^10] |
| View | None. Google points to subproperties, which need 360.[^9] See [what replaced views](doc:universal-analytics/setup/views-and-filters#in-ga4) |
