---
title: 'Groups, permissions and access'
summary: 'Concrete has groups in place of fixed roles. Simple mode gives a group every editing right or none, advanced mode splits them up for good, and the original admin account ignores both.'
status: proven
checked: 2026-12-22
sources:
  - url: https://github.com/concretecms/concretecms/blob/9.5.8/concrete/config/concrete.php
    quotes:
      - "@var string The permission model (simple|advanced) */ 'model' => 'simple',"
  - url: https://github.com/concretecms/concretecms/blob/9.5.8/concrete/src/Package/StartingPointPackage.php
    quotes:
      - 'The guest group represents unregistered visitors to your site.'
      - 'The registered users group represents all user accounts.'
      - "->setName(tc('GroupName', 'Administrators'))"
      - "$dashboard->assignPermissions($g3, ['view_page']);"
      - '$superuser = UserInfo::addSuperUser('
      - "'delete_file_folder_files', 'delete_file_folder', 'add_file',"
  - url: https://github.com/concretecms/concretecms/blob/9.5.8/concrete/src/User/User.php
    quotes:
      - 'now we populate also with guest information, since presumably logged-in users'
      - '$ug[GUEST_GROUP_ID] = GUEST_GROUP_ID;'
  - url: https://github.com/concretecms/concretecms/blob/9.5.8/concrete/config/install/base/single_pages/dashboard.xml
    quotes:
      - 'name="User Groups" path="/dashboard/users/groups"'
      - 'name="Site Access" path="/dashboard/system/permissions/site"'
      - 'name="Task Permissions" path="/dashboard/system/permissions/tasks"'
      - 'name="File Manager Permissions" path="/dashboard/system/files/permissions"'
      - 'name="Workflows" path="/dashboard/system/permissions/workflows"'
  - url: https://github.com/concretecms/concretecms/blob/9.5.8/concrete/src/Permission/Access/Entity/GroupEntity.php
    quotes:
      - 'foreach($group->getParentGroups() as $parentGroup) { $ingids[] = $parentGroup->getGroupID(); }'
  - url: https://documentation.concretecms.org/9-x/user-guide/permissions/advanced-permissions
    quotes:
      - 'Regardless of how permissions are set, the "admin" superuser will always have access'
      - 'It is a special user, not simply a user in your Administrators group - members of the Administrators group can be locked out, while admin cannot.'
      - 'Once Advanced Permissions have been enabled on a site, you cannot revert to Simple Permissions.'
      - 'Back up your database before enabling it.'
      - 'navigate to Dashboard > System & Settings > Permissions & Access > Advanced Permissions. Click Enable Advanced Permissions in the page that appears.'
      - 'Exclusion always wins. A user who belongs to an included group but is also excluded individually is denied.'
      - 'Any permission can be limited to a time window, optionally repeating'
      - 'The page inherits the permissions set on the page above it.'
      - "The page uses the permissions set on its page type's Page Type Defaults."
      - 'Note that the page will no longer pick up later changes made to its parent.'
      - 'click the page settings (gear) icon and click Permissions'
      - 'Because it is evaluated per page rather than fixed to an account, a single rule can grant each author control of their own pages.'
      - 'Enabling it also makes Workflows available, which let you require approval before certain actions take effect.'
      - 'The same control lets you preview the page as a specific user.'
  - url: https://github.com/concretecms/concretecms/blob/9.5.8/concrete/single_pages/dashboard/system/permissions/site.php
    quotes:
      - 'Anyone may view the website.'
      - 'Only registered users may view the website.'
      - 'Only the administrative group may view the website.'
      - 'Choose which users and groups may edit your site. Note: These settings can be overridden on specific pages.'
      - 'Your site does not use the simple permissions model. You must change your permissions for each specific page and content area.'
  - url: https://github.com/concretecms/concretecms/blob/9.5.8/concrete/controllers/single_page/dashboard/system/permissions/site.php
    quotes:
      - "'edit_page_permissions', 'delete_page',"
      - "'approve_page_versions', 'add_subpage', 'move_or_copy_page',"
  - url: https://github.com/concretecms/concretecms/blob/9.5.8/concrete/config/install/base/permissions.xml
    quotes:
      - 'Ability to make edits to at least some of the content in the page.'
      - 'Can publish an unapproved version of the page.'
      - 'Warning: by granting this a user could give themselves more access.'
      - 'Ability to change anything in the Page Properties menu.'
      - 'handle="access_sitemap" name="Access Sitemap" package="" category="sitemap"> <access> <group name="Administrators" description=""/>'
      - 'handle="access_task_permissions" name="Access Task Permissions" package="" category="admin"> </permissionkey>'
      - 'handle="access_user_search" name="Access User Search"'
      - 'handle="install_packages" name="Install Packages"'
      - 'handle="access_sitemap" name="Access Sitemap"'
  - url: https://github.com/concretecms/concretecms/blob/9.5.8/concrete/single_pages/dashboard/system/files/permissions.php
    quotes:
      - 'if ($tp->canAccessTaskPermissions())'
  - url: https://documentation.concretecms.org/9-x/user-guide/permissions/workflow
    quotes:
      - 'It is a single-step approval process that can be attached to any permission item on a page.'
      - 'After creation, you attach the workflow to specific page permissions.'
  - url: https://github.com/concretecms/concretecms/blob/9.5.8/concrete/src/Application/Service/Dashboard.php
    quotes:
      - "$c = Page::getByPath('/dashboard', 'ACTIVE');"
      - '$this->canRead = $cp->canViewPage();'
  - url: https://github.com/concretecms/concretecms/blob/9.5.8/concrete/controllers/single_page/dashboard/system/seo/codes.php
    quotes:
      - "if (!$this->token->validate('update_tracking_code'))"
