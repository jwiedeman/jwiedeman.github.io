---
title: Limits
summary: Google Ads caps on campaigns, ad groups, ads, budgets, manager accounts, audiences and data uploads, with the delays and retention periods that affect measurement.
status: proven
checked: 2026-12-23
sources:
  - url: https://support.google.com/google-ads/answer/6372658
    quotes:
      - "10,000 campaigns per account (includes active and paused)"
      - "20,000 ad groups per campaign"
      - "Local campaigns and App campaigns are limited to 100 ad groups per campaign."
      - "20,000 ad group targeting items per ad group"
      - "100 Performance Max campaigns per account"
      - "300 image or gallery ads per ad group"
      - "50 active text and non-image/gallery ads per ad group"
      - "4 million ads per account (includes active and paused)"
      - "3 enabled responsive search ads per ad group"
      - "5 million ad group targeting items per account"
      - "One million campaign targeting items per account"
      - "10,500 location targets (up to 10,000 individual and 500 proximity targets) per campaign, which include targeted and excluded locations"
      - "11,000 shared budgets per account"
      - "5,000 keywords per negative keyword list"
      - "each child account can have up to 20 lists of its own"
      - "10,000 negative keywords per campaign"
      - "A maximum of 1,000 negative keywords can be applied to Display Network and Video campaigns"
      - "You can't create more than 2,500 Google Ads accounts per week."
      - "has a limit of 100 connections across all destinations. As you can't delete connections, you have to unlink an existing connection and reuse that connection"
      - "These duplicates count toward your total account-level limits."
  - url: https://developers.google.com/google-ads/api/docs/best-practices/system-limits
    quotes:
      - "Keyword length Value 80 characters"
      - "Responsive search ad headline length Value 30 characters"
      - "Responsive search ad description length Value 90 characters"
      - "Maximum number of asset groups in a campaign Value 100"
      - "Maximum number of manager accounts a Google Ads account can be managed by Value 5"
      - "we limit the number of conversions that can be uploaded per API request to 2,000"
  - url: https://developers.google.com/ads/blog/posts/2026/02/minimum-budget-requirement-for-demand
    quotes:
      - "enforcing a minimum daily budget of 5 USD, or the equivalent in local currency, for all Demand Gen campaigns"
      - "will continue to serve without interruption"
      - "any future modifications to these campaigns' budgets or durations will be subject to the new validation rules"
  - url: https://support.google.com/google-ads/answer/7526520
    quotes:
      - "All manager accounts can be linked to a maximum of 85,000 non-manager accounts. This limit includes both active, inactive, and canceled accounts."
      - "Less than $10,000 USD 50 85,000"
      - "$10,000 USD to less than $500,000 USD 2,500 85,000"
      - "Greater than $500,000 USD N/A 85,000"
      - "The highest total monthly spend from those 12 months determines the maximum number of active accounts"
      - "The limit is calculated and applied at the top manager account level."
      - "You won't be able to link or create new accounts until you unlink or cancel enough accounts to bring you under your limit."
      - "you will be able to keep those extra accounts"
  - url: https://support.google.com/google-ads/answer/7456530
    quotes:
      - "Your client account structure can be no greater than 6 levels deep."
      - "An individual Google Ads account can't be directly managed by more than 3 manager accounts."
      - "An individual Google Ads account can't be linked to more than one manager account in the same MCC hierarchy."
  - url: https://support.google.com/google-ads/answer/6139186
    quotes:
      - "up to 20 Google Ads accounts (including manager accounts) can be associated with a single email address"
  - url: https://support.google.com/google-ads/answer/3123169
    quotes:
      - "You can set it anywhere from 1 to 30, 60, or 90 days for Search and Display campaigns depending on the conversion source."
  - url: https://business.safety.google/adscookies/
    quotes:
      - "_gcl_aw Analytics, Advertising, Security Google Ads 90 days"
      - "_gcl_gb Analytics, Advertising, Security Google Ads 90 days"
      - "_gcl_ag Analytics, Advertising, Security Google Ads 90 days"
  - url: https://support.google.com/google-ads/answer/6386790
    quotes:
      - "with a character limit of 64 characters"
  - url: https://support.google.com/google-ads/answer/7014069
    quotes:
      - "After creating a new conversion action, wait for 4-6 hours before uploading conversions for that conversion action."
  - url: https://support.google.com/google-ads/answer/7012522
    quotes:
      - "For Google Cloud Storage (GCS), Amazon S3, HTTP, SFTP, and gSheets, Google Ads Data Manager imports conversions from 90 days ago in every run."
      - "For Salesforce and HubSpot, Data Manager imports the last 14 days of data in the first successful run"
      - "For BigQuery, Amazon Redshift, Snowflake, MySQL, and PostgreSQL, Data Manager imports the last 14 days of data in every run."
      - "If you upload conversions during the first 4-6 hours, it might take 2 days for those conversions to appear on your reports."
  - url: https://developers.google.com/google-ads/api/docs/conversions/enhanced-conversions/web
    quotes:
      - "An enhanced conversion should be imported within 24 hours of the original conversion."
  - url: https://support.google.com/google-ads/answer/6270625
    quotes:
      - "Note that reporting lags can take up to 24-48 hours."
  - url: https://developers.google.com/ads/blog/posts/2026/05/new-data-retention-policy-for-google
    quotes:
      - "37-month data retention policy for granular performance statistics (daily, hourly, and weekly)"
      - "High-level data (monthly, quarterly, and yearly) will continue to be available for 11 years."
      - "Data transferred and stored in BigQuery will remain in the tables with no impact."
  - url: https://support.google.com/google-ads/answer/2472738
    quotes:
      - "Display Network 30 days 540 days Google search 30 days 540 days"
      - "Google Display Network must have a minimum of 100 active visitors or users within the last 30 days."
      - "Google Search Network must have a minimum of 100 active visitors or users within the last 30 days."
      - "YouTube must have a minimum of 100 active visitors or users within the last 30 days."
      - "if you don't use the segment in your campaign or ad group targeting for 540 days, Google Ads will automatically close it. However, you can reopen segments at any time"
  - url: https://developers.google.com/ads/blog/posts/2025/02/update-to-customer-match-membership
    quotes:
      - "Starting on April 7, 2025, a new maximum membership duration of 540 days will gradually roll out for Customer Match lists"
      - "If you do not, the list size will get smaller over time."
