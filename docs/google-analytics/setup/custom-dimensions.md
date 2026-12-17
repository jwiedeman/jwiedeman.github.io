---
title: Custom dimensions and metrics
summary: Register a parameter in Admin so that reports can use it. Registration is not retroactive, so do it on the day you start sending the parameter.
status: reviewed
checked: 2026-12-16
sources:
  - https://support.google.com/analytics/answer/10075209
  - https://support.google.com/analytics/answer/14239696
  - https://support.google.com/analytics/answer/14239618
  - https://support.google.com/analytics/answer/14239619
  - https://support.google.com/analytics/answer/13316687
  - https://support.google.com/analytics/answer/13331684
order: 5
---

GA4 collects every parameter you send but shows only the ones it knows. A custom dimension tells it to show one of yours.

## Register one

You need the Editor role.

1. Open [[fact:google-analytics#definitions_path]].
2. Click **Create custom dimension**, or **Create custom metric** for a number you want to add up.
3. Choose the scope, then type the parameter name exactly as your code sends it. Do not wait for it to appear in the list.
4. Save. Values show up after [[fact:google-analytics#processing_time]].

Until then, and for all earlier data, the dimension reads `(not set)`.

## Pick the scope

| Scope | Describes | Comes from | Free limit | 360 limit |
|---|---|---|---|---|
| Event | One action, such as the button location | Event parameter | [[fact:google-analytics#event_dimensions]] | 125 |
| User | The person, such as membership tier | User property | [[fact:google-analytics#user_properties]] | 100 |
| Item | A product in an ecommerce event, such as size | A field inside `items` | [[fact:google-analytics#item_dimensions]] | 25 |
| Custom metric | A number, such as minutes watched | Event parameter | [[fact:google-analytics#custom_metrics]] | 125 |
| Calculated metric | A formula over other metrics | Defined in Admin | [[fact:google-analytics#calculated_metrics]] | 50 |

One registration covers the parameter on every event that sends it. After archiving a dimension at the limit, wait 48 hours before creating another.

## What not to register

- **Anything already built in**, such as page title, item name or transaction ID. It wastes a slot.
- **Anything unique to a person, session or moment**: user IDs, session IDs, timestamps. Thousands of distinct values push rows into [(other)](doc:google-analytics/troubleshoot/why-numbers-differ). More than 500 values is a warning sign.
- **Reserved names**, including `currency`, `user_id`, `session_id` and `gclid`.

If you need a high-variety value for analysis, send it without registering it. It still reaches [BigQuery](doc:google-analytics/setup/bigquery-export), and segments and audiences can use it.

## Watch the values

- Keep event parameter values within [[fact:google-analytics#param_value_length]]. Longer values are not kept in full.
- Text that looks like a number is treated as one. An ID of `94E40` becomes 9.4e+41. Add a letter at the front, such as `id_94E40`.
- A currency-type custom metric can be marked as cost or revenue, which hides it from people with those [restrictions](doc:google-analytics/admin/roles).
