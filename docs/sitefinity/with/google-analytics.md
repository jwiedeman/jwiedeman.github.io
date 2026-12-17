---
title: Google Analytics on Sitefinity
summary: Sitefinity's own Analytics dashboard only worked with Universal Analytics and has no GA4 version; GA4 is added through Script manager and read in Google's console.
status: reviewed
checked: 2026-12-16
sources:
  - https://www.progress.com/blogs/setup-ga4-in-sitefinity
  - https://www.progress.com/documentation/sitefinity-cms/script-manager
  - https://www.progress.com/documentation/sitefinity-cms/predefined-security-policies-and-http-response-headers
---

Older versions of Sitefinity had an Analytics module that signed in to Google, added the tracking code and showed reports inside the CMS. It worked only with Universal Analytics. Progress announced in October 2022 that it would be deprecated and would stop working when Universal Analytics did, on 1 July 2023. It told customers to use Google's own console instead.

Ignore guides that send you to **Marketing → Analytics** to connect an account. The module does not accept a GA4 ID.

## What to do now

Progress recommends loading [Google Tag Manager](doc:sitefinity/with/google-tag-manager) with Script manager, and setting up GA4 in the container.

If you add the Google tag directly, check the security policy. Sitefinity trusts Google Tag Manager's domains by default on new installations, but GA4 also sends data to Google Analytics domains. If the tag loads and no data arrives, look in the console for a blocked connection and allow that domain at **[[fact:sitefinity#trusted_sources_path]]**.

## After an upgrade from an old version

- The old module's tracking code or a JavaScript widget may still be on the page templates. Remove it, so that Script manager is the only source.
- Reports that editors used inside Sitefinity are gone. Give them access to GA4, or to a shared report.
- Universal Analytics history is not available through Sitefinity or Google any more.

Sitefinity Insight is a separate Progress product with its own tracking. It does not send data to GA4, and its figures will not match.
