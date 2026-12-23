---
title: "Ad blockers"
group: "When data is missing or wrong"
order: 12
terms: ["ad blocker", "ad blockers"]
summary: "Which browsers and extensions stop analytics and ad tags, how to measure your own loss, and what a first-party proxy does and does not change."
status: proven
checked: 2026-12-22
sources:
  - url: https://easylist.to/easylist/easyprivacy.txt
    quotes:
      - "||googletagmanager.com^"
      - "||google-analytics.com^$script,third-party,xmlhttprequest"
      - "/g/collect? /g_track.php?"
      - "/gtag/js? /gtagv4.js"
      - "/gtm.js /gtm.min.js"
  - url: https://blog.mozilla.org/security/2021/03/23/introducing-smartblock/
    quotes:
      - "operates in Private Browsing windows and Strict Tracking Protection Mode"
      - "automatically blocks third-party scripts, images, and other content from being loaded from cross-site tracking companies reported by Disconnect"
      - "providing local stand-ins for blocked third-party tracking scripts"
  - url: https://webkit.org/blog/15697/private-browsing-2-0/
    quotes:
      - "Safari 17.0 also comes with an automatically enabled content blocker in Private Browsing, which blocks network loads to known trackers."
      - "only entries that are flagged as trackers by both DuckDuckGo and EasyPrivacy"
      - "Private Browsing also blocks cloaked network requests to known tracking domains."
      - "All of the new privacy protections in Private Browsing are also available in regular browsing."
  - url: https://raw.githubusercontent.com/disconnectme/disconnect-tracking-protection/master/services.json
    quotes:
      - "google-analytics.com"
  - url: https://www.simoahava.com/analytics/measure-ad-blocker-impact-server-side-gtm/
    quotes:
      - "~7% of page loads happened where Google Tag Manager was blocked."
      - "~10% of page loads happened where Google Analytics was blocked."
      - "September 27, 2021"
      - "In the page template of my site"
      - "The ratio of homepage views where Google Analytics was blocked."
      - "This particular approach would not be able to detect that type of blocking."
      - "in my tests I found the following"
      - "if GTM is blocked then you won't be able to measure the impact"
  - url: https://plausible.io/blog/google-analytics-adblockers-missing-data
    quotes:
      - "It is missing data from 58.67% of all visitors"
      - "less than 10% of visitors block Google Analytics on foodie and lifestyle sites but more than 25% block it on tech-focused sites"
      - "conducted in August 2021"
      - "88% of Firefox users block Google Analytics"
  - url: https://eyeo.com/wp-content/uploads/2026/05/eyeo_2026-ad-blocking-report.pdf
    quotes:
      - "In Q4 2025, there were an estimated 1.1 billion global ad-blocking users."
      - "The ad-blocking cohort represents 30% of the total internet population."
      - "a product that offers ad blocking as a feature (extension, browser, app, VPN, DNS, etc.)"
  - url: https://raw.githubusercontent.com/gorhill/uBlock/master/src/web_accessible_resources/googletagmanager_gtm.js
    quotes:
      - "w.ga = w.ga || noopfn;"
      - "typeof o.eventCallback === 'function'"
      - "setTimeout(o.eventCallback, 1);"
  - url: https://developer.mozilla.org/en-US/docs/Mozilla/Firefox/Privacy/Tracking_Protection
    quotes:
      - "if your site includes a callback that runs when content from a tracking site is loaded, then the callback will not execute"
  - url: https://github.com/gorhill/uBlock/wiki/Dashboard:-Settings
    quotes:
      - "you can enable/disable the uncloaking of canonical names. This setting is default enabled."
      - "It is currently supported only on Firefox."
  - url: https://webkit.org/tracking-prevention/
    quotes:
      - "ITP detects third-party CNAME cloaking and third-party IP address cloaking requests and caps the expiry of any cookies set in the HTTP response to 7 days."
  - url: https://arxiv.org/html/2604.27497
    quotes:
      - "tools like adblockers that use community maintained filterlists to identify and block known client-side trackers"
      - "explicitly targets first-party traffic"
      - "EasyPrivacy blocks 37,585 requests (93.50%)."
      - "we apply EasyPrivacy [21] to the 40,199 sGA requests we identify in the wild"
      - "this 93.50% coverage represents a best-case scenario for filterlists and masks a dependence on only a few rules"
  - url: https://brave.com/shields/
    quotes:
      - "By default, Brave Shields are on for every site you visit."
      - "Brave applies filter lists from the EasyList and EasyPrivacy projects, the uBlock Origin project, and lists Brave has generated internally"
