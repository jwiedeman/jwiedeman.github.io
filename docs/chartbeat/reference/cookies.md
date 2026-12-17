---
title: Cookies
summary: Chartbeat sets only first-party cookies on your domain; _cb and _chartbeat2 identify returning visitors for 395 days, and the rest last between one minute and one hour.
status: reviewed
checked: 2026-12-16
sources:
  - https://help.chartbeat.com/hc/en-us/articles/360044659014-Chartbeat-Cookies
  - https://help.chartbeat.com/hc/en-us/articles/4404408150171-June-2022-Change-in-scope-of-Chartbeat-s-first-party-cookies-on-customer-websites
---

| Cookie | Lasts | Purpose |
|---|---|---|
| `_cb` | 395 days | Visitor ID for your site |
| `_chartbeat2` | 395 days | Previous visit times, for new, returning and loyal visitor counts |
| `_cb_svref` | 30 minutes, renewed each page | Original referrer of the visit |
| `_chartbeat4` | 1 minute | Engagement data carried to the next page |
| `_chartbeat5` | 1 minute | Clicked links, carried to the next page |
| `_chartbeat6` | 1 minute | Clicks in headline or image tests |
| `_t_tests` | 1 hour | Keeps a reader on the same headline variant |
| `_superfly_lockout` | 1 hour | Pauses pings after a failed one |
| `_v__chartbeat3` | 1 minute | Video visitor ID |
| `_v__cb_cp` | 1 hour | Leftover video session data |
| `_v__superfly_lockout` | 1 hour | Pauses video pings after a failure |
| `_cb_optout` | 395 days | Set to `1` when a reader opts out at `static.chartbeat.com/opt-out.html`; the script then does not load |

Since June 2022 the cookies are set on the root domain (`.example.com`), so a reader is one visitor across your subdomains. Set `cookieDomain` to keep them on one subdomain, for example where subdomains are separate brands with separate Chartbeat sites. Chartbeat sets no third-party cookies and says it does no fingerprinting and collects no device IDs on the web.
