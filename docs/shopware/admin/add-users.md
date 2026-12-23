---
title: Add and remove users
summary: Create or invite a Shopware admin user, remove one without breaking integrations, and get back in from the command line.
status: proven
checked: 2026-12-22
sources:
  - url: https://docs.shopware.com/en/shopware-6-en/settings/system/user
    quotes:
      - 'Settings > System > Users & Permissions'
      - 'With a click on the button Create new user next to the search field, the mask opens up for you to create a new user.'
      - 'In case the password has to be reset, it is necessary to enter an e-mail address.'
      - 'If the status Administrator is not set for the user, you can assign any number of previously created roles to the user here.'
      - 'On the right side of each user you will find a context menu where you can remove or edit the respective user.'
  - url: https://docs.shopware.com/en/shopware-6-en/settings/system/userSaaS
    quotes:
      - 'Click on the Invite user button next to the search to open the screen for inviting a Shopware account to your administration.'
      - 'If the administrator status is not set for the user, you can assign any number of previously created roles here.'
  - url: https://github.com/shopware/shopware/blob/v6.7.17.1/src/Administration/Resources/app/administration/src/module/sw-users-permissions/snippet/en.json
    quotes:
      - 'Make sure that the user also belongs to your company in the Shopware Account so that they can use the Administration of this shop without restrictions.'
      - 'Users cannot delete themselves.'
      - '"labelActive": "Active"'
      - 'Enter your current password...'
  - url: https://github.com/shopware/shopware/blob/v6.7.17.1/src/Core/Framework/Api/OAuth/SymfonyBearerTokenValidator.php
    quotes:
      - "if ($user === false || !(bool) $user['active']) { throw OAuthServerException::accessDenied('Access token is invalid'); }"
      - "if ($lastUpdated > $tokenIssuedAt) { throw OAuthServerException::accessDenied('Access token is expired'); }"
  - url: https://github.com/shopware/shopware/blob/v6.7.17.1/src/Core/System/User/UserDefinition.php
    quotes:
      - "(new OneToManyAssociationField('accessKeys', UserAccessKeyDefinition::class, 'user_id', 'id'))->addFlags(new CascadeDelete())"
  - url: https://github.com/shopware/shopware/blob/v6.7.17.1/RELEASE_INFO-6.7.md
    quotes:
      - "A user or integration that still owns webhooks can't be deleted (`409`, `FRAMEWORK__DELETE_RESTRICTED`): delete its webhooks first."
      - 'A non-admin may only update or delete their own user and their own access keys through the Admin API.'
      - 'are rejected with `403` and `USER__USER_CHANGE_NOT_ALLOWED`'
  - url: https://github.com/shopware/shopware/blob/v6.7.17.1/src/Core/Maintenance/User/Command/UserCreateCommand.php
    quotes:
      - "name: 'user:create',"
      - "->addOption('admin', 'a', InputOption::VALUE_NONE, 'Mark the user as admin')"
      - 'pass a password so a random one was generated.'
      - "->addOption('email', null, InputOption::VALUE_REQUIRED, 'Email for the user')"
  - url: https://github.com/shopware/shopware/blob/v6.7.17.1/src/Core/Maintenance/User/Service/UserProvisioner.php
    quotes:
      - "'admin' => $additionalData['admin'] ?? true,"
      - "final public const USER_EMAIL_FALLBACK = 'user@example.com';"
  - url: https://github.com/shopware/shopware/blob/v6.7.17.1/src/Core/Maintenance/User/Command/UserChangePasswordCommand.php
    quotes:
      - "name: 'user:change-password',"
      - 'Enter new password for user'
  - url: https://github.com/shopware/shopware/blob/v6.7.17.1/src/Core/System/Resources/config/userPermission.xml
    quotes:
      - '<name>passwordMinLength</name> <label>Minimum password length (log-in)</label>'
  - url: https://github.com/shopware/shopware/blob/v6.7.17.1/src/Administration/Resources/app/administration/src/module/sw-users-permissions/page/sw-users-permissions-user-detail/sw-users-permissions-user-detail.html.twig
    quotes:
      - ':disabled="isCurrentUser || !acl.isAdmin() || undefined"'
order: 2
---

## Add a user on your own server

1. Create the [role](doc:shopware/admin/roles) first, unless the person will be an administrator.
2. Go to **Settings > System > Users & permissions** and click **Create new user**.
3. Enter the name, email, user name and password. Use a real address, because password resets go to it.
4. Pick one or more roles, or turn on **Administrator**.[^1] Only an administrator can do the latter.[^11]
5. Save, and confirm with your own password.[^3]

The same screen has **Minimum password length** for admin accounts.[^10]

## Invite a user on the cloud version

Click **Invite user** on the same screen and enter the email address of the person's Shopware Account.[^2] The person must also belong to your company in the Shopware Account, or access to the shop is restricted.[^3] Roles are set afterwards by editing the user.[^2]

## Remove a user

Turning off **Active** on the user's page[^3] is the safer first step. It takes effect at once: Shopware refuses the next request of someone who is still signed in.[^4] Changing the password also ends open sessions.[^4]

To delete, use the menu at the end of the user's row.[^1] Before you do, check two things:

- **Access keys on the user's page.** They are deleted with the account,[^5] and whatever uses them stops working. Move that system to an [integration](doc:shopware/admin/access-overview#give-systems-their-own-keys).
- **Webhooks.** From 6.7.17.0, a user who still owns webhooks cannot be deleted. Delete the webhooks first.[^6]

You cannot delete your own account.[^3]

**`USER__USER_CHANGE_NOT_ALLOWED`:** since 6.7.16.1, someone who is not an administrator can only change or delete their own account, even with full rights on Users & permissions.[^6] An administrator has to do it.

## Get back in from the command line

On your own server, reset a password with this command, which asks for the new one:[^9]

```bash
bin/console user:change-password jdoe
```

If no administrator is left, create one:

```bash
bin/console user:create rescue --admin --email=you@example.com
```

Without `--password`, Shopware generates one and prints it.[^7] Always pass the email. The fallback is `user@example.com`,[^8] so a password reset would go nowhere.

**`user:create` makes an administrator even without `--admin`.** The option can only turn the right on, and it is already on by default.[^8] Do not use the command for ordinary staff, or edit the account straight afterwards.
