---
title: Roles
summary: AdRoll has two roles, Administrator and General User; administrators handle billing and users, and a General User can be limited to some advertiser profiles and given billing access or not.
status: reviewed
checked: 2026-12-22
sources:
  - url: https://web.archive.org/web/20250916133816/https://help.adroll.com/hc/en-us/articles/212675587-Adding-and-Managing-Users
    quotes:
      - "Administrators have full account control, including managing billing and other users, while General Users can be assigned specific profiles and limited billing access."
      - "General User: Limited access."
      - "select All Advertiser Profiles for full access"
      - "AdRoll offers unlimited user seats"
      - "ensures better event logging, which can be useful if unauthorized changes occur"
  - url: https://apidocs.nextroll.com/guides/object-structure.html
    quotes:
      - "Every User belongs to a single Organization."
      - "Currently we only offer full access to the account, we're considering a read-only access in the future."
      - "Agencies generally have an Advertisable per client."
  - url: https://www.adroll.com/pricing
    quotes:
      - "Set your report frequency to daily, weekly, or monthly and select recipients for your reports"
order: 2
---

| Role | Can do[^1] | Give it to |
|---|---|---|
| **General User** | Work in the advertiser profiles they are given. Billing only if you grant it | Marketers, agencies |
| **Administrator** | Everything, including billing and managing users | Two or three owners |

Access has two parts: the role, and **Profile Access**, which is either chosen profiles or **All Advertiser Profiles**.[^1]

There is no read-only role. AdRoll's developer guide says it offers only full access and is considering read-only access.[^2] Assume that a General User can change campaigns and budgets in every profile they can open. For people who only need numbers, schedule a report by email instead.[^3]

Seats are unlimited, and AdRoll's activity log is only useful if each person has their own login,[^1] so do not share one.

A user belongs to a single organization.[^2] An agency therefore cannot use one login in several clients' accounts. AdRoll expects agencies to work the other way round, with one organization and an advertiser profile for each client.[^2]
