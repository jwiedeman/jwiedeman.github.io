---
title: 'Roles and access'
summary: 'Each admin user has one role, built from a tree of features. API integrations and server logins are separate ways in that no role controls.'
status: proven
checked: 2026-12-22
sources:
  - url: https://experienceleague.adobe.com/en/docs/commerce-admin/systems/user-accounts/permissions-users-all
    quotes:
      - 'the user name cannot log in until a role is assigned'
      - 'each Admin user must use their Adobe credentials'
      - 'For a new store, Administrators is the only role available.'
      - 'you should create another user account with full Administrator access'
  - url: https://github.com/magento/magento2/blob/2.4.9/app/code/Magento/User/Model/ResourceModel/User.php
    quotes:
      - '$this->_clearUserRoles($user);'
      - '$this->_createUserRole($user->getRoleId(), $user);'
  - url: https://experienceleague.adobe.com/en/docs/commerce-admin/systems/integrations
    quotes:
      - 'On the Admin sidebar, go to System > Extensions > Integrations.'
      - 'identifies the available API resources that are needed for the integration'
  - url: https://experienceleague.adobe.com/en/docs/commerce-operations/installation-guide/tutorials/admin
    quotes:
      - 'Use this command to create an administrator or to edit an existing administrator.'
  - url: https://experienceleague.adobe.com/en/docs/commerce/cloud-service/user-management
    quotes:
      - 'ensure they have access to the Cloud Service product in the Adobe Admin Console.'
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
  - url: https://github.com/magento/magento2/blob/2.4.9/app/code/Magento/Authorization/Model/Acl/Loader/Rule.php
    quotes:
      - 'Add the resources that are not present in the rules at all,'
      - 'assuming that they must be denied for all roles by default'
  - url: https://developer.adobe.com/commerce/php/module-reference/module-webapi-rest-gws
    quotes:
      - 'This module is a part of the restricted admin user permissions functionality in Adobe Commerce.'
  - url: https://github.com/magento/magento2/blob/2.4.9/app/code/Magento/User/view/adminhtml/templates/role/edit.phtml
    quotes:
      - "__('Resource Access')"
      - "__('Roles Resources')"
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
  - url: https://experienceleague.adobe.com/en/docs/commerce-admin/systems/security/2fa/security-two-factor-authentication
    quotes:
      - 'all users who attempt to sign in to the Admin must complete an authentication process to verify their identity.'
      - 'Stores that have enabled Adobe Identity Management Services (IMS) authentication have native Adobe Commerce and Magento Open Source 2FA disabled.'
  - url: https://github.com/magento/magento2/blob/2.4.9/app/code/Magento/User/etc/config.xml
    quotes:
      - '<lockout_failures>6</lockout_failures>'
      - '<lockout_threshold>30</lockout_threshold>'
      - '<password_lifetime>90</password_lifetime>'
      - '<password_is_forced>1</password_is_forced>'
  - url: https://github.com/magento/magento2/blob/2.4.9/app/code/Magento/Security/etc/config.xml
    quotes:
      - '<session_lifetime>900</session_lifetime>'
      - '<admin_account_sharing>0</admin_account_sharing>'
  - url: https://experienceleague.adobe.com/en/docs/commerce-admin/systems/security/security-admin
    quotes:
      - 'In the left panel under Advanced, choose Admin.'
  - url: https://experienceleague.adobe.com/en/docs/commerce-admin/systems/action-logs/action-log-report
    quotes:
      - 'This is an exclusive feature that is available only in Adobe Commerce and is not available in Magento Open Source.'
      - 'On the Admin sidebar, go to System > Actions Logs > Report.'
      - 'records the IP address and name of the user.'
order: 1
---

Each person gets an admin user, and each user has one role. A user without a role cannot sign in.[^1] Saving a user replaces the old role with the new one, so you cannot stack two.[^2] A new store has one role, Administrators, which can do everything.[^1] Every narrower role, or mix of permissions, is one you build by ticking features in a tree.

## Four ways into a store

| Way in | Where it is controlled |
|---|---|
| Admin user | **System > Permissions**: see [add and remove users](doc:magento/admin/add-users) |
| API integration | **System > Extensions > Integrations**, each with its own list of API resources[^3] |
| Server access | Your host. Anyone who can run `bin/magento` as the file owner can create an administrator[^4] |
| Adobe sign-in | Optional on Adobe Commerce. Once it is on, admin users must sign in with their Adobe credentials[^1] |

When a developer or agency leaves, check all four. Removing the admin user does nothing to an integration or a server login.

Adobe Commerce as a Cloud Service is different: people are added in the Adobe Admin Console.[^5]

## Create a role

These steps follow Adobe's guide.[^6]

1. Go to **System > Permissions > User Roles** and click **Add New Role**.
2. Enter a **Role Name** and your own password.
3. Open the resources step and set **Resource Access** to **Custom**.
4. Tick what the role needs. Ticking a parent gives everything under it.
5. Leave **System > Permissions** unticked, or people can raise their own access.
6. Tick **Two Factor Auth**, or a new user cannot finish setting up their sign-in.
7. Click **Save Role**. Then open the role again to pick its members under **Role Users**, which only appears after the first save.

## Limits of the tree

- **There is no read-only switch.** In Adobe's list, resources are named after features, such as Orders or Products, not after viewing and editing.[^6] Some have separate boxes for single actions. Test a role with a spare account before you promise anyone view-only access.
- **New extensions are hidden from custom roles.** Their permissions join the tree,[^6] but anything a role has not been given is denied.[^7] If a feature shows up for administrators only, edit the role.
- **Some jobs need two boxes.** Tax settings need both Sales/Tax and System/Tax. The invoice, shipment and credit memo tabs of an order need Sales / Archive.[^6]

## Limit a role to one website

Adobe's guide has a **Role Scopes** setting that limits a role to chosen websites and stores. People in such a role cannot create categories, put products in categories or edit products for all store views.[^6]

The guide does not say which edition has it. Adobe's module reference lists restricted admin permissions under Adobe Commerce,[^8] and the resource form in the open-source code has no such field.[^9] If you run Magento Open Source, do not plan on it without checking your own Admin.

## What to give a marketing agency

An agency that installs tags needs few boxes:

| Job | Where the resource sits |
|---|---|
| Paste [scripts in the page head](doc:magento/setup/add-scripts) | **Stores > Settings > Configuration > Design Section**.[^10] It also opens **Content > Design > Configuration**[^11] |
| Set the [built-in Google modules](doc:magento/with/google-analytics) | **Stores > Settings > Configuration > Google API**[^12] |
| Clear the cache afterwards | **System > Tools > Cache Management**[^13] |

The first box is a strong one: whoever has it can run any code in every customer's browser. Give it with an [end date](doc:magento/admin/add-users), and only to people you would trust with that.

## What the store enforces by default

Every admin user must pass two-factor authentication, unless Adobe sign-in replaces it.[^14] These are the other defaults in 2.4.9. The first two rows come from the User module[^15] and the last two from the Security module.[^16]

| Rule | Default |
|---|---|
| Lock after failed sign-ins | 6 attempts, for 30 minutes |
| Forced password change | Every 90 days |
| Idle session ends | After 900 seconds (15 minutes) |
| One account signed in on two devices | Not allowed |

Change them in the store configuration, under **Advanced > Admin**.[^17] The last rule is a good reason to give each person an account: two people who share one keep signing each other out.

## Who changed what

Adobe Commerce records admin actions with the user's name and IP address, under **System > Actions Logs > Report**. Magento Open Source has no such log.[^18] There, separate accounts alone will not tell you who changed a setting; you need an extension.
