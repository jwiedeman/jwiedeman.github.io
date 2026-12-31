---
title: Roles and permissions
summary: "Heap has five default roles: Read-Only, Consumer, Analyst, Architect and Admin. Start with the smallest that fits, and use teams to group people by the projects they need."
status: proven
checked: 2026-12-30
sources:
  - url: https://help.heap.io/hc/en-us/articles/37271998011665-Teammates-Permissions
    quotes:
      - "five default roles"
      - "Can run charts, export CSV results, and add or remove themselves from emails"
      - "each with increasing restrictions on the actions they can take"
      - "Has all the permissions of a Consumer"
      - "Has all the permissions of an Analyst"
      - "Admins can also create custom roles"
      - "Click on the role you just created to pull up the role details."
      - "Can manage charts and dashboards, personal definitions, and invite new teammates"
      - "create events, categories, segments, and update property notes"
      - "manage verified events, snapshots, connect new warehouses and sources, and edit change history"
      - "manage projects, billing information, SSO settings, the home dashboard, and delete teammates"
      - "navigate to Account > Manage > Roles"
      - "click the + Add Role button"
      - "set a name, description, and default permission set"
      - "click the checkmark and X icons"
      - "click the Save button at the top"
      - "can't delete a role that is currently assigned to one or more team members"
  - url: https://help.heap.io/hc/en-us/articles/37271982769425-Teams-Overview
    quotes:
      - "groups of users"
      - "have access to the same set of projects"
order: 3
---

Heap has five default roles: Read-Only, Consumer, Analyst, Architect and Admin. Each adds rights to the one before.[^1]

Start with the smallest role that covers the person's daily work. Check the invitation permission in particular. Heap includes it in Consumer.[^1]

## Default roles

These are examples of what each role adds.[^1]

| Role | Example tasks |
|---|---|
| Read-Only | Run charts, export CSV files and change personal email subscriptions |
| Consumer | Manage dashboards, maintain personal definitions and invite teammates |
| Analyst | Create events and segments, organize categories and edit property notes |
| Architect | Manage verified events and snapshots, connect warehouses and data sources |
| Admin | Manage projects, billing and single sign-on, or delete teammates |

## Custom roles

Check the [plan comparison](doc:heap/admin/plans) for custom permissions. Where they are available, an Admin creates a role from an existing permission set.[^1]

1. Open **Account → Manage → Roles** and select **+ Add Role**.
2. Enter a name and description. Choose a starting permission set and click **Add**.
3. Open the new role from the list. Use the checkmark and **X** to adjust permissions, then click **Save**.

Heap blocks deletion of a role while anyone still holds it.[^1] [Reassign those teammates](doc:heap/admin/add-users#change-a-role) first.

## Projects and teams

A team groups people with access to the same projects.[^2] If a colleague has the right permissions but cannot find a project, [check their team membership](doc:heap/admin/add-users#give-access-to-projects) before granting a broader role.
