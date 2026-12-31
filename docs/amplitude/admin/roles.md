---
title: "Roles and permissions"
summary: "Amplitude has four default roles, Viewer, Member, Manager and Admin, set for the whole organization or per project on Growth and Enterprise. Invited users start as Viewer."
status: proven
checked: 2026-12-22
sources:
  - url: https://amplitude.com/docs/admin/account-management/user-roles-permissions
    quotes:
      - "When you invite new users to an organization, Amplitude assigns the viewer role by default."
      - "Can't save discoverable content such as charts, dashboards, notebooks, cohorts, or saved segments"
      - "Can't create shareable links"
      - "View project API keys (read-only)"
      - "Create custom events"
      - "Label events with Visual Labeling"
      - "Can't edit project settings"
      - "Add and remove users from the organization"
      - "Transfer ownership of content they don't own"
      - "Add and edit data sources and data destinations"
      - "Only existing administrators can grant or revoke the Admin role."
      - "Change sampling settings"
      - "Can't change their own role within the organization"
      - "each organization must have at least one admin"
      - "Enterprise and Growth customers can enable project-level permissions"
      - "With the default configuration, a user in an organization has the same level of access to all projects within that organization."
      - "Amplitude Experiment has its own set of permissions that work alongside the general organization roles."
  - url: https://amplitude.com/docs/admin/billing-use/plans-and-billing
    quotes:
      - "Completing a purchase requires the org Admin role. Managers can view the page but can't pay."
  - url: https://amplitude.com/docs/admin/account-management/manage-users
    quotes:
      - "Reach out to your Customer Success Manager to enable project-level permissions, as this isn't enabled by default."
      - "Users without access to a project can't view content that belongs in that project."
  - url: https://amplitude.com/docs/admin/account-management/manage-permission-groups
    quotes:
      - "Advanced Group Permissions is available on the Enterprise plan."
      - "Amplitude applies the highest permission level they have"
  - url: https://amplitude.com/docs/admin/account-management/role-based-access-controls-rbac
    quotes:
      - "RBAC role customization requires an Enterprise plan."
      - "The Administrator (Admin) role is the only default role that doesn't support permission updates."
      - "When this occurs, Amplitude grants the user the union of all assigned role permissions for that project."
order: 3
---

Amplitude has four default roles: Viewer, Member, Manager and Admin. Each includes everything in the one above it in this table.[^1]

| Role | Adds | Give it to |
|---|---|---|
| **Viewer** | Charts, dashboards and cohorts that others cannot discover. Can see the API key. Cannot make shareable links | Contractors, occasional readers |
| **Member** | Content everyone can find, custom events, visual labeling | Most analysts and product managers |
| **Manager** | Adding and removing users, changing roles, creating projects, project settings, keys, sources and destinations, moving other people's content | Whoever runs tracking and access |
| **Admin** | Naming other Admins, team spaces, permission groups, sampling | Two or three owners |

Only an Admin can buy a plan.[^2]

Invited users start as Viewer. Nobody can change their own role, and an organization must always have one Admin.[^1] Have two, so that one leaving does not lock you out of billing.

Treat Manager as an administrative role. It can add people, remove them and create secret keys.

## One role everywhere, or one per project

A role covers every project unless you turn on project-level permissions, which Growth and Enterprise offer.[^1] They are off by default, and your Customer Success Manager turns them on. Someone without access to a project then cannot see its content.[^3]

On Free and Plus, everyone you invite can therefore see every project.[^1] Put data they should not see in a separate organization.

## Enterprise only

**Permission groups** give a set of people the same project roles. Someone in two groups gets the higher role.[^4]

**Custom roles** let you choose individual permissions, for example an analyst who cannot touch the tracking plan. You can also adjust the default roles, except Admin.[^5]

Experiment has its own rights for flags and experiments under each role.[^1]

To give someone a role, see [add a user](doc:amplitude/admin/add-users).
