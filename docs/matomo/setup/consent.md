---
title: Consent, cookies and privacy settings
summary: Choose between tracking consent (nothing sent until yes), cookie consent (hits sent, cookies only after yes) and no cookies at all, then set IP masking and, for French visitors, Matomo's CNIL compliance mode.
status: proven
checked: 2026-12-22
sources:
  - url: https://developer.matomo.org/guides/tracking-consent
    quotes:
      - 'no cookies will be used and no tracking request will be sent unless consent was given'
      - 'tracking requests will be always sent. However, cookies will be only used if consent for storing and using cookies was given by the user'
      - 'by setting a cookie named mtm_consent (or mtm_cookie_consent for cookie consent)'
      - 'the consent will be remembered for 7 days only for these Safari users'
      - 'Matomo will not remember on subsequent requests that this user has given consent: it is important that you call setConsentGiven on every page'
      - 'This makes sure the cookie that remembered the given consent is deleted.'
      - 'Matomo has guides available for setting up consent tracking with the following popular consent managers'
  - url: https://matomo.org/faq/general/faq_157/
    quotes:
      - 'Call disableCookies before calling trackPageView'
      - 'Disabling cookies in Matomo does not automatically stop tracking'
      - 'ePrivacy laws require websites to obtain consent before using any tracking technologies that fall into technical scope of these laws, including both cookies and JavaScript-based tracking'
  - url: https://github.com/matomo-org/matomo/blob/6.0.1/plugins/PrivacyManager/lang/en.json
    quotes:
      - 'so it contains some additional code to ensure all trackers won''t use cookies'
      - 'calling for example the cookie consent methods won''t enable cookies'
      - 'the User ID will be replaced by a pseudonym'
      - 'The support for the Do Not Track header has been deprecated.'
      - 'With 2 bytes or more, Geolocation will be inaccurate.'
      - 'either be set by using the Matomo tracker code which means less code to add to your website pages'
      - 'or using standalone code which is more likely to work for visitors with script blockers'
      - 'Safari after 7 days, Firefox after 45 days, Chrome after 400 days'
  - url: https://github.com/matomo-org/matomo/blob/6.0.1/js/piwik.js
    quotes:
      - 'for 30 years unless cookies are deleted by the user or the browser prior to this'
      - "CONSENT_REMOVED_COOKIE_NAME = 'mtm_consent_removed'"
      - 'setCookie(CONSENT_REMOVED_COOKIE_NAME, new Date().getTime(), hoursToExpire'
  - url: https://github.com/matomo-org/tag-manager/blob/537b43a67a796dc52cae60593da585a39c3e18c7/lang/en.json
    quotes:
      - 'Require tracking consent'
      - 'Require cookie consent'
  - url: https://github.com/matomo-org/matomo/blob/6.0.1/core/Tracker/Settings.php
    quotes:
      - '. $browserName . $browserVersion'
      - '. $browserLang'
      - "$fingerprintSaltKey->getSalt($dateString, $request->getIdSite())"
      - "!empty($trackerConfig['create_new_visit_after_midnight'])"
  - url: https://matomo.org/faq/general/faq_156/
    quotes:
      - 'the following metrics will be inaccurate: Unique visitors, New visitors, Returning visitors'
      - 'With cookieless tracking, the conversion is not attributed to the original newsletter link as this data is not available.'
  - url: https://github.com/matomo-org/matomo/blob/6.0.1/plugins/PrivacyManager/Config.php
    quotes:
      - "'useAnonymizedIpForVisitEnrichment' => ['type' => 'boolean', 'default' => false]"
      - "'ipAddressMaskLength' => ['type' => 'integer', 'default' => 2]"
      - "'doNotTrackEnabled' => ['type' => 'boolean', 'default' => false]"
      - "'ipAnonymizerEnabled' => ['type' => 'boolean', 'default' => true]"
      - "'anonymizeUserId' => ['type' => 'boolean', 'default' => false]"
      - "'anonymizeOrderId' => ['type' => 'boolean', 'default' => false]"
  - url: https://github.com/matomo-org/matomo/blob/6.0.1/plugins/PrivacyManager/Menu.php
    quotes:
      - "if (Piwik::hasUserSuperUserAccess()) {"
      - "'PrivacyManager_AnonymizeData', $this->urlForAction('privacySettings')"
  - url: https://www.cnil.fr/fr/cookies-et-autres-traceurs/regles/cookies-solutions-pour-les-outils-de-mesure-daudience
    quotes:
      - 'être ainsi exemptés de consentement conformément à l’article 82 de la loi Informatique et Libertés'
      - 'servir à produire des données statistiques anonymes uniquement'
      - 'pour une durée maximale de vingt-cinq mois'
  - url: https://matomo.org/faq/how-to/how-do-i-configure-matomo-without-tracking-consent-for-french-visitors-cnil-exemption/
    quotes:
      - 'Go to Administration > Privacy > Compliance.'
      - 'To apply all available CNIL settings at once, click Enforce All Settings and Save.'
      - 'Matomo cannot control or verify the status of this CNIL requirement.'
      - 'At least 2 bytes must be masked to provide the required level of anonymisation.'
      - 'Matomo automatically disables the User ID feature in CNIL mode'
      - 'All visit-level views and APIs are disabled.'
      - 'specific UTM parameter values are replaced with the placeholder label'
      - 'in some cases duplicate orders may be counted if visitors refresh the order confirmation page'
      - 'Enabling CNIL mode permanently deletes all existing and historical experiment data.'
      - 'Any non-zero value below 10 is displayed as 10.'
      - 'Raw data retention is configured to 744 days and must not exceed 759 days'
      - 'Cross-domain tracking features are disabled.'
      - 'Only the referrer host or referrer type is retained.'
      - 'Device model detection, related device model reports and screen resolution detection are disabled'
      - 'It explicitly excludes any marketing-related measurement'
  - url: https://matomo.org/blog/2026/04/gpdr-cnil-compliance-single-click-feature-new/
    quotes:
      - 'available on Matomo On-Premise with version 5.9.0'
      - 'CNIL requires that visitors can object to audience measurement'
  - url: https://matomo.org/faq/general/configure-matomo-analytics-for-hybrid-tracking/
    quotes:
      - 'Available in Matomo Cloud and in Matomo On-Premise from version 6.1.0.'
      - 'while continuing to track visitors who have not consented under the CNIL consent exemption'
      - "_paq.push(['requireConsentForRestrictedData']);"
      - 'toggle on Activate hybrid tracking'
      - 'When this setting is enabled, Matomo does not accept consent for the website, so Hybrid tracking has no effect.'
  - url: https://matomo.org/faq/new-to-piwik/how-to-exercise-user-rights-in-matomo/
    quotes:
      - 'Open Administration > Privacy > Users opt-out'
      - 'GDPR Tools can only find visits from visitors who have given consent through Hybrid Tracking'
  - url: https://matomo.org/faq/general/faq_146/
    quotes:
      - 'the default Matomo tracking JavaScript code creates first-party cookies'
      - 'Stores a unique visitor ID.'
