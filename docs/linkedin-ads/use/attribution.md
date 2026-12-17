---
title: Attribution and click IDs
summary: LinkedIn credits conversions within click and view windows of 1 to 90 days (90 days each by default), using last touch per ad set or for the last ad set, and carries clicks to your site with li_fat_id.
status: reviewed
checked: 2026-12-16
sources:
  - https://www.linkedin.com/help/lms/answer/a426359
  - https://www.linkedin.com/help/lms/answer/a425606
  - https://www.linkedin.com/help/lms/answer/a423304
  - https://learn.microsoft.com/en-us/linkedin/marketing/conversions/enabling-first-party-cookies
  - https://learn.microsoft.com/en-us/linkedin/marketing/conversions/conversions-usecase
  - https://www.linkedin.com/legal/l/cookie-table
order: 1
---

## Windows

Each conversion rule has its own windows.

| Window | Options | Default |
|---|---|---|
| Click | 1, 7, 30 or 90 days | 90 days |
| View | 1, 7, 30 or 90 days | 90 days |
| Click, CAPI and CSV only | Also 180 or 365 days, for Purchase, Add to cart, Submit application, Lead and qualified-lead types | |

Since April 2025, Register event conversions use 30-day click and 30-day view windows. Change a window under [[fact:linkedin-ads#conversions_path]] by opening the rule; the change applies from then on and does not recount the past. API rule creation also accepts a 28-day click window.

## Models

| Model | Credits |
|---|---|
| **Last touch, each ad set** | Every ad set that reached the member within the window |
| **Last touch, last ad set** | Only the most recent ad set |

With "each ad set", one conversion can appear under several ad sets, so adding up ad set rows overstates the total. Look at the campaign or account total, or switch the model.

## Why LinkedIn reports more than your analytics

LinkedIn's default credits anyone who saw an ad within 90 days, while web analytics usually credits the last click. Neither number is wrong; they answer different questions.

## The click ID

With enhanced conversion tracking on, LinkedIn adds `li_fat_id` to the landing page URL of every ad click. The Insight Tag stores it in a first-party cookie of the same name for [[fact:linkedin-ads#fat_id_cookie_lifetime]] from the latest click. For server conversions, send it as `LINKEDIN_FIRST_PARTY_ADS_TRACKING_UUID`; LinkedIn keeps the link from that ID to the member for 365 days.

You lose it when a redirect strips query parameters, when the landing page has no Insight Tag and you do not read the URL yourself, or when the visitor moves to another domain before converting. Save it in a hidden form field so it travels with the lead into your CRM.
