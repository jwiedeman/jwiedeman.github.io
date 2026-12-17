---
title: Roles
summary: Each person has one organization role (Owner, Admin, Billing Admin or Member) and a role in each project (Owner, Admin, Analyst or Consumer); give Analyst or Consumer by default.
status: reviewed
checked: 2026-12-16
sources:
  - https://docs.mixpanel.com/docs/orgs-and-projects/roles-and-permissions
  - https://docs.mixpanel.com/docs/data-governance/data-views-and-classification
order: 3
---

Access has two layers. The organization role decides who manages users, billing and projects. The project role decides what someone can do with the data in that project. A person must be in the organization before they can join a project.

## Organization roles

| Role | Can do | Give it to |
|---|---|---|
| **Owner** | Everything, including billing, deleting projects and deleting the organization | Two people, so access survives someone leaving |
| **Admin** | Create projects, manage users, teams, roles, SSO and 2FA; not billing or deletion | People who run access day to day |
| **Billing Admin** | Plans, invoices and payment only | Finance |
| **Member** | Nothing at organization level | Everyone else |

The Free plan has only Owner and Billing Admin at organization level.

## Project roles

| Role | Can do | Give it to |
|---|---|---|
| **Owner** | Everything in the project, including reset, delete and transfer | Project leads |
| **Admin** | Settings, time zone, access keys, invite users, Lexicon edits, user profile edits | Whoever maintains tracking |
| **Analyst** | Build and share reports, boards, cohorts and alerts; export and download | Most regular users |
| **Consumer** | View and build reports and boards, but not export, download or create alerts; saved custom events and properties only for themselves | Readers |

Admins and Owners can see the project token and API secret, and can edit or delete user profiles. Keep that list short.

## Things to know

- You can only give a role at or below your own. Only an Owner can make someone an Owner.
- **Teams** give a group of people the same role on several projects. People added through a team can only be removed by an organization Owner or Admin.
- **All Users in the Organization** can be given a default role on a project, which also applies to people who join later.
- **Data views** and data classification (Enterprise) can hide events or sensitive properties from some users.

If every Owner has left, Mixpanel support has to appoint a new one.

To give or change a role, see [add a user](doc:mixpanel/admin/add-users).
