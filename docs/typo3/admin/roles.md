---
title: 'Roles and permissions'
summary: 'TYPO3 has no fixed roles. You build them from user groups, and one command creates two ready-made ones, Editor and Advanced Editor.'
status: proven
checked: 2026-12-22
sources:
  - url: https://docs.typo3.org/m/typo3/reference-coreapi/14.3/en-us/Administration/UserManagement/Groups/Index.html
    quotes:
      - 'to create pre-configured backend user groups without touching the TYPO3 backend.'
      - 'It is limited to creating two pre-configured backend user groups with permission presets applied.'
      - 'Use the dropdown in the module header to switch to the "Backend User Groups" submodule.'
  - url: https://github.com/TYPO3/typo3/blob/v14.3.14/typo3/sysext/install/Configuration/PermissionPreset/be_groups_editor.yaml
    quotes:
      - 'groupMods: - dashboard - web_layout - page_preview - records - media_management - user_setup'
      - 'dbMountpoints: - 1'
      - 'fileMountpoints: - "1:/user_upload/"'
      - '- header - text - textpic - image - textmedia - bullets - table - uploads - shortcut - list'
  - url: https://github.com/TYPO3/typo3/blob/v14.3.14/typo3/sysext/install/Configuration/PermissionPreset/be_groups_advanced_editor.yaml
    quotes:
      - '- web_FormFormbuilder - content_status - web_info_overview - web_info_translations'
      - '- redirects - user_setup - system_log'
      - '- div - html - form_formframework - felogin_login'
      - '- fe_groups - fe_users'
  - url: https://github.com/TYPO3/typo3/blob/v14.3.14/typo3/sysext/frontend/Configuration/TCA/tt_content.php
    quotes:
      - '''authMode'' => ''explicitAllow'''
  - url: https://github.com/TYPO3/typo3/blob/v14.3.14/typo3/sysext/core/Configuration/TCA/be_groups.php
    quotes:
      - '''default'' => ''readFolder,writeFolder,addFolder,renameFolder,moveFolder,deleteFolder,readFile,writeFile,addFile,renameFile,replaceFile,moveFile,copyFile,deleteFile'''
      - 'title, subgroup, --palette--;;authentication, --div--;core.form.tabs:recordpermissions'
      - 'db_mountpoints, file_mountpoints, file_permissions, category_perms'
  - url: https://github.com/TYPO3/typo3/blob/v14.3.14/typo3/sysext/core/Resources/Private/Language/locallang_tca.xlf
    quotes:
      - 'Tables chosen for writing automatically receive read access permissions.'
      - 'Inherit settings from groups'
      - 'Allowed fields'
      - 'Explicitly allow field values'
      - 'Allowed page types'
      - 'Page Tree Entry Points'
      - 'Directory: Delete recursively'
      - 'The user also needs permissions to view the page, see module "Permissions"'
  - url: https://docs.typo3.org/m/typo3/reference-coreapi/14.3/en-us/ApiOverview/Backend/AccessControl/AccessControlOptions/Index.html
    quotes:
      - 'Using this list it is possible to restrict users to working only in selected languages.'
      - 'By default users can edit records regardless of what language they are assigned to.'
      - 'This is the only access list that is also available for definition at user-level.'
      - 'This is the case, in particular, for all Administration and System modules, as well as the Sites modules.'
  - url: https://docs.typo3.org/m/typo3/reference-coreapi/14.3/en-us/ApiOverview/Backend/AccessControl/UsersAndGroups/Index.html
    quotes:
      - 'the more groups a user is a member of, the more access is granted to him.'
      - 'each group can include sub-groups'
  - url: https://docs.typo3.org/m/typo3/reference-coreapi/14.3/en-us/Administration/PermissionsManagement/GeneralRecommendations/Index.html
    quotes:
      - 'Configure permissions only through the backend user groups.'
  - url: https://docs.typo3.org/m/typo3/reference-coreapi/14.3/en-us/Administration/PermissionsManagement/ExampleConfiguration/Index.html
    quotes:
      - 'permissions should only be assigned to users via role groups'
  - url: https://github.com/TYPO3/typo3/blob/v14.3.14/typo3/sysext/backend/Classes/Backend/ToolbarItems/ClearCacheToolbarItem.php
    quotes:
      - 'if ($isAdmin || ($userTsConfig[''options.''][''clearCache.''][''pages''] ?? false)) {'
      - 'Clearing of all caches is only shown if explicitly enabled via TSConfig'
  - url: https://github.com/TYPO3/typo3/blob/v14.3.14/typo3/sysext/belog/Configuration/Backend/Modules.php
    quotes:
      - '''system_log'' => [ ''parent'' => ''admin'''
      - '''access'' => ''user'''
  - url: https://github.com/TYPO3/typo3/blob/v14.3.14/typo3/sysext/redirects/Configuration/Backend/Modules.php
    quotes:
      - '''parent'' => ''link_management'', ''access'' => ''user'''
