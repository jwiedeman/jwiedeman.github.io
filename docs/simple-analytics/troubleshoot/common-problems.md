---
title: Common problems
summary: Read the simple-analytics-feedback header and the console warnings to find out why nothing is counted, and see why visitors jump after checkout, differ from other tools or go missing from events.
status: proven
checked: 2026-12-22
sources:
  - url: https://docs.simpleanalytics.com/install.md
    quotes:
      - "Its `simple-analytics-feedback` response header says"
      - "Website not registered in Simple Analytics, dropping request"
      - "the hostname that was sent isn't added to Simple Analytics, check `data-hostname`"
      - "Check the console for `Simple Analytics:` warnings and Content Security Policy errors."
      - "Headless browsers, like the ones AI agents use, can count as robots."
      - "Simple Analytics stores robots but doesn't show them in the dashboard"
  - url: https://raw.githubusercontent.com/simpleanalytics/scripts/main/src/default.js
    quotes:
      - "var notSending = \"Not sending request \";"
      - "return warn(notSending + \"twice\")"
      - "notSendingWhen + doNotTrack + \" is enabled. See \" + docsUrl + \"/dnt\""
      - "warn(notSendingWhen + \"ignoring \" + path);"
      - "\"Set hostname on \" +"
  - url: https://docs.simpleanalytics.com/script
    quotes:
      - "We drop data from some shared preview and proxy domains, like *.vercel.app, *.lovable.app, and *.translate.goog, unless that exact hostname is added to your dashboard."
  - url: https://docs.simpleanalytics.com/explained/unique-visits
    quotes:
      - "you’re looking at unique pageviews, not individual people tracked across sessions"
      - "any subsequent pages they visit during that session only add to pageviews, not visitors"
      - "From script version 12, we count that first pageview as unique and send it without a referrer, because the challenge replaced the original one."
  - url: https://docs.simpleanalytics.com/non-unique-hostnames
    quotes:
      - "we count those “returning” visitors as new visitors"
  - url: https://docs.simpleanalytics.com/bots
    quotes:
      - "The viewport has exactly the same size as a landscape screen (this happens with automated browsers, but also with browsers in full screen mode)"
      - "We don’t show visits from bots in your dashboard. You can still download them."
  - url: https://docs.simpleanalytics.com/events
    quotes:
      - "Our script replaces every other character (or group of characters) with an underscore"
      - "Events you send from your server are stored exactly as you send them"
      - "Events that can happen within seconds from page load should be queued when the embed script hasn’t loaded yet."
  - url: https://docs.simpleanalytics.com/free-plan-badge
    quotes:
      - "we lock dashboard data, API access, and exports for that website"
      - "We keep collecting your pageviews and events while access is locked."
      - "After you add the badge, click Check badge again in the dashboard notice."
  - url: https://docs.simpleanalytics.com/explained/time-on-page
    quotes:
      - "we exclude the pageviews with a time on page lower than 5 seconds"
      - "Where other tools use average we calculate the median"
  - url: https://docs.simpleanalytics.com/dnt
    quotes:
      - "By default the data will not include visitors with the Do Not Track enabled."
order: 1
---

Start in DevTools. Open the Network tab, load a page and look for `simple.gif`. If it is there, its `simple-analytics-feedback` response header says what happened to the visit.[^1] If it is not, the console usually says why.

## The request is sent but nothing appears

| Cause | Fix |
|---|---|
| The header says `Website not registered in Simple Analytics, dropping request` | Add the hostname that was sent to the dashboard, or correct `data-hostname`[^1] |
| You are on a shared domain such as `*.vercel.app` or `*.lovable.app` | Add that exact hostname, or set `data-hostname`[^3] |
| You tested with a headless browser | It counts as a robot. Robots are stored but not shown[^1] |
| Your browser was in full screen on a landscape monitor | The window is then as large as the screen, which is one of the signs of a robot. Test in a normal window[^6] |
| Free plan, and the dashboard is locked | The badge has been missing too long. Put it back and click **Check badge again** in the dashboard notice. Collection went on in the meantime[^8] |

## No request is sent

The script writes warnings that begin with `Simple Analytics:`.[^1] These texts are from its source code:[^2]

| Warning | Meaning |
|---|---|
| `Not sending request when doNotTrack is enabled` | Your browser sends Do Not Track. Test in another one, or [count those visitors](doc:simple-analytics/setup/consent#do-not-track) |
| `Not sending request when ignoring /path` | The path matches `data-ignore-pages` |
| `Not sending request twice` | The script is on the page twice. The first copy still counts the page view; remove the other |
| `Set hostname on localhost` | The request is sent under the name `localhost`. Add `data-hostname` to test locally |

The first two stop the request; the last two can appear next to one. If there is no warning, the script probably did not run. Look for an ad blocker or a [Content Security Policy](doc:simple-analytics/setup/install#content-security-policy) error.

## Visitors jump after checkout

People who return from a payment provider arrive with its hostname as referrer and count as new visitors.[^5] [List the provider](doc:simple-analytics/setup/cross-domain#stop-counting-a-move-between-your-domains-as-a-new-visitor) as a non-unique hostname.

## The numbers differ from another tool

They measure different things. "Visitors" here are arrivals from outside the site, not people.[^4] Someone who comes from search three times in a week is three visitors; a tool with a cookie shows one user. In the other direction, Do Not Track visitors are left out.[^10] Compare page views first, because their definition depends least on recognizing people.

Time on page is a median, and page views under 5 seconds are left out of it.[^9] It cannot be compared with an average from elsewhere.

## A page has views but almost no visitors

That is normal for pages people reach from your own menu. Only the page where a visit starts gets the visitor.[^4]

## More direct traffic behind Cloudflare

If Cloudflare shows visitors a challenge page, the original referrer is lost. Since script version 12 such a visit is counted as a visitor, without a referrer.[^4] A rise in traffic with no referrer that coincides with "I'm Under Attack" mode probably has this cause.

## Events are missing or renamed

The browser script replaces every character other than letters, digits and underscores. Events sent from a server are stored as they are, so the same event can appear under two names.[^7] Use plain `snake_case` in both.

Events fired in the first seconds of a page need the [queue function](doc:simple-analytics/setup/track-events#in-javascript) in the `<head>`.[^7]
