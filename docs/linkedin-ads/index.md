---
title: LinkedIn Ads
summary: LinkedIn's ad platform for reaching people by job, company and industry; you measure results with the Insight Tag on your site and the Conversions API from your server or CRM.
status: reviewed
checked: 2026-12-16
sources:
  - https://www.linkedin.com/help/lms/answer/a489169
  - https://www.linkedin.com/help/lms/answer/a425606
  - https://www.linkedin.com/help/lms/answer/a420002
  - https://learn.microsoft.com/en-us/linkedin/marketing/conversions/conversions-usecase
  - https://business.linkedin.com/advertise/ads/best-practices/maximize-your-budget
  - https://www.socialmediatoday.com/news/linkedin-updates-advertising-campaign-naming-conventions/761534
---

LinkedIn Ads are bought in **Campaign Manager**. Their strength is targeting by what people put on their profiles: job title, seniority, employer, industry and skills. That makes it the usual choice for business-to-business marketing, at clicks that cost more than on consumer networks.

Measurement has two parts. The **Insight Tag** is a script on your site that records visits and conversions from LinkedIn members. The **Conversions API** sends conversions from your server or CRM, which matters because many B2B results, such as a qualified lead or a signed deal, happen long after the website visit.

## How it works

1. You add the Insight Tag to every page. It loads `insight.min.js` from LinkedIn and sets cookies.
2. With enhanced conversion tracking on, LinkedIn adds `li_fat_id` to landing page URLs, and the tag keeps it in a first-party cookie.
3. You create **conversion rules** in Campaign Manager: a page that loads, a JavaScript call, or a feed from the Conversions API.
4. LinkedIn matches each conversion to a member and credits ads that member clicked or saw within the [conversion window](doc:linkedin-ads/use/attribution).

## Who it suits

- Companies selling to businesses, where the buyer's job and employer matter more than their interests.
- Recruiters and schools, for audiences defined by career stage.
- Teams with a CRM who can send qualified leads back, so LinkedIn can optimize for leads that turn into sales.

## When to use something else

- **You sell to consumers on price.** Costs per click are high; consumer networks reach the same people for less.
- **Your budget is very small.** The minimum is [[fact:linkedin-ads#min_daily_budget]] a day per ad set, but B2B audiences are narrow and need enough spend to show results.
- **You need tracking on sensitive pages.** LinkedIn forbids the tag on pages with sensitive data, such as some health and financial pages.

## Names changed in 2025

Campaign Manager renamed its levels around October 2025: what were **campaign groups** are now **campaigns**, and what were **campaigns** are now **ad sets**. The Marketing API still uses the old names, so API docs say "campaign" where the interface says "ad set". This book uses the interface names.

Start with [account structure](doc:linkedin-ads/admin/account-structure), then [install the Insight Tag](doc:linkedin-ads/setup/install).
