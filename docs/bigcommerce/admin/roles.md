---
title: Roles and permissions
summary: What the Sales Staff, Sales Manager, Store Administrator and Store Owner roles can do, and which permissions let someone add code to the store.
status: proven
checked: 2026-12-22
sources:
  - url: https://support.bigcommerce.com/articles/en_US/Knowledge/User-Permissions
    quotes:
      - 'Enables all Sales Staff permissions.'
      - 'Enables all Sales Staff and Sales Manager permissions.'
      - 'Enables all Sales Staff, Sales Manager, and System Admin permissions.'
      - 'Use this option to create your own combination of permissions.'
      - 'You can also opt to customize one of the other roles.'
      - 'Access Refund from the order actions drop-down'
      - 'Create new pages. This permission gives the user direct access to change the page''s HTML, including the ability to add inline scripts.'
      - 'Edit existing pages. This permission gives the user direct access to change the page''s HTML, including the ability to add inline scripts.'
      - 'Access the built-in blog. This permission gives the user direct access to change the page''s HTML, including the ability to add inline scripts.'
      - 'Export customers and newsletter subscribers'
      - 'Access design menus within the control panel, such as Themes, Logo, Carousel, Web Pages, Transactional Emails, Page Builder, and Footer Scripts.'
      - 'Access and edit web analytics tools in Data Solutions'
      - 'Access the Script Manager to manage third-party functionality'
      - 'This setting allows the store owner to grant individual users access to the High-Risk permissions listed below.'
      - 'We highly recommend that users with high-risk permissions set up Two-Factor Authentication (2FA).'
      - 'Generate store-level API accounts in the control panel.'
      - 'Install apps from the App Marketplace.'
      - 'Edit channel settings and additional storefronts in the Channel Manager.'
      - 'you must log out of the control panel and log back for the changes to take effect'
      - 'indicates that your user account does not have the proper permissions to view an area'
      - 'Any related required permissions are called out, as these must be enabled in order for the user to have the intended access.'
      - 'Create new products. Read Channels is required to assign new products to a category.'
      - 'Create new users'
      - 'Access Payments and manage currency-specific Automatic Promotions'
  - url: https://support.bigcommerce.com/articles/en_US/Knowledge/Store-Owner
    quotes:
      - 'access your BigCommerce billing and account details.'
      - 'change your store''s subscription plan.'
      - 'assign high-risk permissions to other users.'
      - 'purchase themes in the Themes Marketplace.'
      - 'In the User Role drop-down, select Store Owner.'
      - 'Confirm the ownership change by entering a verification code in the pop-up window.'
      - 'This code can be found in an email sent to the current store owner''s email address.'
      - 'We do not recommend assigning store ownership to a third party.'
      - 'To change the store owner user, you must be logged in as the current store owner.'
  - url: https://support.bigcommerce.com/articles/en_US/Knowledge/Data-Solutions
    quotes:
      - 'To access and manage Web analytics per storefront, you must have the View Channels, Edit Channels, and Manage Web Analytics permissions enabled.'
  - url: https://support.bigcommerce.com/articles/en_US/Knowledge/Stencil-Themes
    quotes:
      - 'the Store Design and Design Mode permissions must be enabled in your user account'
      - 'To edit your theme''s files in a Multi-Storefront store, the Edit Channels permission must also be enabled.'
order: 3
---

A role is a preset list of checkboxes. The first four build on each other, so each contains the one before it:[^1]

| Role | Adds |
|---|---|
| Sales Staff | Orders, refunds, customers, coupons, promotions, web pages, banners |
| Sales Manager | Products, categories, inventory, the blog, reports, order and customer exports |
| Store Administrator | Users, payments, shipping, tax, theme design, Script Manager, Data Solutions |
| Store Owner | Everything, including billing |
| Custom | Only what you tick |

You can also start from a role and change single permissions.[^1] That is usually better than handing out the full role.

**Even Sales Staff can put code on the store.** The role includes creating and editing web pages, and BigCommerce warns that both allow inline scripts. The blog permission in Sales Manager does too.[^1] Untick them for people who only handle orders. The role can also issue refunds.[^1]

## Permissions for tracking and design work

| Task | Permission |
|---|---|
| Add or edit tags | Use Script Manager [^1] |
| Connect GA4 or the Meta Pixel | Manage Web Analytics [^1] |
| The same for one storefront of several | Also View Channels and Edit Channels,[^3] and the second is high-risk [^1] |
| Edit theme files | Store Design and Design Mode, plus Edit Channels if the store has several storefronts [^4] |
| Create an API account or install an app | High-risk permissions, see below [^1] |

Some permissions depend on others. Creating a product, for example, needs Manage Products as well, and Read Channels to put the product in a category. The [full list](https://support.bigcommerce.com/articles/en_US/Knowledge/User-Permissions) has a Requires column.[^1] If a permission seems not to work, check that first.

## High-risk permissions

Only the store owner can grant these, person by person: creating, viewing and deleting store-level API accounts, launching, installing and uninstalling apps, and creating, editing and deleting channels.[^1] A Store Administrator without them cannot install an app.

BigCommerce recommends two-factor authentication for anyone who has them.[^1] Ask for an authenticator app, not only the default email code. [The user has to set it up](doc:bigcommerce/admin/access-overview#sign-in-checks).

## The store owner

There is one owner. Only that account can see billing, change the plan, buy marketplace themes and grant high-risk permissions.[^2] BigCommerce advises against giving the role to an agency or developer.[^2] Create a user for them instead.

To move ownership, log in as the current owner, edit the new owner in **[[fact:bigcommerce#users_path]]** and choose **Store Owner** as the role. BigCommerce emails a code to the current owner, who has to enter it.[^2] So do this before the old owner's mailbox is closed.

## When a change does not take effect

- The person was logged in when you saved. They have to log out and back in.[^1]
- "Loading data error" on orders, products or customers means a permission is missing.[^1]
