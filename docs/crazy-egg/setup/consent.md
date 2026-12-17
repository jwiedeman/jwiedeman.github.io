---
title: Cookies and consent
summary: The Crazy Egg script sets first-party _ce cookies and local storage, keeps a consent cookie for its delayed-cookie mode, and honors a per-site opt-out; load it through your consent tool if you need opt-in.
status: reviewed
checked: 2026-12-16
sources:
  - https://www.crazyegg.com/cookies
  - https://support.crazyegg.com/knowledge-base/crazy-egg-privacy-data-practices/
  - https://www.crazyegg.com/opt-out
order: 4
---

Crazy Egg's cookie policy lists a `cec` cookie that "records consent for delayed cookie mode", so the script can hold back its cookies until consent. We could not find Crazy Egg documentation explaining how to turn that mode on or signal consent to it. Until you have confirmed it with Crazy Egg, the safe approach is to load the script only after the visitor agrees, through your consent tool or a tag manager trigger.

## Cookies on your site

| Name | Lasts | Purpose |
|---|---|---|
| `_ce.s` | 1 year | Recording session ID, tracking host and start time |
| `_ceir` | 1 year | Whether the visitor has been before |
| `_CEFT` | 1 year | A/B test variants assigned |
| `cebs`, `cebsp_`, `_ce.irv` | Session | Session tracking |
| `_ce.seg.targeting` | 30 minutes, renewed on activity | Targeting state across pages |
| `_ce.clock_event`, `_ce.clock_data` | 1 day | Clock correction |
| `ce_server_side_ab` | 1 day | Server-side A/B assignments |
| `cec` | Session if consent given; 365 days if withdrawn | Consent for delayed cookie mode |
| `_ce.blk` | 365 days | Opt-out from tracking on that site |
| `_ce.cch`, `_ce.gtld`, `ce_need_secure_cookie` | 1 second | Capability checks |
| `_cer.v` | Up to 31 days | Old script only |

The script also writes local storage such as `_ce.av` (180 days, advertising visit data for conversion attribution), `ce_bot_detector`, survey and call-to-action display state, and session storage for recording assets and tab IDs. All of this is first party, set on your domain.

## Opt-out

Crazy Egg runs an opt-out page at crazyegg.com/opt-out, recorded in `_ce.blk`. Its cookie policy does not mention Do Not Track.

## What Crazy Egg stores

A random visitor ID, pageviews and clicks for heatmap reports, recordings with masked inputs, and IP addresses with the last octet set to 0. Data is held in the United States on Amazon Web Services, with daily backups. Crazy Egg describes itself as GDPR compliant; whether you need opt-in consent is for your own legal review.
