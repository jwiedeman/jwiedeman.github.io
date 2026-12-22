---
title: Google Analytics on Sitefinity
summary: Sitefinity's built-in Analytics dashboard only worked with Universal Analytics; add GA4 with a tag, allow its domains, and read reports in Google Analytics.
status: proven
checked: 2026-12-22
sources:
  - url: https://www.progress.com/blogs/setup-ga4-in-sitefinity
    quotes:
      - 'the Sitefinity Analytics dashboard works only with UA'
      - 'will stop working on July 1, 2023, when UA stops working'
      - 'we recommend integrating Google Tag Manager (GTM) with your Sitefinity sites, and then configuring Google Analytics within GTM'
      - 'You can add these scripts on the pages of your sites using JavaScript widget (MVC)'
  - url: https://www.progress.com/documentation/sitefinity-cms/deprecated-capabilities-in-sitefinity-cms
    quotes:
      - 'Sitefinity CMS Analytics dashboard relies on UA.'
      - 'no further feature development and no bug fixes will be provided'
      - 'use the recommendations on how to migrate to Google Analytics 4 in Sitefinity CMS'
  - url: https://developers.google.com/tag-platform/security/guides/csp
    quotes:
      - 'To use Google Analytics without any Ads features, the CSP must allow the'
      - 'https://www.googletagmanager.com https://*.google-analytics.com https://*.google.com'
      - 'https://www.googletagmanager.com https://*.google-analytics.com'
  - url: https://www.progress.com/documentation/sitefinity-cms/script-manager
    quotes:
      - 'Google Tag Manager is automatically enabled as a trusted source.'
      - 'if you are updating an existing Sitefinity deployment, you need to manually add its domains'
  - url: https://www.progress.com/documentation/sitefinity-cms/tracking-consent
    quotes:
      - 'The tracking consent controls the collection of user data by the following Sitefinity CMS modules and features'
      - 'You can also programmatically stop any custom trackers that you have created.'
      - 'as if the user has not consented to tracking'
  - url: https://www.progress.com/documentation/sitefinity-cms/insight/sitefinity-insight-and-google-analytics
    quotes:
      - 'The two services complement each other, and you can use both simultaneously.'
---

Older versions of Sitefinity had an Analytics dashboard inside the CMS. It worked only with Universal Analytics and stopped when that did, on July 1, 2023.[^1] Progress lists it as discontinued and points to GA4 instead.[^2] Ignore guides that tell you to connect a Google account in Sitefinity.

## Add GA4

Progress recommends loading [Google Tag Manager](doc:sitefinity/with/google-tag-manager) and setting up GA4 in the container.[^1] You can also add the Google tag directly, as [any other script](doc:sitefinity/setup/add-scripts).

## Allow the domains GA4 sends to

For MVC pages on new installations, Sitefinity trusts Google Tag Manager's domains automatically.[^4] The renderers [do not](doc:sitefinity/with/google-tag-manager#allow-tag-manager-itself). Being allowed to load does not mean the tag can report. For GA4 without advertising features, Google asks you to allow:[^3]

| Type | Domains |
|---|---|
| Scripts | `https://www.googletagmanager.com` |
| Images | `https://www.googletagmanager.com`, `https://*.google-analytics.com` |
| Connections | `https://www.googletagmanager.com`, `https://*.google-analytics.com`, `https://*.google.com` |

If the tag loads and no data arrives, look in the browser console for a blocked connection. [Where to add the domains](doc:sitefinity/setup/add-scripts#2-allow-its-domain) depends on how the site is built.

## Sitefinity's consent dialog does not stop GA4

The built-in Tracking consent feature covers Sitefinity's own page tracking and connectors such as Sitefinity Insight. Google Analytics is not on that list, and other trackers have to be stopped in code.[^5] If you use the dialog, [make Tag Manager read its cookie](doc:sitefinity/with/google-tag-manager#respect-sitefinitys-consent-cookie).

## After an upgrade from an old version

- Look for old tracking code in JavaScript widgets and page templates, which was the usual method before Script manager.[^1] Remove it so that GA4 loads once.
- Editors who used the dashboard need access to GA4, or a shared report.

Sitefinity Insight is a separate product, and you can run both.[^6] Expect their figures to differ: each has its own script, cookie and consent handling.
