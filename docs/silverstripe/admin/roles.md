---
title: Roles and permissions
summary: What each important permission opens, why "can edit but not publish" needs a module, and how to build a role and give it to a group.
status: proven
checked: 2026-12-22
sources:
  - url: https://userhelp.silverstripe.org/en/6/managing_your_website/managing_roles_and_permissions/
    quotes:
      - 'Roles are collections of permissions.'
      - 'Click the button Add Role. Enter the Title of the new role and appropriate permissions from the Permissions checklist.'
      - 'Click the button Add Group.'
      - 'Select the appropriate roles for your group and click the button Save.'
      - 'Author—create and edit content, but not publish.'
      - 'deleting a group does not delete its members'
  - url: https://github.com/silverstripe/silverstripe-cms/blob/6.3.5/code/Model/SiteTree.php
    quotes:
      - '// Default to relying on edit permission return $this->canEdit($member);'
      - 'Allow setting of page-specific access restrictions in the "Pages" section.'
      - 'Ability to edit any page on the site, regardless of the settings on the Access tab.'
      - 'Change site structure'
      - 'Useful for external collaborators without CMS access.'
  - url: https://github.com/silverstripe/silverstripe-assets/blob/3.3.6/src/File.php
    quotes:
      - 'Edit any file on the site, even if restricted'
  - url: https://github.com/silverstripe/silverstripe-siteconfig/blob/6.3.0/code/SiteConfig.php
    quotes:
      - 'Manage site configuration'
      - 'Ability to edit global access settings/top-level page permissions.'
  - url: https://github.com/silverstripe/silverstripe-admin/blob/3.3.2/code/SecurityAdmin.php
    quotes:
      - 'Allow viewing, adding and editing users, as well as assigning permissions and roles to them.'
      - 'Manage permissions for groups'
      - 'Apply roles to groups'
  - url: https://github.com/silverstripe/silverstripe-framework/blob/6.3.22/src/Security/Permission.php
    quotes:
      - 'These permissions can only be applied by ADMIN users, to prevent'
  - url: https://docs.silverstripe.org/en/6/changelogs/6.3.0/
    quotes:
      - 'could therefore edit a group whose members receive privileged permissions through an assigned PermissionRole, or by inheritance from a parent group'
      - 'A user without the ADMIN permission can no longer edit a group that grants ADMIN or APPLY_ROLES to its members'
      - 'SS-2026-001 Template injection RCE in userforms Severity: High'
      - 'SS-2026-002 Template injection RCE in advanced workflow Severity: High'
      - 'The medium severity fixes were only released for CMS 6.2.'
      - 'CVE-2026-91112 CMS_ACCESS_SecurityAdmin privilege escalation Severity: Medium'
  - url: https://github.com/symbiote/silverstripe-advancedworkflow/blob/7.2.8/src/Extensions/WorkflowApplicable.php
    quotes:
      - 'Content can never be directly publishable if there''s a workflow applied.'
  - url: https://github.com/silverstripe/silverstripe-framework/blob/6.3.22/src/Security/Group.php
    quotes:
      - '// Only show the "Roles" tab if permissions are granted to edit them,'
      - '// and at least one role exists'
      - 'Permission::grant($authorGroup->ID, ''CMS_ACCESS_CMSMain'');'
  - url: https://github.com/silverstripe/silverstripe-admin/blob/3.3.2/code/LeftAndMain.php
    quotes:
      - 'Access to all CMS sections'
      - 'Access to ''{title}'' section'
      - 'Overrules more specific access settings.'
  - url: https://github.com/symbiote/silverstripe-advancedworkflow/blob/7.2.8/src/DataObjects/WorkflowDefinition.php
    quotes:
      - '$publish = Permission::checkMember($member, ''ADMIN'');'
order: 3
---

A role is a saved set of permissions that you give to groups.[^1] It is a convenience. You can also tick permissions straight on a group, but then each group has to be changed by hand.

## What the important permissions open

| Permission | Code | What it allows |
|---|---|---|
| Access to "Pages" section[^10] | `CMS_ACCESS_CMSMain`[^9] | Open the page tree, and edit and publish pages that the access settings allow[^2] |
| Edit any page | `SITETREE_EDIT_ALL` | Edit every page, whatever its access settings say[^2] |
| Change site structure | `SITETREE_REORGANISE` | Drag pages to a new place in the tree[^2] |
| Manage access rights for content | `SITETREE_GRANT_ACCESS` | Change who can view or edit a page[^2] |
| View draft content | `VIEW_DRAFT_CONTENT` | See drafts without using the CMS, for outside reviewers[^2] |
| Edit any file | `FILE_EDIT_ALL` | Edit every file, even restricted ones[^3] |
| Manage site configuration | `EDIT_SITECONFIG` | Change **Settings**, including site-wide access[^4] |
| Access to "Security" section | `CMS_ACCESS_SecurityAdmin` | View, add and edit users[^5] |
| Access to all CMS sections | `CMS_ACCESS_LeftAndMain` | Open every section, over any narrower setting[^10] |

If a developer has added a field for a tag ID to **Settings**, `EDIT_SITECONFIG` is the permission to change it. The same permission controls who may edit the whole site, so it is too much for someone who only needs to update an ID.

## Editing without publishing needs a module

The user guide lists an "Author" who can edit but not publish.[^1] No permission does that on its own. The check for publishing falls back to the check for editing.[^2]

You need the `symbiote/silverstripe-advancedworkflow` module, which stops everyone but administrators[^11] from publishing a page directly once it has a workflow,[^8] or a developer who writes a `canPublish()` rule. If you use the module, bring it up to date, because the October 2026 releases fixed several serious holes in it and in the forms module.[^7]

## Create a role and give it to a group

1. In **Security > Roles**, click **Add Role**. Enter a title, tick the permissions and click **Create**.[^1]
2. In **Security > Groups**, click **Add Group**, enter a name and click **Create**.[^1]
3. Open the group's **Roles** tab, select the role and click **Save**.[^1]
4. Limit the group to its pages. See [editors can change every page by default](doc:silverstripe/admin/access-overview#editors-can-change-every-page-by-default).
5. Log in as a test user in that group and try to publish a page it should not touch.

The **Roles** tab is missing from a group until at least one role exists and you are allowed to apply roles.[^9] Deleting a group keeps its members, but they lose what the group gave them.[^1]

## Let someone else manage users

Access to the Security section covers users. Two more permissions, "Manage permissions for groups" and "Apply roles to groups", cover what groups can do.[^5] Only an administrator can hand out those two or `ADMIN`.[^6]

Since version 6.3, a person without `ADMIN` cannot edit a group that gives its members `ADMIN` or `APPLY_ROLES`.[^7] If a delegated manager lost access to a group after the update, this is why. The old check missed permissions that came through a role or a parent group.[^7] The fix also went to 6.2 as a patch, but not to 5.4,[^7] so look over your groups if you delegated this work.
