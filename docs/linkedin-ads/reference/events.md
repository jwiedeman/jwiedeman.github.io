---
title: Conversion types
summary: The 13 conversion types LinkedIn offers, grouped by funnel stage, with their API names and how repeats are counted.
status: reviewed
checked: 2026-12-16
sources:
  - https://www.linkedin.com/help/lms/answer/a528686
  - https://www.linkedin.com/help/lms/answer/a426359
  - https://learn.microsoft.com/en-us/linkedin/marketing/integrations/ads-reporting/conversions-api
  - https://learn.microsoft.com/en-us/linkedin/marketing/conversions/conversions-usecase
order: 1
---

Each conversion rule has one type. The type decides which ad sets LinkedIn suggests, which optimization goals can use it, and how repeats are counted.

| Stage | Type | API name |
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

The Conversions API also accepts `MARKETING_QUALIFIED_LEAD` and `SALES_QUALIFIED_LEAD` from API version 202608. In API requests, types are written in capitals (`LEAD`, `PURCHASE`).

## Counting

- **Insight Tag:** one conversion per member per window, except Purchase and Add to cart, which count every time.
- **Conversions API, CRM, CSV:** every event counts, for every type.

## Older types

LinkedIn cut the list of types. Existing rules keep their old type until someone edits them, when Campaign Manager switches them to one of the current types. Check the type after any edit, because it changes which ad sets and goals the rule fits.

## Qualified leads

The **Qualified leads** optimization goal uses `QUALIFIED_LEAD` conversions sent through the Conversions API. LinkedIn wants them within 30 days of the lead, and suggests five or more within two weeks to get through the learning phase.
