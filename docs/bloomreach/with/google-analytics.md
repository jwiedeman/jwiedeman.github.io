---
title: Google Analytics on Bloomreach
summary: The built-in Google Analytics module is written for Universal Analytics IDs and is no longer supported; use a normal GA4 tag.
status: reviewed
checked: 2026-12-16
sources:
  - https://docs.content.bloomreach.com/build/web-application/add-google-analytics-tracking-to-your-site-and-the-cms
---

Do not use the Google Analytics module described in Bloomreach's documentation for GA4. The page asks for an account ID beginning with `UA-`, which is a Universal Analytics property, and those no longer collect data. It also carries a notice that the module is deprecated in version 16 and gets no further support.

Add the GA4 tag to the root template instead, as described in [Add scripts and tags](doc:bloomreach/setup/add-scripts), or load it through a tag manager.

## If you inherit a site that uses it

The module has three parts, and each needs attention:

| Part | What it did | What to do |
|---|---|---|
| `hst-google-analytics-hst` | Template tags `<@ga.accountId/>` and `<@ga.trackDocument/>`, plus `google-analytics.js` | Remove the tags from the templates before the dependency, or pages fail to render |
| `hst-google-analytics-repository` | Stored the ID under `/hippo:configuration/hippo:modules/googleAnalyticsConfiguration` | Remove |
| `hippo-cms-google-analytics-frontend` | The Document Hits graph in the document editor | Remove the plugin from each document type's editor template |

The service account and P12 key it used can be revoked in Google Cloud once nothing else depends on them.

## What you lose

`trackDocument` counted views of a content document, not a URL, so one article shown at several addresses had one total. To keep that in GA4, print the document's identifier in the page and send it as an event parameter, then register it as a custom dimension. The graph inside the CMS has no GA4 replacement in this module.
