---
title: Cookies and consent
summary: Turn on Require Consent and call LO.privacy.setConsentStatus(true) to record only after opt-in; Lucky Orange honors Do Not Track, offers a per-site opt-out and a visitor data portal, and sets four first-party cookies.
status: reviewed
checked: 2026-12-16
sources:
  - https://developers.luckyorange.com/libraries/browser/privacy-tools
  - https://developers.luckyorange.com/libraries/browser/cookies-storage
  - https://help-preview.luckyorange.com/article/340-how-to-require-visitor-consent-prior-to-tracking
  - https://help-preview.luckyorange.com/article/422-how-do-my-visitors-opt-out-of-being-tracked
  - https://help-preview.luckyorange.com/article/410-what-tracking-cookies-lucky-orange-sets
  - https://help-preview.luckyorange.com/article/324-is-lucky-orange-gdpr-and-ccpa-compliant
order: 4
---

By default the script creates a visitor profile and starts a session as soon as it loads.

## Record only after consent

1. The Account Owner opens [[fact:lucky-orange#privacy_path]] and turns on **Require Consent** at the bottom.
2. When the visitor agrees, your code calls:

```js
window.LOQ = window.LOQ || [];
window.LOQ.push(['ready', function (LO) {
  LO.privacy.setConsentStatus(true);
}]);
```

A session recording then begins. `LO.privacy.getConsentStatus()` returns the current state. The sample follows Lucky Orange's developer guide and was not run against a live site. Without the setting, the call has no effect; without the call, nothing is recorded.

## Let visitors opt out

- **On your site**: `LO.privacy.optOut()` sets a first-party `lo-opt-out` cookie that stops tracking on your site until the visitor clears cookies.
- **Everywhere**: Lucky Orange honors the browser's Do Not Track setting, and never tracks visitors who have it on.
- **Data portal**: `LO.privacy.getInfoLink()` returns a link to `privacy.luckyorange.com/visitor/{VISITOR-ID}`, where the visitor can see the sessions, chats and survey answers held about them, delete them, and opt out of Lucky Orange on all sites.

## Cookies and storage

| Cookie | Lasts | Purpose |
|---|---|---|
| `lo-uid` | 2 years | Visitor ID linking sessions, events and chats |
| `lo-visits` | 2 years | Visit count, shown as "Visit #" |
| `lo-opt-out` | 2 years | Visitor opted out |
| `lo-domain-check` | Deleted at once | Finds the top-level domain |

All are first party, `Secure`, `SameSite=Strict`, and set on your top-level domain so one visitor is recognized across subdomains. Lucky Orange never sets third-party cookies. Other state lives in local storage under `lo-session`, `lo-visitor` and, when chat, surveys or announcements are used, `lo-messenger`.

Lucky Orange describes itself as a processor under the GDPR and a service provider under the CCPA. Whether you need opt-in consent is for your own legal review.
