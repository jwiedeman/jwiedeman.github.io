---
title: Common problems
summary: "Why Pirsch shows no visits, drops server-side hits that returned 200, ignores a subdomain, or loses traffic behind Vercel-style rewrites, with the fix for each."
status: reviewed
checked: 2026-12-16
sources:
  - https://docs.pirsch.io/get-started/troubleshooting
  - https://docs.pirsch.io/faq
  - https://docs.pirsch.io/get-started/frontend-integration
  - https://docs.pirsch.io/advanced/events
  - https://docs.pirsch.io/advanced/traffic-filter
order: 1
---

## No visits on the dashboard

| Cause | Fix |
|---|---|
| Snippet missing or wrong `data-code` | View source and compare with the dashboard's integration page |
| Wrong script installed | Use the current `pa.js` snippet from your dashboard; Pirsch's guide lists older script names |
| The page's host is not the dashboard's hostname | Add it as an additional domain, or check the hostname whitelist in **Filter** settings |
| Your IP or country is filtered | Check the traffic filter |
| Testing from a VPN, proxy or data center | These IP ranges are filtered as bots; test from a normal connection |
| `data-exclude` or `data-include` regex wrong | Check the browser console for errors and escape special characters |

## Server-side hits return 200 but nothing appears

Tracking endpoints return 200 for almost any valid request and process it later. Hits that look like bots are dropped then. Send the visitor's real IP and user agent, not your server's, and do not test from a VPN.

## Traffic vanished after moving to Vercel, Netlify or a CDN rewrite

Rewriting `pa.js` or the API through such a service makes Pirsch see the platform's IP, which it treats as a data center and drops. Pirsch will not trust forwarded-IP headers because they can be spoofed. Use Pirsch's self-hosted proxy, its Cloudflare Worker, or a custom domain on Plus.

## Outbound clicks, downloads or events missing

The script must be initialized after it loads. If you add the script dynamically, call its init function yourself. CSS-class and attribute events only cover clicks.

## Duplicate sessions on pages that fire an event on load

Sending an event immediately when the page loads can race the page view and create two sessions. Delay the event, as Pirsch's events guide shows.

## Visitors look too high over a month

Visitors are unique within 24 hours only. Monthly visitor totals count the same person once per day they visit.

## Cannot sign in

Clear the site's cookies and local storage for the Pirsch dashboard in your browser's developer tools and try again.
