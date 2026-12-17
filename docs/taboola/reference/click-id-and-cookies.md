---
title: Click ID and cookies
summary: Every Taboola ad click adds tblci to the landing URL, and the pixel uses the t_gid cookie on taboola.com and t_pt_gid on your own domain, each kept for one year.
status: reviewed
checked: 2026-12-16
sources:
  - https://developers.taboola.com/pixel/docs/s2s-manual-integration
  - https://developers.taboola.com/pixel/docs/url-params-for-tracking
  - https://developers.taboola.com/pixel/docs/testing-tool
  - https://www.taboola.com/policies/cookie-policy
  - https://www.taboola.com/policies/privacy-policy
---

## `tblci`

Realize appends `tblci={click_id}` to every ad's landing URL. It identifies one click and is what [S2S conversions](doc:taboola/setup/server-side) and [deduplication](doc:taboola/use/attribution#duplicate-conversions) rely on. Redirects and link shorteners that drop query strings break both. It will also show in analytics reports that use the full URL; exclude it there.

You can add your own parameters in the campaign or ad **Tracking** field using Taboola macros, for example `utm_source=taboola&utm_medium=referral&utm_content={site}`. Common macros include `{site}`, `{site_id}`, `{site_domain}`, `{campaign_id}`, `{campaign_name}`, `{title}`, `{thumbnail}`, `{platform}` and `{click_id}`.

## Cookies and storage

From Taboola's cookie policy, the ones that matter to advertisers:

| Name | Where | Lasts | Purpose |
|---|---|---|---|
| `t_gid` | taboola.com (third-party) | 1 year | User ID for attribution, reporting and targeting |
| `t_pid` | taboola.com, partitioned | 1 year | The same, in browsers that partition cookies |
| `t_pt_gid` | your domain (first-party) | 1 year | The same ID stored on your site |
| `trc_cookie_storage` | your domain | 1 year | User ID for attribution and reporting |
| `taboola global:user-id`, `taboola global:last-external-referrer` | local storage on your domain | until cleared | User ID and referring site for attribution |
| `taboola_session_id` | trc.taboola.com | session | Session ID |

Taboola's own testing guide says Safari, iOS and private windows often block the third-party cookie, which lowers match rates for audiences and conversions.

## Retention

Taboola's privacy policy says data collected to serve ads is kept for at most 13 months after a user's last interaction, then de-identified or aggregated. Opt-out records are kept longer.
