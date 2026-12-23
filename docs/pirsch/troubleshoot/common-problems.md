---
title: Common problems
summary: "Why Pirsch shows no visits, drops server-side hits that returned 200, ignores a subdomain, misses clicks in a single-page app, or loses traffic behind a Vercel rewrite, with the fix for each."
status: proven
checked: 2026-12-22
sources:
  - url: https://docs.pirsch.io/get-started/troubleshooting
    quotes:
      - "The data-code attribute must match the integration code from the Settings page."
      - "If not, check the identification code and domain you've configured."
      - "added the script to your site more than once"
      - "pirsch-sessions.js automatically extends the lifetime of sessions and does not track page views."
      - "pirsch-events.js only tracks events triggered by JavaScript, page views are not collected."
      - "The tracking endpoints always return a status code of 200 (unless you pass invalid or incorrect data, such as an invalid access key)"
      - "make sure you're not behind a VPN or proxy"
      - "the script may be loaded before the SPA has finished rendering the HTML"
      - "delay loading the script, or better yet, use the JavaScript SDK"
      - "try deleting your temporary browser files (cookies and local storage)"
      - "make sure you didn't disable Pirsch nor have an ad blocker or a VPN active"
      - "make sure it's forwarded to your server correctly"
  - url: https://docs.pirsch.io/get-started/frontend-integration
    quotes:
      - "Note that only page views for the hostname you enter will be accepted."
      - "The scripts will ignore any requests made on localhost."
      - "Special regex characters must be escaped."
  - url: https://docs.pirsch.io/advanced/traffic-filter
    quotes:
      - "If no entry is present, all hostnames will be accepted."
  - url: https://docs.pirsch.io/billing
    quotes:
      - "your access will be limited to the day you reached the limit"
  - url: https://docs.pirsch.io/faq
    quotes:
      - "the requests sent to Pirsch will no longer contain the original IP address, but the server IP address instead"
      - "We block most data center IP addresses"
  - url: https://docs.pirsch.io/advanced/events
    quotes:
      - "Triggering an event for a visitor who doesn't already have a session will create a new session."
  - url: https://docs.pirsch.io/get-started/statistics
    quotes:
      - "if a page is reloaded several times, multiple page views of the same page won't be counted"
  - url: https://docs.pirsch.io/advanced/segmentation-tags
    quotes:
      - "If you do not have a Pirsch Plus subscription, tags will be dropped."
  - url: https://raw.githubusercontent.com/pirsch-analytics/pirsch/master/pkg/ingest/session/session.go
    quotes:
      - "session.PageViews++"
order: 1
---

## No visits on the dashboard

Open the site with the network tab open and look for a request named `hit`.

| What you see | Likely cause | Fix |
|---|---|---|
| No request | An ad blocker, or `disable_pirsch` set in your local storage[^1] | Test in a clean browser profile |
| No request | You are on `localhost`, which the script ignores[^2] | Test on the live site, or add `data-dev` |
| No request | A wrong `data-include` or `data-exclude` pattern | Escape special characters[^2] and read the browser console |
| No request | An old script, `pirsch-events.js` or `pirsch-sessions.js`, which never counts page views[^1] | Replace it with the [current snippet](doc:pirsch/setup/install) |
| Request, not 200 | `data-code` does not match the settings page, or the snippet is on the page twice[^1] | Copy the snippet again and keep one |
| Request, not 200 | The host is not the one the dashboard was made for[^1][^2] | [Add it as an additional domain](doc:pirsch/setup/cross-domain) |
| Visits from one host only | A hostname list in the **Filter** settings; once it has an entry, all other hosts are refused[^3] | Add the host to the list |
| Request, but no visit | Your VPN or network looks like a bot[^1] | Try another device on another network |
| Visits stop on one date | The [page view limit](doc:pirsch/admin/plans#when-you-reach-the-limit) hides later days[^4] | Upgrade within five days |

## Server-side hits return 200 but nothing appears

A 200 means only that the request was valid. Pirsch processes hits later, drops those that look like bots, and does not say so on purpose, so that nobody can learn to get around the filter.[^1] Check three things:

1. `ip` is the visitor's address. Behind a load balancer it is often your server's.[^1]
2. `user_agent` is the visitor's and not the name of your HTTP library.
3. Your own test does not come through a VPN or proxy.[^1]

## Traffic vanished after adding a rewrite

If `pa.js` or the API is rewritten through Vercel or a similar service, Pirsch sees the platform's IP address, and it blocks most data-center addresses.[^5] Requests still look fine in the browser. Use one of the [proxies that work](doc:pirsch/setup/server-side#proxy-the-script-instead).

## Clicks, downloads or events missing in a single-page app

Page views arrive but clicks do not. The script attaches its click handlers once, and may run before your app has drawn its links. Load the script later, or call the JavaScript SDK from your own code, which is what Pirsch prefers.[^1]

## Two sessions for one visitor

An event sent while the page is loading can arrive together with the page view, and each opens a session.[^6] [Delay the event or use a tag](doc:pirsch/setup/track-events#rules-that-catch-people-out).

## Reloads are not counted

Pirsch's documentation says this is intended: a reload of the same page does not add page views.[^7] The session code in the current open-source core adds a page view for every hit, whatever the page,[^9] so version 3 may count reloads. Move to another page when you test.

## Tags never show up

Tags need the Plus plan and are thrown away without it.[^8] Upgrading does not bring back the old ones.

## Cannot sign in

Delete the cookies and local storage for the Pirsch dashboard in your browser, then reload.[^1]
