---
title: Limits
summary: Microsoft Advertising caps on accounts, users, campaigns, keywords, conversion goals, audiences and data uploads.
status: reviewed
checked: 2026-12-16
sources:
  - https://learn.microsoft.com/en-us/advertising/guides/entity-hierarchy-limits?view=bingads-13
  - https://learn.microsoft.com/en-us/advertising/guides/account-hierarchy-permissions?view=bingads-13
  - https://learn.microsoft.com/en-us/advertising/msa-help/hlp_ba_conc_ssuserroles
  - https://learn.microsoft.com/en-us/advertising/msa-help/hlp_ba_conc_uetv2offlineconversion
  - https://learn.microsoft.com/en-us/advertising/guides/uet-conversion-api-integration?view=bingads-13
  - https://learn.microsoft.com/en-us/advertising/msa-help/hlp_ba_conc_uet_faq
order: 3
---

Microsoft calls these standard limits and says they can change; your account team can confirm others.

## Accounts and users

| Item | Limit |
|---|---|
| Accounts per customer | 1 to 6 (API guide) |
| Accounts per credit card | 3 |
| Users per account | Most accounts up to [[fact:microsoft-advertising#users_per_account]] |
| Manager account link depth | 5 levels; no limit on linked client accounts |

## Campaign objects

| Item | Limit |
|---|---|
| Campaigns per account | 10,000 |
| Ad groups per campaign | 20,000 |
| Ads per ad group, active and paused | 100 (3 active responsive search ads) |
| Ads per account / per customer | 4 million / 20 million |
| Keywords per ad group / account / customer | 20,000 / 5 million / 50 million |
| Negative keywords per campaign or ad group | 20,000 |
| Negative keyword lists per account | 20, of up to 5,000 each |
| Shared budgets per account | 11,000 |
| Asset groups per Performance Max campaign | 100 |

## Measurement and audiences

| Item | Limit |
|---|---|
| Conversion goals per account / per customer | 1,000 / 5,000 |
| Conversion goal name | 100 characters |
| Click window | Up to [[fact:microsoft-advertising#click_window_max]] |
| View-through window | Up to [[fact:microsoft-advertising#view_window_max]] |
| Remarketing lists per account / per customer | 1,000 / 5,000 |
| Audience membership duration | 1 to 180 days |
| Offline import file | 100,000 rows; conversions within 90 days of the click |
| Conversions API | 1,000 events per request; events up to 90 days old |
| UET data retention | [[fact:microsoft-advertising#uet_data_retention]] |
| Hashed data for enhanced conversions | Kept 30 days |
