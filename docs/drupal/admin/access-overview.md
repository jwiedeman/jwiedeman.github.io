---
title: How access works
summary: "Permissions belong to roles, a person has the sum of their roles, and user 1 passes every check whatever its roles."
status: proven
checked: 2026-12-22
sources:
  - url: https://github.com/drupal/drupal/blob/12.0.1/core/lib/Drupal/Core/Session/UserRolesAccessPolicy.php
    quotes:
      - 'Grants permissions based on a user''s roles.'
      - 'foreach ($user_roles as $user_role) {'
  - url: https://github.com/drupal/drupal/blob/12.0.1/core/modules/user/src/AccountForm.php
    quotes:
      - 'Special handling for the inevitable "Authenticated user" role.'
  - url: https://github.com/drupal/drupal/blob/12.0.1/core/modules/user/src/Form/RoleSettingsForm.php
    quotes:
      - 'This role will be automatically granted all permissions.'
  - url: https://github.com/drupal/drupal/blob/12.0.1/core/lib/Drupal/Core/Session/SuperUserAccessPolicy.php
    quotes:
      - 'Grants user 1 an all access pass.'
  - url: https://github.com/drupal/drupal/blob/12.0.1/sites/default/default.services.yml
    quotes:
      - 'with the Administrator role, it is advised to set this to false'
      - 'you to make user 1 a regular user, strengthening the security of your site.'
      - 'security.enable_super_user: true'
  - url: https://github.com/drupal/drupal/blob/12.0.1/core/modules/user/user.links.menu.yml
    quotes:
      - 'description: ''Manage user accounts, roles, and permissions.'''
      - 'title: ''Account settings'''
  - url: https://github.com/drupal/drupal/blob/12.0.1/core/modules/user/user.links.task.yml
    quotes:
      - 'title: Permissions route_name: user.admin_permissions'
      - 'title: ''Roles'' route_name: entity.user_role.collection'
      - 'title: ''Role settings'''
  - url: https://github.com/drupal/drupal/blob/12.0.1/core/modules/user/src/Form/UserPermissionsForm.php
    quotes:
      - 'Warning: Give to trusted roles only; this permission has security implications.'
      - '''#title'' => $this->t(''Filter permissions''),'
  - url: https://github.com/drupal/drupal/blob/12.0.1/core/modules/jsonapi/jsonapi.info.yml
    quotes:
      - 'Exposes entities as a JSON:API-specification-compliant web API.'
  - url: https://github.com/drupal/drupal/blob/12.0.1/core/modules/jsonapi/src/Access/EntityAccessChecker.php
    quotes:
      - 'JSON:API needs to check access to every single entity type.'
  - url: https://github.com/drupal/drupal/blob/12.0.1/core/modules/user/src/Command/LoginCommand.php
    quotes:
      - 'Generate a one-time login link.'
      - '$account = $storage->load(1);'
      - 'is blocked and thus cannot login.'
  - url: https://www.drupal.org/api-d7/node/3645755.json
    quotes:
      - 'generates a one-time login link for a user'
  - url: https://github.com/drupal/drupal/blob/12.0.1/core/modules/user/config/install/user.flood.yml
    quotes:
      - 'user_limit: 5 user_window: 21600'
  - url: https://github.com/drupal/drupal/blob/12.0.1/core/modules/user/src/Form/UserLoginForm.php
    quotes:
      - 'The default identifier is a combination of uid and IP address.'
  - url: https://github.com/drupal/drupal/blob/12.0.1/core/modules/user/src/Entity/User.php
    quotes:
      - 'If the password has been changed, delete all open sessions for the'
      - '$flood_service->clearByPrefix(''user.failed_login_user'', $identifier);'
  - url: https://github.com/drupal/drupal/blob/12.0.1/core/modules/user/src/UserAccessControlHandler.php
    quotes:
      - 'Administrators can view/update/delete all user profiles.'
  - url: https://github.com/drush-ops/drush/blob/13.7.1/src/Commands/core/LoginCommands.php
    quotes:
      - 'const LOGIN = ''user:login'';'
order: 1
---

Drupal gives **permissions** to **roles** and roles to people. A person can do everything any of their roles allows.[^1] There is no "deny", so you cannot take a right away by adding a role. The details below were read from the code of Drupal 12.0.1.

## The accounts that are different

| Account or role | What is special |
|---|---|
| Anonymous user | A role for visitors who are not logged in |
| Authenticated user | Every account has it and it cannot be unticked [^2] |
| Administrator | Passes every check. New permissions are included automatically [^3] |
| User 1 | The first account on the site. Passes every check whatever its roles [^4] |

**User 1 is easy to miss in an audit**, because its power does not show on the permissions page. Drupal's own settings file advises turning this off once at least one person has the Administrator role. Set `security.enable_super_user: false` in the site's `services.yml`.[^5] User 1 then has only the rights its roles give it. Rebuild the cache afterwards, and make sure first that another administrator can log in.

## Where the settings are

| To change | Go to |
|---|---|
| People | **People** [^6] |
| Roles | **People > Roles** [^7] |
| What roles may do | **People > Permissions** [^7] |
| Which role is the administrator role | **People > Role settings** [^7] |
| Who may register, and the emails sent | **Configuration > People > Account settings** [^6] |

Permissions are listed by the module that provides them, with a filter box on top. The dangerous ones carry the warning "Give to trusted roles only; this permission has security implications."[^8] [Roles and permissions](doc:drupal/admin/roles) covers which to give to whom.

Permissions belong to the account, not to the screen, so they also apply to requests through JSON:API, the web API in core.[^9][^10] For an integration, create an account of its own with a role that holds only what it needs.

## Get back in when you are locked out

With shell access, run this from the project folder:

```bash
vendor/bin/dr user:login
```

It prints a one-time login link for user 1. Add `--name=someone` for another account. It refuses if the account is blocked.[^11] The `dr` command is part of core, and this subcommand needs Drupal 11.5 or later.[^12] On older sites that have Drush, use `drush user:login`.[^17]

After five failed logins from one IP address, Drupal refuses that account from that address for up to six hours.[^13][^14] Changing the password clears the count.[^15] Anyone with **Administer users** can do that for another person.[^16]
