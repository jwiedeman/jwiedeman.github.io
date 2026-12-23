---
title: Add and remove users
summary: Create accounts under Access > Users and Groups or in your LDAP directory, give access through groups, and clean up the portal database when someone leaves.
status: proven
checked: 2026-12-22
applies_to: HCL Digital Experience 9.5
sources:
  - url: https://help.hcl-software.com/digital-experience/9.5/CF240/deployment/manage/security/people/authorization/users_and_groups/adctnewu/
    quotes:
      - "Click the Administration menu icon. Then, click Access > Users and Groups."
      - "you must have at least the Editor@USERS role to create users and the Editor@USER_GROUPS role to create user groups"
      - "The user ID must be 3-60 characters in length."
      - "The password must be unique and 5-60 characters in length."
      - "Enter an email address for the new user. This field is not needed for successful creation of a new user."
      - "your LDAP configuration might place additional restrictions on user and group names"
      - "New User and New Group might not display in virtual portals"
  - url: https://help.hcl-software.com/digital-experience/9.5/CF240/get_started/plan_deployment/traditional_deployment/user_registry_consideration/
    quotes:
      - "The available user registries that you can add to the federated repository are LDAP user registries, database user registries, and custom user registries."
      - "Do not use the built-in file repository in a production environment."
  - url: https://help.hcl-software.com/digital-experience/9.5/CF240/deployment/manage/security/people/authorization/controlling_access/managing_users_groups/h_usrgrps_add_members/
    quotes:
      - "Search for the required user group or click the All Portal User Groups link to get a list of groups."
      - "Click the Add member button."
  - url: https://help.hcl-software.com/digital-experience/9.5/CF240/deployment/manage/security/people/authorization/users_and_groups/
    quotes:
      - "This information is static for the authentication session of the user."
      - "Use the impersonation feature to access another user's system as though you are that user."
      - "The user who is doing the impersonation might get more permissions than initially granted to them."
  - url: https://help.hcl-software.com/digital-experience/9.5/CF240/deployment/manage/security/people/authorization/controlling_access/managing_users_groups/h_usrgrps_delete/
    quotes:
      - "To delete a user, click All Authenticated Portal Users."
      - "A dialog box warns that the selected user or group information and all private data will be removed from the database."
  - url: https://help.hcl-software.com/digital-experience/9.5/CF240/deployment/manage/security/people/authorization/controlling_access/managing_users_groups/h_usrgrps_remove_member/
    quotes:
      - "Removing members from a group does not delete them from HCL Portal."
      - "Click the Remove icon for the user or group that you want to remove from the group."
  - url: https://help.hcl-software.com/digital-experience/9.5/CF240/deployment/manage/security/people/authorization/users_and_groups/adxmltsk_del_usrs_grps/
    quotes:
      - "they are deleted from both the user registry and from the database"
      - "Deleting a user or group directly from the configured user registry does not remove the database entry."
      - "The XML sample file CleanupUsers.xml shows an example of how you can export such users and groups."
      - "Make a backup copy of your portal database."
      - "all customization is lost for the deleted users and groups"
      - "HCL Portal does not remove entries from its database when users or groups are muted in the user registry"
      - "All users and groups that remain in the file are removed from the database in the following import step."
  - url: https://help.hcl-software.com/digital-experience/9.5/CF240/manage_content/wcm_configuration/wcm_adm_tools/wcm_member_fixer/
    quotes:
      - "check whether any users or groups that are referenced in HCL Web Content Manager items have been renamed or deleted and fix these references"
      - "if a member is deleted and another member is created with the same distinguished name, the two members will have different unique IDs"
      - "When a member that has been given permissions on a library is deleted, the member permissions are entirely removed from the library"
  - url: https://help.hcl-software.com/digital-experience/9.5/CF240/manage_content/wcm_configuration/wcm_adm_tools/wcm_member_fixer/wcm_admin_member-fixer/
    quotes:
      - "./ConfigEngine.sh run-wcm-admin-task-member-fixer -DPortalAdminId=username -DPortalAdminPwd=password -DWasUserId=username -DWasPassword=password -Dlibrary=\"MyLibrary\""
      - "the fixes made by the member fixer task when run in fix mode may not be easy to undo"
      - "-Dlibrary=\"MyLibrary\" -Dfix=true"
      - "append -DinvalidDn=update to the command"
      - "with the portal administrator user distinguished name"
      - "run the following command from the wp_profile_root/ConfigEngine directory"
      - "replacing the option -Dlibrary=libraryName with the option -DallLibraries=true"
      - "When running this task on a virtual portal you must add either -DVirtualPortalHostName=name or -DVirtualPortalContext=context to the command."
  - url: https://help.hcl-software.com/digital-experience/9.5/CF240/deployment/manage/security/people/authorization/users_and_groups/impersonation/impers_user_canrunas/
    quotes:
      - "If you use virtual resources to assign the Can Run As User role, the user can also impersonate the administrator."
