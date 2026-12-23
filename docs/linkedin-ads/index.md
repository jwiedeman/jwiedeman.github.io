---
title: LinkedIn Ads
summary: LinkedIn's ad platform for reaching people by job, company and industry; you measure results with the Insight Tag on your site and the Conversions API from your server or CRM.
status: proven
checked: 2026-12-22
sources:
  - url: https://www.linkedin.com/help/lms/answer/a420420
    quotes:
      - "Campaign Manager is LinkedIn's self-service advertising platform."
  - url: https://business.linkedin.com/advertise/ads/targeting
    quotes:
      - "member-generated professional demographic data, including job title, company, industry, seniority and more"
  - url: https://www.linkedin.com/help/lms/answer/a489169
    quotes:
      - "you can track conversions, retarget website visitors, and view Audience Insights"
      - "the tag creates cookies and a first-party pseudonymous identifier"
      - "the Insight Tag should not be installed on web pages that collect or contain Sensitive Data"
  - url: https://www.linkedin.com/help/lms/answer/a1655394
    quotes:
      - "actions taken on your website, sales completed over the phone, or leads collected in-person at an event"
      - "implementation can take two to four weeks (on average)"
  - url: https://learn.microsoft.com/en-us/linkedin/marketing/conversions/enabling-first-party-cookies
    quotes:
      - "This automatically appends a click ID parameter li_fat_id to the landing page URLs every time a user clicks on a LinkedIn ad"
      - "The cookie will persist for 30 days from the most recent ad click"
  - url: https://www.linkedin.com/help/lms/answer/a426359
    quotes:
      - "A conversion window, also known as a lookback window, is the timeframe for when conversions are attributed to a LinkedIn ad."
  - url: https://learn.microsoft.com/en-us/linkedin/marketing/conversions/conversions-usecase
    quotes:
      - "the qualified leads optimization goal helps LinkedIn deliver higher-quality leads by using qualified lead data sent through your Conversions API (CAPI) integration"
  - url: https://business.linkedin.com/advertise/ads/best-practices/maximize-your-budget
    quotes:
      - "The minimum daily budget amount required to start on LinkedIn is $10 USD, for any ad format."
      - "The $10 daily minimum meets the platform floor but will generate spend data slowly."
  - url: https://www.linkedin.com/help/lms/answer/a420536
    quotes:
      - "Your conversions can be created from four different data sources"
      - "CRM partner (connected through CRM Sync)"
---

LinkedIn Ads are bought in **Campaign Manager**, a self-service platform.[^1] Their strength is targeting by what people put on their profiles, such as job title, company, industry and seniority.[^2] That suits business-to-business marketing, where the buyer's job matters more than their hobbies.

Measurement has two parts. The **Insight Tag** is a script on your site that records conversions and builds audiences of LinkedIn members who visit.[^3] The **Conversions API** sends results from your server or CRM, including phone sales and leads met in person.[^4] The second matters because many B2B results, such as a signed deal, happen long after the website visit.

## How it works

1. You add the Insight Tag to your pages, where it sets cookies.[^3]
2. With enhanced conversion tracking on, LinkedIn adds `li_fat_id` to the landing page address on every ad click, and the tag keeps it in a first-party cookie.[^5]
3. You create [conversion rules](doc:linkedin-ads/setup/track-events) in Campaign Manager and feed them from the tag, the Conversions API, a CRM connected in Business Manager, or a CSV file.[^9]
4. LinkedIn matches the conversion to a member and credits ads that member clicked or saw within the [conversion window](doc:linkedin-ads/use/attribution).[^6]

## Who it suits

- Companies selling to businesses, and recruiters or schools choosing people by career stage.
- Teams with a CRM. Send qualified leads back and LinkedIn can optimize for leads of that kind instead of cheap form fills.[^7]

## When to use something else

- **The buyer's job does not matter.** You would be paying for targeting you do not use.
- **Your budget is very small.** The minimum is [[fact:linkedin-ads#min_daily_budget]] a day, but LinkedIn itself says that amount produces data slowly.[^8]
- **You need tracking on pages with health or financial data.** LinkedIn's terms [keep the tag off them](doc:linkedin-ads/setup/install#pages-to-leave-out).[^3]
- **You need server events this week and have no partner tool.** LinkedIn puts a direct integration at two to four weeks on average.[^4]

The Marketing API names the levels of an account differently from Campaign Manager. [Account structure](doc:linkedin-ads/admin/account-structure) has the translation; this book uses the interface names.
