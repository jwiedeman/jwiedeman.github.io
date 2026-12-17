---
title: Plan
summary: What to decide before installing GA4, and which settings to change on the first day because they cannot be fixed later.
status: reviewed
checked: 2026-12-16
sources:
  - https://support.google.com/analytics/answer/9304153
  - https://support.google.com/analytics/answer/9679158
  - https://support.google.com/analytics/answer/7579450
  - https://support.google.com/analytics/answer/13316687
  - https://support.google.com/analytics/answer/12313109
order: 1
---

Write the plan down before adding code. GA4 does not let you rename or repair events already collected.

## Decide

1. **What decision will the data support?** List three to five actions that matter, such as an order, a lead or a signup. These become [key events](doc:google-analytics/setup/key-events).
2. **How many properties?** Usually one per brand or product, with one web stream. See [account structure](doc:google-analytics/admin/account-structure).
3. **How will it be installed?** Google Tag Manager if more than one person or tool needs tags. The plain Google tag if a developer owns everything. Choose one: both together count every page twice.
4. **Is consent required?** If you have visitors in the EEA, UK or Switzerland, set up [consent](doc:google-analytics/setup/consent) before the tag goes live.
5. **Does the journey cross domains?** A shop on another domain needs [cross-domain measurement](doc:google-analytics/setup/cross-domain).
6. **Do people sign in?** If so, plan a [User-ID](doc:google-analytics/setup/user-id) that is not an email address.

## List the events

One row per event is enough:

| Event | Fires when | Parameters | Key event | Owner |
|---|---|---|---|---|
| `generate_lead` | The server accepts the contact form | `value`, `currency`, `lead_source` | Yes | Web team |
| `sign_up` | An account is created | `method` | Yes | Web team |
| `pricing_toggle` | Monthly or annual is picked | `billing_period` | No | Growth |

- Check the [recommended names](doc:google-analytics/reference/events) first. Google's built-in reports only recognize its own names.
- Use lowercase with underscores. `Sign_Up` and `sign_up` are different events.
- Use one event with a parameter, not many events. `select_plan` with `plan: "pro"` is easier to report on than `select_plan_pro`.
- Tie events to the result, not the button. A click on "Pay" is not a purchase.
- Never send names, emails or phone numbers as parameters. Google's terms forbid it.

## Change on day one

| Setting | Why now |
|---|---|
| Time zone and currency | Changes apply only going forward and leave a gap or spike in the data |
| [Data retention](doc:google-analytics/admin/data-retention) to [[fact:google-analytics#retention_max]] | The default is [[fact:google-analytics#retention_default]]; expired data cannot be recovered |
| [BigQuery export](doc:google-analytics/setup/bigquery-export) | It starts on the day you link it and cannot fill in earlier days |
| [Internal traffic filter](doc:google-analytics/setup/filter-traffic) | Filters do not clean past data |
| A second administrator | If the only administrator leaves, nobody can manage access |

Use a separate property for staging and test sites, so test orders never reach real reports.
