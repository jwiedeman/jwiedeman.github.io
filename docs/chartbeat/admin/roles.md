---
title: Roles and site permissions
summary: Owners and Admins see every site. Members get selected sites and tools. IAM Admin lets a new user set up single sign-on.
status: proven
checked: 2026-12-30
sources:
  - url: https://help.chartbeat.com/hc/en-us/articles/360018183333-Roles-and-permissions-in-Chartbeat
    quotes:
      - "They have the highest level of permissions"
      - "invite new users to their organization"
      - "Delete a member's account"
      - "Owners are the only users who can manage their organization’s existing site settings"
      - "change dashboard timezones"
      - "Like owners, admins have access to all tools included in their plan, and data for all of their organization’s sites"
      - "manage member permissions, and promote/demote other admins"
      - "Members get access to sites and tools granted to them"
      - "This is the default role for all users"
      - "only* have access to our SSO setup Authentication page"
      - "grant IAM Admin role access to existing Member users"
  - url: https://help.chartbeat.com/hc/en-us/articles/360018670993-Manage-permissions-for-a-user
    quotes:
      - "By default, users get access to all of Chartbeat’s Real-Time monitoring tools"
      - "Real-Time Dashboard, Big Board, Mobile App and alerts"
      - "access to Real-Time monitoring tools for each site in that View"
      - "remove the permission to the View first"
  - url: https://help.chartbeat.com/hc/en-us/articles/360036657754-Create-and-manage-API-keys
    quotes:
      - "All Chartbeat users are able to create their own personal API keys"
      - "Settings > API Keys"
      - "Select the appropriate APIs and Domains"
      - "any site that your user account has access to"
order: 2
---

Choose a role based on the scope of the work. Chartbeat separates administration of the organization, access to editorial tools and setup of single sign-on.[^1]

| Role | Scope |
|---|---|
| Owner | Everything an Admin can do. Only the Owner can also change existing site settings such as dashboard time zones. |
| Admin | Every site and plan tool, plus inviting, deactivating and deleting users, managing Member permissions, and promoting or demoting other Admins. |
| Member | Selected sites and tools. This is the default. |
| IAM Admin | A new user with this role gets only the authentication setup page. An existing Member can also receive this permission. |

## Member permissions

Each enabled site includes the Real-Time Dashboard, Big Board, mobile app and alerts by default.[^2] [Adjust the tools per site](doc:chartbeat/admin/add-users#change-access) before giving someone a broader role.

A Multi-Site View grants real-time access to every site it contains. To revoke one site, remove access to the view first, then adjust the individual site permissions.[^2]

## API keys

All users can create personal keys under **Settings → API Keys** and select the APIs and domains the key can reach. The **any site** option covers sites available to the user.[^3] Choose individual domains for an integration that only needs one publication.
