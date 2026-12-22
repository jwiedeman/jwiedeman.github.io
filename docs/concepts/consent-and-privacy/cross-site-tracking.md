---
title: "Cross-site tracking"
group: "Personal data"
order: 4
terms: ["cross-site tracking"]
summary: "Following one person across different websites. What Safari, Firefox and Chrome each block today, and what that does to your ads, logins and analytics."
status: proven
checked: 2026-12-22
sources:
  - url: https://webkit.org/tracking-prevention-policy/
    quotes:
      - "Cross-site tracking is tracking across multiple first party websites; tracking between websites and apps; or the retention, use, or sharing of data from that activity with parties other than the first party on which it was collected."
      - "we consider resources to belong to the same party if they are part of the same registrable domain"
      - "Single sign-on to multiple websites controlled by the same organization."
  - url: https://webkit.org/tracking-prevention/
    quotes:
      - "ITP by default blocks all third-party cookies. There are no exceptions to this blocking."
      - "Third-party cookie access can only be granted through the Storage Access API and the temporary compatibility fix for popups."
      - "ITP deletes all cookies created in JavaScript and all other script-writeable storage after 7 days of no user interaction with the website."
      - "caps the expiry of cookies created in JavaScript on the landing webpage to 24 hours"
      - "ITP detects third-party CNAME cloaking and third-party IP address cloaking requests and caps the expiry of any cookies set in the HTTP response to 7 days."
      - "All third-party referrers are downgraded to their origins by default."
      - "Third-party LocalStorage and IndexedDB are partitioned per first-party website and also made ephemeral."
  - url: https://developer.mozilla.org/en-US/docs/Web/Privacy/Guides/Third-party_cookies
    quotes:
      - "This gives third-party cookies a separate cookie jar per site, preventing cross-site tracking."
      - "Google Chrome doesn't block third-party cookies by default, only in Incognito mode, or when users explicitly set it to block third-party cookies"
      - "Edge blocks trackers from unvisited sites, and blocks known harmful trackers by default."
      - "This only requires adding the partitioned attribute to your existing cross-site cookies."
      - "you could use the Storage Access API to allow cross-site cookie access only for those specific sites"
      - "Test your functionality with third-party cookies blocked, to see what breaks."
  - url: https://developer.mozilla.org/en-US/docs/Web/Privacy/Guides/State_Partitioning
    quotes:
      - "From Firefox 103, State Partitioning is turned on by default."
      - "Firefox provides embedded resources with a separate storage bucket for every top-level website"
  - url: https://privacysandbox.google.com/overview/status
    quotes:
      - "Storage Partitioning supported by default in Chrome 115 and higher"
      - "Related Website Sets Deprecated and removed from Chrome."
      - "Topics Deprecated and removed from Chrome."
  - url: https://privacysandbox.google.com/blog/privacy-sandbox-next-steps
    quotes:
      - "Last updated 2025-04-22 UTC."
      - "we've made the decision to maintain our current approach to offering users third-party cookie choice in Chrome"
  - url: https://developer.mozilla.org/en-US/docs/Web/Privacy/Guides/Bounce_tracking_mitigations
    quotes:
      - "a tracker redirects a user to their website for the purpose of setting a first-party cookie to track that user across other sites"
      - "Firefox supports bounce tracking protection when Enhanced Tracking Protection is set to strict mode."
      - "checks to see if the user has actively used the site by interacting with it within the last 45 days"
      - "Safari has its own list-based bounce tracking protection"
      - "works when user settings block third-party cookies"
  - url: https://webkit.org/blog/15697/private-browsing-2-0/
    quotes:
      - "Safari removes a subset of query parameters that have been identified as being used for pervasive cross-site tracking granular to users or clicks."
      - "all third-party scripts that attempt to read the full URL"
      - "Safari allows such parameters to pass through."
      - "All of the new privacy protections in Private Browsing are also available in regular browsing."
---

Cross-site tracking, as Apple's WebKit team defines it, means linking what one person does on different websites, or passing what they did on one site to someone else.[^1] Retargeting ads depend on it. Analytics that stays on one site does not.

