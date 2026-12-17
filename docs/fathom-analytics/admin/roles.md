---
title: Roles
summary: Fathom has four roles (Viewer, Editor, Admin and the Owner who pays); Viewers and Editors can be limited to chosen sites, Admins see every site, and only the Owner handles billing.
status: reviewed
checked: 2026-12-16
sources:
  - https://usefathom.com/docs/features/teams
  - https://usefathom.com/docs/features/api
  - https://usefathom.com/docs/features/data-removals
order: 2
---

| Role | Can | Sites |
|---|---|---|
| **Viewer** | See dashboards and download CSVs; change nothing | All, or ones you pick |
| **Editor** | Also manage those sites: settings, goals, milestones, saved views, share links, data removals, imports, exports, integrations | All, or ones you pick |
| **Admin** | Also add and delete sites, invite and remove Viewers and Editors, manage the team's email reports and API keys | Always all |
| **Owner** | Everything, including billing, managing Admins, moving a site to another account and closing the account | All |

There is one Owner, the person whose account pays. Each account has one team; Fathom asks you to contact it if you need a separate team per client or department.

## Things to know

- **API keys belong to the team.** A key an Admin creates keeps working after they leave, and only reaches the team's sites. Editors and Viewers cannot open the API page.
- **Data removals** need an Editor, Admin or the Owner.
- **Read-only without a login.** Shared dashboards and email reports reach people with no account.
- **Audit log.** The Team page shows a team activity log (invites, role changes, sites added or moved, keys and share links) to the Owner and Admins, kept for 365 days.
- **If the Owner's subscription ends or the account locks**, members cannot open the team's sites until it is active again. If the Owner closes the account, the team ends.

How to invite people is on [Add a user](doc:fathom-analytics/admin/add-users).
