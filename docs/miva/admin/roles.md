---
title: Roles and permissions
summary: Administrators can do everything, managers run one store, and everyone else gets what their groups allow. API tokens use the same groups.
status: proven
checked: 2026-12-22
sources:
  - url: https://docs.miva.com/mm5/merchant.mvc?Screen=PROD&Product_Code=users
    quotes:
      - 'Administrators have access to all admin features in all of your stores.'
      - 'Managers have access to all admin features in the store where they are the manager.'
      - 'Store Settings > Store Details Tab > Identification Section'
      - 'can only access the parts of the admin interface that their Group permits'
  - url: https://docs.miva.com/mm5/merchant.mvc?Screen=PROD&Product_Code=user-groups
    quotes:
      - 'There are now 6 default User Groups with the correct permissions already pre-set.'
      - 'You can customize the permissions or create new User Groups'
      - 'Accounting & Reporting - View existing orders, manage affiliate transactions and run reports'
      - 'manage customer accounts (including stored payment cards)'
      - 'Marketing - Create and modify discounts, coupons and gift certificates'
      - 'Order Processing & Fulfillment - View and modify existing orders'
      - 'Product Management - Manage products and categories'
      - 'User Interface - Manage the visual design of the interface presented to shoppers, including ReadyThemes'
      - 'Users without 2 Factor enabled will have the administrator setting disabled'
      - 'you will need to disable forced 2 factor for those users'
  - url: https://docs.miva.com/developer/developer-resources/json-api/getting-started/create-api-token/
    quotes:
      - 'A new token can''t run any functions until you give it some.'
      - 'The token gets every function the group allows. These are the same groups you assign to admin users.'
      - 'Add individual functions by name'
      - 'Each token accepts requests only from the addresses you list.'
  - url: https://docs.miva.com/developer/developer-resources/mmt-command-line/getting-started/credentials/
    quotes:
      - 'assign the User Interface group, which covers everything MMT does'
      - 'A token with only the list and load functions can check out and pull but not push or manage branches.'
order: 3
---

Miva has three kinds of admin user.[^1]

| Kind | Reach |
|---|---|
| Administrator | Every feature in every store |
| Manager | Every feature in the one store they manage. Set in **Store Settings → Store Details**, under Identification |
| Everyone else | Only what their groups allow |

An administrator account needs two-factor authentication. Without it the administrator setting is disabled.[^2]

## The default groups

Miva supplies six groups with permissions already set. You can change them or make your own, so check what a group allows in your store before you rely on its name.[^2]

| Group | Meant for |
|---|---|
| Accounting & Reporting | Viewing existing orders, managing affiliate transactions, running reports |
| Customer Service & Sales | Creating and changing orders, and customer accounts, including stored payment cards |
| Marketing | Discounts, coupons and gift certificates |
| Order Processing & Fulfillment | Viewing and changing existing orders |
| Product Management | Products and categories |
| User Interface | The design of the store, including themes |

This list comes from Miva's guide to version 9.10. Later versions may add groups.

## Who can add tracking code

Scripts are part of the store's design area, so look to **User Interface**, not **Marketing**. The Marketing group is for discounts, coupons and gift certificates.[^2]

Treat User Interface as a sensitive group. A person who can change the design can place code on the checkout pages. An outside agency can often work in [Google Tag Manager](doc:miva/with/google-tag-manager) instead and never need a Miva account, though the same caution applies to who can publish the container.

## Integrations

Give each integration its own API token. A token starts with no permissions, and you add them in two ways: a whole group, using the same groups as for people, or single functions by name.[^3] Single functions are the tighter choice. A token also accepts requests only from the addresses you list.[^3]

For example, Miva's template tool, MMT, can work with the User Interface group. If it only needs to download templates, a token with just the list and load functions is enough.[^4]

An older integration may sign in as an administrator user instead. That clashes with the two-factor rule, and Miva's advice is to ask support for an exception.[^2] Move it to a token if the integration supports one.
