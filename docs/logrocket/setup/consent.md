---
title: Cookies and consent
summary: LogRocket sets two first-party cookies it describes as necessary and has no consent API; to wait for consent, call LogRocket.init only after the visitor agrees.
status: reviewed
checked: 2026-12-16
sources:
  - https://docs.logrocket.com/reference/cookies
  - https://docs.logrocket.com/reference/init
  - https://docs.logrocket.com/docs/gdpr
  - https://docs.logrocket.com/reference/shouldcaptureip
  - https://docs.logrocket.com/reference/identify
order: 4
---

LogRocket has no consent mode or consent call. Recording starts when `LogRocket.init()` runs and not before, so the way to respect consent is to call `init` only after the visitor agrees, which LogRocket's docs allow:

```js
if (visitorHasConsented()) {
  LogRocket.init('org-slug/app-slug');
}
```

`visitorHasConsented` stands for your consent tool's check; the sample was not run. In Google Tag Manager, give the LogRocket tag a trigger that waits for consent.

LogRocket's web SDK reference lists no call to stop recording once it has started. If a visitor withdraws consent mid-session, the next page load without `init` ends recording.

## Cookies

| Name prefix | Purpose |
|---|---|
| `_lr_tabs_` | Keeps one session across tabs and holds Conditional Recording rules |
| `_lr_hb_` | A timestamp updated as tabs stay active |

Both are first party and, by default, hold no identifying information. LogRocket says they are necessary for the SDK and cannot be turned off. Whether that makes them exempt from consent where you operate is for your legal team, since the tool they support is a recording tool. `sessionStorage` also keeps sessions together for anonymous visitors.

Options that change what the cookies hold:

- `persistUserIdInfo: true` stores the identified user in `_lr_tabs_`, so identity carries across subdomains.
- `cookiePolicy: 'crossSite'` sets `SameSite=None; Secure` for apps inside cross-site iframes, and mirrors state to `localStorage`.

## Privacy rights

For erasure requests, LogRocket's GDPR/CCPA tool deletes a user's sessions and puts them on a do-not-record list; see [Delete data](doc:logrocket/admin/delete-data). LogRocket offers a GDPR data processing agreement, updated in September 2021 for the new standard contractual clauses and UK GDPR.