order: 3
---

Apart from [admin and system maintainer](doc:typo3/admin/access-overview#three-levels), a role in TYPO3 is a back-end user group with the rights you give it. Groups can contain other groups, and rights only add up,[^8] so no group can take away what another one grants.

## The two preset groups

`vendor/bin/typo3 setup:begroups:default` creates one or both of these.[^1] What they hold in 14.3.14:

| | Editor[^2] | Advanced Editor[^3] |
|---|---|---|
| Modules | Dashboard, Layout, Preview, Records, Media | Also forms, status, redirects, log |
| Content elements | Header, text, images, media, lists, tables, files, inserted records | Also menus, divider, Plain HTML, form, login |
| Website members | No | Yes, users and groups |

Correct three things before you use them:

- **Mounts.** Both start at the page with ID 1 and at the folder `user_upload`.[^2][^3] If your home page has another ID, the page tree stays empty.
- **Page permissions.** The command sets up the group, not the pages. Assign the group to the pages under [Administration > Permissions](doc:typo3/admin/access-overview#why-editors-cannot-see-a-new-page).
- **Plain HTML.** Advanced Editor allows it,[^3] which means scripts on the live site. Take it out unless the person needs it.

## Make a group of your own

Open **Administration > Users**, switch to the groups view in the module header and create a group.[^1] Most of the work is in these fields:

| Field | What to know |
|---|---|
| Inherit settings from groups | Starts from the rights of another group[^6] |
| Table permissions | Write access includes read access[^6] |
| Allowed fields | Fields hidden from non-admins until they are ticked here. A field an editor "cannot find" is usually missing from this list[^6] |
| Allowed page types | Which kinds of page they can create[^6] |
| Explicitly allow field values | Which content elements they can use.[^6] The content type has to be allowed one by one,[^4] so an element from a new extension stays hidden until you add it |
| Limit to languages | Empty means every language[^7] |
| Page Tree Entry Points | Where their page tree starts. The page must also be readable for them[^6] |
| Fileoperation permissions | New groups can add, change and delete files. Copying folders and deleting folders with their contents are off[^5] |

Most administration, system and site modules are missing from the module list, because they are for admins only.[^7] The log[^12] and the redirects[^13] can be granted.

## Keep groups manageable

TYPO3 advises setting rights on groups and never on user records.[^9] For more than one site or team, its own example uses small groups for single purposes, such as one mount or one language, combined into role groups. Users are given only the role group.[^10] When a site is added, you add one mount group and leave the rest alone.

## Let editors flush the page cache

Only admins see the button by default. Put this in the group's TSconfig field on the Options tab to give it to editors:[^11]

```typoscript
options.clearCache.pages = 1
```

It covers the page caches only. Emptying everything stays with admins unless you also set `options.clearCache.all = 1`.[^11] Leave that off: a busy site is slow until its caches are filled again.
