---
title: "Cross-browser testing"
group: "Testing"
order: 5
summary: "What Safari, Firefox, Edge, Brave and Chrome each do to tracking by default, and a short test plan that shows the difference."
status: proven
checked: 2026-12-22
sources:
  - url: https://webkit.org/tracking-prevention/
    quotes:
      - "ITP by default blocks all third-party cookies."
      - "cookies and other stateful things are not persisted and go away when the user closes the tab"
      - "ITP deletes all cookies created in JavaScript and all other script-writeable storage after 7 days of no user interaction with the website"
      - "caps the expiry of cookies created in JavaScript on the landing webpage to 24 hours"
      - "caps the expiry of any cookies set in the HTTP response to 7 days"
  - url: https://webkit.org/blog/17333/webkit-features-in-safari-26-0/
    quotes:
      - "Safari 26.0 now prevents known fingerprinting scripts from reliably accessing web APIs"
      - "Safari additionally prevents these scripts from setting long-lived script-written storage such as cookies or LocalStorage."
      - "such as query parameters and document.referrer"
  - url: https://webkit.org/blog/18438/
    quotes:
      - "In our iOS, iPadOS, macOS, and visionOS 27 releases, Safari and WebKit block network access to identity resolution infrastructure"
  - url: https://webkit.org/blog/15697/private-browsing-2-0/
    quotes:
      - "Blocking network loads of known trackers, including CNAME-cloaked known trackers"
      - "Safari removes a subset of query parameters that have been identified as being used for pervasive cross-site tracking granular to users or clicks."
      - "All of the new privacy protections in Private Browsing are also available in regular browsing."
      - "all third-party scripts that attempt to read the full URL"
      - "will get a version of the URL that has no query parameters or fragment"
      - "against tracking information in the destination URL when the user navigates between different websites"
  - url: https://developer.mozilla.org/en-US/docs/Web/Privacy/Guides/State_Partitioning
    quotes:
      - "From Firefox 103, State Partitioning is turned on by default."
      - "Firefox provides embedded resources with a separate storage bucket for every top-level website"
  - url: https://developer.mozilla.org/en-US/docs/Web/Privacy/Guides/Firefox_tracking_protection
    quotes:
      - "Firefox will block content loaded from domains that track users across sites"
      - "if your site includes a callback that runs when content from a tracking site is loaded, then the callback will not execute"
      - "was blocked because tracking protection is enabled."
  - url: https://github.com/mozilla-firefox/firefox/blob/main/browser/extensions/webcompat/shims/google-analytics-and-tag-manager.js
    quotes:
      - "Sites often rely on the Google Analytics window object and will"
      - "This shim works around"
      - "setTimeout(() => run(o?.eventCallback), 1);"
      - "run(args.at(-1)?.hitCallback);"
      - '!dl.find(e => e["gtm.start"])'
  - url: https://learn.microsoft.com/en-us/microsoft-edge/web-platform/tracking-prevention
    quotes:
      - "Balanced (Default)"
      - "S indicates that storage access is blocked."
      - "to relax enforcements whenever a user has established an ongoing relationship"
      - "The Org Engagement mitigation is currently only applied in Balanced mode"
      - "B indicates that both storage access and resource loads (such as network requests) are blocked."
      - "Look for any messages that read Tracking Prevention blocked access to storage for"
      - "By default, InPrivate windows in Microsoft Edge use the same tracking prevention settings as regular windows."
  - url: https://github.com/brave/brave-browser/wiki/Blocking-goals-and-policy
    quotes:
      - "In Standard blocking mode (the default), Brave does not apply network-level filter list blocking to first-party requests."
      - "These lists include EasyList and EasyPrivacy"
      - "By default, Brave never sends cookies to third parties"
      - "automatically removes parameters used to track individuals across sites"
  - url: https://privacysandbox.com/news/privacy-sandbox-next-steps/
    quotes:
      - "will not be rolling out a new standalone prompt for third-party cookies"
      - "Chrome's Incognito mode, which already blocks third-party cookies by default"
  - url: https://playwright.dev/docs/browsers
    quotes:
      - "Playwright doesn't work with the branded version of Safari since it relies on patches."
      - "Playwright doesn't work with the branded version of Firefox since it relies on patches."
---

