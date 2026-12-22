---
title: Visitor identity and the ECID
summary: Adobe Analytics counts visitors by the first ID it finds in a hit, so use the Experience Cloud ID on a first-party collection domain and avoid a partial visitorID.
status: proven
checked: 2026-12-22
sources:
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/id/overview.md
    quotes:
      - 'Profiles are deleted after at least 13 months of inactivity regardless of any visitor ID cookie expiration.'
      - 'These visitor profiles are what allow persistence on variables such as [eVars]'
      - 'Note that the order of operations does not reflect the order that Adobe recommends identifying visitors.'
      - 'If multiple identifiers are present in a hit, only the first method is used.'
      - 'AppMeasurement automatically generates a fallback ID if `aid` and `mid` cannot be set for any reason.'
      - 'Used as a last resort to identify a unique visitor if the visitor''s browser does not accept cookies.'
      - 'This server-side identifier is available as `visid_high` + `visid_low` in [Data feeds]'
      - 'Visits your site on different devices. One unique visitor is counted per device.'
      - 'Opens a private browsing session'
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/vars/config-vars/visitorid.md
    quotes:
      - 'Adobe advises against using this variable.'
      - 'Set `visitorID` only if you can guarantee that it is set on every hit for that person and that the value never changes.'
      - 'Hits that omit `visitorID` fall back to another visitor identification method and are treated as a separate visitor.'
      - 'If this variable contains a default or placeholder value (such as `"0"` or `"NULL"`)'
  - url: https://github.com/AdobeDocs/id-service.en/blob/main/help/introduction/cookies.md
    quotes:
      - 'The AMCV cookie is set in the first-party domain of a browser.'
      - 'The demdex cookie is set in the third-party, demdex.net domain in the browser.'
      - 'This persistent identifier enables cross-solution data sharing.'
      - 'With the same IMS org ID and demdex ID you get the same MID value every time.'
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/vars/config-vars/trackingserversecure.md
    quotes:
      - 'Manual AppMeasurement implementations use `VisitorAPI.js`'
      - 'automatically include Edge Network identity'
      - 'Setting this variable to a third-party domain forces AppMeasurement to use a fallback cookie, as most modern browsers reject third-party cookies.'
      - 'set the value to your tenant ID subdomain of `data.adobedc.net`'
      - '**If your organization uses a first-party domain**, such as through the [Adobe-managed certificate program]'
  - url: https://github.com/AdobeDocs/experience-platform.en/blob/main/help/collection/js/commands/configure/idmigrationenabled.md
    quotes:
      - 'the Web SDK automatically reads the ECID from the AMCV cookie'
      - 'it defaults to `true`'
  - url: https://github.com/AdobeDocs/experience-platform.en/blob/main/help/collection/identity/overview.md
    quotes:
      - 'it is less likely to be blocked by ad blockers or browser network restrictions'
      - 'as first-party cookies on your domain, regardless of which endpoint receives the data collection request'
      - 'which is the most durable identity strategy available'
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/technotes/cookies/cookies.md
    quotes:
      - 'Adobe''s first-party cookies are limited to a 7-day expiry or, for click-throughs that Apple determines are coming from trackers, a 24-hour expiry.'
      - 'This affects Safari as well as all browsers on iOS and iPadOS.'
      - 'In November of 2020, however, ITP was updated to apply to CNAME implementations as well.'
      - 'if a user visits your site and returns in eight days, then they are treated as a new user on the second visit'
      - 'Increased Visitor counts as returning visitors are treated as new visitors because their cookies have expired.'
      - 'Adobe recommends that customers measure the impact within their own company before changing data collection.'
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/components/cda/overview.md
    quotes:
      - 'A contract must be signed with Adobe that includes Adobe Analytics Ultimate.'
      - 'Cross-Device Analytics does not work across report suites'
      - 'and no longer be available on **December 31, 2025**'
      - 'Field-based stitching allows you to choose an Analytics variable as a base for cross-device stitching in a virtual report suite.'
  - url: https://github.com/AdobeDocs/analytics-platform.en/blob/main/help/getting-started/aa-vs-cja/cja-aa.md
    quotes:
      - 'Cross-channel analysis allows you to combine and run reports seamlessly on multiple datasets from different channels, based on a common identifier (person ID).'
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/_includes/snippets.md
    quotes:
      - 'The functionality is no longer offered as an additional add-on to existing or new customers.'
