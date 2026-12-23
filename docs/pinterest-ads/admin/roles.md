---
title: Roles
summary: Business Manager has four roles (account owner, manager, employee, partner) and seven ad account permissions, and this page shows what each permission allows.
status: proven
checked: 2026-12-22
sources:
  - url: https://help.pinterest.com/en/business/article/business-manager-access-roles-and-permissions
    quotes:
      - 'Has sole control over authentication of the business account.'
      - 'Managers have full control over roles and permissions.'
      - 'They can’t see details about other employees, external partners, and ad accounts.'
      - 'doing so will inhibit their ability to share or get access to ad accounts'
      - 'There are 7 ad account permission levels'
      - 'This chart details the business functions that are available at each level.'
      - 'Create and edit conversion tags ✔ ✔ ✔ View audiences'
      - 'Permissions are not customizable.'
      - 'create, edit, and delete product groups & data sources in the catalog'
      - 'can create ads using product groups in the catalog, and view the catalog details'
  - url: https://help.pinterest.com/en/business/article/create-and-manage-accounts
    quotes:
      - 'You are required to add at least one Organization Manager to your account, who will act as an administrator across all child accounts.'
  - url: https://raw.githubusercontent.com/pinterest/api-description/main/v5/openapi.yaml
    quotes:
      - 'Admin, Analyst, Audience, Campaign. (Note that the token can be used across multiple ad accounts under an user ID.)'
order: 1
---

Access has two layers in **Business Manager** ([[fact:pinterest-ads#business_manager_path]]): a role in the business, and permissions on each ad account.

## Roles

| Role | Can do[^1] |
|---|---|
| **Account owner** | Sole control of the business account's login. Full control of Business Manager and organic content |
| **Manager** | Full control of roles and permissions. Apart from the owner, only managers add and remove people and grant ad account access |
| **Employee** | Works on the ad accounts they are given. Cannot see details of other employees, partners or ad accounts |
| **Partner** | An outside business, such as an agency, with its own business account. Added as an employee instead, it has trouble sharing or receiving ad accounts |

Companies that group several businesses under one parent also have **Organization Managers**, who administer every child account. At least one is required.[^2]

## Ad account permissions

Each person or partner can hold one or more of seven permissions on an ad account:[^1]

| Action | Admin | Analyst | Audience | Finance (edit) | Finance (read) | Campaign | Catalogs |
|---|---|---|---|---|---|---|---|
| Create and edit campaigns, ad groups, ads | Yes | | | | | Yes | |
| View billing and business settings | Yes | | | Yes | Yes | Yes | |
| Edit billing and business settings | Yes | | | Yes | | | |
| Edit order lines for invoice clients | Yes | | | Yes | | | |
| View invoices | Yes | | | Yes | Yes | | |
| View reporting and analytics | Yes | Yes | | Yes | Yes | Yes | |
| Edit reports, create custom reports | Yes | Yes | | Yes | | Yes | |
| View conversion tags | Yes | Yes | Yes | | | Yes | |
| Create and edit conversion tags | Yes | Yes | | | | Yes | |
| Upload conversion files | Yes | Yes | | | | Yes | |
| View audiences | Yes | Yes | Yes | | | Yes | |
| Create and edit audiences | Yes | | Yes | | | | |
| Edit data sources and product groups | Yes | | | | | Yes | Yes |
| Create protected boards | Yes | | | | | Yes | |
| View protected boards | Yes | Yes | | | | Yes | |

Three results are easy to miss:

- **Analyst is not read-only.** It can create and edit conversion tags and upload conversion files.
- **Campaign can see billing** but cannot build audiences.
- **Audience cannot see reports.** Add Analyst for that.

A Conversions API token works only if its user owns the ad account or has Admin, Analyst, Audience or Campaign on it.[^3]

## Profile and catalog permissions

**Publisher** on a profile lets someone create, edit and delete Pins and boards without the account login. It is all or nothing.[^1]

**Catalog admin** manages product groups and data sources and can create ads from them. **Catalog ad creator** can only view the catalog and create ads from it.[^1]
