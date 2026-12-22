---
title: Add and remove users
summary: "Add people under System > Permissions > All Users with a role and an end date. Setting an account to Inactive ends its session and its API tokens."
status: proven
checked: 2026-12-22
sources:
  - url: https://experienceleague.adobe.com/en/docs/commerce-admin/systems/user-accounts/permissions-users-all
    quotes:
      - 'On the Admin sidebar, go to System > Permissions > All Users.'
      - 'In the upper-right corner, click Add New User.'
      - 'Each user account must have a unique email address.'
      - 'Click the calendar icon to set the Expiration Date for the user account.'
      - 'For a new store, Administrators is the only role available.'
      - 'the user name cannot log in until a role is assigned'
      - 'Under Current User Identity Verification, enter your user account password.'
      - 'In the upper-right corner, click Delete User.'
      - 'user accounts are locked by default after six failed attempts to log in to the Admin.'
      - 'On the Admin sidebar, go to System > Permissions > Locked Users.'
      - 'In the upper-left corner, set Actions to Unlock.'
      - 'The user receives an email with a link to configure 2FA.'
      - 'This can be helpful if you forget your regular credentials'
  - url: https://experienceleague.adobe.com/en/docs/commerce-admin/start/admin/admin-signin
    quotes:
      - 'you should receive an email with a link to configuration instructions.'
  - url: https://github.com/magento/magento2/blob/2.4.9/app/code/Magento/User/Model/Notificator.php
    quotes:
      - "'trans_email/ident_general/email'"
      - "'admin/emails/new_user_notification_template',"
  - url: https://github.com/magento/magento2/blob/2.4.9/app/code/Magento/Security/etc/crontab.xml
    quotes:
      - 'security_deactivate_expired_users'
      - '<schedule>0 * * * *</schedule>'
  - url: https://github.com/magento/magento2/blob/2.4.9/app/code/Magento/Security/Observer/AdminUserAuthenticateBefore.php
    quotes:
      - 'Check for expired user when logging in.'
  - url: https://github.com/magento/magento2/blob/2.4.9/app/code/Magento/Backend/Model/Auth/Session.php
    quotes:
      - 'if ((int)$sessionUser->getIsActive() !== 1) {'
      - '$this->destroy();'
  - url: https://github.com/magento/magento2/blob/2.4.9/app/code/Magento/Integration/Plugin/Model/AdminUser.php
    quotes:
      - 'if ($isActive !== null && $isActive == 0) {'
      - '$this->adminTokenService->revokeAdminAccessToken((int) $return->getId());'
      - 'public function afterDelete('
  - url: https://github.com/magento/magento2/blob/2.4.9/app/code/Magento/User/Block/User/Edit/Tab/Main.php
    quotes:
      - "'label' => __('This account is')"
  - url: https://github.com/magento/magento2/blob/2.4.9/app/code/Magento/User/Controller/Adminhtml/User/Delete.php
    quotes:
      - 'You cannot delete your own account.'
  - url: https://experienceleague.adobe.com/en/docs/commerce-operations/installation-guide/tutorials/admin
    quotes:
      - 'bin/magento admin:user:unlock {username}'
      - 'Use this command to create an administrator or to edit an existing administrator.'
      - 'only the first name, last name, and password can be edited.'
  - url: https://github.com/magento/security-package/blob/1.1.8-beta1/TwoFactorAuth/Command/TfaReset.php
    quotes:
      - "$this->setName('security:tfa:reset');"
      - "$this->setDescription('Reset configuration for one user');"
  - url: https://github.com/magento/magento2/blob/2.4.9/app/code/Magento/Security/Model/Plugin/AuthSession.php
    quotes:
      - 'elseif ($this->userExpirationManager->isUserExpired($session->getUser()->getId()))'
  - url: https://github.com/magento/security-package/blob/1.1.8-beta1/TwoFactorAuth/etc/di.xml
    quotes:
      - '<argument name="code" xsi:type="string">google</argument>'
      - '<argument name="code" xsi:type="string">u2fkey</argument>'
      - '<argument name="code" xsi:type="string">authy</argument>'
      - '<argument name="code" xsi:type="string">duo_security</argument>'
order: 2
---

Give each person their own account. A new store has only one role, Administrators, which can do everything.[^1] If the person should see less, [create the role](doc:magento/admin/roles) first.

## Add a user

You need your own password at the end.[^1]

1. Go to **System > Permissions > All Users** and click **Add New User**.
2. Enter a user name, the person's name, an email address no other user has, and a password.
3. Set **This account is** to **Active**.
4. For a contractor, set an **Expiration Date**.
5. Open **User Role** on the left and select one role. Without it, the person cannot sign in.
6. Enter your password under **Current User Identity Verification** and click **Save User**.

Magento does not send the new person an invitation. The "new user" notice goes to the store's general contact address.[^3] Pass on the admin address, user name and password yourself, the password through a separate channel.

At the first sign-in, Magento emails a link for setting up two-factor authentication.[^2] Check that the store can send email first, or the link never arrives.

## When an expiration date passes

Magento turns an expired account to Inactive in an hourly cron job.[^4] It also checks the date when the person tries to sign in[^5] and each time a signed-in person opens an admin page,[^12] so the account stops working even if cron does not run.

## Remove a user

Set **This account is** to **Inactive**[^8] and save. It takes effect at once:

- The next page the person opens signs them out.[^6]
- Their admin API tokens are revoked.[^7]

Deleting also revokes the tokens.[^7] Open the user, enter your password and click **Delete User**.[^1] You cannot delete your own account.[^9] Inactive is the safer first step, because you can undo it.

Then check the [other ways in](doc:magento/admin/access-overview#four-ways-into-a-store): integrations and server logins are not tied to the user.

## When someone cannot sign in

| Cause | Fix |
|---|---|
| Six wrong passwords | Another administrator opens **System > Permissions > Locked Users**, selects the account and applies **Unlock**.[^1] On the server: `bin/magento admin:user:unlock <username>`[^10] |
| New phone, no codes | Open the user, choose **2FA** and reset the provider. Magento emails a new setup link.[^1] On the server: `bin/magento security:tfa:reset <username> <provider>`.[^11] The provider is `google`, `duo_security`, `authy` or `u2fkey`[^13] |
| Nobody can sign in | Run `bin/magento admin:user:create` on the server. It creates an administrator, or sets a new password if you give an existing user name and email[^10] |

Keep a second full administrator account, as Adobe advises,[^1] so that one lost phone does not lock the store's owner out.
