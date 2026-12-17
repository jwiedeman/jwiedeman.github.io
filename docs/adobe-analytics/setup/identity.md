---
title: Visitor identity and the ECID
summary: Adobe Analytics counts visitors by the first ID it finds in a hit, in a fixed order. Use the Experience Cloud ID (ECID) on a first-party collection domain, and do not set visitorID unless it is on every hit.
status: reviewed
checked: 2026-12-16
sources:
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/id/overview.md
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/vars/config-vars/visitorid.md
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/vars/config-vars/trackingserversecure.md
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/technotes/cookies/cookies.md
  - https://github.com/AdobeDocs/id-service.en/blob/main/help/introduction/cookies.md
  - https://github.com/AdobeDocs/experience-platform.en/blob/main/help/collection/js/commands/configure/idmigrationenabled.md
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/components/cda/overview.md
  - https://github.com/AdobeDocs/analytics-platform.en/blob/main/help/getting-started/aa-vs-cja/cja-aa.md
order: 10
---

Every Analytics hit is tied to a visitor ID. Adobe keeps a profile on its servers for each ID, which is where eVar values persist between hits. The profile is deleted after [[fact:adobe-analytics#profile_inactivity]] without activity, whatever the cookie says.

## Which ID Adobe uses

Adobe checks for these in order and uses the first it finds. The order is mechanical, not a recommendation.

| Order | Request parameter | Comes from |
|---|---|---|
| 1 | `vid` | `s.visitorID`, a custom ID you set |
| 2 | `aid` | The old `s_vi` cookie, from before the ID service |
| 3 | `mid` | The ECID, from the `AMCV_` or `s_ecid` cookie (AppMeasurement) or `kndctr_…_identity` (Web SDK) |
| 4 | `fid` | The `s_fid` fallback cookie that AppMeasurement creates when it cannot get the others |
| 5 | none | A hash of IP address and user agent, when no cookie is accepted |

The chosen ID is hashed into the visitor ID you see as `post_visid_high` and `post_visid_low` in [data feeds](doc:adobe-analytics/use/data-feeds).

Because `vid` beats everything, setting `s.visitorID` only after login splits each person into two visitors: one before, one after. Adobe advises against `visitorID` altogether. If you use it, it must be on every hit for that person and never change, and must never be a placeholder such as `"0"` or `"NULL"`, which merges everyone into one visitor.

## The Experience Cloud ID

The ECID (also called MID or MCID) is Adobe's shared visitor ID across Analytics, Target, Audience Manager and Experience Platform.

- **AppMeasurement and the Analytics extension** get it from the Experience Cloud ID service: `VisitorAPI.js` or the **Experience Cloud ID Service** tag extension. It stores the ECID in a first-party `AMCV_<org ID>@AdobeOrg` cookie, and uses Adobe's `demdex.net` third-party cookie, where browsers allow it, to give the same ECID on your other domains.
- **The Web SDK** includes identity. It stores the ECID in `kndctr_<org ID>_AdobeOrg_identity`. With `idMigrationEnabled` (the default), it reads an existing `AMCV_` cookie so visitors keep their ID during a migration.

The full list of cookies is in [the cookie reference](doc:adobe-analytics/reference/cookies).

## Use a first-party collection domain

Where cookies are set depends on the collection domain in `trackingServerSecure` (or the Web SDK's `edgeDomain`):

- **First-party (CNAME)**, such as `data.example.com`, pointed at Adobe. Set up through Adobe's managed certificate program or your own certificate. Identity cookies are set by your own domain.
- **Third-party**, such as `example.data.adobedc.net`. Without the ID service, cookies end up on Adobe's domain, which most browsers block, so AppMeasurement falls back to `s_fid`.

A first-party domain does not escape Safari. Since November 2020, Apple's Intelligent Tracking Prevention caps cookies set this way too: Adobe's first-party cookies last seven days in Safari and on all iOS browsers, or 24 hours after certain ad clicks. A Safari visitor who returns after eight days is a new visitor, which inflates visitor counts and breaks long eVar expirations and attribution. Adobe suggests measuring the share of Safari traffic and the return gap in your own data before acting.

## When people use several devices

Adobe Analytics counts browsers, not people: a new browser, device, private window or cleared cookies is a new visitor. Cross-Device Analytics can stitch devices within one report suite using a login ID, and its device graph option is deprecated. Customer Journey Analytics does person-level stitching across datasets; see [how it differs](doc:adobe-analytics/use/customer-journey-analytics).
