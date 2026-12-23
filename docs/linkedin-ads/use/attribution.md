---
title: Attribution and click IDs
summary: LinkedIn credits conversions to ads a member clicked or saw within 90 days by default, to every ad set or only the last one, and carries the click to your site in li_fat_id.
status: proven
checked: 2026-12-22
sources:
  - url: https://www.linkedin.com/help/lms/answer/a426359
    quotes:
      - "For most conversions, we recommend a 90-day click, 90-day view window, which is the default in Campaign Manager."
      - "You can manually set your conversion window timeframe to 1, 7, 30, or 90 days."
      - "Submit Application, Purchase, Add to Cart, Qualified Lead, Marketing Qualified Lead, Sales Qualified Lead, and Lead"
      - "the click attribution window for event registration conversions increased from 7 to 30 days, and the view attribution window increased from 1 to 30 days"
      - "Conversion windows will only affect how conversions are counted after the change is made and won't affect the number of historic conversions."
  - url: https://learn.microsoft.com/en-us/linkedin/marketing/integrations/ads-reporting/conversions-api-schema
    quotes:
      - "after a member clicks on it (post-click conversion). Default is 30."
      - "after a member views it (view-through conversion). Default is 7."
      - "LAST_TOUCH_BY_CAMPAIGN (Each campaign): conversion actions are counted once for each campaign to which they can be attributed. (Default)"
      - "LAST_TOUCH_BY_CONVERSION (Single Campaign)"
  - url: https://www.linkedin.com/help/lms/answer/a426349
    quotes:
      - "every ad set that has had an interaction in the conversion window will get credited with a conversion"
      - "the most recent ad set that has had an ad interaction in the conversion window will get credited with a conversion"
  - url: https://learn.microsoft.com/en-us/linkedin/marketing/conversions/conversions-usecase
    quotes:
      - "you need to check at individual entity level (for each campaign) versus the aggregated number that you see like the campaign group aggregate because the same conversion could be attributed to multiple campaigns"
      - "Consider using the Last Touch - Each Campaign attribution model"
  - url: https://www.linkedin.com/help/lms/answer/a546228
    quotes:
      - "we increasingly use machine learning to estimate conversions"
      - "Modeled conversions are included in your reporting, and are reported in the same dimensions and metrics as other conversions."
  - url: https://www.linkedin.com/help/lms/answer/a543469
    quotes:
      - "Conversion reporting may take up to three days to reflect actual numbers due to iOS device server delays."
  - url: https://learn.microsoft.com/en-us/linkedin/marketing/conversions/enabling-first-party-cookies
    quotes:
      - "This automatically appends a click ID parameter li_fat_id to the landing page URLs every time a user clicks on a LinkedIn ad"
      - "The cookie will persist for 30 days from the most recent ad click that redirected to the landing page where Insight Tag has been installed."
      - "The mapping of a li_fat_id to a LinkedIn member profile is stored for 365 days"
      - "as LINKEDIN_FIRST_PARTY_ADS_TRACKING_UUID"
      - "pass it as a hidden field during form submission for conversion"
  - url: https://www.linkedin.com/help/lms/answer/a422859
    quotes:
      - "To edit your conversion, click the conversion name."
order: 1
---

## Windows

Each conversion rule has its own click window and view window.

| Rule | Windows |
|---|---|
| Any | 1, 7, 30 or 90 days[^1] |
| Conversions API or CSV, for Purchase, Add to cart, Submit application, Lead and the qualified-lead types | Also 180 or 365 days[^1] |
| Default in Campaign Manager | [[fact:linkedin-ads#default_window]][^1] |
| Default when the API creates the rule | 30-day click, 7-day view[^2] |

The two defaults differ, so rules made by an integration can report fewer conversions than rules made by hand. Set both windows explicitly.

Event registrations are an exception. In April 2025 their windows went from 7-day click and 1-day view to 30 days for both,[^1] so a rise in that month may not be real growth.

To change a window, open [[fact:linkedin-ads#conversions_path]] and click the rule's name.[^8] The change counts from then on. Past conversions are not recounted.[^1]

## Models

| Model | Credits[^3] | API name[^2] |
|---|---|---|
| **Last touch, each ad set** | Every ad set the member clicked or saw within the window | `LAST_TOUCH_BY_CAMPAIGN` |
| **Last touch, last ad set** | Only the most recent one | `LAST_TOUCH_BY_CONVERSION` |

"Each ad set" is the API's default,[^2] and the one LinkedIn suggests.[^4] It suits judging one ad set at a time. It does not suit totals: a conversion credited to three ad sets is counted three times in the campaign above them. LinkedIn's advice is to read unique conversions on a single ad set, not on the campaign total.[^4] If you need totals that add up, use "Last ad set".

## Why LinkedIn reports more than your analytics

- By default it counts people who only saw an ad within the last 90 days. Your analytics never knew about the ad.
- Totals can count one conversion several times, as above.
- Some conversions are estimates. LinkedIn models those it cannot observe and mixes them into the same columns.[^5]

The view conversions are worth looking at separately before you credit LinkedIn with the full number. Numbers for the last days also move: conversions measured on iPhones can take up to three days to appear.[^6]

## The click ID

With enhanced conversion tracking on, LinkedIn adds `li_fat_id` to the landing page address on every ad click. The Insight Tag stores it in a first-party cookie of the same name for [[fact:linkedin-ads#fat_id_cookie_lifetime]] from the latest click. LinkedIn keeps the link from that ID to the member for 365 days, so an ID you saved still works after the cookie is gone.[^7]

Save it in a hidden field on your forms, so that it travels with the lead into your CRM. Later, send it to the [Conversions API](doc:linkedin-ads/setup/server-side#identify-the-person) as `LINKEDIN_FIRST_PARTY_ADS_TRACKING_UUID`.[^7] If it never arrives, see [the landing page loses li_fat_id](doc:linkedin-ads/troubleshoot/common-problems#the-landing-page-loses-li_fat_id).
