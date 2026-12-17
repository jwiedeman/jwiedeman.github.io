---
title: Remove a user
summary: An Admin deletes the teammate in Account → Manage → Teammates; shared charts and definitions stay, but their personal charts and definitions are deleted with the account unless support transfers them first.
status: reviewed
checked: 2026-12-16
sources:
  - https://help.heap.io/hc/en-us/articles/37271998011665-Teammates-Permissions
  - https://help.heap.io/hc/en-us/articles/37271968881297-When-I-delete-a-team-member-in-Heap-what-happens-to-the-charts-and-definitions-they-created
  - https://help.heap.io/hc/en-us/articles/37271982769425-Teams-Overview
order: 5
---

Only Admins can delete teammates. Open [[fact:heap#teammates_path]], select the person and delete them from their details panel. Heap's help center names the permission but does not spell out the buttons.

With SCIM, remove the person in your identity provider instead.

## What happens to their work

| Their content | After deletion |
|---|---|
| Shared charts, dashboards, events, properties, segments | Stay |
| Personal charts, events, properties, segments | Deleted with the account |

If personal work matters, ask Heap support before deleting; they can transfer it to an Admin as a courtesy.

## Remove from one team only

To take away a group of projects but keep the account, go to Account → Manage → **Teams**, open the team and click the **X** next to the person.
