---
title: Cookies and consent
summary: Turn on Require Consent and call LO.privacy.setConsentStatus(true) to record only after opt-in; Lucky Orange honors Do Not Track, offers a per-site opt-out and a visitor data page, and uses four first-party cookies.
status: proven
checked: 2026-12-22
sources:
  - url: https://developers.luckyorange.com/libraries/browser/privacy-tools
    quotes:
      - "By default, Lucky Orange creates a visitor profile and session immediately after it has been loaded."
      - "If the status is set to true and was previously false, a new session recording will automatically begin."
      - "LO.privacy.getConsentStatus()"
      - "prevent them from being tracked again unless they clear their cookies. This will only affect your website"
      - "LO.privacy.optOut()"
      - "Visitors with this setting enabled will never be tracked by Lucky Orange."
      - "explains how to opt out of tracking completely across all websites using Lucky Orange"
  - url: https://help-preview.luckyorange.com/article/340-how-to-require-visitor-consent-prior-to-tracking
    quotes:
      - "To enable the Require Consent setting, the Account Owner should"
      - "At the bottom of the page, click the Require Consent toggle."
      - "visitor recordings will only be initiated once consent has been obtained"
  - url: https://developers.luckyorange.com/libraries/browser/cookies-storage
    quotes:
      - "Created temporarily to determine the top-level domain for the website and then immediately deleted."
      - "Indicates that the visitor has opted out of tracking and will prevent the browser library from running. 2 Years"
      - "Keeps a count of the number of unique sessions for a visitor."
      - "All cookies are secure, have samesite set to strict, and have an explicitly set domain."
      - "Lucky Orange never uses third-party cookies."
      - "lo-messenger (Only used when taking advantage of Announcements, Chat, or Surveys)"
      - "it is helpful to identify a single visitor across app.example.com and www.example.com"
  - url: https://www.luckyorange.com/legal/terms-of-service
    quotes:
      - "You are responsible for compliance with all privacy laws and regulations applicable to your use"
      - "you are responsible for providing your Authorized Users and Visitors with information on how to opt out of tracking by the Service"
  - url: https://developers.luckyorange.com/libraries/browser
    quotes:
      - "window.LOQ.push(['ready', function (LO) {"
  - url: https://help-preview.luckyorange.com/article/324-is-lucky-orange-gdpr-and-ccpa-compliant
    quotes:
      - "Lucky Orange, as a service provider and processor, is compliant with both GDPR and CCPA."
      - "Merchants (as controllers) have their own separate obligations"
order: 4
---

By default the script creates a visitor profile and starts a session as soon as it loads.[^1]

## Record only after consent

1. The Account Owner opens [[fact:lucky-orange#privacy_path]] and turns on **Require Consent** at the bottom of the page.[^2]
2. When the visitor agrees, your consent banner calls `setConsentStatus(true)`, and a recording begins.[^1]

```js
// Run this only from your banner's "accept" handler, not on page load
window.LOQ = window.LOQ || [];
window.LOQ.push(['ready', function (LO) {
  LO.privacy.setConsentStatus(true);
}]);
```

Built from the developer guide;[^1][^5] not run against a live site. You need both steps. With the setting on and no call, nothing is recorded.[^2] `LO.privacy.getConsentStatus()` returns the current state.[^1]

The documentation promises only that recording waits.[^2] It does not say whether the cookies below wait too. If your policy is no cookies before consent, look in a private window, or have your consent tool hold back the whole script.

## Let visitors opt out

The terms make you responsible for telling visitors how to opt out.[^4] There are three ways:

- **On your site:** `LO.privacy.optOut()` sets a cookie that stops tracking on your site until the visitor clears it[^1] or it expires after two years.[^3]
- **In the browser:** visitors with Do Not Track switched on are never tracked.[^1] We found nothing in the documentation about Global Privacy Control.
- **On every site that uses Lucky Orange:** the visitor data page that `LO.privacy.getInfoLink()` opens explains how.[^1] [Delete data](doc:lucky-orange/admin/delete-data#requests-from-visitors) has the code for the link.

## Cookies and storage

| Cookie | Lasts | Purpose |
|---|---|---|
| `lo-uid` | 2 years | Visitor ID that links sessions, events and chats |
| `lo-visits` | 2 years | Number of visits |
| `lo-opt-out` | 2 years | Visitor opted out |
| `lo-domain-check` | Deleted at once | Finds the top-level domain |

All are first party, `Secure` and `SameSite=Strict`, and work across the subdomains of one site. Everything else is in local storage under `lo-session`, `lo-visitor` and, if you use chat, surveys or announcements, `lo-messenger`.[^3]

## Who is responsible

Lucky Orange calls itself a processor under the [GDPR](doc:concepts/compliance/gdpr) and a service provider under the [CCPA](doc:concepts/compliance/ccpa-cpra); you are the controller, with your own obligations.[^6] Whether you need opt-in consent is a question for your lawyer.
