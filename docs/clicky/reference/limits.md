---
title: Limits
summary: "Clicky's monthly traffic thresholds, site and sub-user caps, goal limit, history periods, heatmap sampling, API throttles and export size."
status: proven
checked: 2026-12-22
sources:
  - url: https://clicky.com/help/faq/account/traffic-limits
    quotes:
      - "we multiply that by 30 and add a 20% buffer on top to calculate the maximum amount of traffic you can log in a given month"
      - "tracking is automatically disabled for all of your websites until either 1) the month ends, or 2) you upgrade your account"
  - url: https://clicky.com/help/pricing
    quotes:
      - "1 10 10 30 Up to 1,000 Daily page views (total)"
      - "You can create as many users as the number of sites your account can track."
      - "There is a limit of 30 goals per website."
      - "Each report can be sent to up to 10 unique email addresses."
  - url: https://clicky.com/help/faq/common/storage
    quotes:
      - "Free/basic accounts have access to 30 days of history"
      - "are only guaranteed for 6 months"
      - "Daily data is guaranteed for 4 years. Beyond that, you can only view reports on a monthly basis."
  - url: https://clicky.com/help/custom
    quotes:
      - "their overhead is negligible, so there are no limits on how many you can create"
      - "Minimum value is 5 (minutes), maximum value is 240 (4 hours)."
  - url: https://clicky.com/help/faq/tips/different/page-titles
    quotes:
      - "Clicky only stores one page title per unique URL."
      - "will get updated on our end once every random ~100 views"
  - url: https://clicky.com/help/faq/features/heatmaps/no-data
    quotes:
      - "We only log heatmap data for a random 50% of your visitors by default"
      - "We also only log heatmap data for desktop visitors"
      - "with visitor privacy enabled (default), the random sampling is done per page view"
      - "won't draw canvas elements taller than ~10,000 pixels"
  - url: https://clicky.com/help/faq/features/export/limit
    quotes:
      - "are limited to the top 1,000 items for the date range being viewed"
  - url: https://clicky.com/help/api
    quotes:
      - "Max date range of 31 days"
      - "Max one simultaneous request per IP address per site ID."
      - "The maximum range is 366 days for Pro users, and 31 days for everyone else."
      - "Any number between 1 and 1000, or \"all\" for up to 5000 results"
      - "Default value: 50"
      - "API responses are cached server-side for 1 minute on premium accounts (including trial) and 15 minutes on free accounts."
      - "Date ranges entirely in the past (before yesterday) are cached for an hour"
      - "This restriction can be removed with a custom plan."
      - "Free accounts are limited to the last 30 days of history, and 100 results per request."
      - "POST (recommended, keeps your sitekeys out of server logs and proxy caches)"
      - "Accepted values: xml, php, json, csv, md"
  - url: https://clicky.com/help/faq/features/api/throttle
    quotes:
      - "Only one API call per IP addresses is allowed to be active at any given time."
      - "the date range and limit throttles above (that only apply to those 3 request types) cannot be removed"
  - url: https://clicky.com/help/agents/limits
    quotes:
      - "The Clicky API (and the MCP server that fronts it) is read-only by design."
      - "repeated failed auth attempts lock the key out for 15 minutes"
order: 2
---

| Limit | Value | Over it |
|---|---|---|
| Monthly page views, all sites | Daily allowance × 30 (soft), plus 20% (hard)[^1] | A warning, then tracking off for all sites until the month ends or you upgrade[^1] |
| Sites | 1 on Free, 10 on Pro and Pro Plus, 30 on Pro Platinum, up to 1,000 on Custom[^2] | |
| Sub-users | As many as your plan allows sites[^2] | |
| Predefined goals per site | 30[^2] | [Dynamic goals](doc:clicky/setup/track-events#goals-in-code) are unlimited[^4] |
| Email report recipients | 10 per report[^2] | |
| Time-on-page pings | 10 minutes by default; 5 to 240[^4] | Pings stop |
| History, free | [[fact:clicky#free_history]][^3] | |
| Sessions and heatmaps, paid | [[fact:clicky#session_history]][^3] | |
| Daily report detail, paid | 4 years[^3] | Monthly figures only |
| Page titles | One per URL, refreshed at random about every 100 views[^5] | |
| Heatmap recording | A random half by default, desktop only: half of page views with default privacy, half of visitors with tracking cookies[^6] | |
| Heatmap display | Pages up to about 10,000 pixels tall in Chromium browsers[^6] | The heatmap may not draw; try Firefox |
| Export of ranked reports | Top 1,000 items[^7] | Use the API |

## API

The reporting API and the MCP server built on it only read data.[^10] For writing, see [Server-side logging](doc:clicky/setup/server-side).

| Limit | Free | Paid |
|---|---|---|
| Results per request | 100[^8] | 1,000, or `limit=all` for up to 5,000. The default is 50[^8] |
| Date range per request | 31 days, within the last 30 days of history[^8] | 366 days[^8] |
| Response cache | 15 minutes[^8] | 1 minute[^8] |

These apply to every plan:

- `visitors-list`, `actions-list` and `segmentation` take at most 31 days and 1,000 items per request; use `page` for more.[^8] No upgrade lifts this.[^9]
- One request at a time per IP address. A custom plan removes this.[^8] The API reference says the limit counts per IP address and site ID,[^8] the help article per IP address alone,[^9] so do not count on running two sites in parallel.
- Results for a range that ended before yesterday are cached for an hour.[^8]
- Repeated failed logins lock the key for 15 minutes.[^10]

Authenticate with `site_id` and `sitekey`, by POST rather than GET so that the key stays out of server logs. Output comes as XML (the default), JSON, serialized PHP, CSV or Markdown.[^8]
