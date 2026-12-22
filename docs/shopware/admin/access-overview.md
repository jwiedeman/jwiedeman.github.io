---
title: How access works
summary: Staff access in Shopware 6 is either full administrator or a set of roles, and connected systems get their own keys instead of a user account.
status: proven
checked: 2026-12-22
sources:
  - url: https://docs.shopware.com/en/shopware-6-en/settings/system/user
    quotes:
      - 'Settings > System > Users & Permissions'
      - 'Users with administrator have all available permissions. No role can be assigned to them.'
      - 'you can assign any number of previously created roles to the user here'
  - url: https://docs.shopware.com/en/shopware-6-en/settings/system/userSaaS
    quotes:
      - 'open the screen for inviting a Shopware account to your administration'
      - 'as these are Shopware account users'
  - url: https://github.com/shopware/shopware/blob/v6.7.17.1/src/Core/Framework/Routing/ApiRequestContextResolver.php
    quotes:
      - 'SELECT `user`.`active`, `user`.`admin`, `role`.`privileges`'
      - '$list = array_merge($list, $privileges);'
      - '$source->setPermissions($this->fetchIntegrationPermissions($integrationId));'
      - '$source->setIsAdmin($this->isAdminIntegration($integrationId));'
  - url: https://github.com/shopware/shopware/blob/v6.7.17.1/src/Administration/Resources/app/administration/src/module/sw-integration/snippet/en.json
    quotes:
      - '"mainMenuItemIndex": "Integrations"'
      - 'After saving the integration, the key will no longer be visible, due to safety concerns.'
      - 'enabling you to track changes, introduced by external applications, separately.'
  - url: https://github.com/shopware/shopware/blob/v6.7.17.1/src/Administration/Resources/app/administration/src/module/sw-integration/index.js
    quotes:
      - "group: 'system', to: 'sw.integration.index',"
  - url: https://github.com/shopware/shopware/blob/v6.7.17.1/src/Core/System/User/UserDefinition.php
    quotes:
      - "(new OneToManyAssociationField('accessKeys', UserAccessKeyDefinition::class, 'user_id', 'id'))->addFlags(new CascadeDelete())"
  - url: https://github.com/shopware/shopware/blob/v6.7.17.1/src/Administration/Resources/app/administration/src/module/sw-sales-channel/acl/index.js
    quotes:
      - "'sales_channel_analytics:update',"
      - "dependencies: ['sales_channel.viewer'],"
      - "'sales_channel:update',"
  - url: https://github.com/shopware/docs/blob/main/guides/plugins/plugins/administration/permissions-error-handling/add-acl-rules.md
    quotes:
      - 'It is important to note that these combinations are not API permissions. They are only intended to enable, disable, deactivate or hide certain elements in the Administration.'
order: 1
---

Everything is under **Settings > System > Users & permissions**. A person is one of two things:[^1]

- **Administrator:** can do everything. Administrators cannot have roles.
- **User with roles:** can do what the assigned roles allow. A user can have several roles, and their rights add up.[^1][^3]

## Cloud and self-hosted shops differ

On your own server, you [create users](doc:shopware/admin/add-users) with a user name and password. On Shopware's cloud, you invite people by email, and they sign in with a Shopware Account. Their name and email are changed in that account, not in the shop.[^2]

## Give systems their own keys

An ERP, a feed tool or a script should not use a person's login. Create an entry under **Settings > System > Integrations** instead.[^4][^5] It has its own access key and, like a user, is either an administrator or limited by roles.[^3] Its changes can be told apart from those of staff.[^4]

The secret is shown only until you save,[^4] so copy it first.

A user can also have personal access keys. They are deleted together with the user,[^6] which breaks any system that relied on them. That is the main reason to prefer an integration.

## What roles cannot do

A right names a type of data and an action, such as `sales_channel:update`.[^7] It does not name a particular shop. If you run several brands in one installation, a person who may edit one sales channel may edit them all. Separate teams that must not see each other's data need separate installations or an extension.

Analytics has no right of its own. Changing the Google tracking ID comes with **Edit** on sales channels, together with domains, payment methods and shipping methods.[^7] A marketer who only needs reports should get access in the analytics tool and none here.

Extensions can add rights for their own screens. The admin labels only control what is shown there, while the data is protected by the underlying rights.[^8] Test a new role with a real account before relying on it.
