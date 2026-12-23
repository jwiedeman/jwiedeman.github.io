---
title: Who can reach what
summary: A CMS account covers content, products and users. Code, configuration and servers have access lists of their own.
status: proven
checked: 2026-12-22
sources:
  - url: https://doc.ibexa.co/en/6.0/ibexa_cloud/ibexa_cloud_guide/
    quotes:
      - 'you must make arrangements with Ibexa to get and set up a user account'
      - 'console.ibexa.cloud'
  - url: https://doc.ibexa.co/en/6.0/infrastructure_and_maintenance/security/security_checklist/
    quotes:
      - 'If possible, make the back office unavailable on the open internet.'
      - 'Never go online with admin password set to publish or any other default value.'
      - "Don't go below 10."
      - 'Files uploaded with the Form Builder are accessible to any user by default.'
      - 'you have access to full information about the system through the setup/system_info policy'
      - '5 minutes is often enough'
  - url: https://doc.ibexa.co/en/6.0/users/passwords/
    quotes:
      - 'In the back office, go to Content -> Configuration -> Content types.'
      - 'Password must not be contained in a public breach'
      - "It doesn't check existing passwords"
      - 'otherwise the command only performs a dry run'
      - "By default, it's set to PT1H (one hour)."
      - 'php bin/console ibexa:user:expire-password --user-content-type-identifier=user --force'
  - url: https://doc.ibexa.co/en/6.0/users/oauth_client/
    quotes:
      - 'You can use OAuth2 to securely authenticate users with external Authorization Servers.'
      - 'The client needs to be a part of the SiteAccess scope.'
  - url: https://doc.ibexa.co/projects/userguide/en/6.0/recent_activity/recent_activity/
    quotes:
      - 'By default, log entries are kept for 30 days.'
      - 'If you have Setup / Administrate and Activity Log / Read permissions'
      - 'you can review the most recent activity log in the back office'
      - 'By default, actions on the following items are displayed'
  - url: https://doc.ibexa.co/en/6.0/administration/recent_activity/recent_activity/
    quotes:
      - 'whatever their origin is, for example, back office, REST, migration, CLI, or CRON'
      - 'To automate a regular truncation, you must schedule the command'
      - "When acting through the web server, the User's IP address is also logged."
  - url: https://doc.ibexa.co/en/6.0/users/login_methods/
    quotes:
      - 'Two login methods are available: with user name or with email.'
      - 'It lists all user accounts with duplicate emails.'
order: 3
---

An account in the CMS covers content, products and users, not the code or the servers. Templates, scripts and settings are files in the project, so the people who can change them are the ones with access to the code and the server.

| What | Where access is managed |
|---|---|
| Content, products, users | [Roles](doc:ibexa-dxp/admin/roles) on user groups in the back office |
| Templates, tags, configuration | Your Git repository and deployment |
| Servers on Ibexa Cloud | A separate account at `console.ibexa.cloud`, arranged through Ibexa[^1] |
| Servers of your own | Your hosting |

When someone leaves, go through every row, not only [the CMS account](doc:ibexa-dxp/admin/add-users#when-someone-leaves).

## Sign-in

People can log in with a user name or an email address.[^7] The two only mix well if addresses are unique. `php bin/console ibexa:user:audit-database` lists accounts that share one.[^7]

For single sign-on, a developer can connect an outside OAuth2 provider, such as Google. It is switched on per SiteAccess,[^4] so it can cover the back office (`admin`) and leave the public site alone.

## Password rules

The rules belong to the content type that stores users. In version 6, go to **Content → Configuration → Content types**, open the **Users** group, edit **User** and look at the field **User account**.[^3] Set there:

- A minimum length. Ibexa says never below 10 characters.[^2]
- **Password must not be contained in a public breach**. It checks new passwords only, not those already in use.[^3]

A password reset link is valid for one hour by default.[^3] Ibexa suggests five minutes.[^2]

After a leak, force everyone to choose a new password:[^3]

```bash
php bin/console ibexa:user:expire-password --user-content-type-identifier=user --force
```

Without `--force` it only shows what it would do.[^3]

## See who changed what

**Admin → Recent activity** lists actions on content, locations, products and sites. To open it you need `setup/administrate` and `activity_log/read`.[^5] It includes changes made through the REST API, scheduled jobs and the command line.[^6] Changes to roles are not in the list of items shown by default.[^5] For actions through the web, the log also stores the IP address,[^6] which matters for your privacy notice.

Entries are kept for 30 days by default,[^5] too short for most audits. The deadline takes effect only if `ibexa:activity-log:truncate` runs on a schedule,[^6] so also check for an old log that was never trimmed.

## Before going live

- Change the `admin` password. The known default is `publish`.[^2]
- Block the back office from the open internet if you can.[^2]
- Restrict the folder with form uploads. Files that visitors send through Form Builder can be opened by any user by default.[^2]
- Keep `setup/system_info` to a few people, since it shows full details of the system.[^2]
