---
title: Limits
summary: Microsoft Advertising caps on accounts, users, campaigns, keywords, UET tags, conversion goals, audiences and data uploads.
status: proven
checked: 2026-12-22
sources:
  - url: https://learn.microsoft.com/en-us/advertising/msa-help/hlp_ba_conc_aboutaccts
    quotes:
      - "15 users 6 ad accounts 20,000,000 ads 50,000,000 keywords"
      - "10,000 campaigns 4,000,000 ads 5,000,000 keywords (and product targets combined)"
      - "20 negative keyword lists (max. 5,000 keywords per list)"
      - "20,000 ad groups 20,000 negative keywords 10,000 location targets"
      - "2,500 website exclusions"
      - "100 IP exclusions"
      - "100 ads (text or product), including both active and paused ads"
      - "3 active Responsive Search ads"
      - "These are the standard Microsoft Advertising limits."
  - url: https://learn.microsoft.com/en-us/advertising/guides/entity-hierarchy-limits?view=bingads-13
    quotes:
      - "A subset of entities with property limits (subject to change) are listed below."
      - "Three accounts are allowed per credit card."
      - "Each account can have up to 11,000 shared budgets."
      - "Each Performance Max campaign can have up to 100 asset groups."
      - "You can have up to 1,000 conversion goals per account, or 5,000 per customer."
      - "The name can contain a maximum of 100 characters."
      - "You can have up to 1,000 remarketing lists per account, or 5,000 per customer."
      - "The minimum duration is 1 day and the maximum duration allowed is 180 days."
      - "The maximum value supported is 129600 minutes (90 days)."
      - "The maximum value supported is 43200 minutes (30 days)."
      - "you can have only one In-Store Transaction Goal per customer"
  - url: https://learn.microsoft.com/en-us/advertising/msa-help/hlp_ba_conc_multiaccount
    quotes:
      - "You can grant access for up to five direct managers on your account."
      - "you can request access for up to 1000 accounts"
  - url: https://learn.microsoft.com/en-us/advertising/guides/account-hierarchy-permissions?view=bingads-13
    quotes:
      - "only 5 levels of depth are supported for manager account to manager account links"
  - url: https://learn.microsoft.com/en-us/advertising/msa-help/hlp_ba_conc_uetv2mutlitags
    quotes:
      - "The per account limit for UET tags is 1200."
  - url: https://learn.microsoft.com/en-us/advertising/msa-help/hlp_ba_conc_uetv2offlineconversion
    quotes:
      - "A maximum of 100,000 rows are allowed for each upload."
      - "If a conversion is uploaded more than 90 days after the last click, it will not be imported."
      - "The download links will be available for 180 days after the initial upload."
  - url: https://learn.microsoft.com/en-us/advertising/guides/uet-conversion-api-integration?view=bingads-13
    quotes:
      - "The maximum number of events per batch upload is 1,000."
      - "eventTime must be within the last 90 days."
  - url: https://learn.microsoft.com/en-us/advertising/msa-help/hlp_ba_conc_uet_faq
    quotes:
      - "UET collects the following data and Microsoft Advertising retains it for 390 days."
  - url: https://learn.microsoft.com/en-us/advertising/msa-help/hlp_ba_conc_uet_enhancedconversions
    quotes:
      - "data retention period for hashed PII provided by advertisers for Enhanced conversions for Microsoft Advertising is 30 days"
  - url: https://learn.microsoft.com/en-us/advertising/msa-help/hlp_ba_conc_acctdeletion
    quotes:
      - "Your account and its associated customer data will be deleted 180 days after deactivation."
  - url: https://learn.microsoft.com/en-us/advertising/msa-help/hlp_ba_proc_importcampaign
    quotes:
      - "you can import up to 10 Google Ads accounts at once"
      - "It is highly recommended that you import a single Google Ads account to a single Microsoft Advertising account."
order: 3
---

These are the standard limits. Microsoft says they can change[^2] and that your account manager or support can answer for your own account.[^1]

## Accounts and users

| Item | Limit |
|---|---|
| Ad accounts per manager account | 6[^1] |
| Users per manager account | [[fact:microsoft-advertising#users_per_manager_account]][^1] |
| Accounts per credit card | 3[^2] |
| Direct managers (agencies) per account | 5[^3] |
| Accounts in one bulk link request | 1,000[^3] |
| Depth of manager account links | 5 levels[^4] |
| Google Ads accounts imported at once | 10[^11] |
| Time until a deactivated account is deleted | 180 days[^10] |

## Campaign objects

| Item | Limit |
|---|---|
| Campaigns per account | 10,000[^1] |
| Ad groups per campaign | 20,000[^1] |
| Ads per ad group, active and paused | 100, of which 3 active responsive search ads[^1] |
| Ads per account / per manager account | 4 million / 20 million[^1] |
| Keywords per ad group / account / manager account | 20,000 / 5 million / 50 million[^1] |
| Negative keywords per campaign or ad group | 20,000[^1] |
| Negative keyword lists per account | 20, with up to 5,000 keywords each[^1] |
| Location targets per campaign or ad group | 10,000[^1] |
| Website exclusions / IP exclusions per campaign | 2,500 / 100[^1] |
| Shared budgets per account | 11,000[^2] |
| Asset groups per Performance Max campaign | 100[^2] |

A large Google Ads account can hit the keyword limits on import. Import one Google account into one Microsoft account rather than several into one.[^11]

## Measurement and audiences

| Item | Limit |
|---|---|
| UET tags per account | 1,200[^5] |
| Conversion goals per account / per manager account | 1,000 / 5,000[^2] |
| Conversion goal name | 100 characters[^2] |
| Click window | 1 minute to [[fact:microsoft-advertising#click_window_max]][^2] |
| View-through window | 1 minute to [[fact:microsoft-advertising#view_window_max]][^2] |
| Remarketing lists per account / per manager account | 1,000 / 5,000[^2] |
| Audience membership duration | 1 to 180 days[^2] |
| Offline upload | 100,000 rows; conversions within 90 days of the click; error files kept 180 days[^6] |
| Conversions API | 1,000 events per request; events up to 90 days old[^7] |
| UET data | Kept [[fact:microsoft-advertising#uet_data_retention]][^8] |
| Hashed email and phone for enhanced conversions | Kept 30 days[^9] |
