---
title: Roles
summary: Woopra users are either Admin or Regular, and groups limit which reports, automations and sensitive properties their members can see.
status: reviewed
checked: 2026-12-16
sources:
  - https://docs.woopra.com/docs/users-and-group
  - https://docs.woopra.com/docs/hide-sensitive-data
  - https://docs.woopra.com/docs/quota-history
  - https://www.woopra.com/pricing
order: 2
---

Woopra has two user types and a group system on top.

| Type | Meant for |
|---|---|
| **Admin** | People who configure the project: tracking settings, schema, users and groups |
| **Regular user** | People who use reports |

Woopra's help pages do not list exactly what each type can do, so check in the app before relying on a Regular user being unable to change something.

**Groups** set what their members see: which reports, whether they can use automations, and whether properties marked sensitive are hidden from their reports, exports and API calls. Create them under [[fact:woopra#groups_path]] and put each user in one when you add them.

The account **owner** is a separate position: only the owner sees the quota history.

Single sign-on is an Enterprise feature. To add someone, see [Add and remove users](doc:woopra/admin/add-users).
