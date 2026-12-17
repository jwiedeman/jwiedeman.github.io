---
title: Attribution and click IDs
summary: Reddit credits conversions within a click window of 1, 7 or 28 days and an optional view window no longer than it, set once for all campaigns, and passes clicks to your site as rdt_cid.
status: reviewed
checked: 2026-12-16
sources:
  - https://business.reddithelp.com/articles/Knowledge/Web-Attribution-Overview
  - https://ads-api.reddit.com/docs/v3/guides/programs/capi/click-id-persistence
  - https://ads-api.reddit.com/docs/v3/guides/programs/capi/direct-integration
order: 1
---

## Windows

Set them in **Events Manager → Attribution Settings → Edit**. They apply to all your campaigns, not per ad group.

| Type | Windows | Default |
|---|---|---|
| Click-through only | 1, 7 or 28 days | 28 days |
| View-through and click-through (default, recommended) | 1, 7 or 28 days each | [[fact:reddit-ads#default_attribution]] |

The view window cannot be longer than the click window: with a 7-day click window you cannot pick a 28-day view window.

## Why Reddit reports more than your analytics

With the default, someone who saw your ad without clicking and bought the next day counts as a Reddit conversion. Your analytics tool will credit that sale to whatever brought them back. Compare click-through conversions with your analytics, and treat view-through as Reddit's estimate.

## The click ID

When someone clicks a Reddit ad, Reddit appends `rdt_cid` to the landing URL. The pixel passes it automatically. CAPI does not: your site has to keep it and your server has to send it as `click_id`.

Reddit suggests combining methods to keep it:

- a first-party cookie or `localStorage` on landing (needs consent where cookies do),
- a hidden form field, so it reaches your server with the lead,
- the server-side session.

Make sure redirects keep query parameters, or the ID never reaches the page. To test, click your own ad and check that the `rdt_cid` in the address bar matches the `click_id` your server sends.
