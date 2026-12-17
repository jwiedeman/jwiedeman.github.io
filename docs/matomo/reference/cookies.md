---
title: Cookies
summary: Every cookie and storage item the Matomo tracker can set, with its purpose and default lifetime; by default only _pk_id (13 months), _pk_ses (30 minutes) and _pk_ref (6 months).
status: reviewed
checked: 2026-12-16
sources:
  - https://matomo.org/faq/general/faq_146/
  - https://developer.matomo.org/guides/tracking-consent
  - https://github.com/matomo-org/matomo/blob/6.x-dev/js/piwik.js
  - https://github.com/matomo-org/matomo/blob/6.x-dev/config/global.ini.php
  - https://github.com/matomo-org/plugin-CustomVariables
order: 1
---

All are first-party cookies on your own domain unless noted. The real names carry a suffix: `_pk_id.SITE_ID.HASH`, where the hash comes from the cookie domain and path. A visitor who appears in two Matomo websites therefore has two separate `_pk_id` cookies.

## Set by default

| Name | Holds | Lifetime |
|---|---|---|
| `_pk_id` | Visitor ID and first-visit time | [[fact:matomo#visitor_cookie]] |
| `_pk_ses` | Marks an ongoing visit | [[fact:matomo#session_timeout]], renewed on each hit |
| `_pk_ref` | The referrer or campaign of the visit that brought the visitor, for attributing later conversions | 6 months |
| `_pk_testcookie` | Checks that cookies work | Deleted almost at once |

`_pk_cvar` holds custom variables, an older feature that now lives in a separate optional plugin. You will only see it if that is in use.

## Set by optional features

| Name | Set when | Lifetime |
|---|---|---|
| `mtm_consent` | `rememberConsentGiven` is called | 30 years by default, or the hours you pass |
| `mtm_cookie_consent` | `rememberCookieConsentGiven` is called | 30 years by default, or the hours you pass |
| `mtm_consent_removed` | The visitor opts out, or `forgetConsentGiven` is called | 30 years by default |
| `matomo_sessid` | The opt-out form is used; protects it against cross-site request forgery | 14 days |
| `_pk_hsr` | Heatmaps or session recordings are running | 30 minutes |
| `_pk_uid` | Third-party cookies are enabled in `config.ini.php` (off by default); set on the Matomo domain | 13 months |
| `MatomoAbTesting` (local storage) | A/B testing runs; keeps the visitor in the same variation | Until cleared |

Browsers cap script-set cookies in some cases; Safari, for example, keeps them for about 7 days. In those browsers `_pk_id` and the consent cookies last much less than the table says, which raises new-visitor counts and makes remembered consent expire.

## Changing them

| Call | Effect |
|---|---|
| `setVisitorCookieTimeout(seconds)` | Lifetime of `_pk_id` |
| `setSessionCookieTimeout(seconds)` | Lifetime of `_pk_ses` |
| `setReferralCookieTimeout(seconds)` | Lifetime of `_pk_ref` |
| `setCookieDomain('*.example.com')` | Share cookies across subdomains |
| `setCookieNamePrefix('_xx_')` | Rename the `_pk_` prefix |
| `setSecureCookie(true)`, `setCookieSameSite('Lax')` | Cookie attributes |
| `disableCookies()` | Set none of the analytics cookies |
| `deleteCookies()` | Remove the ones already set |

The session cookie and the server's visit length are separate settings. In the tracker source, `_pk_ses` is used to decide whether the referrer and campaign are read again; where one visit ends is decided on the server by `visit_standard_length` (1,800 seconds by default). Shortening `_pk_ses` alone does not shorten visits in reports.
