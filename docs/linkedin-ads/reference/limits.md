---
title: Limits
summary: The numbers that shape a LinkedIn Ads setup, including budgets, conversion windows, Conversions API rates and how long LinkedIn keeps tag data.
status: reviewed
checked: 2026-12-16
sources:
  - https://business.linkedin.com/advertise/ads/best-practices/maximize-your-budget
  - https://www.linkedin.com/help/lms/answer/a422101
  - https://www.linkedin.com/help/lms/answer/a426359
  - https://learn.microsoft.com/en-us/linkedin/marketing/integrations/ads-reporting/conversions-api
  - https://learn.microsoft.com/en-us/linkedin/marketing/conversions/conversions-usecase
  - https://learn.microsoft.com/en-us/linkedin/marketing/conversions/enabling-first-party-cookies
  - https://www.linkedin.com/help/lms/answer/a489169
  - https://www.linkedin.com/legal/l/cookie-table
order: 2
---

| Limit | Value |
|---|---|
| Minimum daily budget | [[fact:linkedin-ads#min_daily_budget]], any format |
| Minimum lifetime budget, new ad set | $100, then $10 times the scheduled days once live |
| Weekly overspend | An ad set will not spend more than 7 times its daily budget in a week |
| Click and view windows | 1 to 90 days; 180 or 365 days click for some CAPI and CSV types |
| Conversions API event age | [[fact:linkedin-ads#capi_max_age]] |
| Events per CAPI batch | 5,000 |
| CAPI requests per token | 600 a minute, 500,000 a day |
| Conversion rules per batch create | 100 |
| Ad sets auto-associated with `ALL_CAMPAIGNS` | 200 |
| CAPI audience, minimum size to use | 300 members |
| `li_fat_id` cookie | [[fact:linkedin-ads#fat_id_cookie_lifetime]] from the latest click |
| `li_fat_id` to member mapping | 365 days |
| Insight Tag data | [[fact:linkedin-ads#insight_retention]] |

Budget figures are LinkedIn's US dollar amounts.
