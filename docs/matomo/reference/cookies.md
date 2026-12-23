---
title: Cookies
summary: Every cookie and storage item the Matomo tracker can set, with its purpose and default lifetime. By default there are three, _pk_id (13 months), _pk_ses (30 minutes) and _pk_ref (6 months).
status: proven
checked: 2026-12-22
sources:
  - url: https://matomo.org/faq/general/faq_146/
    quotes:
      - 'The default Matomo Tracking code uses first-party cookies set on your website’s domain'
      - '_pk_id Stores a unique visitor ID. Cookie First-party website analytics 13 months'
      - '_pk_ses Session cookie temporarily stores data for the visit. Cookie First-party website analytics 30 minutes'
      - '_pk_ref Stores attribution information (the referrer that brought the visitor to the website). Cookie First-party website analytics 6 months'
      - '(set in Internet Explorer only)'
      - 'Stores custom variables in key-value pairs'
      - 'A nonce to help prevent CSRF security issues when using the opt-out feature. Strictly necessary or essential cookie Security feature 14 days'
      - 'Indicates that a visitor opted out of Matomo tracking. Strictly necessary or essential cookie Opt-out management 30 years'
      - '_pk_hsr Session cookie temporarily stores Heatmap session data when using the Matomo Heatmap feature. Cookie First-party website analytics (Heatmaps feature) 30 minutes'
      - 'Optional third-party cookie (not enabled by default) 13 months'
      - 'Stores information for Matomo A/B Testing using local storage.'
      - 'No expiry (persists until it is explicitly deleted by the visitor or application).'
      - 'in 7 days (Safari), 45 days (Firefox) or 400 days (Chrome)'
  - url: https://github.com/matomo-org/matomo/blob/6.0.1/js/piwik.js
    quotes:
      - 'return configCookieNamePrefix + baseName + "." + configTrackerSiteId + "." + domainHash;'
      - 'domainHash = hash((configCookieDomain || domainAlias) + (configCookiePath || "/"))'
      - 'Set visitor cookie timeout (in seconds) * Defaults to 13 months'
      - 'Set session cookie timeout (in seconds). * Defaults to 30 minutes'
      - 'Set referral cookie timeout (in seconds). * Defaults to 6 months'
      - 'Disables all cookies from being set * * Existing cookies will be deleted on the next call to track'
      - 'if (configCookiesDisabled && cookieName !== CONSENT_REMOVED_COOKIE_NAME)'
      - 'One off cookies clearing.'
      - 'By default the consent is valid for 30 years unless cookies are deleted by the user or the browser'
      - 'hoursToExpire = 30 * 365 * 24 * 60 * 60 * 1000;'
      - 'cookie "ses" was not found: we consider this the start of a "session"'
      - 'Enable the Secure cookie flag on all first party cookies.'
      - 'Either Lax, None or Strict'
      - 'this.setCookieNamePrefix = function (cookieNamePrefix)'
      - 'this.optUserOut = this.forgetConsentGiven;'
  - url: https://developer.matomo.org/guides/tracking-consent
    quotes:
      - 'by setting a cookie named mtm_consent (or mtm_cookie_consent for cookie consent)'
      - 'the consent will be remembered for 7 days only for these Safari users'
  - url: https://github.com/matomo-org/matomo/blob/6.0.1/config/global.ini.php
    quotes:
      - 'the visit ID cookie will be set on the Matomo server domain as well'
      - 'use_third_party_id_cookie = 0'
      - 'visit_standard_length = 1800'
      - 'make sure to call the method "setSessionCookieTimeout"'
  - url: https://github.com/matomo-org/plugin-CustomVariables
    quotes:
      - 'This feature used to be part of Matomo.'
  - url: https://webkit.org/tracking-prevention/
    quotes:
      - 'ITP deletes all cookies created in JavaScript and all other script-writeable storage after 7 days of no user interaction with the website'
  - url: https://developer.matomo.org/guides/tracking-javascript-guide
    quotes:
      - 'we tell Matomo to share the cookies across all subdomains'
order: 1
---

All are first-party cookies on your own domain unless noted.[^1] The `_pk_` cookies carry a suffix: `_pk_id.SITE_ID.HASH`, where the hash comes from the cookie domain and path.[^2] One browser tracked by two Matomo websites therefore has two separate `_pk_id` cookies.

## Set by default

| Name[^1] | Holds | Lifetime |
|---|---|---|
| `_pk_id` | A unique visitor ID | [[fact:matomo#visitor_cookie]] |
| `_pk_ses` | Marks an ongoing visit | [[fact:matomo#session_timeout]] |
| `_pk_ref` | The referrer that brought the visitor, for crediting later conversions | 6 months |

Internet Explorer also gets `_pk_testcookie`, which expires almost at once.[^1] `_pk_cvar` holds custom variables,[^1] an older feature that has moved to a separate plugin.[^5]

## Set by optional features

| Name | Set when | Lifetime |
|---|---|---|
| `mtm_consent`[^3] | `rememberConsentGiven` is called | 30 years, or the hours you pass[^2] |
| `mtm_cookie_consent`[^3] | `rememberCookieConsentGiven` is called | 30 years, or the hours you pass[^2] |
| `mtm_consent_removed`[^1] | The visitor opts out, or `forgetConsentGiven` is called[^2] | 30 years, or the hours you pass[^2] |
| `matomo_sessid`[^1] | The opt-out form is used; protects it against forged requests | 14 days |
| `_pk_hsr`[^1] | Heatmaps or session recordings are running | 30 minutes |
| `_pk_uid`[^1] | Third-party cookies are turned on in `config.ini.php`; set on the Matomo server's domain[^4] | 13 months |
| `MatomoAbTesting` (local storage)[^1] | A/B testing runs | Until deleted |

## Browsers cut these lifetimes short

Safari deletes cookies set by JavaScript after 7 days without the visitor interacting with your site.[^6] Matomo's own figures for its opt-out cookie, from October 2024, are 7 days in Safari, 45 in Firefox and 400 in Chrome.[^1] So the 13 months of `_pk_id` is a maximum. Safari visitors who return less than weekly count as new, and they are asked for consent again.[^3] An opt-out can be forgotten the same way, which is worth a line in your privacy policy.

## Changing them

| Call | Effect[^2] |
|---|---|
| `setVisitorCookieTimeout(seconds)` | Lifetime of `_pk_id` |
| `setSessionCookieTimeout(seconds)` | Lifetime of `_pk_ses` |
| `setReferralCookieTimeout(seconds)` | Lifetime of `_pk_ref` |
| `setCookieDomain('*.example.com')` | Share cookies across subdomains[^7] |
| `setCookieNamePrefix('_xx_')` | Replace the `_pk_` prefix |
| `setSecureCookie(true)`, `setCookieSameSite('Lax')` | Cookie attributes |
| `disableCookies()` | Set no cookies and delete existing ones. Only `mtm_consent_removed`, the opt-out, is still written |
| `deleteCookies()` | Delete the tracking cookies once |

The session cookie and the server's visit length are separate settings. The tracker uses `_pk_ses` to decide whether to read the referrer and campaign again.[^2] The server decides where a visit ends, with `visit_standard_length` (1,800 seconds). If you change one, change the other: Matomo says so next to the setting.[^4]
