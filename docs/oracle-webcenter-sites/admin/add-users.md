---
title: Add and remove users
summary: Create the account in the WEM Admin interface, then assign it to a site with a role. An account without a site can log in but do nothing.
status: proven
checked: 2026-12-22
sources:
  - url: https://docs.oracle.com/en/middleware/webcenter/sites/14.1.2/admin/creating-and-authorizing-users.html
    quotes:
      - 'Only general administrators can create users.'
      - 'In the Users form, click Add User.'
      - 'All users require Browser, ElementReader, PageReader, UserReader, and xceleditor.'
      - 'General and site administrators also require xceladmin. General administrators further require TableEditor and UserEditor'
      - 'no application icons are displayed below the menu'
      - 'Enter a password that is at least 6 characters long.'
      - 'At this point the user can log in, but a message indicates that the user does not have access to any sites.'
      - 'select Manage User, and click Assign to Sites'
      - 'If the application is the Contributor interface, you must assign the user the SitesUser role.'
      - 'assign the user to the RestAdmin group'
      - 'assign the user to the SiteAdmin_AdminSite group'
      - 'If you are creating a general administrator, assign the user to AdminSite.'
  - url: https://docs.oracle.com/en/middleware/webcenter/sites/14.1.2/admin/configuring-users_-profiles_-and-attributes.html
    quotes:
      - 'For maximum security, Oracle highly recommends using this authentication method on production environments.'
      - 'you create user accounts with LDAP rather than with the WebCenter Sites administrator'
      - "you must still use the administrator's interface to create ACLs and roles in the WebCenter Sites database"
      - 'if there are any assets checked-out by the user, they should be released'
      - 'if the user is part of any workflow step, he should be removed from workflow'
      - 'Do not delete any of the WebCenter Sites system users (fwadmin - or the users used as admin, ContentServer, or DefaultReader).'
      - 'Delete the user profile, as shown in Deleting a User Profile in the Admin Interface.'
      - 'Select Delete User and click OK.'
      - 'Workflow processes in which email messages are sent to notify workflow participants of their assignments.'
      - 'Typically you would not assign a user the SitesUser role and the AdvancedUser role for the same website.'
  - url: https://docs.oracle.com/en/middleware/webcenter/sites/14.1.2/admin/using-web-experience-management-framework.html
    quotes:
      - 'In the Users list, hold the cursor over the user you want to remove from the system, and then click Delete.'
      - 'hold the cursor over the site you want to remove the user from, and then click Remove'
      - 'You cannot modify the user name (shown in the Name field) after the user is saved.'
      - 'Assign and remove users to and from sites'
      - 'A site administrator cannot create, modify, or delete sites, users, or roles.'
  - url: https://docs.oracle.com/en/middleware/webcenter/sites/14.1.2/admin/users_-sites_-and-roles-ldap-integrated-sites-systems.html
    quotes:
      - 'it cannot delete the user. The LDAP administrator must manually delete the user from LDAP server.'
      - 'If a user profile exists, an error message is triggered.'
  - url: https://docs.oracle.com/en/middleware/webcenter/sites/14.1.2/admin/setting-external-security.html
    quotes:
      - 'Change the default password for the fwadmin user account'
      - 'Do not assign the xceleditor ACL to any user on the delivery system other than the system administrator of that system.'
      - 'Do not change the default password for the DefaultReader user.'
      - 'Ensure that you modify the passwords for the user accounts DefaultReader, ContentServer, editor, and fwadmin.'
      - 'The DefaultReader account is assigned to all unauthorized site visitors'
  - url: https://docs.oracle.com/en/middleware/webcenter/sites/14.1.2/admin/system-defaults1.html
    quotes:
      - 'Browser, ElementReader, PageReader, RemoteClient, UserReader, Visitor (for Engage), xceleditor'
order: 2
---

First find out where accounts are kept. Oracle recommends Oracle Access Management or an LDAP directory for production.[^2] With LDAP, the account is created in the directory, not here, but the [ACLs and roles](doc:oracle-webcenter-sites/admin/roles) still have to be created in WebCenter Sites.[^2] The steps below are for the built-in user store.

Only a general administrator can create an account.[^1] A site administrator can add an existing user to their own site.[^3]

## Add an editor

Do this on the management system, where editors work.

1. Log in to the **WEM Admin** interface and click **Users**, then **Add User**.[^1]
2. Enter a name. It cannot be changed later.[^3]
3. Add an email address. It is optional on the form, but workflow notifications are sent to it.[^2]
4. Under **ACLs**, select `Browser`, `ElementReader`, `PageReader`, `UserReader` and `xceleditor`. Every user needs these five.[^1] Editors who work in Web Mode, where they edit on the page itself, also need `RemoteClient`.[^6]
5. Set a password. The form accepts six characters,[^1] so set your own, stricter rule.
6. Click **Save and Close**.
7. In the user list, point to the user and choose **Manage User > Assign to Sites**.[^1]
8. Pick the site, click **Continue**, and assign the **SitesUser** role, which opens the Contributor interface.[^1] Add any roles your organization uses for its content.
9. Click **Save and Close**.

If you stop after step 6, the person can log in but gets a message that they have no access to any site.[^1] If they reach the site but see no application icon, no role of theirs opens an application there.[^1] Either SitesUser is missing, or the application has not been assigned to that site.

## Add an administrator

The steps are the same, with these differences:[^1]

| | Site administrator | General administrator |
|---|---|---|
| Extra ACLs | `xceladmin` | `xceladmin`, `TableEditor`, `UserEditor` |
| Group | `SiteAdmin_AdminSite` | `RestAdmin` |
| Site | The site they manage | `AdminSite` |
| Role | `SiteAdmin` | `GeneralAdmin` |

Someone who works in the older Admin interface also needs the **AdvancedUser** role. Oracle says you would not typically give one user both AdvancedUser and SitesUser on the same site.[^2]

## Remove someone

To take away one site, go to **Users**, point to the user, choose **Manage User**, point to the site and click **Remove**.[^3] The account and its other sites remain.

To delete the account:

1. Release any assets the person has checked out, and take them out of workflow steps.[^2] Otherwise colleagues can find content locked to a user who no longer exists.
2. In **WEM Admin**, click **Users**, point to the user and click **Delete**.[^3]

In the older Admin interface there are two steps under **Admin > User Access Management**. Delete the entry under **User Profiles**, then open **User**, choose **Delete User** and pick the name.[^2] For systems connected to LDAP, Oracle warns that deleting the user while the profile still exists gives an error.[^4]

If the directory is read-only for WebCenter Sites, the deletion fails and the directory administrator has to do it.[^4] For someone who has left the company, disable the directory account first in any case.

## Accounts to leave alone, and to check

- Do not delete `fwadmin`, `ContentServer` or `DefaultReader`.[^2] `DefaultReader` is the account that every visitor who is not logged in uses,[^5] so deleting it affects the public site.
- Change the default password of `fwadmin` on all systems. For `DefaultReader`, Oracle's guide contradicts itself: one section says not to change the password, and the test list in the same chapter says to make sure it was changed.[^5] Ask Oracle Support before you touch it.
- On the delivery system, only its administrator should have the `xceleditor` ACL, because it opens the editing applications if they are installed there.[^5]
