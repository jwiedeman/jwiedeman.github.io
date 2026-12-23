---
title: Add and remove users
summary: Create an account and put it in a group, deactivate or delete it when somebody leaves, and set password rules, which are off by default.
status: proven
checked: 2026-12-22
sources:
  - url: https://docs.content.bloomreach.com/content/user-management/user-management
    quotes:
      - 'Go to Setup > Bloomreach Content User management.'
      - 'Click Create user.'
      - 'In the Make this user member of the group dropdown, select a group (for example, author) and click Add membership.'
      - 'You can assign a user to multiple groups.'
      - 'Click Set the members of the group.'
  - url: https://docs.content.bloomreach.com/about/for-architects/security-architecture/userroles
    quotes:
      - 'Allows administration of users and groups; implies xm.security.viewer.'
  - url: https://docs.content.bloomreach.com/about/security/core-security/users
    quotes:
      - 'Disabled users cannot log in to the repository.'
      - 'Example user for development mode. Member of the author group.'
      - 'Example user for development mode. Member of the editor group.'
      - 'Default administrator. Has all privileges. Not a member of the admin group.'
      - 'Users are stored in the repository at /hippo:configuration/hippo:users'
  - url: https://raw.githubusercontent.com/bloomreach/brxm/brxm-16.1.1/cms/perspectives/src/main/resources/org/hippoecm/frontend/plugins/cms/admin/AdminPerspective.properties
    quotes:
      - 'user-delete=Delete user'
      - 'user-edit=Edit user'
      - 'user-active=Active'
      - 'user-set-password=Set password'
      - 'panel-plugin-panel-title=XM User management'
  - url: https://raw.githubusercontent.com/bloomreach/brxm/brxm-16.1.1/cms/perspectives/src/main/java/org/hippoecm/frontend/plugins/cms/admin/users/ViewUserPanel.java
    quotes:
      - 'edit.setVisible(isSecurityUserAdmin && !user.isExternal());'
      - 'password.setVisible(isSecurityUserAdmin && !user.isExternal());'
      - 'deleteUserLabel.setVisible(isSecurityUserAdmin && !user.isExternal());'
  - url: https://docs.content.bloomreach.com/about/security/core-security/configure-password-safety-validation-and-password-expiration
    quotes:
      - 'By default, password validation rules and expiration policies are disabled.'
      - '/hippo:configuration/hippo:frontend/cms/cms-services/passwordValidationService'
      - 'set the hipposys:passwordmaxagedays property'
      - 'If the password is expired, the user account is inactivated and login is prevented.'
      - 'The default value is 3 days. During this period, a message appears on the dashboard'
      - 'Password expiration does not apply to system users.'
      - 'From that point, the system checks the password expiration date at each login.'
      - 'When a user changes their password through the CMS'
  - url: https://docs.content.bloomreach.com/about/security/core-security/managing-system-users
    quotes:
      - 'System users do not appear in the user administration panel'
      - 'System users cannot log in to the CMS or Console applications.'
  - url: https://docs.content.bloomreach.com/build/enterprise-plugins/ldap-security/ldap-addon
    quotes:
      - 'Only users matching the search or filter can log in and will be synchronized.'
      - 'To prevent user creation from the admin panel, set the user.creation.enabled property to false'
  - url: https://docs.content.bloomreach.com/content/authoring/login
    quotes:
      - 'Do not log in with the same user account in multiple browser windows or tabs.'
  - url: https://raw.githubusercontent.com/bloomreach/brxm/brxm-16.1.1/cms/perspectives/src/main/java/org/hippoecm/frontend/plugins/cms/admin/users/CreateUserPanel.html
    quotes:
      - '<wicket:message key="user-password-check"/>'
  - url: https://raw.githubusercontent.com/bloomreach/brxm/brxm-16.1.1/cms/perspectives/src/main/java/org/hippoecm/frontend/plugins/cms/admin/users/User.java
    quotes:
      - 'public void savePassword(final String password)'
      - 'node.setProperty(HippoNodeType.HIPPO_PASSWORDLASTMODIFIED, now);'
  - url: https://raw.githubusercontent.com/bloomreach/brxm/brxm-16.1.1/repository/engine/src/main/java/org/hippoecm/repository/security/SecurityManager.java
    quotes:
      - 'if (!userMgr.isActive(userId)) {'
      - '} else if (userMgr.isPasswordExpired(userId)) {'
  - url: https://raw.githubusercontent.com/bloomreach/brxm/brxm-16.1.1/repository/engine/src/main/java/org/hippoecm/repository/security/user/RepositoryUserManager.java
    quotes:
      - 'return passwordLastModified + passwordMaxAge < System.currentTimeMillis();'
order: 2
---

You need an administrator account, or one with the userrole `xm.security.user-admin`.[^2]

## Add a user

1. Go to **[[fact:bloomreach#user_admin_path]]** and select **Users**. Version 16.1 called the screen "XM User management".[^4]
2. Click **Create user**, complete the form and select **Create**.[^1] You choose the password yourself, and type it twice.[^10] The form has no invitation email, so send the login details by a safe route.
3. Select the new user. Under **Make this user member of the group**, choose a group and click **Add membership**.[^1]

Do not skip step 3. [Groups carry the rights](doc:bloomreach/admin/roles), including the right to open the CMS. A person can be in several.[^1] To add many people to one group, open **Groups**, pick the group and use **Set the members of the group**.[^1]

Give everyone their own account. Bloomreach warns against using one account in several browser windows or tabs at once.[^9]

## Remove a user

Select the person in the same list. Bloomreach's manual does not cover this part, so the button names come from the source code of version 16.1.1:[^4]

- **Edit user**, then clear **Active**. The account stays but can no longer log in.[^3] This is the safer choice when somebody leaves, because it can be undone.
- **Delete user** removes the account.
- **Set password** replaces a password, for instance after a leak.

These buttons are hidden for accounts that come from LDAP or another outside directory.[^5] Remove such a person in the directory. Only people who match the configured search there can log in.[^8]

## Check these accounts on a live site

- `author` and `editor` are example accounts for development. Neither belongs on a live server.[^3]
- `admin` has every right but is not a member of the `admin` group,[^3] so a review of the group's members will miss it. Change its password.
- System users such as `liveuser` and `workflowuser` do not appear in the list.[^3][^7] The site and the CMS run on them. Do not remove them from the Console because they look unused.

## Password rules are off by default

brXM does not check length or strength, and passwords do not expire, until a developer turns this on.[^6]

| Rule | Where to set it[^6] |
|---|---|
| Length, characters, no reuse | Validators under `/hippo:configuration/hippo:frontend/cms/cms-services/passwordValidationService` |
| Expiry | `hipposys:passwordmaxagedays` on `/hippo:configuration/hippo:security` |

The clock starts when a password is set or changed in the CMS.[^6][^11] People see a warning on the dashboard during the last three days, unless you change that number.[^6] Once the password has expired they cannot log in, so they cannot change it themselves. An administrator has to use **Set password**. In the source of version 16.1.1 that is enough: the login checks the age of the password separately from the **Active** box.[^12][^13] System users are exempt.[^6]

If all accounts should come from LDAP, set `user.creation.enabled` to `false` on `/hippo:configuration/hippo:frontend/cms/cms-admin/users` to stop people from creating local ones.[^8]
