---
title: Roles
summary: Administrators manage users and billing. General Users can work in selected advertiser profiles with optional billing access.
status: proven
checked: 2026-12-30
sources:
  - url: https://help.adroll.com/hc/en-us/articles/212675587-Adding-and-Managing-Users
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

There is no read-only role. AdRoll's developer guide says it offers only full access for now and is considering read-only access.[^2] Assume that a General User can make changes in every profile they can open. For people who only need numbers, schedule a report and add them as recipients.[^3]

Seats are unlimited, and separate logins let AdRoll log who made a change,[^1] so do not share one.

A user belongs to a single organization.[^2] One login therefore cannot open several clients' separate AdRoll accounts. Agencies usually hold one organization with an advertiser profile for each client.[^2] In that setup, **All Advertiser Profiles** opens every client, so pick profiles person by person.
