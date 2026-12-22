---
title: Roles and permissions
summary: Simple mode gives a group every editing right or none. Advanced mode splits them up, and cannot be switched off again.
status: proven
checked: 2026-12-22
sources:
  - url: https://github.com/concretecms/concretecms/blob/9.5.8/concrete/config/concrete.php
    quotes:
      - '@var string The permission model (simple|advanced) */ ''model'' => ''simple'','
  - url: https://github.com/concretecms/concretecms/blob/9.5.8/concrete/single_pages/dashboard/system/permissions/site.php
    quotes:
      - 'Anyone may view the website.'
      - 'Only registered users may view the website.'
      - 'Only the administrative group may view the website.'
      - 'Choose which users and groups may edit your site. Note: These settings can be overridden on specific pages.'
      - 'Your site does not use the simple permissions model. You must change your permissions for each specific page and content area.'
  - url: https://github.com/concretecms/concretecms/blob/9.5.8/concrete/controllers/single_page/dashboard/system/permissions/site.php
    quotes:
      - '''edit_page_permissions'', ''delete_page'','
      - '''approve_page_versions'', ''add_subpage'', ''move_or_copy_page'','
  - url: https://github.com/concretecms/concretecms/blob/9.5.8/concrete/src/Package/StartingPointPackage.php
    quotes:
      - '$dashboard->assignPermissions($g3, [''view_page'']);'
      - '''delete_file_folder_files'', ''delete_file_folder'', ''add_file'','
  - url: https://documentation.concretecms.org/9-x/user-guide/permissions/advanced-permissions
    quotes:
      - 'Once Advanced Permissions have been enabled on a site, you cannot revert to Simple Permissions.'
      - 'Back up your database before enabling it.'
      - 'navigate to Dashboard > System & Settings > Permissions & Access > Advanced Permissions. Click Enable Advanced Permissions in the page that appears.'
      - 'Exclusion always wins. A user who belongs to an included group but is also excluded individually is denied.'
      - 'Any permission can be limited to a time window, optionally repeating'
      - 'The page inherits the permissions set on the page above it.'
      - 'The page uses the permissions set on its page type''s Page Type Defaults.'
      - 'Note that the page will no longer pick up later changes made to its parent.'
      - 'click the page settings (gear) icon and click Permissions'
      - 'Because it is evaluated per page rather than fixed to an account, a single rule can grant each author control of their own pages.'
      - 'Enabling it also makes Workflows available, which let you require approval before certain actions take effect.'
      - 'The same control lets you preview the page as a specific user.'
  - url: https://github.com/concretecms/concretecms/blob/9.5.8/concrete/config/install/base/permissions.xml
    quotes:
      - 'Ability to make edits to at least some of the content in the page.'
      - 'Can publish an unapproved version of the page.'
      - 'Warning: by granting this a user could give themselves more access.'
      - 'Ability to change anything in the Page Properties menu.'
      - 'handle="access_sitemap" name="Access Sitemap" package="" category="sitemap"> <access> <group name="Administrators" description=""/>'
      - 'handle="access_task_permissions" name="Access Task Permissions" package="" category="admin"> </permissionkey>'
  - url: https://documentation.concretecms.org/9-x/user-guide/permissions/workflow
    quotes:
      - 'It is a single-step approval process that can be attached to any permission item on a page.'
      - 'After creation, you attach the workflow to specific page permissions.'
  - url: https://github.com/concretecms/concretecms/blob/9.5.8/concrete/config/install/base/single_pages/dashboard.xml
    quotes:
      - 'name="Site Access" path="/dashboard/system/permissions/site"'
      - 'name="Task Permissions" path="/dashboard/system/permissions/tasks"'
      - 'name="File Manager Permissions" path="/dashboard/system/files/permissions"'
      - 'name="Workflows" path="/dashboard/system/permissions/workflows"'
  - url: https://github.com/concretecms/concretecms/blob/9.5.8/concrete/single_pages/dashboard/system/files/permissions.php
    quotes:
      - 'if ($tp->canAccessTaskPermissions())'
order: 3
---

Concrete has no fixed roles. You make [groups](doc:concrete-cms/admin/access-overview) and give them rights, in one of two modes. A new site is in simple mode.[^1]

## Simple mode

Go to **Dashboard → System & Settings → Permissions & Access → Site Access**.[^8] It has two settings:[^2]

- **Viewing Permissions:** Public, Members (logged-in users) or Private (administrators).
- **Edit Access:** a checkbox for each group.

The checkbox is all or nothing. A checked group can edit, publish, move and delete pages, and change their permissions.[^3] You cannot make a writer who needs approval in this mode. You can override the settings on single pages.[^2]

The checkbox covers pages only. On a new site, the dashboard and uploading files stay with Administrators,[^4] and so does the sitemap.[^6] An editor group that has to add images needs rights under **Dashboard → System & Settings → Files → File Manager Permissions**, and sitemap access under **Permissions & Access → Task Permissions**.[^8] Only the original `admin` account can change these at first, because both pages ask for a right[^9] that no group starts with.[^6]

## Advanced mode

Turn it on under **Dashboard → System & Settings → Permissions & Access → Advanced Permissions**. **You cannot go back**, so back up the database and try it on a copy first.[^5] The Site Access page stops working, and rights are then set page by page.[^2]

To set them, open the page, click the gear icon and choose **Permissions**. A page takes its rights from one of three places:[^5]

| Source | Effect |
|---|---|
| By area of site | Copies the page above it, and follows later changes there |
| From page type defaults | Follows the settings of the page type |
| Manually | Has its own list, and stops following the page above |

Set rights on a few high-level pages and let the rest inherit. Each manual page is one more to remember when a team changes.

These rights matter most when you split up editing:[^6]

| Right | Allows |
|---|---|
| Edit Contents | Changing blocks on the page |
| Edit Properties | Changing anything in the page properties menu, which includes attributes that [print scripts](doc:concrete-cms/setup/add-scripts#one-page) |
| Approve Changes | Publishing a version |
| Edit Permissions | Changing this list, so people who have it can give themselves the rest |

For a writer who cannot publish, give Edit Contents and hold back Approve Changes and Edit Permissions.

Advanced mode also adds three tools:[^5]

- **Excluded** entries, which always beat included ones. One person can be shut out without changing the group.
- **Time limits** on any right, which can repeat.
- **Page Owner**, which lets each author manage only their own pages.

To check the result, preview the page as a given user from the page settings.[^5]

## Approval steps

Workflows need advanced mode.[^5] The built-in one has a single approval step. Create it under **Dashboard → System & Settings → Permissions & Access → Workflows**,[^8] then attach it to a right on a page, such as Delete.[^7] A workflow that is not attached to anything does nothing.