order: 10
---

Every Analytics hit is tied to a visitor ID. Adobe keeps a profile on its servers for each ID, which is where eVar values persist between hits. The profile is deleted after at least [[fact:adobe-analytics#profile_inactivity]] without activity, whatever the cookie says.[^1]

## Which ID Adobe uses

Adobe checks for these in order and uses the first it finds. The order is mechanical, not a recommendation.[^1]

| Order | Request parameter | Comes from |
|---|---|---|
| 1 | `vid` | `s.visitorID`, a custom ID you set |
| 2 | `aid` | The old `s_vi` cookie, from sites without the ID service or from before it was added |
| 3 | `mid` | The ECID, from the `AMCV_` or `s_ecid` cookie (AppMeasurement), or `kndctr_…_identity` or `AMCV_` (Web SDK) |
| 4 | `fid` | The `s_fid` fallback cookie that AppMeasurement creates when it cannot get the others |
| 5 | none | A hash of IP address and user agent, when the browser accepts no cookies |

The chosen ID is hashed into the one you see as `visid_high` and `visid_low` in [data feeds](doc:adobe-analytics/use/data-feeds).[^1]

Because `vid` beats everything, setting `s.visitorID` only after login splits each person into two visitors: one before, one after. Adobe advises against `visitorID` altogether. If you use it, it must be on every hit for that person and never change, and must never be a placeholder such as `"0"` or `"NULL"`, which merges everyone into one visitor.[^2]

## The Experience Cloud ID

The ECID (also called MID) is the visitor ID that Adobe's products share.[^3]

- **AppMeasurement and the Analytics extension** get it from the Experience Cloud ID service: `VisitorAPI.js` or the **Experience Cloud ID Service** tag extension.[^4] It stores the ECID in a first-party `AMCV_<org ID>@AdobeOrg` cookie. A third-party `demdex.net` cookie, where browsers allow it, gives the same ECID on your other domains.[^3]
- **The Web SDK** includes identity.[^4] It stores the ECID in a `kndctr_` identity cookie. With `idMigrationEnabled` (the default), it reads an existing `AMCV_` cookie so visitors keep their ID during a migration.[^5]

The full list of cookies is in [the cookie reference](doc:adobe-analytics/reference/cookies).

## Use a first-party collection domain

The collection domain is `trackingServerSecure` in AppMeasurement and `edgeDomain` in the Web SDK. It is either your own, such as `data.example.com`, or Adobe's, such as `example.data.adobedc.net`.[^4]

- **Without the ECID**, the choice decides where AppMeasurement's cookies live. On Adobe's domain they are third-party, most browsers reject them, and AppMeasurement falls back to `s_fid`.[^4]
- **With the Web SDK**, identity cookies are first-party either way. Your own domain still helps, because requests to it are less likely to be blocked. It is also required for first-party device IDs set by your own server, which Adobe calls the most durable identity strategy.[^6]

A first-party domain alone does not escape Safari. Since November 2020, Apple's Intelligent Tracking Prevention covers collection domains pointed at Adobe by CNAME too. Adobe's first-party cookies last seven days in Safari and in all browsers on iOS and iPadOS, or 24 hours after clicks that Apple attributes to trackers. Each visit within seven days renews the cookie, but someone who returns after eight days is a new visitor. That inflates visitor counts and breaks attribution. Adobe recommends measuring the effect in your own data before changing how you collect it.[^7]

## When people use several devices

Adobe Analytics counts browsers, not people: a new device, browser or private window, or cleared cookies, makes a new visitor.[^1] Cross-Device Analytics can stitch devices within one report suite, using a variable such as a login ID. It came with Analytics Ultimate contracts, and its device graph option ended on December 31, 2025.[^8] Adobe no longer sells it; only customers who already have a license can use it.[^10] Customer Journey Analytics stitches by person across datasets;[^9] see [how it differs](doc:adobe-analytics/use/customer-journey-analytics).
