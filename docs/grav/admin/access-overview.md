---
title: How access works
summary: "Grav 2 checks api.* permissions stored in one file per account. Site logins, API keys and server access are separate doors, each closed in its own place."
status: proven
checked: 2026-12-22
sources:
  - url: https://learn.getgrav.org/2/migration/manual-migration
    quotes:
      - 'it checks the api.* namespace instead'
      - 'An account that only grants admin.login will be refused at the admin2 login screen.'
      - 'The Migrate to Grav 2.0 plugin does this conversion for you automatically'
  - url: https://github.com/getgrav/grav-plugin-login/blob/3.13.13/README.md
    quotes:
      - 'Creates a new user (creates file in `user/accounts/`)'
      - 'the **frontend site** and **admin plugin** use different sessions'
      - 'API keys are not affected: they keep working until you revoke them in Admin2 (the user''s page, API Keys).'
      - 'Users who have any of the listed ACL roles enabled will have access to the page.'
      - 'one against the username and one against the IP address'
      - 'The command line is the way in when the lockout is keeping *you* out of the site.'
  - url: https://learn.getgrav.org/2/api/authentication
    quotes:
      - 'API keys are stored as bcrypt hashes on the user account.'
      - 'Base access to the API'
  - url: https://learn.getgrav.org/2/api/endpoints/users
    quotes:
      - 'An empty list means the key carries the account''s full access.'
      - 'Only the account owner can enable 2FA on their own account (not admins)'
      - 'for lost-device recovery'
  - url: https://github.com/getgrav/grav-plugin-login/blob/3.13.13/login.yaml
    quotes:
      - 'max_login_count: 5'
      - 'max_login_interval: 10'
  - url: https://learn.getgrav.org/2/security/user-folder-exposure
    quotes:
      - 'visitors could download account files, configuration, saved form submissions or whole-site backups'
      - 'You are on Nginx, Caddy, or another server that does not read .htaccess at all'
      - 'the rules must be applied on whichever layer actually serves the files'
  - url: https://learn.getgrav.org/2/api/endpoints/audit
    quotes:
      - 'The trail is off by default. Turn it on with plugins.api.audit.enabled; it needs the pdo_sqlite PHP extension.'
      - 'with who did them, when, from which IP and against what'
      - 'every route needs a super admin with api.super'
  - url: https://github.com/getgrav/grav-plugin-migrate-grav/blob/1.0.26/wizard/migrate-wizard.php
    quotes:
      - "'login' => ['api.access'],"
      - 'every mirrored non-super account was locked out of everything'
order: 1
---

There are four ways into a Grav site. Removing a person from one does not always remove them from the others.

| Way in | Controlled by |
|---|---|
| The admin at `/admin` | `api.*` permissions on the account or its groups [^1] |
| Members-only pages | Rules in the page's frontmatter, matched against the account [^2] |
| REST API keys | Keys stored on an account [^3] |
| The server: SSH, SFTP, Git | Your host, outside Grav |

Each account is a file in `user/accounts/`.[^2] Anyone who can write to that folder can make themselves an administrator, so server access outranks every permission in the admin.

## Accounts from Grav 1.7

Grav 1.7 used `admin.*` permissions. The Grav 2 admin checks `api.*` instead, and the vendor's migration guide says an account that only has `admin.login` is refused at the login screen. The migration plugin adds the `api.*` entries.[^1]

If you copy account files by hand, you have to add them yourself. The same guide says to repeat every `admin.*` key under `api`,[^1] but that is only enough for a super administrator. The names do not match one to one: `admin.login` becomes `api.access`, and without `api.access` everyone else stays locked out.[^8] Use the names listed under [roles and permissions](doc:grav/admin/roles). A guide that tells you to set `admin.pages` is written for 1.7.

## Signing in

Logging in to the admin does not log you in to the public site. The two use different sessions.[^2]

Five failed logins block the username for 10 minutes.[^5] The IP address is counted separately and can be blocked too.[^2] If you are the one locked out, clear it from the server:[^2]

```bash
bin/plugin login unlock-user -u jane
```

Two-factor authentication has to be turned on by each person for their own account. An administrator can only turn it off, for someone who lost their phone.[^4]

## API keys

A key acts as the account it belongs to. Without a list of scopes it has that account's full access,[^4] so a key made by a super administrator can do anything. Create a separate account with few permissions for each integration.

Signing a user out everywhere does not stop their keys.[^2] [Remove a user](doc:grav/admin/add-users#remove-someone) covers the order to do things in.

## Protect the account files

The files hold password hashes, and Grav relies on the web server to refuse requests for them. On Apache the shipped `.htaccess` does this. Nginx and Caddy do not read that file, so the rules must be added to the server configuration. A proxy that serves static files itself needs them too. If they are missing, visitors could download accounts, configuration and backups.[^6]

## See who did what

The API plugin can log each action with the person, time, address and target. **It is off by default.** Set `audit.enabled: true` in `user/config/plugins/api.yaml`. It needs PHP's `pdo_sqlite` extension, and only super administrators can read the log.[^7] Edits made directly to files do not appear in it, so keep the site in Git if you need that history.
