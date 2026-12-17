---
title: Roles
summary: X ads accounts have five access levels, from Account administrator to Organic analyst, plus a separate switch for composing promoted-only posts.
status: reviewed
checked: 2026-12-16
sources:
  - https://help.x.com/en/business-and-advertising/multi-user-login-faq
  - https://docs.x.com/x-ads-api/fundamentals/accessing-ads-accounts
  - https://docs.x.com/x-ads-api/measurement/web-conversions
order: 2
---

| Level | Can do |
|---|---|
| **Account administrator** | Everything, including adding and removing users and administrators. Only level that can export leads through the API |
| **Ad manager** | Create and change campaigns and see results; cannot manage users |
| **Creative manager** | Edit creatives and see previews; cannot create or change campaigns |
| **Campaign analyst** | View campaigns and their results |
| **Organic analyst** | View organic analytics at analytics.x.com; cannot see paid campaigns |

The Campaign analyst description is our reading of the name; X's help text we could read did not define it.

## Composing posts

Account administrators and Ad managers can also be given **Can compose promotable posts**, which lets them write promoted-only posts as the brand handle. Analysts can never get it. Leave it off for people who only run campaigns.

## Conversion API tokens

A token used with the Conversion API must belong to an Account administrator or Ad manager. If that person's access is removed, the integration stops; issue the token from a handle the company controls.
