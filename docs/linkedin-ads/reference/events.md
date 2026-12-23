---
title: Conversion types
summary: The 13 conversion types Campaign Manager offers, grouped by funnel stage, with their codes, where the API's names differ, and how repeats are counted.
status: proven
checked: 2026-12-22
sources:
  - url: https://www.linkedin.com/help/lms/answer/a528686
    quotes:
      - "Key page view key_page_view"
      - "Video view video_view"
      - "Register event register_event"
      - "Sign up sign_up"
      - "Book appointment book_appointment"
      - "Qualified Lead qualified_lead"
      - "Submit application submit_application"
      - "Add to cart add_to_cart"
      - "existing conversions won't be impacted by this change, which means they will keep their original conversion event type"
      - "when you edit an existing conversion, your event type will be automatically updated to align with the new conversion types"
      - "If a member converts multiple times within the conversion window, we'll count it as a single conversion."
      - "when you select Purchase or Add to Cart as the conversion type, multiple conversion events may be reported by one member"
      - "Every conversion event is counted for all conversion types, including repeat conversions from the same member."
  - url: https://www.linkedin.com/help/lms/answer/a425606
    quotes:
      - "Ad set selection is determined by the category chosen in the Select the category of the conversion dropdown"
  - url: https://learn.microsoft.com/en-us/linkedin/marketing/integrations/ads-reporting/conversions-api-schema
    quotes:
      - "VIEW_VIDEO: The user played a video."
      - "START_TRIAL: The user started a trial subscription."
      - "REQUEST_QUOTE: The user requested a quote."
      - "MARKETING_QUALIFIED_LEAD and SALES_QUALIFIED_LEAD conversion types are supported only for API versions 202608 and later."
  - url: https://learn.microsoft.com/en-us/linkedin/marketing/integrations/recent-changes
    quotes:
      - "Conversion events streamed on conversion rules with these new types are used in the qualified leads optimization goal"
  - url: https://learn.microsoft.com/en-us/linkedin/marketing/conversions/conversions-usecase
    quotes:
      - "Qualified leads data must be shared with LinkedIn within 30 days to be included in ad set optimization"
      - "we recommend sharing five or more qualified leads within two weeks to expedite this phase"
      - "choose the lead generation objective, select the qualified leads optimization goal"
  - url: https://www.linkedin.com/help/lms/answer/a7488563
    quotes:
      - "conversion_type Optional Must contain one of our conversion event types."
  - url: https://www.linkedin.com/help/lms/answer/a6553958
    quotes:
      - "when you connect your CRM through your Business Manager account using CRM Sync"
      - "If you select events from both sources, this can result in duplication in reporting and double counting of conversions."
order: 1
---

Each [conversion rule](doc:linkedin-ads/setup/track-events) has one type. The type decides which ad sets LinkedIn attaches to the rule by default,[^2] and how repeats are counted.

Campaign Manager's list:[^1]

| Stage | Type | Code |
|---|---|---|
| Top | Key page view | `key_page_view` |
| Top | Video view | `video_view` |
| Top | Register event | `register_event` |
| Middle | Sign up | `sign_up` |
| Middle | Download | `download` |
| Middle | Lead | `lead` |
| Middle | Book appointment | `book_appointment` |
| Middle | Contact | `contact` |
| Bottom | Qualified lead | `qualified_lead` |
| Bottom | Submit application | `submit_application` |
| Bottom | Add to cart | `add_to_cart` |
| Bottom | Purchase | `purchase` |
| Other | Other | `other` |

The Insight Tag's optional `conversion_type` field takes one of these types.[^6]

## Names in the API

The Marketing API writes types in capitals and keeps a longer list, including `START_TRIAL` and `REQUEST_QUOTE`. Not every name is the code in capitals: a video view is `VIEW_VIDEO`. `MARKETING_QUALIFIED_LEAD` and `SALES_QUALIFIED_LEAD` need API version 202608 or later.[^3]

## Counting

- **Insight Tag:** one conversion per member per window, except Purchase and Add to cart, where every event can count.
- **Conversions API, CRM and CSV:** every event counts, for every type.[^1]

So the same action can show more conversions through a Conversions API rule than through a tag rule. Part of that is the counting method, not better matching.

## Older types

LinkedIn cut the list in Campaign Manager. Existing rules keep their old type until someone edits them; then the type is switched to one from the list above.[^1] Check it after any edit.

## Qualified leads

The **Qualified leads** optimization goal belongs to the lead generation objective.[^5] It uses `QUALIFIED_LEAD` events from the Conversions API, and the marketing and sales variants as well.[^4] It can also use qualified leads from a CRM connected through Business Manager. Pick one of the two, because selecting both can count a lead twice.[^7] LinkedIn uses only leads sent within 30 days, and recommends five or more within two weeks to shorten the learning phase.[^5]
