---
title: How access works
summary: Bolt accounts live in the site's own database. What each kind of access allows, what the defaults leave open, and what to close when someone leaves.
status: proven
checked: 2026-12-22
applies_to: Bolt 6
sources:
  - url: https://github.com/bolt/docs/blob/5.2/docs/configuration/permissions.md
    quotes:
      - "The permissions for a given user are *not* stored in `permissions.yml`, but in Bolt's database"
      - "unless you trust them fully!"
      - "`ROLE_DEVELOPER` can 'switch user'"
  - url: https://github.com/bolt/project/blob/HEAD/config/bolt/permissions.yaml
    quotes:
      - "managefiles:config: [ ROLE_ADMIN ]"
      - "managefiles:themes: [ ROLE_ADMIN ]"
      - "api_admin: [ ROLE_ADMIN ] # WARNING: this only shows/hides api in the bolt admin, it doesn't protect the /api route(s)"
      - "api:get: [ PUBLIC_ACCESS ] # allow read access to Bolt's RESTful and GraphQL API"
      - "api:post: [ ROLE_WEBSERVICE ] # allow write access to Bolt's RESTful and GraphQL API"
      - "api:delete: [ ROLE_WEBSERVICE ]"
      - "dashboard: [ IS_AUTHENTICATED_REMEMBERED ]"
      - "editprofile: [ IS_AUTHENTICATED_FULLY ] # edit own profile"
  - url: https://github.com/bolt/core/blob/6.1.10/SECURITY.md
    quotes:
      - "Depending on the user level: Edit template files, and insert HTML, CSS and javascript in those."
  - url: https://github.com/bolt/project/blob/HEAD/config/packages/security.yaml
    quotes:
      - "ROLE_DEVELOPER: [ ROLE_ADMIN, ROLE_CAN_SWITCH_USER ]"
      - "ROLE_WEBSERVICE: [ ]"
      - "pattern: ^/api http_basic: ~ login_throttling: ~"
      - "entry_point: Bolt\\Security\\AuthenticationEntryPointRedirector login_throttling: ~"
  - url: https://github.com/bolt/core/blob/6.1.10/src/Api/Extensions/ContentExtension.php
    quotes:
      - "$queryBuilder->andWhere(sprintf('%s.status = :status', $rootAlias)); $queryBuilder->setParameter('status', Statuses::PUBLISHED);"
      - "$ct->get('viewless', false)"
  - url: https://github.com/bolt/core/blob/6.1.10/src/DataFixtures/UserFixtures.php
    quotes:
      - "If ran with `--append` we append users, and use random passwords for them"
      - "'username' => 'john_editor', 'password' => $this->append ? Str::generatePassword(12) : 'john%1',"
      - "'username' => 'admin', 'password' => $this->append ? Str::generatePassword(12) : 'admin%1',"
      - "'username' => 'jane_chief', 'password' => $this->append ? Str::generatePassword(12) : 'jane%1',"
      - "'roles' => ['ROLE_DEVELOPER', 'ROLE_WEBSERVICE'], 'status' => UserStatus::ENABLED,"
  - url: https://github.com/bolt/project/blob/HEAD/README.md
    quotes:
      - "The Bolt admin panel can be found at http://127.0.0.1:8000/bolt"
      - "warning: fixtures already created an admin user"
      - "bin/console doctrine:fixtures:load --no-interaction"
  - url: https://github.com/bolt/core/blob/6.1.10/src/Form/UserType.php
    quotes:
      - "'choices' => $roleOptions, 'multiple' => true,"
  - url: https://symfony.com/doc/6.4/security.html
    quotes:
      - "If any of these are different, your user will be logged out."
      - "AbstractToken class compares the return values of the getPassword(),"
  - url: https://github.com/bolt/core/blob/6.1.10/src/Command/SetupCommand.php
    quotes:
      - "$commandInput = new ArrayInput(['--append' => true]);"
  - url: https://github.com/bolt/core/blob/6.1.10/src/Entity/Content.php
    quotes:
      - "new GetCollection(security: 'is_granted(\"api:get\")'),"
      - "new QueryCollection(security: 'is_granted(\"api:get\")'),"
  - url: https://symfony.com/doc/6.4/security/access_control.html
    quotes:
      - "path: a regular expression (without delimiters)"
order: 1
---

A Bolt site has no central account behind it. Each user, with their roles, is a row in the site's own database.[^1] Someone who works on three Bolt sites needs three accounts, and has to be removed three times.

## Who needs what

| Person | Give them |
|---|---|
| Writes content | A Bolt account with [an editor role](doc:bolt-cms/admin/roles) |
| Adds a tag or changes a template | Access to the code, by Git or on the server |
| Installs extensions or updates Bolt | Composer and the console on the server |
| Reads content from another program | Nothing. The API is already public |
| Writes content from another program | A separate account with `ROLE_WEBSERVICE` |

The admin is at `/bolt`.[^7]

## An administrator can change the code

`ROLE_ADMIN` may edit the configuration and the theme files in the browser.[^2] Bolt treats that as a feature: templates can hold any HTML and JavaScript.[^3] So an administrator can put a script on every page without touching Git. Bolt's documentation says to give this role only to people you trust fully.[^1]

If templates should only change through Git, empty the lists for `managefiles:config` and `managefiles:themes` in `config/bolt/permissions.yaml`, or give them to `ROLE_DEVELOPER`. The second choice stops accidents, not a determined administrator, who can assign that role in the user form.[^8]

`ROLE_DEVELOPER` adds one thing: it can switch to another user's account to see what that person sees.[^1][^4]

## The API is readable by anyone

By default `api:get` is open to the public.[^2] It returns published items only, and leaves out content types marked `viewless`.[^5] Everything else that is published can be downloaded in bulk, including fields that your templates never print. Do not keep internal notes in a field of a published item.

To close it, replace `PUBLIC_ACCESS` in the `api:get` line with a role. Changing `api_admin` does not help: it only hides the API page in the admin.[^2] The `api:get` check is made separately for each kind of request,[^11] so if nothing may be public, also add a rule for `^/api` to `access_control` in `config/packages/security.yaml`. It matches on the path,[^12] so it covers every address below `/api`. Then test it while logged out.

Writing and deleting need `ROLE_WEBSERVICE`.[^2] Administrators do not have that role automatically. The API takes a user name and password over HTTP basic authentication,[^4] so use a separate account and HTTPS.

## Check for the sample accounts

Loading Bolt's sample content also creates users. If it is loaded with `doctrine:fixtures:load`, as the project's README shows,[^7] three of them are active with published passwords: `admin` (`admin%1`, a developer), `jane_chief` (`jane%1`, a chief editor) and `john_editor` (`john%1`, an editor).[^6] With `--append`, which `bolt:setup` uses,[^10] the passwords are random.[^6] Look for these names in **Configuration → Users & Permissions** on any site you take over.

## When someone leaves

1. [Disable or delete the account](doc:bolt-cms/admin/add-users#disable-or-delete-someone) on each site. If you disable it, set a new password too, because that ends sessions that are still open.[^9]
2. Remove their Git and server access. Anyone with the console can create a new administrator.
3. Change the database password and `APP_SECRET` if they could read `.env`.
4. Change the password of any API account they used.
5. Read the theme for scripts you do not recognize if they were an administrator.

Failed logins are slowed down by default, both in the admin and on the API.[^4] A "remember me" login is enough for the admin, but editing your own profile requires typing the password again.[^2]
