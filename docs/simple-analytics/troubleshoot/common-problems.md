---
title: Common problems
summary: "Why Simple Analytics shows no data, fewer visitors than expected, a spike of new visitors after checkout, or events with changed names, with the fix for each."
status: reviewed
checked: 2026-12-16
sources:
  - https://docs.simpleanalytics.com/script
  - https://docs.simpleanalytics.com/dnt
  - https://docs.simpleanalytics.com/explained/unique-visits
  - https://docs.simpleanalytics.com/non-unique-hostnames
  - https://docs.simpleanalytics.com/events
  - https://docs.simpleanalytics.com/events/server-side
order: 1
---

## No data

| Cause | Fix |
|---|---|
| The page's hostname is not the one in the dashboard | Add the hostname, or set `data-hostname` on the script |
| Testing on localhost or a preview domain (`*.vercel.app`, `*.lovable.app`) | Data from these is dropped unless the exact hostname is added; use `data-hostname` |
| Your browser sends Do Not Track | Not counted by default; add `data-collect-dnt="true"` or test without DNT |
| Ad blocker | Test in a clean browser; consider a custom domain |
| Content Security Policy | Allow the script and queue hosts |

The dashboard's setup wizard checks the installation for you.

## Fewer visitors than another tool

Expected. Do Not Track visitors are skipped by default, "visitors" are unique page views from outside your site rather than people, and bots are filtered. In our reading of the method, it will usually show fewer "visitors" than cookie-based tools for people who browse within your site, and more for people who arrive several times a day from search or other sites.

## A spike of visitors after checkout

Visitors returning from a payment provider arrive with that provider as referrer, so their next page view counts as unique. Add the provider's hostname to the script's `data-non-unique-hostnames` attribute.

## Event names look different from what was sent

The script replaces anything other than letters, digits and underscores with `_` and trims underscores at both ends. Names are case-sensitive, so two spellings make two events. Server-side events are stored exactly as sent, so they may not match script events.

## Early events missing

Events fired before the script loads are lost unless the `sa_event` queue function is in the `<head>`.

## Server-side hits marked as robots

A `ua` containing `bot`, `spider`, `crawl` or `agent`, a default library user agent, or identical screen and viewport sizes on a landscape screen marks the hit as a robot. Use a descriptive user agent such as `MyApp/1.0 (+https://www.example.com/)`.
