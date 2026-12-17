---
title: Roles
summary: Amplitude has four roles, Viewer, Member, Manager and Admin, set for the whole organization or per project on Growth and Enterprise. New users get Viewer by default.
status: reviewed
checked: 2026-12-16
sources:
  - https://amplitude.com/docs/admin/account-management/user-roles-permissions
  - https://amplitude.com/docs/admin/account-management/manage-users
  - https://amplitude.com/docs/admin/account-management/role-based-access-controls-rbac
  - https://amplitude.com/docs/admin/account-management/manage-permission-groups
order: 3
---

| Role | Can do | Give it to |
|---|---|---|
| **Viewer** | Build and share their own private charts, dashboards and cohorts; view settings and the API key | Contractors and occasional readers |
| **Member** | Also save content everyone can find, create custom events, label events | Most analysts and product managers |
| **Manager** | Also add and remove users, change roles, create projects, edit project settings, manage API keys, sources and destinations, transfer others' content | Whoever runs tracking and access |
| **Admin** | Everything, including team spaces, sampling, permission groups, other Admins, buying plans | Two or three owners |

Invited users start as Viewer. Every organization must keep at least one Admin, and the only Admin's role cannot be changed.

## Organization or project

By default a role applies to every project. Growth and Enterprise organizations can turn on **project-level permissions** (ask your Customer Success Manager), so someone can be a Manager in one project and a Viewer in another; people without access to a project cannot see its content.

Enterprise adds **permission groups**, which give a set of people the same project roles at once, and custom **role-based access control** for finer feature-level rights.

## Watch out for

- Viewers can still see the project API key. That key only sends data, so this is by design.
- Managers can add and remove users. Treat Manager as an administrative role.
- Experiment has its own Viewer, Member, Manager and Admin permissions for flags and experiments.

To give or change a role, see [add a user](doc:amplitude/admin/add-users).
