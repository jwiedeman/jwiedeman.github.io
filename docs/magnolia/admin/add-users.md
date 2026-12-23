---
title: Add and remove users
summary: Create accounts in the Security app and give access through groups. To remove someone, disable the account or, with single sign-on, change it in the identity provider.
status: proven
checked: 2026-12-22
sources:
  - url: https://docs.magnolia-cms.com/product-docs/apps/list-of-apps/security-app/
    quotes:
      - 'Access the Security app from the App Launcher: Admin > Security.'
      - 'Only users assigned the superuser role have permission to access the subapps.'
      - 'By default, passwords must be at least 12 characters and include uppercase, lowercase, a digit, and a special character.'
      - 'Assign groups to the user.'
      - 'Edit user information such as user name, password, details, e-mail, and language.'
  - url: https://docs.magnolia-cms.com/product-docs/administration/iam/users/
    quotes:
      - 'The Security app /admin/ folder stores users who have access to Admincentral.'
      - 'The Security app /system/ folder is for users with administrative permissions.'
      - 'The Security app /public/ folder users are visitors who register and log into a public Magnolia site using the PUR module.'
      - 'The duplicated user is created with all the same groups and roles as the original.'
      - 'The special characters +, -, ., _, @'
      - 'Only an administrator can rename a user with a non-compliant username.'
      - 'an account is automatically disabled after N+1 failed login attempts'
      - 'maxFailedLoginAttempts 5'
      - 'A lockout applies to both system and admin users, but not to public users.'
      - 'an administrator can re-enable the account by selecting the Enabled checkbox in the user profile'
      - 'You can use the tab to enable or disable a user account.'
      - 'On a production system, create specific users with distinct roles and deactivate the superuser account.'
      - 'From Magnolia 6.4.12, you can’t delete, move or rename the superuser and anonymous users'
      - 'The LDAP Connector module is a standard JAAS login module that connects to any LDAP V3 supported directory service.'
  - url: https://docs.magnolia-cms.com/product-docs/administration/iam/roles-groups-and-users/
    quotes:
      - 'If you create a new user and give it the superuser role, it won’t get task notifications by default.'
      - 'They are only sent when the user is added to the publishing group.'
  - url: https://docs.magnolia-cms.com/product-docs/administration/iam/roles-and-access-control-lists/
    quotes:
      - 'Users who are already logged in keep the permissions they received at login.'
  - url: https://docs.magnolia-cms.com/product-docs/Administration/Security/Set-superuser-password/
    quotes:
      - 'In Magnolia 6.4 releases, this feature is available in 6.4.4 and later.'
      - 'Magnolia ships with no default superuser password.'
      - 'Anyone visiting the site can set the superuser password, locking you out of your own instance.'
      - 'magnolia.superuser.bootstrap.password_file'
  - url: https://docs.magnolia-cms.com/magnolia-sso/
    quotes:
      - 'delegates authentication from a Magnolia instance to an OpenID Connect identity and access management application'
      - 'Edition DX Core'
      - 'Security and authentication Unbundled: Extension'
      - 'they have to belong to at least one group defined in the group mappings'
      - 'won’t be able to go past the login screen'
      - 'If you change a user’s username in your IdP, their preferences are reset in Magnolia.'
      - 'User profile preferences related to the Magnolia instance for SSO users is stored in the profiles workspace'
  - url: https://docs.magnolia-cms.com/product-docs/modules/list-of-modules/public-user-registration-module/
    quotes:
      - 'The user account is only created on the public instance.'
      - 'need to be clustered to share accounts between different instances'
      - 'Another option is to implement observation based synchronization'
order: 2
---

## Add an editor

You need the `superuser` role to open the Security app.[^1]

1. Open [[fact:magnolia#security_app_path]] and go to **Users**.[^1]
2. Create the user in the `admin` folder, which holds the people who use AdminCentral. `system` is for technical accounts and `public` for site visitors.[^2]
3. Enter the name, email, language and password. A password needs at least 12 characters with upper and lower case, a digit and a special character, unless your site changed the rule.[^1]
4. Assign groups rather than single roles, so that the next change is made once. [Roles and permissions](doc:magnolia/admin/roles) explains what each role gives.

Usernames may contain letters, digits and `+ - . _ @`, but no spaces.[^2] Duplicating a colleague's account is quicker, but it copies all of their groups and roles,[^2] including any granted as an exception.

A new user with the `superuser` role does not get workflow task notifications. Those go only to members of the publishing group, so add them to it as well.[^3]

## Single sign-on

The SSO module hands login to an OpenID Connect provider. It is a DX Core extension and does not come in the standard bundle.[^6] A person must belong to at least one group that your configuration maps to Magnolia groups or roles, or they get no further than the login screen.[^6] You then add and remove people in the identity provider. Renaming someone there resets their Magnolia preferences.[^6]

For a directory without OpenID Connect, there is an LDAP connector module.[^2]

## Remove someone

Edit the user and clear **Enabled**. The account can no longer log in, and you can restore it with the same checkbox.[^2] We suggest disabling first and deleting later, once you know that nothing such as a REST integration used the account.

- Magnolia says people who are already logged in keep the permissions they received at login.[^4] It does not say that disabling an account ends an open session, so do not count on it in an urgent case.
- With single sign-on, remove the person in the identity provider. Magnolia keeps their preferences, including name and email, in its `profiles` workspace.[^6] Clear that too if you must erase personal data.
- Change any shared `superuser` password the person knew.

## A locked account

The sample configuration allows five failed logins; the next one disables the account. An administrator re-enables it with the **Enabled** checkbox. This covers `admin` and `system` users but not public ones. The number is `maxFailedLoginAttempts` under `/server/security/userManagers`.[^2]

## The superuser account

From 6.4.4, Magnolia ships without a default superuser password. The first visitor to a new instance is asked to set one, whoever that is. Set `magnolia.superuser.bootstrap.password_file` before you put an instance on a reachable address.[^5]

Once people have their own accounts, deactivate `superuser`.[^2] From 6.4.12 you cannot delete it.[^2]

## Site visitors

Visitors who register through the Public User Registration module get an account only on the public instance where they signed up. With several public instances, the `users` workspace has to be clustered or synchronized, or a login works on one server and fails on another.[^7]