order: 6
---

Matomo gives you more ways to run without a banner than most tools, but it does not decide the law for you. Turning cookies off is not enough by itself: in most of Europe the rules cover tracking by JavaScript as well as cookies.[^2] The settings below are the mechanics.

## Pick a mode

| Mode | Code before `trackPageView` | Before the visitor agrees | After |
|---|---|---|---|
| Tracking consent[^1] | `_paq.push(['requireConsent'])` | No hits, no cookies | Full tracking |
| Cookie consent[^1] | `_paq.push(['requireCookieConsent'])` | Hits sent, no cookies | Cookies added |
| No cookies[^2] | `_paq.push(['disableCookies'])` | Hits sent, no cookies | Same, always |
| Default[^15] | nothing | Hits and cookies | Same |

Tracking consent leaves the biggest gap in your data: visitors who ignore or refuse the banner are not counted at all. Cookie consent keeps counting everyone, at the cost of weaker visitor recognition for those who say no.

**Force tracking without cookies** in the privacy settings does the same for every tracker at once. It wins over the page: calling the cookie consent methods no longer turns cookies on.[^3]

## When the visitor says yes

There are two ways to tell the tracker.

1. **Let Matomo remember.** Call `_paq.push(['rememberConsentGiven'])` (or `rememberCookieConsentGiven`) once. Matomo stores the answer in a `mtm_consent` or `mtm_cookie_consent` cookie.[^1] It lasts 30 years unless you pass a number of hours.[^4] In Safari it lasts 7 days at most.[^1]
2. **Your consent tool remembers.** Call `_paq.push(['setConsentGiven'])` (or `setCookieConsentGiven`) on every page. Matomo keeps nothing between pages in this mode,[^1] so forgetting the call on one template silently stops tracking there.

