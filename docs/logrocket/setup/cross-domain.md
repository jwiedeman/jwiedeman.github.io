---
title: Subdomains and iframes
summary: By default each subdomain gets its own LogRocket session; set rootHostname to join them, persistUserIdInfo to carry identity across, and mergeIframes or cookiePolicy for embedded frames.
status: reviewed
checked: 2026-12-16
sources:
  - https://docs.logrocket.com/reference/roothostname
  - https://docs.logrocket.com/reference/cookies
  - https://docs.logrocket.com/reference/mergeiframes
  - https://docs.logrocket.com/docs/what-defines-a-session
order: 7
---

## Subdomains

Without configuration, moving from `www.example.com` to `app.example.com` starts a new session. To keep one session, set the shared parent with a leading dot on every subdomain:

```js
LogRocket.init('org-slug/app-slug', {
  rootHostname: '.example.com'
});
```

Not run against a live project. Identity is not carried by default; add `persistUserIdInfo: true` so the identified user follows the visitor, for example from a headless store to its checkout subdomain.

## Separate domains

Leaving for another domain counts as leaving the app: if the visitor is away for more than 2 minutes the session ends. There is no setting to join sessions across unrelated domains. [Identify](doc:logrocket/setup/user-id) the user on both so you can find both sessions.

## Iframes

By default an iframe that runs LogRocket appears as a separate tab in the replay. Set `mergeIframes: true` in both the parent's and the iframe's `init`, with the same app ID, to show it inside the parent page. Same-origin frames and frames on the same root domain then merge automatically; other origins also need `parentDomain` and `childDomains`. For an app embedded in another site's iframe that keeps remounting, `cookiePolicy: 'crossSite'` lets it keep its session state, though browser tracking protection may still clear it.