order: 2
---

Web Content Manager has no accounts of its own. It uses the portal's users and groups, which live in a user registry: an LDAP directory, a database or a custom one. The built-in file registry is not meant for production.[^2] If your company uses LDAP, create the person there with your normal process and start at [Give access through a group](#give-access-through-a-group).

## Create a user in the portal

You need at least the Editor role on the `USERS` resource.[^1]

1. Open the **Administration** menu and go to **Access > Users and Groups**.
2. Select the group the person should belong to.
3. Click **New User**.
4. Enter a user ID of 3 to 60 characters, a password of 5 to 60 characters, and the first and last name. The email address is optional.
5. Click **OK**.

An LDAP server behind the portal can demand longer names or passwords than the form does. In a virtual portal, the **New User** button may be missing if the Editor role was not assigned there.[^1]

## Give access through a group

1. In **Users and Groups**, search for the group or click **All Portal User Groups**.
2. Select the group and click **Add member**.
3. Tick the person and click **OK**.[^3]

The group then needs [a role on the content library](doc:ibm-web-content-manager/admin/roles#set-access-on-a-library).

WebSphere reads group membership at login and keeps it for the whole session.[^4] Ask the person to log out and in again before you look for a fault.

## Remove access

To take away one kind of access, open the group and click **Remove** next to the person. The account itself stays.[^6]

To delete the account, open **Users and Groups**, click **All Authenticated Portal Users**, select the person and click **Delete**. The portal warns that the user's information and all private data will be removed.[^5]

Where the account is deleted matters:

| Deleted in | What is left behind |
|---|---|
| The portal | No account. The user is removed from the registry and from the portal database |
| LDAP directly | An entry in the portal database |
| Nowhere, only locked in LDAP | The same entry |

That is how HCL describes it.[^7] If the portal writes to your company directory, the first row also means that a delete in the portal deletes the person's directory account. For a leaver, disable the account in LDAP and clean up the portal afterwards.

## Clean up after leavers

Leftover portal entries are removed with the XML configuration interface. The sample file `CleanupUsers.xml` exports them, each marked for deletion.[^7]

1. Back up the portal database.
2. Run the export.
3. Delete from the exported file everyone you want to **keep**. All names still in the file are removed when you import it, along with their customization. Locked accounts are on the list too.
4. Import the file.

However the account was deleted, content items may still name the person in their access settings.[^8] The member fixer task finds these references. Run it from `wp_profile_root/ConfigEngine` for one library, or replace `-Dlibrary` with `-DallLibraries=true`. On a virtual portal you must also add `-DVirtualPortalContext=` or `-DVirtualPortalHostName=`:[^9]

```bash
./ConfigEngine.sh run-wcm-admin-task-member-fixer -DPortalAdminId=username -DPortalAdminPwd=password -DWasUserId=username -DWasPassword=password -Dlibrary="MyLibrary"
```

This form only reports. Adding `-Dfix=true` makes changes that may be hard to undo, so read the report first. Be careful with `-DinvalidDn=update`: it replaces missing people with the portal administrator.[^9]

Two more things to know. When someone with a role on a library is deleted, that role is removed from the library and the task cannot bring it back. And a new account with the same name is a different person to WCM, because each account has its own internal ID.[^8]

## Test what someone can see

The impersonation feature lets support staff use the portal as another user.[^4] Grant it only for named groups. If you assign **Can Run As User** through the virtual resources, that person can also act as the administrator.[^10]
