---
title: Roles
summary: GA4 has five roles and two data restrictions. Give Viewer or Analyst by default, and keep Administrator for the two or three people who manage access.
status: reviewed
checked: 2026-12-16
sources:
  - https://support.google.com/analytics/answer/9305587
  - https://support.google.com/analytics/answer/9305788
  - https://support.google.com/analytics/answer/9379420
  - https://support.google.com/analytics/answer/9679158
  - https://support.google.com/analytics/answer/13420269
order: 2
---

| Role | Can do | Give it to |
|---|---|---|
| **Viewer** | See reports and settings; make private explorations | Most people |
| **Analyst** | Also share explorations and add annotations | People who report to others |
| **Marketer** | Also create audiences, events and key events, and change attribution | Ad managers, agencies running ads |
| **Editor** | Also change every property setting, but not users | Whoever implements tracking |
| **Administrator** | Everything, including adding and removing people | Two or three trusted owners |

"None" means no role at this level. The person may still have one elsewhere.

## Account or property

A role given on the **account** applies to every property in it, including future ones. A role given on a **property** applies only there.

The higher role wins. If someone is an Editor on the account, you cannot make them a Viewer on one property. Give the low role on the account and raise it where needed.

## Hiding money

Two restrictions can be added to any role:

- **No Cost Metrics** hides ad spend and return on ad spend.
- **No Revenue Metrics** hides revenue, item prices and lifetime value.

They show as 0 in reports and apply to the API too. They are not a full wall: the number of purchases is still visible, and a custom metric is hidden only if it was marked as cost or revenue. They can also be bypassed through a linked product where the person has access.

## Access you did not give directly

Linking brings people in:

- **Google Ads** links add groups such as "Google Ads account 123 administrator". They let Ads users work with GA4 features inside Google Ads, not open the property.
- **Firebase** links give the project's members a matching GA4 role.

Review both in [[fact:google-analytics#access_path]]. The roles last until the link is deleted.
