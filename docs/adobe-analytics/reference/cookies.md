---
title: Cookies
summary: The cookies Adobe Analytics, the Experience Cloud ID service and the Web SDK set, how long each lasts, and what it holds.
status: reviewed
checked: 2026-12-16
sources:
  - https://github.com/AdobeDocs/core-services.en/blob/main/help/interface/data-collection/cookies/analytics.md
  - https://github.com/AdobeDocs/core-services.en/blob/main/help/interface/data-collection/cookies/web-sdk.md
  - https://github.com/AdobeDocs/id-service.en/blob/main/help/introduction/cookies.md
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/technotes/cookies/cookies.md
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/id/overview.md
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/vars/config-vars/cookielifetime.md
order: 4
---

Lifetimes below are the ones Adobe sets. Safari and all iOS browsers cap Adobe's first-party cookies at seven days, or 24 hours after some ad clicks, whatever these say. See [visitor identity](doc:adobe-analytics/setup/identity).

## AppMeasurement

| Cookie | Lifetime | Holds |
|---|---|---|
| `s_ecid` | 13 months | Copy of the ECID, set by the server after `AMCV_`; a first-party backup |
| `s_vi` | 2 years | The legacy Analytics visitor ID. First-party with a CNAME collection domain, otherwise third-party on `omtrdc.net` and largely blocked |
| `s_fid` | 2 years | Fallback visitor ID, set by JavaScript when `s_vi` cannot be set |
| `s_cc` | Session | Test of whether cookies are enabled |
| `s_sq` | Session | Activity Map: the previous link clicked. `useLinkTrackSessionStorage` moves it to session storage |
| `s_ac` | Deleted at once | Helper to find the right cookie domain |

`cookieLifetime` overrides AppMeasurement's lifetimes. Plugins add their own cookies, such as `gpv_Page` from `getPreviousValue` or `s_campaign` from `getValOnce`.

## Experience Cloud ID service (VisitorAPI.js)

| Cookie | Domain | Holds |
|---|---|---|
| `AMCV_<org ID>@AdobeOrg` | Your domain | The ECID, stored under the key `MCMID`, plus related IDs |
| `AMCVS_<org ID>@AdobeOrg` | Your domain | Session flag, always `1` |
| `demdex` | `demdex.net` (third party) | Adobe's cross-domain ID. Lets the ID service return the same ECID on your other domains when third-party cookies are allowed |

## Web SDK (alloy.js)

| Cookie | Lifetime | Holds |
|---|---|---|
| `kndctr_<org ID>_AdobeOrg_identity` | 395 days | The ECID and related identity data |
| `kndctr_<org ID>_AdobeOrg_cluster` | 30 minutes | The Edge Network region serving this visitor |
| `kndctr_<org ID>_AdobeOrg_consent` | 180 days | Consent choices from `setConsent` |
| `kndctr_<org ID>_AdobeOrg_consent_check` | 2 hours | Tells the Edge Network to re-check consent |
| `AMCV_<org ID>@AdobeOrg` | 390 days | Written when `idMigrationEnabled` is on, so ID service pages keep the same ECID |
| `s_ecid` | 2 years | First-party ECID backup |
| `demdex` | 180 days | Only when `thirdPartyCookiesEnabled` is on |
| `com.adobe.alloy.getTld` | Deleted at once | Helper to find the top-level domain |

Target and Adobe Advertising add their own (`kndctr_…_personalization`, `mbox`, `kndctr_…_advertising`).

## Server-side profile

Cookies point to a visitor profile on Adobe's servers that holds persisted eVar values. That profile is deleted after [[fact:adobe-analytics#profile_inactivity]] of inactivity regardless of cookie lifetime.
