---
title: Subdomains and iframes
summary: By default each subdomain gets its own LogRocket session; set rootHostname to join them, persistUserIdInfo to carry identity across, and mergeIframes or cookiePolicy for embedded frames.
status: proven
checked: 2026-12-22
sources:
  - url: https://docs.logrocket.com/reference/roothostname
    quotes:
      - 'Leave it unspecified if you want a different session per subdomain. A leading period is required.'
      - 'Set this to the highest-level hostname sessions should be shared across'
  - url: https://docs.logrocket.com/reference/cookies
    quotes:
      - 'enable user identity information to be persisted within a LogRocket session while a user navigates between web applications on different subdomains'
      - 'This can help when the same iframe origin is mounted, unmounted, and remounted by a host page.'
      - 'This option does not connect sessions across different iframe origins.'
      - 'Browser privacy settings and tracking prevention may still block, partition, or clear third-party cookies and storage.'
  - url: https://docs.logrocket.com/docs/what-defines-a-session
    quotes:
      - 'after the user has navigated away from your app for more than 2 minutes. This includes closing the tab or navigating to a different domain on the tab.'
      - 'each tab would need to be navigated away from in order to end a session after 2 minutes'
  - url: https://docs.logrocket.com/reference/mergeiframes
    quotes:
      - 'By default, LogRocket will treat iframes as separate tabs in the video replay.'
      - 'Iframes will only ever be merged when both the parent and child frame initialize LogRocket using the same appID.'
      - 'Root-origin iframes will automatically be merged into the parent''s session replay, as long as mergeIframes: true is set'
      - 'When iframe domains do not share an origin, specific configuration of the parent and child frames is required'
      - 'Indicate the origins of all iframes that will be loaded, even those that are same-origin'
      - 'the allow-same-origin rule must be applied in order for the iframe to be recorded'
  - url: https://docs.logrocket.com/docs/troubleshooting-sessions
    quotes:
      - 'browser cookie restrictions can prevent the iframe from reusing its previous LogRocket session state, resulting in several short back-to-back sessions'
order: 7
---

## Subdomains

Without configuration, moving from `www.example.com` to `app.example.com` starts a new session. To keep one session, set the shared parent as `rootHostname`. The leading dot is required.[^1]

```js
LogRocket.init('org-slug/app-slug', {
  rootHostname: '.example.com',
  persistUserIdInfo: true
});
```

Not run against a live project. Use the same options on every subdomain. `persistUserIdInfo` is separate and optional: it carries the [identified user](doc:logrocket/setup/user-id) across, for example from a headless store to its checkout subdomain.[^2]

## Separate domains

Going to another domain counts as leaving the app, and the session ends after more than 2 minutes away, unless another tab still has the app open.[^3] `rootHostname` does not help, because it takes a parent that the hostnames share. Identify the user with the same ID on both sites so you can find both sessions.

## Iframes

By default an iframe that runs LogRocket appears as a separate tab in the replay. To show it inside the parent page, set `mergeIframes: true` in both the parent's and the iframe's `init`, with the same app ID.[^4]

| Iframe is on | Also needed[^4] |
|---|---|
| The same origin | Nothing |
| Another subdomain of the same root domain | Nothing |
| A different domain | `childDomains` (a list of origins) in the parent and `parentDomain` in the iframe |

Once `childDomains` is set, only iframes on the listed origins are merged, so list the same-origin ones too.[^4]

An iframe with a `sandbox` attribute must include `allow-same-origin`, or it is not recorded.[^4]

If your app runs in another site's iframe that keeps being removed and added, you can get a string of short sessions.[^5] `cookiePolicy: 'crossSite'` can help it keep its session state, though browser tracking protection may still clear that state.[^2]
