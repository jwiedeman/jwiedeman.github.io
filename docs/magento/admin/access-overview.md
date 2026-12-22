---
title: How access works
summary: "A Magento admin user is one account with one role. API integrations and command-line access are separate, so removing a user does not remove those."
status: proven
checked: 2026-12-22
sources:
  - url: https://experienceleague.adobe.com/en/docs/commerce-admin/systems/user-accounts/permissions-users-all
    quotes:
      - 'the user name cannot log in until a role is assigned'
      - 'each Admin user must use their Adobe credentials'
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
  - url: https://experienceleague.adobe.com/en/docs/commerce/cloud-service/user-management
    quotes:
      - 'ensure they have access to the Cloud Service product in the Adobe Admin Console.'
order: 1
---

Each person gets an admin user, and each user has one role. A user without a role cannot sign in.[^1] Saving a user replaces the old role with the new one, so you cannot stack two.[^2] If someone needs a mix of permissions, [make a role for that mix](doc:magento/admin/roles).

## Four ways into a store

| Way in | Where it is controlled |
|---|---|
| Admin user | **System > Permissions**: see [add and remove users](doc:magento/admin/add-users) |
| API integration | **System > Extensions > Integrations**, each with its own list of API resources[^3] |
| Server access | Your host. Anyone who can run `bin/magento` as the file owner can create an administrator[^4] |
| Adobe sign-in | Optional on Adobe Commerce. Once it is on, admin users must sign in with their Adobe credentials[^1] |

When a developer or agency leaves, check all four. Removing the admin user does nothing to an integration or a server login.

Adobe Commerce as a Cloud Service is different: people are added in the Adobe Admin Console.[^10]

## What the store enforces by default

Every admin user must pass two-factor authentication, unless Adobe sign-in replaces it.[^5] These are the other defaults in 2.4.9. The first two rows come from the User module[^6] and the last two from the Security module.[^7]

| Rule | Default |
|---|---|
| Lock after failed sign-ins | 6 attempts, for 30 minutes |
| Forced password change | Every 90 days |
| Idle session ends | After 900 seconds (15 minutes) |
| One account signed in on two devices | Not allowed |

Change them in the store configuration, under **Advanced > Admin**.[^8] The last rule is a good reason to give each person an account: two people who share one keep signing each other out.

## Who changed what

Adobe Commerce records admin actions with the user's name and IP address, under **System > Actions Logs > Report**. Magento Open Source has no such log.[^9] There, separate accounts alone will not tell you who changed a setting; you need an extension.
