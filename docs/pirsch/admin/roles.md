---
title: Roles
summary: Access in Pirsch is set per dashboard (members are viewers or admins), or across many dashboards with a Plus team whose roles are Owner, Administrator and Viewer; public pages and access links give read-only access without a login.
status: reviewed
checked: 2026-12-16
sources:
  - https://docs.pirsch.io/advanced/access
  - https://docs.pirsch.io/advanced/teams
order: 2
---

## Per dashboard

Access always applies to one dashboard. To give someone two dashboards, add them to both.

| Role | Can |
|---|---|
| **Member** (default) | View all statistics; cannot change settings |
| **Admin** | Also change the dashboard's settings |

## Teams (Pirsch Plus)

Teams, formerly called Organizations, group dashboards and members.

| Role | Can |
|---|---|
| **Owner** | Everything; must have an active subscription, which pays for the team's dashboards |
| **Administrator** | Add dashboards to the team and manage their settings |
| **Viewer** | View the team's dashboards |

A team can have an **auto-join domain**: anyone who signs up with an email at that domain joins automatically. Members need a Pirsch account. If someone is both a team member and a direct member of a dashboard, the dashboard's setting wins.

## Without a login

| Option | Effect |
|---|---|
| **Public Access** | The dashboard is open to anyone at its Pirsch subdomain |
| **Access Links** | A secret link that shows the dashboard; delete a link to revoke it without affecting others |

Use access links for clients rather than public access, so each can be withdrawn separately.
