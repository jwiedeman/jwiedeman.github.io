---
title: Roles and permissions
summary: "Build a role from a tree of admin features. Leave Permissions unticked, tick Two Factor Auth, and remember that access to a page is access to change it."
status: proven
checked: 2026-12-22
sources:
  - url: https://experienceleague.adobe.com/en/docs/commerce-admin/systems/user-accounts/permissions-user-roles
    quotes:
      - 'On the Admin sidebar, go to System > Permissions > User Roles.'
      - 'In the upper-right corner, click Add New Role.'
      - 'Under Role Information, enter a descriptive Role Name.'
      - 'Set Role Scopes to one of the following:'
      - 'Under Roles Resources, set Resource Access to Custom.'
      - 'be sure to disable access to the Permissions tool if you are limiting access for a given role. Otherwise, users are able to modify their own permissions.'
      - 'make sure that you enable the Resource Permissions > Two Factor Auth for this role.'
      - 'By selecting the top-most permission for each feature, you assign all permissions available for the user.'
      - 'The Role Users option appears only after a new role is saved.'
      - 'Users with a Custom role scope are not able to create websites and categories, assign products to categories, or edit products at All Store Views scope'
      - 'choose both the Sales/Tax and System/Tax resources'
      - 'An Admin user must have Sales / Archive permissions for their role scope to see the Invoices, Credit Memos, and Shipments order tabs.'
      - 'The list of available permissions may include additional options for bundled and installed extensions.'
  - url: https://developer.adobe.com/commerce/php/module-reference/module-webapi-rest-gws
    quotes:
      - 'This module is a part of the restricted admin user permissions functionality in Adobe Commerce.'
  - url: https://github.com/magento/magento2/blob/2.4.9/app/code/Magento/User/view/adminhtml/templates/role/edit.phtml
    quotes:
      - "__('Resource Access')"
      - "__('Roles Resources')"
  - url: https://github.com/magento/magento2/blob/2.4.9/app/code/Magento/Authorization/Model/Acl/Loader/Rule.php
    quotes:
      - 'Add the resources that are not present in the rules at all,'
      - 'assuming that they must be denied for all roles by default'
  - url: https://github.com/magento/magento2/blob/2.4.9/app/code/Magento/Config/etc/acl.xml
    quotes:
      - '<resource id="Magento_Config::config_design" title="Design Section"'
  - url: https://github.com/magento/magento2/blob/2.4.9/app/code/Magento/Theme/etc/adminhtml/menu.xml
    quotes:
      - 'action="theme/design_config" resource="Magento_Config::config_design"'
  - url: https://github.com/magento/magento2/blob/2.4.9/app/code/Magento/GoogleGtag/etc/acl.xml
    quotes:
      - '<resource id="Magento_GoogleAnalytics::google" title="Google API"'
  - url: https://github.com/magento/magento2/blob/2.4.9/app/code/Magento/Backend/etc/acl.xml
    quotes:
      - '<resource id="Magento_Backend::cache" title="Cache Management"'
order: 3
---

Magento has one built-in role that can do everything. Every narrower role is one you build by ticking features in a tree.

## Create a role

These steps follow Adobe's guide.[^1]

1. Go to **System > Permissions > User Roles** and click **Add New Role**.
2. Enter a **Role Name** and your own password.
3. Open the resources step and set **Resource Access** to **Custom**.
4. Tick what the role needs. Ticking a parent gives everything under it.
5. Leave **System > Permissions** unticked, or people can raise their own access.
6. Tick **Two Factor Auth**, or a new user cannot finish setting up their sign-in.
7. Click **Save Role**. Then open the role again to pick its members under **Role Users**, which only appears after the first save.

## Limits of the tree

- **There is no read-only switch.** In Adobe's list, resources are named after features, such as Orders or Products, not after viewing and editing.[^1] Some have separate boxes for single actions. Test a role with a spare account before you promise anyone view-only access.
- **New extensions are hidden from custom roles.** Their permissions join the tree,[^1] but anything a role has not been given is denied.[^4] If a feature shows up for administrators only, edit the role.
- **Some jobs need two boxes.** Tax settings need both Sales/Tax and System/Tax. The invoice, shipment and credit memo tabs of an order need Sales / Archive.[^1]

## Limit a role to one website

Adobe's guide has a **Role Scopes** setting that limits a role to chosen websites and stores. People in such a role cannot create categories, put products in categories or edit products for all store views.[^1]

The guide does not say which edition has it. Adobe's module reference lists restricted admin permissions under Adobe Commerce,[^2] and the resource form in the open-source code has no such field.[^3] If you run Magento Open Source, do not plan on it without checking your own Admin.

## What to give a marketing agency

An agency that installs tags needs few boxes:

| Job | Where the resource sits |
|---|---|
| Paste [scripts in the page head](doc:magento/setup/add-scripts) | **Stores > Settings > Configuration > Design Section**.[^5] It also opens **Content > Design > Configuration**[^6] |
| Set the [built-in Google modules](doc:magento/with/google-analytics) | **Stores > Settings > Configuration > Google API**[^7] |
| Clear the cache afterwards | **System > Tools > Cache Management**[^8] |

The first box is a strong one: whoever has it can run any code in every customer's browser. Give it with an [end date](doc:magento/admin/add-users), and only to people you would trust with that.
