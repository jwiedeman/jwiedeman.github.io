---
title: Cookies and consent
summary: Hotjar sets first-party _hj cookies and storage items and starts as soon as its script loads; to wait for consent, do not load the script until it is given. Do Not Track stops recording but not surveys.
status: proven
checked: 2026-12-22
sources:
  - url: https://documentation.consenter.eu/tools-configuration/hotjar
    quotes:
      - "Tracking script blocked until consent is given"
      - "Hotjar sets first-party cookies (most notably _hjSessionUser_* and _hjSession_*) scoped to the customer's website domain"
      - "Hotjar acts as a data processor"
  - url: https://script.hotjar.com/modules.3b00393d397cfe9dd0bd.js
    quotes:
      - '"1"!==navigator.doNotTrack&&"1"!==window.doNotTrack'
      - "Visitor has opted out of tracking."
      - 'hj.optOut&&!n.nonTracking||(hj.log.debug("Running module"'
      - "(0,L.deferToCSQTag)((function(){(0,s.runWidgets)(e)}))"
      - "Cookies are not enabled"
      - "localStorage is not available"
      - "sessionStorage is not available"
      - 'HJ_SESSION_USER:new u({key:"_hjSessionUser_".concat(v()),supportSubdomains:!0'
      - "60),a=60*i,s=24*a*365"
      - "ttlSeconds:o.R0/2,shouldExtendExpiryOnActivity:!0"
      - 'return y.items.COOKIE_TEST.clear(),!0'
      - 'localStorage.removeItem("_hjLocalStorageTest")'
      - 'sessionStorage.removeItem("_hjSessionStorageTest")'
      - 'return n&&d.remove(h,t),n'
      - 'h="_hjTLDTest"'
      - 'POLL_DONE:new h({key:"_hjDonePolls",supportSubdomains:!0}),POLL_MINIMIZED:new h({key:"_hjMinimizedPolls",supportSubdomains:!0}),SURVEY_INVITES_CLOSED:new h({key:"_hjClosedSurveyInvites"})'
      - 'var t=window.localStorage.getItem(this.key)||"";e=e?decodeURIComponent(e).split(","):[]'
      - 'return r&&this.setEncoded(r),r'
      - 'r="hjViewportId",o="hjActiveViewportIds"'
      - 'var t={sameSite:"None",secure:!0}'
  - url: https://docs.contentsquare.com/en/web/cookies/
    quotes:
      - "Specifies whether the data set in _hjUserAttributes local storage item is up to date or not"
      - "2 minutes, extended every 30 seconds"
      - "Local storage item containing user attributes sent through the Identify API"
      - "Ensures the same Survey does not reappear if it has already been filled in."
      - "Ensures that the Survey stays minimized when the user navigates through your site."
      - "Ensures the same invite does not reappear if it has already been shown."
  - url: https://www.responsly.com/blog/hotjar-surveys-alternative/
    quotes:
      - "The Contentsquare tag does not read your existing cookie banner or consent platform configuration"
      - "Your existing Hotjar code starts sending data to Contentsquare as soon as the account is created"
order: 7
---

If your site needs consent before recording, control whether the tracking code loads: fire it from your consent tool or tag manager only after the visitor agrees.[^1] We found no command in Hotjar's script that holds recording back until consent. Whether you need opt-in depends on your jurisdiction; see [cookie consent](doc:concepts/consent-and-privacy/cookie-consent).

Withdrawing consent needs care too. Not loading the script on the next page stops collection, but the cookies stay until they expire or you delete them, and the local storage items have no expiry.

## Who is never recorded

- Visitors with **Do Not Track** on. Recording, events and `identify` are switched off, but the script still runs surveys for them.[^2]
- Browsers with cookies, `localStorage` or `sessionStorage` disabled. The script stops with a debug message naming the missing one.[^2]

Do Not Track is not a substitute for consent. The script has already loaded by the time it checks.

## Cookies and storage

All cookies are first party.[^1] The two session cookies and the names marked "script" are read from Hotjar's script;[^2] the rest are described in Contentsquare's documentation, whose survey tool still uses them.[^3]

| Name | Type | Lasts | Purpose |
|---|---|---|---|
| `_hjSessionUser_{site_id}` | Cookie | 365 days | Hotjar's user ID for this site |
| `_hjSession_{site_id}` | Cookie | [[fact:hotjar#session_timeout]], extended on activity | Current session |
| `_hjHasCachedUserAttributes` | Cookie | Browser session | Whether stored user attributes are current |
| `_hjUserAttributesHash` | Cookie | 2 minutes, extended every 30 seconds | Detects changed attributes |
| `_hjClosedSurveyInvites`, `_hjDonePolls`, `_hjMinimizedPolls` | Cookie, plus a local storage copy | 365 days for the cookie | Survey state, so surveys do not reappear |
| `_hjUserAttributes` | Local storage | No expiry | Attributes from the Identify API |
| `_hjCookieTest`, `_hjTLDTest` (script) | Cookie | Removed at once | Tests cookie support and finds the parent domain |
| `_hjLocalStorageTest`, `_hjSessionStorageTest` (script) | Storage | Removed at once | Tests storage support |
| `hjActiveViewportIds` (script) | Local storage | Not stated | Open viewports |
| `hjViewportId` (script) | Session storage | Until the tab closes | This viewport |

The script keeps a copy of the three survey cookies in local storage under the same names and writes the cookie back from it.[^2] A consent tool that deletes only cookies does not clear them.

`{site_id}` is your numeric site ID, so the user ID does not follow a person between sites. The cookies are set with `SameSite=None` and `Secure`,[^2] which does not make them third-party. The session cookies are written to the parent domain and cover [all your subdomains](doc:hotjar/setup/cross-domain).

## When the account moves to Contentsquare

Contentsquare's own cookies arrive alongside these from the first day of the trial, and its tag reportedly does not read your existing consent setup.[^4] Add them to your consent tool before [the move](doc:hotjar/admin/move-to-contentsquare) starts.
