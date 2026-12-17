---
title: Privacy and consent
summary: Statcounter records IP addresses, device data and referrers and sets an is_unique cookie, which Statcounter itself calls a third-party cookie; in the EU plan for consent, set your retention period, and use Statcounter's privacy-policy text as a starting point.
status: reviewed
checked: 2026-12-16
sources:
  - https://statcounter.com/support/faq/316-what-to-include-in-your-privacy-policy/
  - https://statcounter.com/about/set-refusal-cookie/
  - https://statcounter.com/support/faq/314-statcounter-and-the-gdpr/
  - https://statcounter.com/support/faq/58-if-a-visitor-does-not-have-cookies-enabled-are-they-still-tracked-by-the-system/
  - https://statcounter.com/about/legal/
  - https://statcounter.com/support/faq/276-how-do-i-use-custom-tags/
order: 3
---

## What Statcounter collects

Statcounter's suggested privacy-policy text lists:

| Data | Note |
|---|---|
| Time and date of visit | |
| IP address | Shown in the activity reports |
| Browser and operating system | |
| Device type and screen size | |
| Referrer, such as a search engine link | |

It also sets an `is_unique` cookie to tell first-time from returning visitors. Statcounter's cookie-refusal page calls it a third-party cookie that can be set either on statcounter.com or on any site using Statcounter. Visitors who refuse or block cookies are still tracked, but count as a new visitor on every page load.

## Consent

Because Statcounter stores IP addresses and uses a cookie, it does not fit the "no consent needed" model of the cookieless tools. In the EU and UK you should expect to ask for consent before loading it, and to list it in your cookie notice; confirm with your own legal advice. If you use a consent tool, load the Statcounter code only after the visitor agrees.

## Your privacy policy

Statcounter publishes a template paragraph, with the caveat that it is not legal advice. It describes the data above, names the `is_unique` cookie, and links to Statcounter's cookie-refusal page and its privacy policy. Adapt it rather than paste it.

## Keep extra personal data out

[Custom tags](doc:statcounter/setup/track-events#custom-tags) and visitor labels let you attach your own information to visitors. Statcounter's own tag example uses a user name; doing so ties analytics to named people. Use categories instead.

## Retention

Statcounter's GDPR FAQ points to a setting for how long visitor data is kept, at [[fact:statcounter#retention_setting]]. Your plan sets the maximum. See [data retention](doc:statcounter/admin/data-retention).
