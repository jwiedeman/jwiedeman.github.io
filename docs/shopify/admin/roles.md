---
title: Roles and permissions
summary: Who can do what in the Shopify admin, how roles work, and what to give each kind of user.
status: reviewed
checked: 2026-12-16
sources:
  - https://help.shopify.com/en/manual/your-account/users
  - https://help.shopify.com/en/manual/your-account/users/users-plan-requirements
  - https://help.shopify.com/en/manual/your-account/users/invite-users
  - https://help.shopify.com/en/manual/your-account/users/security/collaborator-accounts
  - https://help.shopify.com/en/manual/promoting-marketing/pixels/app-pixels
order: 2
---

Access in Shopify comes from **roles**. A role is a named set of permissions, and a user can have several. Older guides describe ticking permissions on each person, or a choice between "full" and "limited". That has been replaced.

## Kinds of user

| User | How many | Can do |
|---|---|---|
| Store owner | 1 | Everything, including billing and banking. This cannot be limited |
| Administrator (a role) | Within the plan's limit | Manages users and roles, and has broad access |
| User with other roles | Within the plan's limit | Only what the roles allow |
| [Collaborator](doc:shopify/admin/collaborators) | Unlimited | What you approve. For agencies and freelancers with a Shopify Partner account |
| POS-only staff | Unlimited, at POS Pro locations | Sells in person. No admin access |

| Plan | Users besides the owner |
|---|---|
| Basic | [[fact:shopify#users_basic]] |
| Grow | [[fact:shopify#users_grow]] |
| Advanced | [[fact:shopify#users_advanced]] |
| Plus | [[fact:shopify#users_plus]] |

You cannot buy extra users one at a time. To get more, move up a plan.

On Basic, do not share the owner's login. It opens payouts and bank details, and nobody can tell afterwards who did what.

## Who can manage users

On a single store below Plus, only the owner and users with the **Administrator** role. On Plus and in organizations, also the organization owner and users with the Organization administrator or Store user administrator role.

## What to give people

Start from the job and add a permission when something is missing. Names in the admin change, so this lists areas.

| Job | Needs | Leave out |
|---|---|---|
| Customer support | Orders, customers, view products | Settings, themes, finance |
| Products and stock | Products, inventory | Customers, settings |
| Marketing | Discounts, marketing, analytics, content | Orders, finance |
| Analytics or tracking | Apps and channels, customer events, analytics. Themes only if scripts are in the theme | Customers, finance |
| Developer | Themes, apps | Customers, finance |
| Accountant | Orders, finance, reports | Themes, products |

Managing app pixels needs the **Manage and install apps and channels** permission.

Two areas are more powerful than they look. **Theme code** lets someone put any script on the storefront, including one that collects what customers type. **Installing apps** can hand customer data to another company.
