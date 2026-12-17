---
title: Cookies and consent
summary: Fullstory sets first-party fs_uid, fs_cid and fs_lua cookies; to wait for consent, delay capture and call FS('start'), use a consent trigger in your tag manager, or OneTrust's integration.
status: reviewed
checked: 2026-12-16
sources:
  - https://help.fullstory.com/hc/en-us/articles/360020829513
  - https://help.fullstory.com/hc/en-us/articles/35988237543191
  - https://developer.fullstory.com/browser/fullcapture/capture-data/
  - https://developer.fullstory.com/browser/fullcapture/user-consent/
  - https://help.fullstory.com/hc/en-us/articles/360020829553
order: 4
---

Fullstory has no consent mode that switches between full and reduced capture. Either capture runs or it does not, plus an optional set of elements captured only with consent.

## Wait for consent

| Approach | How |
|---|---|
| Delay capture | Set `window['_fs_capture_on_startup'] = false` before the snippet, or `startCaptureManually: true` with npm. Call `FS('start')` when the visitor agrees |
| Tag manager | Fire the Fullstory tag only after consent. With Google Consent Mode, require `analytics_storage` on the tag |
| OneTrust | Fullstory's official integration, using OneTrust's cookie categories and auto-blocking |

```js
window['_fs_capture_on_startup'] = false;
// later, when the visitor accepts:
FS('start');
// if they withdraw:
FS('shutdown');
```

The sample follows Fullstory's developer guide and was not run against a live account. `FS('shutdown')` lasts only for the current page, so call it on every page for a visitor who has refused, or never call `start`.

## Capture some elements only with consent

Elements marked "capture with user consent" in [privacy settings](doc:fullstory/setup/masking), or with the consent classes, stay hidden until you call:

```js
FS('setIdentity', { consent: true });
```

`{ consent: false }` hides them again. The choice is stored in the `fs_cid` cookie.

## Cookies

| Name | Lasts | Purpose |
|---|---|---|
| `fs_uid` | 1 year | Fullstory's user ID for your site. Without it nothing is captured |
| `fs_cid` | 1 year | Consent state for element capture |
| `fs_lua` | 30 minutes | Time of the last action, to manage the session |
| `_fs_tab_id` | Until the tab closes | Session storage, not a cookie. Tells tabs apart |

All are first party. They are set for the top-level domain so sessions span subdomains; `cookieDomain` narrows that. Because each site has its own `fs_uid`, Fullstory cannot follow a person between different customers' sites. Cookies with names like `fs_session` and `fs_csrftoken` belong to Fullstory's own app, not your visitors.

Visitors can opt out of Fullstory on every site at fullstory.com/optout; capture is then blocked for them.
