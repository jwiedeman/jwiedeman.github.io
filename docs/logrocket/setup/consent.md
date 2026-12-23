---
title: Cookies and consent
summary: LogRocket sets two first-party cookies it describes as necessary and documents no consent setting; to wait for consent, call LogRocket.init only after the visitor agrees.
status: proven
checked: 2026-12-22
sources:
  - url: https://docs.logrocket.com/reference/cookies
    quotes:
      - 'The LogRocket SDK uses first-party cookies to properly stitch together sessions.'
      - 'This cookie also holds Conditional Recording rules'
      - 'preventing multiple tabs from spawning multiple sessions'
      - 'contains a single timestamp that is periodically updated'
      - 'By default these cookies do not contain any identifiable information.'
      - 'These cookies are necessary for LogRocket''s basic functionality, and cannot be disabled.'
      - 'include user identity information in the _lr_tabs_ session persistence cookie by setting the persistUserIdInfo configuration setting to true'
      - 'writes the _lr_tabs_ and _lr_hb_ cookies with SameSite=None; Secure'
      - 'the SDK also mirrors LogRocket session state to same-origin localStorage'
  - url: https://docs.logrocket.com/reference/init
    quotes:
      - 'init() can also be called conditionally, if necessary'
  - url: https://docs.logrocket.com/docs/why-have-my-sessions-stopped-recording
    quotes:
      - 'LogRocket.init is what triggers a session to be captured'
  - url: https://docs.logrocket.com/llms.txt
    quotes:
      - 'Web SDK - End the current user session and start a new session.'
      - 'End the current session with various levels of urgency for iOS'
      - 'End the current session with various levels of urgency for Android'
      - 'End the current session with various levels of urgency for React Native'
  - url: https://docs.logrocket.com/reference/identify
    quotes:
      - 'We use sessionStorage to persist sessions across pages for logged-out users.'
  - url: https://docs.logrocket.com/docs/gdpr
    quotes:
      - 'September, 2021 Update'
      - 'We have updated our DPA to include the new Standard Contractual Clauses (SCCs) as well as accommodate the UK GDPR (post-Brexit).'
      - 'you are a data controller and LogRocket is acting as your data processor'
      - 'automatically add the user to a do-not-record list'
order: 4
---

We found no consent setting in LogRocket's documentation. `LogRocket.init()` is what starts a recording,[^3] and LogRocket's docs allow calling it conditionally,[^2] so call it only after the visitor agrees. Run this check on page load, and again when the visitor accepts:

```js
if (visitorHasConsented()) {
  LogRocket.init('org-slug/app-slug');
}
```

`visitorHasConsented` stands for your consent tool's check; the sample was not run. In Google Tag Manager, give the LogRocket tag a trigger that waits for consent.

## When consent is withdrawn

The web docs describe no call that only stops a recording. The mobile SDKs have pages on ending a session, but the web equivalent, `startNewSession`, ends one session and begins another.[^4] If a visitor withdraws consent partway through, store the choice and reload the page, so that your check skips `init`.

## Cookies

| Name prefix | Purpose |
|---|---|
| `_lr_tabs_` | Keeps one session across tabs and holds [Conditional Recording](doc:logrocket/reference/limits#conditional-recording) rules |
| `_lr_hb_` | A timestamp used to check activity across tabs |

Both are first party and hold no identifying information by default. LogRocket calls them necessary for its basic functionality and says they cannot be turned off.[^1] That means necessary for LogRocket, not for your site, so do not read it as an exemption from consent. LogRocket also uses `sessionStorage` to keep logged-out visitors' sessions together.[^5]

Two options change what is stored:[^1]

- `persistUserIdInfo: true` puts the identified user in the `_lr_tabs_` cookie, so identity carries across subdomains.
- `cookiePolicy: 'crossSite'` sets `SameSite=None; Secure` on HTTPS pages, for apps inside cross-site iframes, and copies session state to `localStorage`.

## Privacy rights

You are the controller and LogRocket is your processor. Its data processing agreement was updated in September 2021 for the new standard contractual clauses and UK GDPR.[^6] For erasure requests, see [Delete data](doc:logrocket/admin/delete-data).
