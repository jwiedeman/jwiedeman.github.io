---
title: Limits
summary: The numbers that shape a LinkedIn Ads setup, including budgets, account size, conversion windows, Conversions API rates and how long LinkedIn keeps data.
status: proven
checked: 2026-12-22
sources:
  - url: https://business.linkedin.com/advertise/ads/best-practices/maximize-your-budget
    quotes:
      - "The minimum daily budget amount required to start on LinkedIn is $10 USD, for any ad format."
      - "When using Dynamic Group Budget, the minimum campaign daily budget is $30 USD."
      - "The minimum lifetime budget amount for new, inactive campaigns is $100 USD."
      - "the minimum lifetime budget adjusts to the minimum daily budget of $10 multiplied by the total days scheduled"
  - url: https://www.linkedin.com/help/lms/answer/a422101
    quotes:
      - "your campaign or ad set won't spend more than seven times your daily budget in a week"
      - "Actual daily spend might be up to 100% higher than the daily budget amount on a given day."
  - url: https://learn.microsoft.com/en-us/linkedin/marketing/integrations/ads/account-structure/create-and-manage-campaigns
    quotes:
      - "Limited to 5,000 campaigns (regardless of campaign status)."
      - "Maximum of 1,000 concurrent campaigns in ACTIVE status at any given time."
      - "Maximum of 15 active creatives and 85 inactive creatives."
  - url: https://learn.microsoft.com/en-us/linkedin/marketing/integrations/ads/getting-started
    quotes:
      - "For a campaign to run, the target audience must have at least 300 members."
  - url: https://www.linkedin.com/help/lms/answer/a426359
    quotes:
      - "You can manually set your conversion window timeframe to 1, 7, 30, or 90 days."
      - "you can also choose either the 180- or 365-day lookback window for some conversion categories"
  - url: https://learn.microsoft.com/en-us/linkedin/marketing/integrations/ads-reporting/conversions-api
    quotes:
      - "Please make sure conversion timestamp in milliseconds is from the past 90 days."
      - "You can send up to 5,000 conversion events in a single batch request."
      - "Send a maximum of 600 requests per minute from your member access token and a maximum of 500,000 requests per day"
      - "A conversion-rule creation batch can contain a maximum of 100 conversion rules."
      - "Associates up to 200 campaigns in the ad account."
  - url: https://www.linkedin.com/help/lms/answer/a530615
    quotes:
      - "Maximum file size is 20 MB or 300,000 rows."
      - "Date must be in the past, but no more than 90 days old."
  - url: https://learn.microsoft.com/en-us/linkedin/marketing/conversions/conversions-usecase
    quotes:
      - "once it meets the minimum audience size requirement of 300 members"
  - url: https://learn.microsoft.com/en-us/linkedin/marketing/conversions/enabling-first-party-cookies
    quotes:
      - "The cookie will persist for 30 days from the most recent ad click"
      - "The mapping of a li_fat_id to a LinkedIn member profile is stored for 365 days"
  - url: https://www.linkedin.com/help/lms/answer/a489169
    quotes:
      - "Information that directly identifies an individual member is removed from data within seven days"
      - "Remaining pseudonymized data is deleted within two years."
  - url: https://www.linkedin.com/help/lms/answer/a1655394
    quotes:
      - "Data is deleted after two years. The only data that persists is the aggregate conversion reporting in Campaign Manager."
  - url: https://learn.microsoft.com/en-us/linkedin/marketing/integrations/ads/account-structure/create-and-manage-campaign-groups
    quotes:
      - "LinkedIn imposes a limit of 5,000 campaigns per advertiser account and 2,000 campaigns per non-default campaign group"
  - url: https://www.linkedin.com/help/lms/answer/a420536
    quotes:
      - "Starting January 2027, LinkedIn is updating how we collect and retain conversion signals."
      - "Conversion data from the Insight Tag, CSV, CAPI, and CRM integrations will now be retained for up to two years for longer B2B sales."
order: 2
recheck: 2027-01-31
---

## Budgets

LinkedIn states these in US dollars.

| Limit | Value |
|---|---|
| Minimum daily budget | [[fact:linkedin-ads#min_daily_budget]], any format[^1] |
| Minimum daily budget for a campaign that shares its budget between ad sets (Dynamic Group Budget) | $30[^1] |
| Minimum lifetime budget | $100 for a new, inactive campaign; once live, $10 times the scheduled days[^1] |
| Overspend on a daily budget | Up to double on one day, never more than 7 times the daily budget from Monday to Sunday (continuous schedule)[^2] |

## Account size

| Limit | Value |
|---|---|
| Ad sets per ad account | 5,000 in any status, 1,000 of them active at once[^3] |
| Ad sets per campaign | 2,000, except in the default campaign[^12] |
| Ads per ad set | 15 active and 85 inactive[^3] |
| Smallest target audience | 300 members[^4] |

These come from the API documentation, which calls ad sets "campaigns".

## Conversions

| Limit | Value |
|---|---|
| Conversion windows | 1, 7, 30 or 90 days; 180 or 365 for [some Conversions API and CSV types](doc:linkedin-ads/use/attribution#windows)[^5] |
| Oldest Conversions API event | [[fact:linkedin-ads#capi_max_age]][^6] |
| Events per batch | 5,000[^6] |
| Requests per token | 600 a minute, 500,000 a day[^6] |
| Rules created per batch | 100[^6] |
| Ad sets attached by `autoAssociationType=ALL_CAMPAIGNS` | 200[^6] |
| CSV upload | 20 MB or 300,000 rows, events no more than 90 days old[^7] |
| Smallest usable Conversions API audience | 300 matched members[^8] |

## Storage

| Data | Kept for |
|---|---|
| `li_fat_id` cookie | [[fact:linkedin-ads#fat_id_cookie_lifetime]] from the latest ad click[^9] |
| Link between an `li_fat_id` and a member | 365 days[^9] |
| Insight Tag data | [[fact:linkedin-ads#insight_retention]][^10] |
| Conversions API data | Two years; totals in reports stay[^11] |

LinkedIn announced the two-year period for conversion data as an increase that starts in January 2027.[^13]
