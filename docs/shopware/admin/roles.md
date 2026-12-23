---
title: Roles and permissions
summary: How to build a role in Shopware 6, what the permission columns include, which extra permissions to keep back, and how to fix a missing privilege.
status: proven
checked: 2026-12-22
sources:
  - url: https://docs.shopware.com/en/shopware-6-en/settings/system/user
    quotes:
      - 'if you give the permission E_dit_, the user automatically gets the permission V_iew_. If you assign the permission Create , the user automatically receives the permission Edit and View .'
      - 'For the permission Delete , only the permission View is granted automatically.'
      - 'Users who are given this right can upload extensions via a zip file'
      - 'he can install, uninstall, activate and deactivate apps and themes'
      - 'Only if a user has this right, they can make changes in their own profile'
      - 'Users with this right can access all settings under Settings > System > Caches & Indexes'
      - 'With this right, users can import and export data under Settings > Shop > Import/Export'
      - 'In this case, the error message usually shows which authorisations are still missing in detail. These can then be set subsequently using the detailed privileges.'
      - 'For example, if extensions are used in the system that add new records but have not assigned privileges for them, they can be configured here.'
      - 'you can assign any number of previously created roles to the user here'
  - url: https://github.com/shopware/shopware/blob/v6.7.17.1/src/Administration/Resources/app/administration/src/module/sw-users-permissions/snippet/en.json
    quotes:
      - '"labelCreateNewRole": "Create role"'
      - '"detailed": "Detailed privileges"'
      - '"title": "Additional permissions"'
  - url: https://github.com/shopware/shopware/blob/v6.7.17.1/src/Administration/Resources/app/administration/src/module/sw-users-permissions/acl/index.js
    quotes:
      - "editor: { privileges: [ 'user:update', 'acl_role:update',"
      - "privileges: ['user:create', 'acl_role:create'],"
  - url: https://github.com/shopware/shopware/blob/v6.7.17.1/src/Core/Framework/Routing/ApiRequestContextResolver.php
    quotes:
      - '$user = $this->fetchUserState($userId);'
      - '$list = array_merge($list, $privileges);'
  - url: https://github.com/shopware/shopware/blob/v6.7.17.1/RELEASE_INFO-6.7.md
    quotes:
      - 'Integrations with custom ACL roles must add the corresponding privilege.'
      - 'now enforce ACL privileges. Requests with tokens lacking the privilege receive a `403` with `FRAMEWORK__MISSING_PRIVILEGE_ERROR`'
  - url: https://github.com/shopware/shopware/blob/v6.7.17.1/src/Administration/Resources/app/administration/src/module/sw-sales-channel/acl/index.js
    quotes:
      - "'order:read',"
      - "Shopware.Service('privileges').getPrivileges('payment.viewer'),"
order: 3
---

You build roles yourself under **Settings > System > Users & permissions**, with **Create role**,[^2] and then assign them to users.[^1] Names such as "Editor" or "Order manager" exist only if you create them.

## The permission grid

Each area of the admin has a row, with columns that build on each other:[^1]

| You tick | The role also gets |
|---|---|
| View | Nothing more |
| Edit | View |
| Create | Edit and View |
| Delete | View only |

Delete does not include Edit, so tick both for someone who maintains products.

A row can include reading rights in other areas, because its screens need them. Viewing sales channels, for example, includes reading orders and payment methods.[^6]

If a user has several roles, the rights add up.[^4] No role can take away what another one gives. Small roles such as "Products" and "Orders" combine better than one per job title.

## Additional permissions

A card below the grid holds rights that do not fit the columns. These deserve thought:[^1]

- **Update own profile.** Without it, users cannot change their own profile, including the password. Give it to everyone.
- **Clear cache.** Opens everything under **Settings > System > Caches & indexes**. Clearing all caches slows the shop until they fill again, so not everyone needs it.
- **Import/export.** Allows taking data out of the shop in bulk.
- **Upload extensions** and **Maintain extensions.** An uploaded plugin runs its own code in the shop, so treat this as administrator access.

## Who may manage users

**Edit** on Users & permissions includes changing roles, and **Create** includes creating users and roles.[^3] Someone with those rights could widen a role that they hold. Give them only to people you would trust as administrators.

## Fix "missing permission" errors

The error message usually names the missing right, such as `product:read`. Open the role, go to the **Detailed privileges** tab and tick it there.[^1][^2] This tab is meant for exceptions, mainly extensions that add data without registering rights for it.[^1] If the missing right belongs to a normal area, use the grid instead.

**After an update,** check the roles of your integrations. Several 6.7 releases began to demand rights on API routes that had only needed a login. Affected calls fail with status 403 and `FRAMEWORK__MISSING_PRIVILEGE_ERROR`.[^5] The release notes list the right that each route needs.

Rights are read again on every request,[^4] so a change to a role works immediately on the server. Reload the admin to update the menus.
