---
title: Roles and account structure
summary: Hotjar grants access to every site in an organization. The Account Owner can delegate billing without transferring ownership.
status: proven
checked: 2026-12-29
sources:
  - url: https://help.hotjar.com/hc/en-us/articles/36820004959889-Team-Member-Permissions
    quotes:
      - "Read Only Can view collected Hotjar data"
      - "View data across Hotjar tools"
      - "Add team members"
      - "Share and Export data"
      - "Read Only permissions, plus"
      - "Create and edit a survey"
      - "Edit and save your Dashboard"
      - "Read & Write permissions, plus"
      - "Modify session capture settings"
      - "Modify team member permissions"
      - "Enable or disable integrations"
      - "Each Hotjar Account has one Account Owner role which automatically includes all Admin permission levels"
      - "The Account Owner can Delegate Billing Permissions"
      - "There is no additional cost involved for adding team members or changing their permission levels"
      - "a different permission level across several Organizations"
  - url: https://help.hotjar.com/hc/en-us/articles/36820034051601-What-are-Accounts-Organizations-and-Sites
    quotes:
      - "Every Hotjar account is made up of at least one Organization"
      - "An Organization represents a legal entity that owns one or more Sites."
      - "Team members cannot be added on a per Site basis."
      - "access to all the Sites it holds"
      - "unique Hotjar Tracking Code for each Site"
      - "Only the Account Owner is able to add Organizations or delete Organizations"
  - url: https://help.hotjar.com/hc/en-us/articles/36819972987153-How-to-Add-or-Remove-Team-Members
    quotes:
      - "You must have Admin or Account Owner permissions to perform these steps."
order: 1
---

Check the sites in the organization before you [invite a teammate](doc:hotjar/admin/add-users). An invitation covers every site in that organization. Hotjar does not offer per-site membership.[^2]

An account contains at least one organization. Each organization represents a legal entity and holds sites, each with a separate tracking code.[^2] A person can have a different level in each organization. Adding people and changing levels carry no extra charge.[^1]

## What each level allows

Each level includes the preceding permissions. These examples come from Hotjar's permissions table.[^1]

| Level | Example tasks |
|---|---|
| Read Only | View, share and export collected data |
| Read & Write | Create and edit surveys and save dashboard changes |
| Admin | Manage team permissions, session capture and integrations |

**Can a Read Only user invite people?** Hotjar's permissions table lists adding teammates under Read Only,[^1] but its invitation instructions require Admin or Account Owner permissions.[^3] Have an Admin or the owner send the invitation. If you need to restrict invitations, check the controls available to an actual Read Only member before relying on that label.

## Ownership and billing

Each account has one Account Owner with Admin permissions.[^1] Only the owner can add or delete organizations.[^2] The owner can delegate billing to another team member,[^1] so a finance contact does not need to take ownership.
