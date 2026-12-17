---
title: Consent, cookies and privacy settings
summary: Choose between tracking consent (nothing sent until yes), cookie consent (hits sent, cookies only after yes) and no cookies at all, then set IP masking and, for French visitors, Matomo's CNIL compliance mode.
status: reviewed
checked: 2026-12-16
sources:
  - https://developer.matomo.org/guides/tracking-consent
  - https://matomo.org/faq/general/faq_157/
  - https://matomo.org/faq/general/faq_146/
  - https://matomo.org/blog/2026/04/gpdr-cnil-compliance-single-click-feature-new/
  - https://matomo.org/faq/new-to-piwik/how-to-exercise-user-rights-in-matomo/
  - https://github.com/matomo-org/matomo/blob/6.x-dev/js/piwik.js
  - https://github.com/matomo-org/matomo/blob/5.x-dev/plugins/PrivacyManager/Config.php
  - https://github.com/matomo-org/matomo/blob/6.x-dev/plugins/PrivacyManager/Menu.php
  - https://github.com/matomo-org/tag-manager/blob/5.x-dev/lang/en.json
  - https://github.com/matomo-org/matomo/blob/5.x-dev/core/Tracker/Settings.php
order: 6
---

Matomo gives you more ways to run without a banner than most tools, but it does not decide the law for you. Whether you need consent depends on where your visitors are and what you collect. The settings below are the mechanics.

## Pick a mode

| Mode | Code before `trackPageView` | Before the visitor agrees | After |
|---|---|---|---|
| Tracking consent | `_paq.push(['requireConsent'])` | No hits, no cookies | Full tracking |
| Cookie consent | `_paq.push(['requireCookieConsent'])` | Hits sent, no cookies | Cookies added |
| No cookies | `_paq.push(['disableCookies'])` | Hits sent, no cookies | Same, always |
| Default | nothing | Hits and cookies | Same |

Tracking consent gives the cleanest legal position and the biggest gap in your data: visitors who ignore or refuse the banner are not counted at all. Cookie consent keeps counting everyone, at the cost of weaker visitor recognition for those who say no. A Super User can also force cookieless tracking for every site at once in the privacy settings.

## When the visitor says yes

There are two ways to tell the tracker.

1. **Let Matomo remember.** Call `_paq.push(['rememberConsentGiven'])` (or `rememberCookieConsentGiven`) once. Matomo stores the answer in a `mtm_consent` or `mtm_cookie_consent` cookie and treats later pages as consented. In the tracker source the default lifetime is 30 years; pass a number of hours to shorten it. Safari limits script-set cookies, so in Safari the consent lasts about 7 days.
2. **Your consent tool remembers.** Call `_paq.push(['setConsentGiven'])` (or `setCookieConsentGiven`) on every page where your tool reports consent. Matomo keeps nothing between pages in this mode, so forgetting the call on one template silently stops tracking there.

To withdraw, call `forgetConsentGiven` or `forgetCookieConsentGiven`, which deletes the consent cookie. `optUserOut` is the same as `forgetConsentGiven` and sets `mtm_consent_removed`.

Matomo publishes guides for several consent tools, including Cookiebot, CookieYes, Osano, Klaro, Complianz and Tarte au Citron. With Tag Manager, use the **Require tracking consent** or **Require cookie consent** options in the Matomo Configuration variable rather than adding `_paq` calls.

## Counting visitors without cookies

Without a `_pk_id` cookie, Matomo recognizes a returning visitor by a hash of operating system, browser, browser plugins, IP address and language. With the default configuration the hash includes a per-site salt that changes daily, so the same person on two days counts as two visitors. Expect higher unique visitor counts, lower returning visitor counts, and cross-domain linking to stop working.

## IP addresses and other settings

These live under [[fact:matomo#anonymize_path]]. Defaults from the source code:

| Setting | Default |
|---|---|
| Mask IP addresses | On, 2 bytes (`192.168.x.x`) |
| Use the masked IP for location lookup | Off; the full IP is used for geolocation and then masked |
| Respect Do Not Track | Off |
| Replace User ID with a pseudonym | Off |
| Anonymize order IDs | Off |

Masking happens before storage, so a masked IP cannot be unmasked later. If you need city-level location with masking, location accuracy drops when you also tick "use the masked IP".

## Consent-free tracking in France

France's regulator, the CNIL, exempts audience measurement from consent if a list of conditions is met. In April 2026 Matomo added a compliance screen at [[fact:matomo#compliance_path]]. Pick a website and it marks each condition as compliant, non-compliant or unknown; **Enforce compliance where possible** applies the supported settings. According to Matomo's announcement this includes:

- IP masking of 2 bytes, first-party cookies only, and no cross-domain tracking.
- Campaign parameters and advertising click IDs stripped on arrival.
- Ecommerce in restricted mode with anonymized order IDs.
- Visits Log, Visitor Profiles, heatmaps, session recordings and A/B tests switched off. Turning it on deletes existing A/B tests permanently.
- Segment results rounded to the nearest ten.

"Unknown" items, such as your privacy notice and opt-out, are still your job. The mode also changes what [GDPR Tools](doc:matomo/admin/data-retention#delete-one-persons-data) can find: only visits from visitors who consented through Matomo's hybrid tracking can be searched.

## Opt-out

Matomo can generate an opt-out snippet (an iframe or a JavaScript block) from **Administration → Privacy → Users opt-out**. It sets `mtm_consent_removed`, so it only works while that cookie survives.