---

An ad blocker that stops your analytics tag removes the visitor completely: no page view, no session, no conversion. The loss depends on your audience, so measure it on your own site and do not borrow a percentage.

## What gets blocked

Ad blockers work from filter lists maintained by a community.[^12] EasyPrivacy, a list for trackers, names Google's domains and also the paths of its scripts and hits: `/gtm.js`, `/gtag/js?` and `/g/collect?`.[^1] A path rule matches on any domain, yours included.

Browsers block too, without an extension:

| Browser | When it blocks tracking scripts | List |
|---|---|---|
| Firefox | Private windows and Strict mode[^2] | Disconnect's, which includes `google-analytics.com`[^4] |
| Brave | Everywhere, by default[^13] | EasyList, EasyPrivacy, uBlock Origin's and its own[^13] |
| Safari 17 and later | Private Browsing, or everywhere if the visitor turns the protection on[^3] | Trackers named by both DuckDuckGo and EasyPrivacy[^3] |

This is separate from limits on cookies, which leave the hit in place but make a returning visitor look new. See [third-party cookies](doc:concepts/tracking/cookie-deprecation).

## How much you lose

Published figures measure different things:

- A 2026 report by eyeo estimates 1.1 billion ad-blocking users at the end of 2025, or 30% of people online.[^7] That counts active users of any product with ad blocking in it, VPNs included, not blocked analytics.
- Simo Ahava, who writes about analytics, tested his own home page in 2021: Tag Manager was blocked on about 7% of loads and Google Analytics on about 10%. His test could not see Firefox's own blocking.[^5]
- Plausible, a competitor of Google Analytics, found 59% of visitors missing from Google Analytics when a post drew readers from Hacker News and Reddit in August 2021. Its author reports under 10% on food and lifestyle sites.[^6]

To get your own number, compare a count that no blocker can touch with the same count in analytics. Orders are best, and [size the gap](doc:concepts/tracking/events-not-firing#size-the-gap) shows how to match them. The gap also contains refused consent, so split it by browser before you blame blockers.

A test script must sit in the page itself. If Tag Manager is blocked, a test inside it never runs.[^5]

## Do not let the site depend on a tag

The expensive fault is a broken page. If a link or a form waits for a tracking script to call back before it continues, the callback may never come.[^9] Some blockers soften this. uBlock Origin's replacement for Tag Manager throws the data away but still runs `eventCallback`,[^8] and Firefox swaps in its own stand-ins for some scripts.[^2] You cannot count on either, so let the action go ahead whether or not the tag answers.

The stand-ins also mislead when you debug: with uBlock Origin, the function `ga` exists and does nothing.[^8] Look for the request, not the function.

## What a first-party proxy changes

Sending hits through your own domain, with [server-side tagging](doc:concepts/tracking/server-side-tracking), the [Google tag gateway](doc:google-tag-manager/setup/google-tag-gateway) or a vendor's proxy, gets past rules that name a domain. It does not get past everything:

- Rules can match the usual paths and the usual parameters, such as `?v=2&tid=G-`, on your own domain too. A 2026 study tested EasyPrivacy on 40,199 server-side Google Analytics requests from live sites, and it blocked 93.5% of them. The authors call that a best case that rests on a few rules.[^12]
- uBlock Origin on Firefox looks behind a CNAME record by default,[^10] and Safari's Private Browsing blocks known trackers hidden that way.[^3]
- Safari also limits cookies set by such a disguised third-party server to 7 days.[^11]

A proxy recovers data from people who chose to be left out. It gives you no consent you did not have, so the [cookie banner](doc:concepts/consent-and-privacy/cookie-consent) still decides. We would use it for control over what vendors receive, not as a way around the visitor's choice.

For orders, the shop's own records are complete without any of this. For trends, a steady loss does little harm. Comparisons between audiences suffer more, because technical visitors and Firefox users go missing more often than others.[^6]