order: 3
---

## Campaigns, ads and targeting

From Google's page on account limits:[^1]

| Item | Limit |
|---|---|
| Campaigns per account, active and paused | 10,000 |
| Performance Max campaigns per account | 100 |
| Ad groups per campaign | 20,000 (100 for Local and App campaigns) |
| Targeting items, such as keywords, per ad group | 20,000 |
| Ad group targeting items per account | 5 million |
| Campaign targeting items per account | 1 million |
| Location targets per campaign | 10,500, of which 500 by radius. Excluded locations count |
| Negative keywords per campaign | 10,000 (1,000 applied to Display and Video) |
| Negative keyword lists per account | 20, with 5,000 keywords each |
| Enabled responsive search ads per ad group | 3 |
| Active text and other non-image ads per ad group | 50 |
| Image ads per ad group | 300 |
| Ads per account, active and paused | 4 million |
| Shared budgets per account | 11,000 |

An experiment copies its base campaign, and the copies count toward the account's limits.[^1]

From the API's list of system limits:[^2]

| Item | Limit |
|---|---|
| Keyword | 80 characters |
| Responsive search ad headline | 30 characters |
| Responsive search ad description | 90 characters |
| Asset groups per Performance Max campaign | 100 |

Demand Gen campaigns need a budget of at least $5 a day, or the local equivalent. Older campaigns below that keep running until you change their budget or dates.[^3]

## Manager accounts

The number of active accounts a manager can link depends on the highest total monthly spend of its accounts in the last 12 months:[^4]

| Highest monthly spend | Active accounts |
|---|---|
| Under $10,000 | 50 |
| $10,000 to under $500,000 | 2,500 |
| Over $500,000 | No separate limit |

Whatever the spend, the total cannot pass 85,000, counting inactive and canceled accounts. The limit applies to the top manager of the hierarchy. If spend falls, you keep the accounts you have but cannot link or create more until you are under the new limit.[^4]

| Item | Limit |
|---|---|
| Depth of a hierarchy | 6 levels[^5] |
| Managers per account within one hierarchy | 1[^5] |
| Managers directly above one account | 3 according to the help page,[^5] 5 according to the API documentation[^2] |
| Accounts per email address, including manager accounts | 20[^6] |
| New accounts created | 2,500 per week[^1] |

## Measurement

| Item | Limit |
|---|---|
| Click-through window | Up to 30, 60 or [[fact:google-ads#click_window_max]], depending on the source[^7] |
| Click ID cookies | [[fact:google-ads#cookie_lifetime]][^8] |
| Transaction ID | [[fact:google-ads#transaction_id_length]][^9] |
| Wait after creating an import action | [[fact:google-ads#upload_wait]].[^10] Upload sooner and conversions may take 2 days to appear[^11] |
| Data manager look-back, files and Google Sheets | 90 days, every run[^11] |
| Data manager look-back, databases and BigQuery | 14 days, every run[^11] |
| Data manager look-back, Salesforce and HubSpot | 14 days on the first run, then changes since the last one[^11] |
| Offline conversions per API request | 2,000[^2] |
| Enhanced conversions sent by API | Within 24 hours of the conversion[^12] |
| Data manager connections | 100. They cannot be deleted, only unlinked and reused[^1] |
| Reporting delay | [[fact:google-ads#reporting_delay]][^13] |

## Reporting history

Since June 1, 2026, daily, hourly and weekly statistics go back 37 months. Monthly, quarterly and yearly figures stay for 11 years. Data already transferred to BigQuery is unaffected by this change.[^14]

For a four-year comparison, choose the reporting interval before you export.[^14]

| Question | Data to use |
|---|---|
| How much did we spend each November? | Monthly totals for all four years |
| What did we spend on the Friday after Thanksgiving each year? | Daily figures from an existing archive for dates beyond the granular reporting limit |

If only monthly totals remain, you cannot reconstruct what happened on one particular Friday by dividing November spend by 30.

## Audiences

| Item | Limit |
|---|---|
| Membership in a data segment | 30 days by default, 540 at most[^15] |
| Smallest segment that can serve on Search, Display or YouTube | 100 active users in the last 30 days[^15] |
| Segment not used in targeting | Closed after 540 days. You can reopen it[^15] |
| Customer Match membership | 540 days since April 2025. Upload the list again regularly, or it shrinks[^16] |
