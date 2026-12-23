---
title: "Third-party cookies"
group: "Identity and attribution"
order: 6
terms: ["third-party cookies"]
summary: "Chrome kept third-party cookies; Safari blocks them and Firefox isolates them. What that breaks, and what you can still rely on."
status: proven
checked: 2026-12-22
sources:
  - url: https://webkit.org/tracking-prevention/
    quotes:
      - "There is no special kind of cookie that constitutes a third-party cookie."
      - "ITP by default blocks all third-party cookies."
      - "Third-party cookie access can only be granted through the Storage Access API and the temporary compatibility fix for popups."
      - "ITP deletes all cookies created in JavaScript and all other script-writeable storage after 7 days of no user interaction with the website."
      - "caps the expiry of cookies created in JavaScript on the landing webpage to 24 hours"
  - url: https://privacysandbox.com/news/privacy-sandbox-next-steps/
    quotes:
      - "April 22, 2025"
      - "will not be rolling out a new standalone prompt for third-party cookies"
      - "Chrome's Incognito mode, which already blocks third-party cookies by default"
  - url: https://developer.mozilla.org/en-US/docs/Web/Privacy/Guides/Third-party_cookies
    quotes:
      - "Google Chrome doesn't block third-party cookies by default, only in Incognito mode, or when users explicitly set it to block third-party cookies"
      - "This gives third-party cookies a separate cookie jar per site, preventing cross-site tracking."
      - "The Brave browser blocks tracking cookies by default."
      - "Cookies must have the SameSite=None attribute set to be used in a cross-site context."
      - "Test your functionality with third-party cookies blocked, to see what breaks."
      - "Chrome's Issues panel also reports issues with third-party cookie blocking along with a list of affected cookies."
  - url: https://learn.microsoft.com/en-us/microsoft-edge/web-platform/tracking-prevention
    quotes:
      - "Balanced aims to block trackers from sites that users never engage with."
      - "This includes restricting the ability for that tracker to get or set cookies"
  - url: https://developer.mozilla.org/en-US/docs/Web/Privacy/Guides/Privacy_sandbox/Partitioned_cookies
    quotes:
      - "Since December 2025, this feature works across the latest devices and browser versions."
      - "allows developers to opt a cookie into partitioned storage, with a separate cookie jar per top-level site"
      - "Partitioned cookies must be set with Secure."
  - url: https://developer.mozilla.org/en-US/docs/Web/API/Storage_Access_API
    quotes:
      - "embedded cross-site content can request unrestricted access to third-party cookies and unpartitioned state on a frame-by-frame basis"
  - url: https://developers.google.com/tag-platform/devguides/cross-domain
    quotes:
      - "It works by sharing first-party measurement cookies between domains"
---

Chrome did not remove third-party cookies. In April 2025 Google said it would keep its current approach and would not add a prompt about them.[^2] Any guide that counts down to a Chrome deadline is out of date. That does not make the cookies dependable, because other browsers restrict them by default.

"Third-party" is not a type of cookie. It describes the moment of use: a cookie belonging to `adtech.example`, sent while the address bar shows `news.example`.[^1] The same cookie is first-party when someone visits `adtech.example` itself.

## What each browser does by default

| Browser | Third-party cookies |
|---|---|
| Safari | All blocked, unless access is granted through the Storage Access API or a compatibility fix for popups[^1] |
| Firefox | Allowed, but in a separate jar for each site, so they cannot link one site to another[^3] |
| Brave | Tracking cookies blocked[^3] |
| Edge | Known trackers lose cookie access, mostly those from sites the user has never engaged with[^4] |
| Chrome | Allowed. Blocked in Incognito, or when the user chooses to block them[^3] |

## What breaks and what does not

Anything that needs to recognize one browser on two unrelated sites fails: remarketing lists built by a cookie on the ad network's own domain, credit for an advert that was seen but not clicked, and frequency caps across publishers. Embedded tools that keep a login in a cookie, such as a chat box or booking form, also lose their memory.

Web analytics mostly survives, because tools such as Google Analytics keep their ID in a first-party cookie on your own domain,[^7] which third-party blocking does not touch. It has a different limit: Safari deletes cookies written by JavaScript after 7 days without a visit that includes a click, tap or keystroke, and caps them at 24 hours when it detects that the landing page address carried a tracker's click ID.[^1] [Attribution windows](doc:concepts/tracking/attribution-windows) covers what that does to reports.

## Find out what you depend on

1. Search your code and the browser's cookie list for `SameSite=None`. A cookie needs that attribute to work across sites, so the search finds every candidate.[^3]
2. Block third-party cookies in Chrome's privacy settings and go through login, checkout and every embedded tool.
3. Read the Issues panel in Chrome's developer tools, which lists the affected cookies.[^3]

Then repeat the test in Safari. A tag that fires there without an error can still be useless, because the request arrives with no ID.

## Choose a replacement by purpose

| You need | Use |
|---|---|
| An embedded widget that remembers the visitor on your site only | A partitioned cookie: add `Partitioned` and `Secure` to it. Current versions of the main browsers have supported this since December 2025[^5] |
| An embed that must share a login between sites | The Storage Access API, called inside the frame[^6] |
| Credit for ad clicks | The click ID in the landing page address, stored in a first-party cookie |
| Conversions with no usable click ID | [Enhanced conversions](doc:concepts/tracking/enhanced-conversions), with consent |
| One visitor across your own domains | [Cross-domain tracking](doc:concepts/tracking/cross-domain-tracking) |

Do not plan around the Topics, Protected Audience or Attribution Reporting APIs. They were built as substitutes and Chrome has removed them; see [Privacy Sandbox](doc:concepts/tracking/privacy-sandbox).

A cookie that still works in Chrome is not a cookie you may set. Consent rules apply to first-party and third-party cookies alike; see [cookie consent](doc:concepts/consent-and-privacy/cookie-consent).
