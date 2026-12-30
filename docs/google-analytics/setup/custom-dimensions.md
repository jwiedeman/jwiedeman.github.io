---
title: Custom dimensions and metrics
summary: Register a parameter in Admin so that reports can use it. Registration is not retroactive, so do it on the day you start sending the parameter.
status: proven
checked: 2026-12-23
sources:
  - url: https://support.google.com/analytics/answer/10075209
    quotes:
      - "you can set up custom dimensions (for descriptive data) and custom metrics (for numerical data)"
      - "User-scoped custom dimensions 25 100"
      - "Event-scoped custom dimensions 50 125"
      - "Item-scoped custom dimensions 10 25"
      - "Custom metrics 50 125"
      - "Calculated metrics 5 50"
      - "enable you to combine one or more existing metrics and/or custom metrics"
      - "allowing you to create a single dimension or metric based on a parameter and report on it for as many events as you wish"
      - "you'll need to wait 48 hours after deleting dimensions to add new ones"
      - "it will use one of your custom dimension quota"
      - "Using a custom dimension to send unique IDs per session, like a Session ID"
      - "Sending a timestamp as a custom dimension"
      - "If you send \"94E40\" (as text), GA4 will interpret it as the number 9.4e+41"
  - url: https://support.google.com/analytics/answer/14239696
    quotes:
      - "In Admin, under Data display, click Custom definitions."
      - "Click Create custom dimensions."
      - "Enter the name of the custom event parameter in your website or app code. You can't change this field after you save the new dimension."
      - "Make sure you're an editor or administrator."
      - "after 24-48 hours from when the custom data was sent and the custom dimension was created"
      - "it is recommended to add alphanumerical values instead of numerical values"
  - url: https://support.google.com/analytics/answer/14239619
    quotes:
      - "Select the Custom metrics tab"
      - "Custom metrics are always event scoped."
      - "you can restrict access to it when you configure user roles that restrict access to cost and/or revenue metrics"
  - url: https://support.google.com/analytics/answer/13316687
    quotes:
      - "The following event parameter names are reserved and can't be used when creating custom dimensions and metrics: cid currency"
      - "session_id sessionid sfmc_id sid srsltid uid user_id userid"
  - url: https://support.google.com/analytics/answer/13331684
    quotes:
      - "Any dimension with more than 500 values should be considered a high-cardinality dimension"
      - "you can still use the data in BigQuery, Audiences, Segments, and other features, without affecting the property limits"
  - url: https://support.google.com/analytics/answer/9267744
    quotes:
      - "Google Analytics doesn't log events, event parameters, and user properties that exceed the following limits."
      - "Length of event parameter value 100 characters"
      - "Length of user property values 36 characters"
  - url: https://www.analyticsmania.com/post/not-set-in-google-analytics-4
    quotes:
      - "Custom dimensions in GA4 are not retroactive."
      - "but registered the dimension only today, the dimension will be showing (not set)"
order: 5
---

GA4 collects the parameters you send, but reports can use only the ones they know. A custom dimension tells them about one of yours.

## Register one

You need the Editor role.[^2]

1. Open [[fact:google-analytics#definitions_path]].[^2]
2. Click **Create custom dimension**.[^2] For a number you want to add up, open the **Custom metrics** tab instead.[^3]
3. Choose the scope, then type the parameter name exactly as your code sends it. Neither can be changed after you save.[^2]
4. Save. You can use it in reports after [[fact:google-analytics#processing_time]].[^2]

Data from before you registered it stays `(not set)`. Google's setup pages do not mention this; it is reported by [Analytics Mania](https://www.analyticsmania.com/post/not-set-in-google-analytics-4), an independent GA4 training site.[^7]

## Pick the scope

These are the types and their limits per property:[^1]

| Scope | Describes | Comes from | Free limit | 360 limit |
|---|---|---|---|---|
| Event | One action, such as the button location | Event parameter | [[fact:google-analytics#event_dimensions]] | 125 |
| User | The person, such as membership tier | User property | [[fact:google-analytics#user_properties]] | 100 |
| Item | A product in an ecommerce event, such as size | A field inside `items` | [[fact:google-analytics#item_dimensions]] | 25 |
| Custom metric | A number, such as minutes watched | Event parameter | [[fact:google-analytics#custom_metrics]] | 125 |
| Calculated metric | A formula over other metrics | Defined in Admin | [[fact:google-analytics#calculated_metrics]] | 50 |

One registration covers the parameter on every event that sends it. If you delete a dimension because you are at the limit, wait 48 hours before creating another.[^1]

### One checkout, two product sizes

Suppose a Gold member buys a medium shirt and a large jacket in one [purchase](doc:google-analytics/setup/ecommerce#purchase). The checkout started from a cart drawer. Decide where each piece of information belongs before registering it.[^1][^2]

| Question | Example field | Scope |
|---|---|---|
| Which membership tier did the shopper have? | `membership_tier = gold` | User |
| Where did checkout start? | `checkout_entry = cart_drawer` on `begin_checkout` | Event |
| What size was each product? | `size = M` on the shirt and `size = L` on the jacket | Item |

A single size on the purchase cannot describe both products. Likewise, if you send `checkout_entry` only when checkout begins, check it on `begin_checkout` before investigating missing values on `purchase`.

## What not to register

- **Anything already built in**, such as page title or transaction ID. It wastes a slot.[^1]
- **Anything unique to a person, session or moment**: user IDs, session IDs, timestamps.[^1] Many distinct values push rows into [(other)](doc:google-analytics/troubleshoot/why-numbers-differ). More than 500 is a warning sign.[^5]
- **Reserved names**, including `currency`, `user_id`, `session_id` and `gclid`.[^4] The [full list](doc:google-analytics/reference/events#reserved-names) is with the events.

If you need a high-variety value for analysis, send it without registering it. It still reaches [BigQuery](doc:google-analytics/setup/bigquery-export), and segments and audiences can use it.[^5]

## Watch the values

- Keep event parameter values within [[fact:google-analytics#param_value_length]] and user property values within 36. Google does not log values over the limit.[^6]
- Text that looks like a number is treated as one. An ID of `94E40` becomes 9.4e+41.[^1] Add a letter at the front, such as `id_94E40`.
- A currency-type custom metric must be marked as cost or revenue, so that people with those [restrictions](doc:google-analytics/admin/roles) can be kept from seeing it.[^3]