order: 1
---

Concrete has no fixed roles. Accounts belong to groups, and you give the groups rights in one of two modes. A new site is in simple mode[^1] and has three groups:[^2]

| Group | Who is in it |
|---|---|
| Guest | Visitors who are not logged in |
| Registered Users | Every account |
| Administrators | People you put there |

Concrete counts logged-in users as members of Guest too,[^3] so a right given to Guest is a right for everyone.

For editors, make your own group under **Dashboard → Members → User Groups**.[^4] A right given to a group also covers the groups below it.[^5] If "Writers" sits under "Editors", writers can do everything editors can. To avoid that, keep the groups side by side.

## The admin account

The account created at installation[^2] is not an ordinary administrator. It passes every permission check. Members of the Administrators group can be locked out by a bad setting, and `admin` cannot.[^6]

Keep it for repairs. Store its password safely, give each person their own account in Administrators, and make sure `admin` does not belong to someone who might leave.

## Simple mode

Go to **Dashboard → System & Settings → Permissions & Access → Site Access**.[^4] It has two settings:[^7]

- **Viewing Permissions:** Public, Members (logged-in users) or Private (administrators).
- **Edit Access:** a checkbox for each group.

The checkbox is all or nothing. A checked group can edit, publish, move and delete pages, and change their permissions.[^8] You cannot make a writer who needs approval in this mode. You can override the settings on single pages.[^7]

The checkbox covers pages only. On a new site, the dashboard and uploading files stay with Administrators,[^2] and so does the sitemap.[^9] An editor group that has to add images needs rights under **Dashboard → System & Settings → Files → File Manager Permissions**, and sitemap access under **Permissions & Access → Task Permissions**.[^4] Only the original `admin` account can change these at first, because both pages ask for a right[^10] that no group starts with.[^9]

## Advanced mode

Turn it on under **Dashboard → System & Settings → Permissions & Access → Advanced Permissions**. **You cannot go back**, so back up the database and try it on a copy first.[^6] The Site Access page stops working, and rights are then set page by page.[^7]

To set them, open the page, click the gear icon and choose **Permissions**. A page takes its rights from one of three places:[^6]

| Source | Effect |
|---|---|
| By area of site | Copies the page above it, and follows later changes there |
| From page type defaults | Follows the settings of the page type |
| Manually | Has its own list, and stops following the page above |

Set rights on a few high-level pages and let the rest inherit. Each manual page is one more to remember when a team changes.

These rights matter most when you split up editing:[^9]

| Right | Allows |
|---|---|
| Edit Contents | Changing blocks on the page |
| Edit Properties | Changing anything in the page properties menu, which includes attributes that [print scripts](doc:concrete-cms/setup/add-scripts#one-page) |
| Approve Changes | Publishing a version |
| Edit Permissions | Changing this list, so people who have it can give themselves the rest |

For a writer who cannot publish, give Edit Contents and hold back Approve Changes and Edit Permissions.

Advanced mode also adds three tools:[^6]

- **Excluded** entries, which always beat included ones. One person can be shut out without changing the group.
- **Time limits** on any right, which can repeat.
- **Page Owner**, which lets each author manage only their own pages.

To check the result, preview the page as a given user from the page settings.[^6]

## Approval steps

Workflows need advanced mode.[^6] The built-in one has a single approval step. Create it under **Dashboard → System & Settings → Permissions & Access → Workflows**,[^4] then attach it to a right on a page, such as Delete.[^11] A workflow that is not attached to anything does nothing.

## Who can open the dashboard

The dashboard is a set of pages, and entering it takes the View right on them.[^12] Some actions need a separate right as well: opening the user search, the sitemap, or installing packages.[^9]

**Tracking Codes** has no such right. Its save action checks only the form token,[^13] so whoever can open that page can add a script to every public page. Treat the View right on it as you would the right to edit the theme.