The classic tool is the third-party cookie: an ad company's cookie, readable on every site that loads the ad company's tag. Whether it still works depends on the visitor's browser.

## What each browser does by default

| | Third-party cookies | Third-party local storage |
|---|---|---|
| Safari | Blocked, unless the visitor grants access through the Storage Access API[^2] | Separate for each site, and temporary[^2] |
| Firefox | A separate cookie jar for each site[^3] | Separate for each site[^4] |
| Chrome | Allowed, except in Incognito or if the user blocks them[^3] | Separate for each site, since version 115[^5] |

Edge blocks known harmful trackers, and trackers from sites the person has not visited.[^3]

Chrome was going to remove third-party cookies. In April 2025 Google said it would keep them as they are.[^6] The advertising replacements it had built, such as Topics, have since been removed.[^5] Any plan that still says "prepare for the end of cookies in Chrome" is out of date. [Third-party cookie changes](doc:concepts/tracking/cookie-deprecation) covers what happened.

Note the right-hand column. Even in Chrome, a widget that kept its ID in local storage instead of a cookie cannot recognize the same person on a second site.

## The workarounds are limited too

**IDs in links.** Ad clicks arrive with an ID in the address, such as `gclid`. When Safari detects this kind of tracking, cookies that JavaScript sets on the landing page last at most 24 hours.[^2] In Private Browsing it removes known click IDs from the address and leaves plain campaign parameters alone, but scripts from other companies then see the address with no parameters at all. Users can switch that on for all browsing.[^8]

**Scripts that set first-party cookies.** Safari deletes any cookie set by JavaScript after seven days without the visitor interacting with the site.[^2] This hits ordinary analytics as well: someone who returns after two weeks can look new.

**A vendor hidden behind your subdomain.** If `track.example.com` really points to another company, Safari limits its cookies to seven days.[^2]

**Redirects through a tracker.** A link can pass through the tracker's own site for an instant, so that its cookie is set as first-party. Browsers now delete data from such sites if the person has not used them in 45 days. Chrome does so where third-party cookies are blocked, and Firefox in Strict mode. Safari has its own version, based on a list.[^7]

**Fingerprinting.** See [browser fingerprinting](doc:concepts/consent-and-privacy/fingerprinting).

## Your own domains count as different sites

Browsers go by the registrable domain, not by who owns it. `shop.example.com` and `www.example.com` are the same site; `example.com` and `example.de` are not.[^1] WebKit names single sign-on across one company's sites as something its rules may break.[^1] Chrome's scheme for declaring that several domains belong together has been removed.[^5]

| You need | Use |
|---|---|
| One visit measured across two of your domains | [Cross-domain tracking](doc:concepts/tracking/cross-domain-tracking), which passes an ID in the link |
| An embedded tool that remembers its settings on each site | A cookie with the `Partitioned` attribute[^3] |
| An embedded tool that knows the person from its own site | The Storage Access API[^3] |
| Login across several sites | A redirect to one login domain, instead of a hidden iframe |

If you are still choosing, put everything on subdomains of one domain and most of this goes away.

## What to change

- **Compare ad results by browser.** Fewer retargeting audiences and conversions in Safari are expected, not a broken tag. [Attribution windows](doc:concepts/tracking/attribution-windows) longer than a week miss Safari visitors whose cookie is gone.
- **Test embedded logins, chats and payment forms with third-party cookies blocked.** MDN recommends it,[^3] and Chrome's Incognito does it for you.
- **Do not take a server-side setup for a legal fix.** Moving a tag to [your own server](doc:concepts/tracking/server-side-tracking) changes who sets the cookie. If the data still reaches an ad network that combines it with other sites' data, it is still cross-site tracking by the definition above. The [CCPA](doc:concepts/compliance/ccpa-cpra#why-your-tags-count-as-selling-or-sharing) and [ePrivacy](doc:concepts/compliance/eprivacy-directive) rules follow the data and the device, not the domain name.
