---
title: Roles
summary: GA4 has five roles and two data restrictions. Give Viewer or Analyst by default, and keep Administrator for the two or three people who manage access.
status: proven
checked: 2026-12-23
sources:
  - url: https://support.google.com/analytics/answer/9305587
    quotes:
      - "Five roles and 2 data restrictions are available"
      - "Can create, edit, and delete created explorations."
      - "Can share created explorations to other users of the property."
      - "Can create, edit, and delete audiences, events, and key events."
      - "Can edit attribution-model settings."
      - "Full control of settings at the property level. Can't manage users, but can view users across a property."
      - "Can manage users (add/delete users, assign any role or data restriction)."
      - "The user has no role for this resource. The user may have a role for another resource."
      - "when you give a user a role at the account level, that user then has the same role for all the properties in that account"
      - "A user's effective permissions equate to the most-permissive role for that resource."
      - "Restricted metric values and values derived from restricted metrics do not appear in reports. Users see 0 instead."
      - "Data restrictions are enforced in both the Analytics interface and analogous Analytics API calls."
      - "You can add data restrictions as direct permissions but you cannot remove them if they're in effect as inherited permissions."
      - "include any custom metric that is identified as a cost or revenue metric"
      - "Users may not be subject to these restrictions if they have permissions for Analytics based on permissions in other Google products that are linked to Analytics."
      - "Google Ads account <account number> administrator"
      - "Firebase project users are automatically granted Analytics roles when you link a Firebase project to an Analytics property"
      - "The role assignments and data restrictions persist until the link between the Firebase project and the Analytics property is deleted."
      - "The role assignments and data restrictions persist until the link between the Google Ads account and the Analytics property is deleted."
      - "Analytics Administrators can edit access for the Firebase roles in Admin > linked property > Property Access Management."
      - "Return on ad spend"
      - "Lifetime value (LTV)"
  - url: https://support.google.com/analytics/answer/13420269
    quotes:
      - "Users with Analyst and above Google Analytics permissions can now create, edit, and delete annotations."
  - url: https://support.google.com/analytics/answer/9679158
    quotes:
      - "users with these restrictions will still be able to see purchase event counts"
  - url: https://support.google.com/analytics/answer/9379420
    quotes:
      - "this function doesn't provide access to the Google Analytics property itself"
      - "Google Ads linked users must be an Administrator, Editor, or Marketer on the linked property to create Analytics audiences from within Google Ads."
      - "you can view and edit access for Google Ads linked users in Admin > Product links > Google Ads Links"
order: 2
---

Each row can do more than the one above it:[^1]

| Role | Can do | Give it to |
|---|---|---|
| **Viewer** | See reports and settings; make private explorations | Most people |
| **Analyst** | Also share explorations and add annotations[^2] | People who report to others |
| **Marketer** | Also create audiences, events and key events, and change attribution | Ad managers, agencies running ads |
| **Editor** | Also change every property setting, but not users | Whoever implements tracking |
| **Administrator** | Everything, including adding and removing people | Two or three trusted owners |

"None" means no role at this level. The person may still have one elsewhere.[^1]

## Account or property

A role given on the **account** applies to every property in it. A role given on a **property** applies only there.[^1]

The higher role wins. If someone is an Editor on the account, you cannot make them a Viewer on one property.[^1] Give the low role on the account and raise it where needed.

## Hiding money

Two restrictions can be added to any role:[^1]

- **No Cost Metrics** hides ad cost, cost per click and return on ad spend.
- **No Revenue Metrics** hides revenue, item prices, lifetime value and also return on ad spend.

Hidden figures show as 0 in reports, which people can mistake for real zeros, so tell them. The restrictions apply to the API too. One set on the account cannot be lifted for a single property.[^1]

### When one analyst sees zero revenue

Suppose two analysts open the same property, date range and report. Both see 12 purchases, but only one sees revenue. Check **No Revenue Metrics** on the affected account and property before changing the purchase tag. If the discrepancy concerns return on ad spend, check both restrictions because either can hide it.[^1][^3]

If both analysts have unrestricted access and revenue is still missing, compare the [purchase value and currency](doc:google-analytics/setup/ecommerce#purchase) with a known order.

Three details matter when reviewing these restrictions.

- The number of purchases is still visible.[^3]
- A custom metric is hidden only if it was marked as cost or revenue.[^1]
- Someone who gets GA4 access through a linked Google product may not be restricted at all.[^1]

## Access you did not give directly

Linking brings people in:

- **Google Ads** links add groups such as "Google Ads account 123 administrator".[^1] They let Ads users work with GA4 features inside Google Ads, not open the property. A group needs Marketer or higher to build audiences there. Review them in **Admin → Product links → Google Ads links**.[^4]
- **Firebase** links give the project's members a matching GA4 role. Review them in **Admin → Property access management**.[^1]

You can change the role of either kind of group. It lasts until the link is deleted.[^1]
