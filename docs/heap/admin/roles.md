---
title: Roles
summary: Heap has five default roles, Read-Only, Consumer, Analyst, Architect and Admin, plus custom roles; keep Admin for one to three people and give most people Consumer or Analyst.
status: reviewed
checked: 2026-12-16
sources:
  - https://help.heap.io/hc/en-us/articles/37271998011665-Teammates-Permissions
  - https://help.heap.io/hc/en-us/articles/37271986375185-Team-Permissions-that-Scale
  - https://help.heap.io/hc/en-us/articles/37271982769425-Teams-Overview
  - https://www.heap.io/pricing
order: 3
---

| Role | Can do | Give it to |
|---|---|---|
| **Read-Only** | Run and export charts, view replays, manage their own emails and personal charts | Executives and occasional readers |
| **Consumer** | Also invite teammates, manage shared charts and dashboards, create personal events and segments | Most chart users |
| **Analyst** | Also create shared events, categories and segments, and edit property notes | People who define data |
| **Architect** | Also verify definitions, manage snapshots, connect warehouses and sources, edit change history | Data owners |
| **Admin** | Everything: teammates and roles, projects, billing, SSO, security and privacy settings, integrations | One to three people |

Heap's guidance is around one to three Admins per account.

## Custom roles

The [pricing table](doc:heap/admin/plans) includes custom user permissions only in Premier. There, Admins can create, rename and delete roles in **Account → Manage → Roles**: click **+ Add Role**, pick a starting permission set, then toggle individual permissions and **Save**. A role still assigned to someone cannot be deleted.

## Projects and teams

Roles apply across the account. To limit which projects someone sees, put them in a **team** with access to those projects.

## Watch out for

- Consumers can invite teammates. Invitations cannot grant permissions the inviter lacks, unless the inviter's role has **Change User Permissions**.
- Privacy settings such as IP and text capture are Admin-only, which is another reason to keep the Admin list short.

To give or change a role, see [add a user](doc:heap/admin/add-users).
