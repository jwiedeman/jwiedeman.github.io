---
title: Automatic data and tracker settings
summary: What the Woopra JavaScript tracker records without custom code, the visit and event properties it generates, and every documented woopra.config option.
status: reviewed
checked: 2026-12-16
sources:
  - https://docs.woopra.com/reference/woopraconfig
  - https://docs.woopra.com/reference/woopratrack
  - https://docs.woopra.com/docs/types-of-tracked-data
  - https://docs.woopra.com/docs/generated-visit-properties
  - https://docs.woopra.com/docs/generated-action-properties
  - https://docs.woopra.com/docs/conventional-fields
order: 1
---

## Events

| Event | Sent when |
|---|---|
| `pv` (page view) | `woopra.track()` is called with no arguments. Carries `url` and `title`, and later updates its duration and scroll depth |
| Button click | `click_tracking` is on |
| Download | `download_tracking` is on and a link ends in a listed extension |
| Outgoing link | `outgoing_tracking` is on |

A page view left idle longer than the timeout is tracked again with `returning = true` if `retrack` is set.

## Visit properties

Filled in for each visit: `city`, `region`, `country`, `continent`, `timezone`, `offset`, `lat`, `lng` (all estimated from the IP), `ip`, `screen`, `language`, `os`, `browser`, `domain`, the visit's `time`, `hour`, `day`, `month`, `quarter`, `year`, `duration`, `landingpage`, and `referrertype`, `referrerurl` and `referrerquery`.

## Event properties

Each event gets an event time, app (SDK name, `js.client` by default), whether it was sent securely, duration where it applies, an event ID, first and last event in the visit flags, subdomain and, for page views, scroll depth.

## Tracker settings

| Option | Default | Effect |
|---|---|---|
| `domain` | None, required | Your project name |
| `cookie_name` | `wooTracker` | Name of the visitor cookie |
| `cookie_domain` | The website domain | Use `.example.com` to share across subdomains |
| `cookie_path` | `/` | Cookie path |
| `cookie_secure` | `true` on https | Secure flag |
| `cookie_expire` | Two years | Cookie expiry, as a `Date` |
| `click_tracking` | `false` | Record link and button clicks |
| `click_tracking_matcher_selectors` | `a`, `button`, button and submit inputs, `[role=button]` | What counts as clickable |
| `download_tracking` | `false` | Record downloads |
| `download_extensions` | avi, css, dmg, doc, eps, exe, js, m4v, mov, mp3, mp4, msi, pdf, ppt, rar, svg, txt, vsd, vxd, wma, wmv, xls, xlsx, zip | Setting it replaces the list |
| `outgoing_tracking` | `false` | Record clicks to other sites |
| `outgoing_ignore_subdomain` | `true` | Links to your subdomains are not outgoing |
| `cross_domain` | `[]` | Domains whose links get the cookie appended |
| `idle_timeout` | 300,000 ms (5 minutes) | Idle time before the visitor counts as gone |
| `ignore_query_url` | `false` | Drop the query string from page view URLs |
| `map_query_params` | `{}` | Copy address parameters into event properties |
| `hide_campaign` | `false` | Remove campaign tags from the address bar after reading them |
| `protocol` | `https` | Protocol for tracking requests |
| `ping`, `ping_interval` | `false`, 12,000 ms | Deprecated |

## Fields with special meaning

`url` on an event is parsed for page and campaign data. `campaign_name`, `campaign_id`, `campaign_source`, `campaign_medium`, `campaign_content` and `campaign_term` are shown as campaign attribution. User properties `id`, `email`, `name`, `company` and `avatar` are shown on profiles.
