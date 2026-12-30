---
title: Plan
summary: What to decide before installing GA4, and which settings to change on the first day because data already collected cannot be fixed.
status: proven
checked: 2026-12-23
sources:
  - url: https://support.google.com/analytics/answer/10085872
    quotes:
      - "Modified and new events do not apply to historical data."
  - url: https://support.google.com/analytics/answer/9679158
    quotes:
      - "Property: One property for each logical user base"
      - "Use one web data stream for multiple domains."
  - url: https://developers.google.com/analytics/devguides/collection/ga4/validate-ecommerce
    quotes:
      - "Using both options will double count certain events and have other unintended consequences."
      - "to ensure that Analytics registers the event as one of the recommended ecommerce events"
  - url: https://www.google.com/about/company/user-consent-policy/
    quotes:
      - "consents obtained from, end users in the European Economic Area, the UK and Switzerland"
      - "the use of cookies or other local storage where legally required"
      - "the collection, sharing, and use of personal data for personalization of ads"
  - url: https://support.google.com/analytics/answer/13316687
    quotes:
      - "Event names are case sensitive. For example, my_event and My_Event are distinct events."
  - url: https://marketingplatform.google.com/about/analytics/terms/us/
    quotes:
      - "to Google that Google could use or recognize as personally identifiable information"
  - url: https://support.google.com/analytics/answer/9304153
    quotes:
      - "Changing the time zone only affects data going forward."
      - "you may see a flat spot or a spike in your data"
  - url: https://support.google.com/analytics/answer/7579450
    quotes:
      - "By default, Google Analytics properties retain 2 months of data."
  - url: https://support.google.com/analytics/answer/7667196
    quotes:
      - "When data reaches the end of the retention period, it is deleted automatically on a monthly basis."
  - url: https://support.google.com/analytics/answer/10108813
    quotes:
      - "Data filters do not affect historical data."
  - url: https://support.google.com/analytics/answer/9305788
    quotes:
      - "To add or modify users or user groups, you need to have the Administrator role at the account or property level."
order: 1
---

Write the plan down before adding code. GA4 can rename or change events as they arrive, but not the ones it has already collected.[^1]

## Decide

1. **What decision will the data support?** List three to five actions that matter, such as an order, a lead or a signup. These become [key events](doc:google-analytics/setup/key-events).
2. **How many properties?** One for each separate audience, usually a brand or product, with one web stream even if it has several domains.[^2] See [account structure](doc:google-analytics/admin/account-structure).
3. **How will it be installed?** Google Tag Manager if more than one person or tool needs tags. The plain Google tag if a developer owns everything. Choose one: both together count some events twice.[^3]
4. **Is consent required?** For visitors in the EEA, UK and Switzerland, Google's own policy requires valid consent for cookies where the law does, and for personalized ads.[^4] Set up [consent](doc:google-analytics/setup/consent) before the tag goes live.
5. **Does the journey cross domains?** A shop on another domain needs [cross-domain measurement](doc:google-analytics/setup/cross-domain).
6. **Do people sign in?** If so, plan a [User-ID](doc:google-analytics/setup/user-id) that is not an email address.

## List the events

One row per event is enough:

| Event | Fires when | Parameters | Key event | Owner |
|---|---|---|---|---|
| `generate_lead` | The server accepts the contact form | `value`, `currency`, `lead_source` | Yes | Web team |
| `sign_up` | An account is created | `method` | Yes | Web team |
| `pricing_toggle` | Monthly or annual is picked | `billing_period` | No | Growth |

- Check the [recommended names](doc:google-analytics/reference/events) first. GA4 treats an event as ecommerce, for example, only if it has Google's exact name.[^3]
- Use lowercase with underscores. `Sign_Up` and `sign_up` are different events.[^5]
- Use one event with a parameter, not many events. `select_plan` with `plan: "pro"` is easier to report on than `select_plan_pro`.
- Tie events to the result, not the button. A click on "Pay" is not a purchase.
- Never send names, emails or phone numbers as parameters. Google's terms forbid passing it personally identifiable information, hashed or not, outside features that expressly allow it.[^6]

### Define what should stay silent

For each planned event, write down one action that should produce it and one similar action that should leave the count unchanged. Give the tester a way to verify the outcome outside Analytics.

| Event | Should count | Should stay silent | Compare with |
|---|---|---|---|
| `generate_lead` | Server accepts an enquiry | Form fails validation | Accepted enquiries in the CRM |
| `sign_up` | New account created | Existing user signs in | New account records |
| `pricing_toggle` | Visitor switches from monthly to annual | Page opens with monthly already selected | Selected option in the interface |

Test a retry as well. A failed submission followed by a successful one should produce one accepted enquiry in this plan. See [form trigger tests](doc:google-tag-manager/setup/track-events#test-successful-and-failed-submissions) for the corresponding Tag Manager checks.

## Change on day one

| Setting | Why now |
|---|---|
| Time zone | A change applies only going forward and can leave a gap or spike in the data[^7] |
| [Data retention](doc:google-analytics/admin/data-retention) to [[fact:google-analytics#retention_max]] | The default is [[fact:google-analytics#retention_default]],[^8] and expired data is deleted[^9] |
| [BigQuery export](doc:google-analytics/setup/bigquery-export) | It [cannot fill in](doc:google-analytics/setup/bigquery-export#link-it) the days before you link it |
| [Internal traffic filter](doc:google-analytics/setup/filter-traffic) | Filters do not clean past data[^10] |
| A second administrator | Only administrators can add people or change their access.[^11] If the only one leaves, nobody can |

Use a separate property for staging and test sites, so test orders never reach real reports.
