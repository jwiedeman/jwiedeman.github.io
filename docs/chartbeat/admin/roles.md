---
title: Roles
summary: Chartbeat has Owner, Admin, Member and IAM Admin roles; Owners and Admins see everything and manage users, Members see only the sites and tools granted to them.
status: reviewed
checked: 2026-12-16
sources:
  - https://help.chartbeat.com/hc/en-us/articles/360018183333-Roles-and-permissions-in-Chartbeat
  - https://help.chartbeat.com/hc/en-us/articles/360018670993-Manage-permissions-for-a-user
  - https://help.chartbeat.com/hc/en-us/articles/360036657754-Create-and-manage-API-keys
order: 2
---

| Role | Can do | Give it to |
|---|---|---|
| **Owner** | Everything, including site settings such as dashboard time zones. One per organization | The account's business owner |
| **Admin** | All tools and all sites; invite, deactivate and delete users; set permissions; promote and demote admins; manage multi-site views | Two or three people who manage access |
| **Member** | Only the sites and tools an Owner or Admin grants. The default role | Editors, reporters, analysts |
| **IAM Admin** | Only the single sign-on setup page | Whoever connects your identity provider |

## Member permissions

Permissions are set per site. By default a member with a site gets the real-time tools for it: the Real-Time dashboard, Big Board, mobile app and alerts. Historical data, headline tests and other tools are granted on top.

Granting a **multi-site view** also grants real-time access to every site in it. To take one site away, remove the view first, then the site.

## API keys

Any user can create personal API keys, limited to the APIs and sites they choose, under **Settings → API Keys**. A key can only reach sites its owner can see. Review keys when people change roles.
