---
title: How access works
summary: "In Xperience by Kentico, roles give access per application, and page permissions limit what a role can do in the content tree. Xperience 13 also has privilege levels and Deny."
status: proven
checked: 2026-12-22
sources:
  - url: https://docs.kentico.com/documentation/developers-and-admins/configuration/users/role-management
    quotes:
      - 'permissions of a given account are determined by the union of permissions granted by individual roles'
      - 'The system by default provides the Administrator role that grants full permissions to all features and applications in the product.'
      - 'Without the View permission, users cannot see the corresponding application in the administration, access it via direct URLs, or use it in any other way.'
      - 'meaning that the permissions are granted per workspace'
      - "You assign permissions via a role's Permissions tab."
      - 'Selecting Add permission set creates a new item for the role.'
      - 'Allows users to see and access the website channel application in the administration.'
      - 'Roles with this permission always have full privileges for all pages in the website channel.'
  - url: https://docs.kentico.com/documentation/developers-and-admins/configuration/users/role-management/page-permission-management
    quotes:
      - "On the website's root, select the Properties -> Channel permissions tab."
      - 'Granting Update, Create, Delete, or Synchronize without also granting Read has no effect.'
      - "the page and its children won't be affected by any changes to the permissions of any pages higher up"
      - 'This page describes permissions that are applied only within the Xperience administration.'
      - 'Select the Properties -> Permissions tab.'
  - url: https://docs.kentico.com/documentation/developers-and-admins/configuration/users/user-management
    quotes:
      - 'Select New user to add a new user'
      - 'The system creates the user, but does not send the invitation'
      - 'Enabled – indicates if the user account is active, allowing the user to sign in.'
      - 'By default, the system locks accounts after 5 consecutive failed attempts to sign in.'
      - 'Authentication for the locked account is then blocked for 5 minutes.'
      - "Multi-factor authentication can be enabled and configured by developers in the application's code."
      - 'regular visitors that register on a live site managed by Xperience'
  - url: https://docs.kentico.com/documentation/developers-and-admins/configuration/users/administration-registration-and-authentication/administration-external-authentication
    quotes:
      - 'Only one external authentication provider can be enabled at a time'
  - url: https://docs.kentico.com/documentation/developers-and-admins/saas/xperience-portal
    quotes:
      - 'Xperience Portal and Xperience by Kentico projects operate on an entirely separate user base with different roles.'
      - 'Sign in as a user with the Tenant Administrator role to access the Users application'
  - url: https://raw.githubusercontent.com/Kentico/xperience-by-kentico-tag-manager/v6.2.0/src/Kentico.Xperience.TagManager/Admin/Providers/ChannelSelectorWhereConditionProvider.cs
    quotes:
      - '.GetChannelIDsWithGrantedPermission(currentUser, SystemPermissions.VIEW)'
  - url: https://docs.kentico.com/13/managing-users/user-management
    quotes:
      - 'The Editor privilege level does not grant any permissions'
      - 'administrators skip permission and UI personalization checks'
      - 'The user has full access to all parts of the system for all sites'
      - "The user cannot access the system's administration interface."
  - url: https://docs.kentico.com/13/managing-users/permission-model-overview
    quotes:
      - 'Permissions for particular pages can be granted to users directly.'
      - 'you need to make the user a member of a role, and grant the permissions to the role'
      - 'If you deny a page permission for a user or one of their roles, then the result is always "denied"'
  - url: https://docs.kentico.com/13/managing-users/configuring-permissions/configuring-page-permissions/page-level-permissions-acls
    quotes:
      - 'in the Pages application on the Properties -> Security tab'
      - 'Configure the Check page-level permissions setting for your site.'
      - 'developers need to use the appropriate API when loading and displaying pages'
order: 1
---

## Xperience by Kentico

A role lists applications and what its members may do in each: View, Create, Update, Delete, and some permissions that belong to one application. A user can have several roles and gets everything that any of them allows.[^1] Kentico's documentation describes no way to deny something, so to take a right away you must find every role that grants it.

An application is invisible to a user when none of their roles lists it.[^1] When someone says a menu item is missing, this is the reason.

Only one role exists at the start, **Administrator**, and it can do everything.[^1] Create roles for editors and marketers before you invite them, or everyone ends up as an administrator.

### Create a role

1. Open **Role management** and select **New role**.
2. On the role's **Permissions** tab, select **Add permission set** and choose an application.[^1]
3. Tick the permissions. For **Content hub** and **Forms**, you do this once per workspace.[^1]
4. Repeat for each application.

### Page access takes two steps

**Access channel** lets a role open a website channel,[^1] but not work with its pages. For that, open the channel, select the website's root, and add the role under **Properties → Channel permissions**.[^2]

- **Read** comes first. Update, Create or Delete without Read does nothing.[^2]
- To restrict one section, select its top page, open **Properties → Permissions** and break the inheritance. Later changes at the root then no longer reach that section,[^2] so do it rarely.
- **Manage permissions** is more than its name says: a role with it has full rights on every page of the channel.[^1]

These permissions apply only inside the administration.[^2] They do not hide a page from visitors.

### Add and remove people

Open **Users** and select **New user**. You enter an email address and a role, and the person receives an invitation. Without a service domain for system emails, the account is created but the invitation is not sent.[^3]

When someone leaves, clear **Enabled** on their account to stop them signing in.[^3] Accounts of website visitors are separate. They are called members.[^3]

Sign-in is blocked for 5 minutes after 5 failed attempts. Two-step sign-in exists, but a developer has to turn it on in code.[^3] Single sign-on works with one identity provider at a time.[^4]

### Hosted projects have a second set of users

On Kentico's own hosting, the project itself is managed in Xperience Portal, which has its own accounts and roles. A Tenant Administrator manages them there.[^5] Removing a person from one does not remove them from the other.

### Who can add tracking scripts

With [Kentico's tag package](doc:kentico/setup/add-scripts) installed, a role needs permissions for **Tag Management** and access to the website channel. The channel list shows only channels the user may view.[^6] Give this to few people, because a script can read everything a visitor types on the page.

## Xperience 13

Each user has a privilege level as well as roles:[^7]

| Privilege level | Effect |
|---|---|
| None | Cannot open the administration |
| Editor | Can open it, but gets no permissions until you assign roles |
| Administrator | Skips permission checks in all applications that are not global |
| Global administrator | Can do everything on all sites |

Permissions for applications can be given only to roles. Permissions for pages can also be given to a user directly.[^8] You set them in **Pages**, under **Properties → Security**.[^9]

Unlike the current product, version 13 has **Deny** for page permissions, and it wins over anything allowed elsewhere.[^8] Check for it when an editor with the right role still cannot change a page. Page permissions can also apply to visitors, if the **Check page-level permissions** setting is on. On sites with custom routing, the setting does nothing until a developer adds the check in code.[^9]
