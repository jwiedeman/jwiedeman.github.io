---
title: Consent and privacy
summary: GoSquared sets two-year first-party cookies and records IP addresses unless you turn on anonymizeIP or turn cookies off; it offers no consent mode, so load it after consent where the law requires.
status: reviewed
checked: 2026-12-16
sources:
  - https://www.gosquared.com/support/articles/1647641-what-cookies-does-gosquared-use-
  - https://www.gosquared.com/support/articles/2966596-the-information-gosquared-collects
  - https://www.gosquared.com/support/articles/1805590-can-i-anonymise-ip-addresses-when-tracking
  - https://www.gosquared.com/support/articles/2935580-is-gosquared-gdpr-compliant
  - https://www.gosquared.com/docs/javascript-tracking-code/configuration/
  - https://www.gosquared.com/support/articles/6725621-gosquared-access-to-your-account
order: 6
---

## What is stored on the visitor's device

| Cookie | Holds | Lasts |
|---|---|---|
| `gs_u_GSN-…` | Device ID for new and returning visitors | 2 years |
| `gs_p_GSN-…` | Previous page in the session | Up to 60 seconds |
| `gs_v_GSN-…` | ID of an identified person | 2 years |
| `gschat_au` | Live chat session | Not stated |

## What is collected

Browser, device type, operating system, IP address and the location derived from it, each page's URL, title and path, the pages viewed in the session, and browser language. Out of the box the only personal data is the IP address, unless your URLs or titles contain names or emails. Keep personal data out of page addresses and UTM tags, and submit forms with POST.

## Reduce it

| Option | Effect | Cost |
|---|---|---|
| `_gs('set', 'anonymizeIP', true)` | Drops the last part of IPv4 addresses and keeps only the first three groups of IPv6 | Less precise city data. Applies only to new data |
| `_gs('set', 'useCookies', false)` | No cookies | New and returning visitors and visit counts become inaccurate |
| `_gs('set', 'trackParams', false)` | Drops query strings from page addresses | You lose parameters in reports |

## Consent

The tracker starts on load and GoSquared documents no consent mode. Where you need prior consent for cookies, add the snippet only after the visitor agrees, or run it with `useCookies` off until then. That is our suggestion, not a GoSquared feature, and we have not tested it with a consent tool.

## GDPR

GoSquared says it is GDPR compliant, independently certified, and publishes its subprocessors. Staff log into customer accounts only with written permission, and that access is logged. To erase a person or a project, see [Delete data](doc:gosquared/admin/delete-data).