To withdraw, call `forgetConsentGiven` or `forgetCookieConsentGiven`, which deletes the consent cookie.[^1] `forgetConsentGiven` also sets a `mtm_consent_removed` cookie.[^4]

Matomo publishes guides for several consent tools.[^1] With Tag Manager, use the **Require tracking consent** or **Require cookie consent** options in the Matomo Configuration variable.[^5]

## Counting visitors without cookies

Without its `_pk_id` cookie, which stores a visitor ID,[^15] Matomo recognizes a visitor by a hash of operating system, browser, plugins, IP address and language. With the default configuration the hash also includes a salt for that site and day,[^6] so the same person on two days looks like two visitors. Unique, new and returning visitor counts become unreliable, and a sale is credited to the visit it happened in, not to the campaign that brought the person earlier.[^7] [Cross-domain linking](doc:matomo/setup/cross-domain) stops working.

## IP addresses and other settings

These live under [[fact:matomo#anonymize_path]], which only a Super User sees.[^9] Defaults in the source code:[^8]

| Setting | Default |
|---|---|
| Mask IP addresses | On, 2 bytes (`192.168.x.x`) |
| Use the masked IP for location lookup | Off, so the full IP is used for the lookup |
| Respect Do Not Track | Off |
| Replace User ID with a pseudonym | Off |
| Anonymize order IDs | Off |

Using the masked IP for lookups makes locations inaccurate once 2 bytes are masked. Matomo has deprecated Do Not Track support and may remove it, so do not build a policy on it.[^3]

## Consent-free tracking in France

Article 82 of the French data protection act (loi Informatique et Libertés) requires consent for trackers. The regulator, the CNIL, treats audience measurement as exempt if it serves only the publisher and produces only anonymous statistics. It recommends keeping the data for no more than 25 months.[^10] Marketing measurement, such as campaign performance, is outside the exemption.[^11]

Matomo has a screen for this at [[fact:matomo#compliance_path]], in On-Premise since 5.9.0.[^12] Choose one website or all, click **Enforce All Settings** and save.[^11] According to Matomo's guide this:[^11]

- masks at least 2 bytes of the IP address and turns off User ID and cross-domain tracking;
- replaces campaign parameter values with a placeholder, keeps only the host of a referrer, and drops device model and screen resolution;
- turns off the Visits Log, Visitor Profiles, heatmaps, session recordings and A/B tests, and **permanently deletes existing A/B test data**;
- restricts ecommerce and anonymizes order IDs, which can let a reloaded confirmation page count an order twice;
- rounds segmented counts to the nearest ten, showing anything from 1 to 9 as 10;
- deletes raw data after 744 days.

Items marked **Manual** are still your job.[^11] The main one is an opt-out on your site, which the CNIL requires.[^12]

**Hybrid tracking** lifts the limits for visitors who do consent and keeps the exemption for the rest. A Super User turns it on under Compliance, and the tracking code needs `requireConsentForRestrictedData`. It has no effect while **Force tracking without cookies** is on. Cloud has it; On-Premise gets it in 6.1.0,[^13] and the latest release is still [[fact:matomo#latest_version]]. Without it, [GDPR Tools](doc:matomo/admin/data-retention#delete-one-persons-data) cannot find visits recorded in this mode.[^14]

## Opt-out

Get the opt-out code from **Administration → Privacy → Users opt-out**.[^14] One version uses the tracker already on your page; the other is self-contained, and works more often for visitors who block scripts.[^3]

The choice is stored in a cookie. Browsers delete it if the visitor stays away: after 7 days in Safari, 45 in Firefox and 400 in Chrome.[^3] Say so next to the opt-out.
