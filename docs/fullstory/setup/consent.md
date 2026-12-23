---
title: Cookies and consent
summary: Fullstory sets first-party fs_uid, fs_cid and fs_lua cookies; to wait for consent, delay capture and call FS('start'), use a consent trigger in your tag manager, or OneTrust's integration.
status: proven
checked: 2026-12-22
sources:
  - url: https://help.fullstory.com/hc/en-us/articles/35988237543191
    quotes:
      - "Fullstory currently offers an official integration with OneTrust"
      - "typically requires analytics_storage consent"
      - "Set window['_fs_capture_on_startup'] = false before the Fullstory snippet loads"
      - "shutdown() - Immediately stops data capture"
      - "start() or restart() - Begins or resumes data capture"
      - "It does not wait for the Fullstory snippet, consent, or capture"
      - "gs.js still loads when capture itself does not start"
  - url: https://developer.fullstory.com/browser/fullcapture/capture-data/
    quotes:
      - "with snippet 2.1+, you can pass captureOnStartup: false via FS('init')"
      - "To persist the shutdown state, you must call FS('shutdown') on each page."
      - "When you are ready to start capture, you can call FS('start')."
  - url: https://developer.fullstory.com/browser/fullcapture/configure-capture/
    quotes:
      - "init must still be called before FS('start')"
      - "calls made after capture has begun are rejected"
      - "Cookie domain override."
  - url: https://raw.githubusercontent.com/fullstorydev/fullstory-browser-sdk/main/README.md
    quotes:
      - "Set to true if you want to start capture manually using FS('start'). Fullstory will load but wait for a call to FS('start') to begin capturing."
  - url: https://help.fullstory.com/hc/en-us/articles/360020623254
    quotes:
      - "Consent-required elements are blocked by default."
      - "this is not retroactive"
      - "It is not currently possible for users to consent to certain elements but not others."
      - "Consent settings do not affect or block any other information you may be passing to Fullstory about your users"
  - url: https://help.fullstory.com/hc/en-us/articles/360020829513
    quotes:
      - "The Fullstory data capture script sets three first-party cookies"
      - "fs_uid Expires after 1 year"
      - "A session cannot be captured without this cookie"
      - "fs_cid Expires after 1 year Stores the consent state for this device."
      - "Expires when the tab is closed"
      - "fs_lua Expires after 30 mins"
      - "usetiful-visitor-ident 365 days"
      - "uf_geoip 1 hour"
      - "Specific only to admins and users of the Fullstory application, not end users."
      - "Each site sets a separate fs_uid cookie which can only be read by that site."
  - url: https://help.fullstory.com/hc/en-us/articles/360020622874
    quotes:
      - "by default be stored in a cookie associated with the second-level domain"
  - url: https://www.fullstory.com/legal/privacy-policy/
    quotes:
      - "If you wish to prevent all websites using the Fullstory Services from being able to capture activity, you can opt-out"
  - url: https://help.fullstory.com/hc/en-us/articles/360020829553
    quotes:
      - "The user has globally opted out from having their data captured."
order: 4
---

Fullstory gives you two controls: whether capture runs at all, and whether certain page elements are captured. Use the first for a cookie banner.

## Wait for consent

| Approach | How |
|---|---|
| Pasted snippet | Set `window['_fs_capture_on_startup'] = false` before the snippet. Call `FS('start')` when the visitor agrees[^2] |
| Snippet 2.1 or later | Or call `FS('init', { env: { captureOnStartup: false } })` straight after the snippet. It is refused once capture has begun[^3] |
| npm | Pass `startCaptureManually: true` to `init`, then call `FS('start')`[^4] |
| Tag manager | Fire the tag only after consent. With Google Consent Mode, require `analytics_storage`[^1] |
| OneTrust | Use Fullstory's official integration[^1] |

```js
window['_fs_capture_on_startup'] = false;
// later, when the visitor accepts:
FS('start');
// if they withdraw:
FS('shutdown');
```

The sample follows Fullstory's developer guide and was not run against a live account. `FS('shutdown')` lasts only for the current page.[^2] For a visitor who has refused, keep the delay in place on every page and never call `start`.

With the delay, Fullstory's script still loads and waits.[^4] If your rule is that nothing from Fullstory may load before consent, hold back the whole snippet with your tag manager. Either way, open the site in a private window and check the cookies and network requests before you accept the banner.

## Capture some elements only with consent

Elements marked for consent in the [privacy settings or by CSS class](doc:fullstory/setup/masking#set-rules-in-code) stay hidden until you call:

```js
FS('setIdentity', { consent: true });
```

Calling it with `false` hides them again. It works from that moment on, not backwards, and covers all marked elements or none. It does not hold back user IDs, properties or events you send yourself.[^5]

## Cookies

| Name | Lasts | Purpose |
|---|---|---|
| `fs_uid` | 1 year | Ties a browser's sessions together. Without it nothing is captured |
| `fs_cid` | 1 year | Consent state for element capture |
| `fs_lua` | 30 minutes | Time of the last action, to manage the session |
| `_fs_tab_id` | Until the tab closes | Tells tabs apart. This is session storage, not a cookie |

All are first party.[^6] The cookies are set for the whole domain, so subdomains share them.[^7] Each site has its own `fs_uid`, so Fullstory cannot link a person across different customers' sites. Names such as `fs_session` and `fs_csrftoken` in a cookie scan come from Fullstory's own web app, not from your visitors.[^6]

## Guides and Surveys needs its own check

This add-on runs a second script, `gs.js`, with its own cookies: `usetiful-visitor-ident` for 365 days and `uf_geoip` for an hour, plus local storage keys.[^6] Installed on its own, it does not wait for Fullstory's capture or for consent. Installed through the Fullstory snippet, it waits if you delay capture, but it can still load when capture is refused for another reason.[^1] Put it in your consent tool as a separate item.

## Opting out everywhere

Visitors can use [Fullstory's opt-out page](https://www.fullstory.com/optout/) to stop capture on every site that uses it.[^8] On your site such a visit is refused with [reason code 10](doc:fullstory/troubleshoot/common-problems#capture-is-blocked).[^9]
