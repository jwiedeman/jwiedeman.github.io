---
title: 'How access works'
summary: 'A back-end user needs three things at once: the right level or group, a mount that shows the page or folder, and permission on the page itself.'
status: proven
checked: 2026-12-22
sources:
  - url: https://docs.typo3.org/m/typo3/reference-coreapi/14.3/en-us/ApiOverview/Backend/AccessControl/AccessControlOptions/Index.html
    quotes:
      - 'the access lists for the groups are "added" together.'
      - 'A DB mount will appear only if the page permissions allow the user at least read access to the mounted page (and subpages).'
      - 'Every page has permissions for owner, group and everybody in these five categories'
      - 'The owner group will be set to the first listed user group configured for the users record (if any).'
      - 'A user must be "admin" or the owner of a page in order to edit its permissions.'
      - 'Access list don''t apply to admin users.'
      - '"Admin" users do not need mount points.'
      - 'telling the Core from which "start page" to draw the tree(s)'
      - 'it is possible to set the "exclude" property to "1". This ensures that the field is hidden to users by default.'
  - url: https://docs.typo3.org/m/typo3/reference-coreapi/14.3/en-us/ApiOverview/Backend/AccessControl/UsersAndGroups/Index.html
    quotes:
      - 'There''s no other level between admin and ordinary users.'
      - 'a user with access to TypoScript can run arbitrary PHP code on the server'
      - 'an admin user can access every single feature of the TYPO3 backend'
  - url: https://docs.typo3.org/m/typo3/reference-coreapi/14.3/en-us/Administration/UserManagement/Index.html
    quotes:
      - 'there are "frontend users", who are web site visitors, and "backend users", who are editors and administrators.'
  - url: https://docs.typo3.org/m/typo3/reference-coreapi/14.3/en-us/Administration/UserManagement/BackendPrivileges/Index.html
    quotes:
      - 'The first backend admin created during installation will automatically be a system maintainer as well.'
      - 'System > Settings > Manage System Maintainers'
      - 'This will give all admin users system maintainer access.'
  - url: https://github.com/TYPO3/typo3/blob/v14.3.14/typo3/sysext/core/Documentation/Changelog/14.2/Feature-109365-IntroduceModuleAccessGatesForBackendModules.rst
    quotes:
      - 'grants access only to system maintainers'
      - 'grants access only to admin users'
  - url: https://github.com/TYPO3/typo3/blob/v14.3.14/typo3/sysext/install/Configuration/Backend/Modules.php
    quotes:
      - '''system_settings'' => [ ''parent'' => ''system'', ''access'' => ''systemMaintainer'''
  - url: https://github.com/TYPO3/typo3/blob/v14.3.14/typo3/sysext/extensionmanager/Configuration/Backend/Modules.php
    quotes:
      - '''parent'' => ''system'', ''access'' => ''systemMaintainer'''
  - url: https://github.com/TYPO3/typo3/blob/v14.3.14/typo3/sysext/tstemplate/Configuration/Backend/Modules.php
    quotes:
      - '''parent'' => ''site'', ''access'' => ''admin'''
  - url: https://github.com/TYPO3/typo3/blob/v14.3.14/typo3/sysext/beuser/Configuration/Backend/Modules.php
    quotes:
      - '''backend_user_management'' => [ ''parent'' => ''admin'''
      - '''permissions_pages'' => [ ''parent'' => ''admin'''
      - '''access'' => ''admin'''
  - url: https://github.com/TYPO3/typo3/blob/v14.3.14/typo3/sysext/core/Classes/DataHandling/PagePermissionAssembler.php
    quotes:
      - '[''group''] ?? ''show,edit,new,editcontent'''
      - '[''everybody''] ?? '''''
  - url: https://docs.typo3.org/m/typo3/reference-coreapi/14.3/en-us/Administration/UserManagement/PagePermissions/Index.html
    quotes:
      - 'This is managed using the Administration > Permissions module'
      - 'It is also possible to change owner, group and permissions recursively'
  - url: https://github.com/TYPO3/typo3/blob/v14.3.14/typo3/sysext/core/Documentation/Changelog/12.0/Feature-89917-InheritPageAccess.rst
    quotes:
      - 'It is now possible to copy page access permissions from the parent page, while creating new pages.'
  - url: https://github.com/TYPO3/typo3/blob/v14.3.14/typo3/sysext/install/Classes/Service/EnableFileService.php
    quotes:
      - 'public const INSTALL_TOOL_ENABLE_FILE_PATH = ''ENABLE_INSTALL_TOOL'';'
      - 'public const INSTALL_TOOL_ENABLE_FILE_LIFETIME = 3600;'
      - 'return Environment::isComposerMode() ? ''var/transient/'' : ''typo3conf/'';'
  - url: https://docs.typo3.org/m/typo3/reference-coreapi/14.3/en-us/Administration/Troubleshooting/TYPO3.html
    quotes:
      - 'the Install Tool can be accessed directly using the following address to create a new administrative user'
      - 'Maintenance > Create Administrative User'
order: 1
---

TYPO3 keeps website members ("frontend users") and staff ("backend users") apart.[^3] This page is about staff.

## Three levels

| Level | Can open | Set where |
|---|---|---|
| User | Only what their groups allow | Groups |
| Admin | Everything except the maintainer modules, with no page or field limits | The Admin switch on the user record |
| System maintainer | Also **System > Settings**, **Extensions** and the other modules that change the installation | **System > Settings > Manage System Maintainers** |

The three levels are built into the module system,[^5] and the settings[^6] and extension modules[^7] ask for the third. The first admin of a new installation is a maintainer too, and while a site runs in Development mode every admin is.[^4]

There is nothing between a user and an admin. TYPO3 explains why: whoever can edit TypoScript can run PHP on the server.[^2] For that reason the TypoScript modules[^8] and user management[^9] are for admins only and cannot be given to a group. If an agency has to change tags in TypoScript, it needs an admin account or a place in your deployment process. If that is too much, put a tag manager on the site once and let the agency work there.

## What a user needs to edit a page

All of these must be true:

1. **A group grants the module, the record type and the field.** Rights from several groups are added together, so another group can only give more. Many fields are hidden until a group allows them.[^1]
2. **A mount covers the place.** A page mount decides where the page tree starts, a file mount does the same for folders.[^1]
3. **The page itself allows it.** As with files on Unix, each page has an owner, a group and rights for everybody: show, edit content, edit page, delete and create pages below.[^1]

A mounted page without at least read permission does not appear at all.[^1] That is the usual reason for an empty page tree after a new group has been set up.

Admins skip all three checks.[^1] Never test permissions with an admin account. [Switch to the user](doc:typo3/admin/add-users#check-what-they-see) instead.

## Why editors cannot see a new page

A new page belongs to the person who made it, and to the first group in that person's user record.[^1] By default that group can view and edit the page, change its content and add pages below, but not delete it, and everybody else gets nothing.[^10] So a page made by an admin who is in no group is invisible to editors.

- **Repair it:** open **Administration > Permissions**, set the group and apply it to the levels below.[^11]
- **Prevent it:** put this in the page TSconfig of the site. The option exists since version 12.[^12]

```typoscript
TCEMAIN.permissions.groupid = copyFromParent
```

By the documentation, the owner of a page can change its permissions as well as an admin.[^1] In 14.3.14 the Permissions module opens only for admins,[^9] so in practice it is their job.

## Get in when no admin can

You need access to the server's files and the installation password.

1. Create an empty file named `ENABLE_INSTALL_TOOL` in `var/transient/` of a Composer installation, or `typo3conf/` of any other. TYPO3 ignores it once it is an hour old, and each use renews the hour.[^13]
2. Open `https://example.com/typo3/install` and sign in with the installation password.
3. Use **Maintenance > Create Administrative User**.[^14]
4. Delete the file.

Anyone with both can do the same, so [change the password when a maintainer leaves](doc:typo3/admin/add-users#remove-someone).