A tag that works in Chrome can be blocked, lose its cookie, or see a shortened address in another browser. The page looks normal in every case. So test the requests and the cookies, not the page, and test the browsers whose rules differ, not every version of each.

## What each browser does by default

| Browser | Requests to trackers | Cookies and storage | Click IDs in the address |
|---|---|---|---|
| Safari | Loaded, except identity resolution services from version 27[^3] | All third-party cookies blocked. Cookies set by script are deleted after 7 days without interaction with the site[^1] | Kept, but when Safari detects one, script cookies on that landing page last 24 hours[^1] |
| Safari, private window | Known trackers blocked[^4] | Gone when the tab closes[^1] | Known ones removed. Third-party scripts see an address with no parameters at all[^4] |
| Firefox | Loaded in normal windows, blocked in private ones[^6] | Third parties get separate storage on each site[^5] | |
| Edge | Loaded for advertising and analytics | Blocked for advertising trackers, not for analytics[^8] | |
| Brave | Blocked if third-party and on lists such as EasyPrivacy | Third-party cookies never sent | Known ones removed[^9] |
| Chrome | Loaded | Third-party cookies allowed unless the user turns them off; blocked in Incognito[^10] | |

Four details catch people out:

- **Safari treats some analytics scripts as fingerprinters.** Since version 26 it stops scripts on its list from reliably reading query parameters and the referrer, or keeping long-lived cookies.[^2] Such a script can run normally and report a visit with no campaign.
- **Safari's private rules can apply everywhere.** Users can turn them on for normal browsing.[^4] A script loaded from the vendor's domain then misses `utm_` tags too, although Safari leaves them in the address.
- **A tracking subdomain is not a way around Safari.** If it points to a third party's server, cookies it sets are capped at 7 days.[^1]
- **Edge depends on the visitor and the setting.** By default it relaxes its blocks for companies whose sites the visitor uses often. Its Strict setting does not, and blocks both advertising and analytics requests. InPrivate windows use the normal setting unless the user changes that.[^8]

## Firefox can fake a working tag

When Firefox blocks Google Analytics or Tag Manager, it can load a small stand-in so that the site does not break. The stand-in defines the old `ga` object, runs its `hitCallback`, and measures nothing.[^7] A test that asks "does `window.ga` exist?" or "did the callback run?" passes. Look for the request in the network panel instead.

Newer tags get less help. The stand-in runs a Tag Manager `eventCallback` only when the standard container snippet has not already put `gtm.start` in the data layer, and it has no code for the `event_callback` of gtag.js.[^7]

For blocked trackers in general, MDN warns that a callback waiting for a blocked tracker never runs.[^6] A link or form that waits for the tag before moving on will then hang, which costs you the sale and not just the data. Always add a timeout.

## A test plan

Run one journey in each setup: click a link on another site to a campaign address such as `?utm_source=test&gclid=test123`, accept the banner, view a product, convert, close the browser, come back. Do not type the address. Safari's changes to it apply when someone moves from one site to another,[^4] so a typed address can pass where a real click fails.

1. Chrome, as the control
2. Safari on a real iPhone or Mac
3. Safari in a private window
4. Firefox in a private window
5. Brave with default settings
6. Edge set to Strict, if your audience uses Edge at work

Write down four things each time: whether the request left the browser, whether the visitor ID survived the return visit, whether the campaign was recorded, and whether the page still worked. Browsers name what they block in the console. Search for "tracking protection is enabled" in Firefox[^6] and "Tracking Prevention blocked access to storage" in Edge.[^8]

Then repeat it once with the banner refused. A tag that fires anyway is a legal problem in any browser.

## What automated browsers miss

Playwright drives its own patched builds of WebKit and Firefox, not the Safari and Firefox people install.[^11] They are good at catching script errors. Do not take a pass there as evidence of how Safari's tracking prevention will treat your tags; check that by hand on an Apple device. [Regression testing](doc:concepts/tracking/regression-testing) covers what to automate.

## Bug or browser policy

If the journey works in Chrome and in Safari's normal mode, and only the blocking setups lose data, nothing is broken. Record the loss as part of your normal gap. If the page itself fails, or data disappears in a browser that does not block the tag, fix it.

Do not disguise tags to get past a block. The visitor or their browser said no, and in many places [consent rules](doc:concepts/consent-and-privacy/cookie-consent) apply as well.
