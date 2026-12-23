---
title: Roles and permissions
summary: "What the roles of a standard Drupal site can do, which permissions amount to full control, and how to build a role of your own."
status: proven
checked: 2026-12-22
sources:
  - url: https://github.com/drupal/drupal/blob/12.0.1/core/profiles/standard/config/install/user.role.anonymous.yml
    quotes:
      - 'permissions: - ''access content'' - ''use text format restricted_html'''
  - url: https://github.com/drupal/drupal/blob/12.0.1/core/profiles/standard/config/install/user.role.authenticated.yml
    quotes:
      - '- ''access content'' - ''delete own files'' - ''use text format basic_html'''
  - url: https://github.com/drupal/drupal/blob/12.0.1/core/profiles/standard/config/install/user.role.content_editor.yml
    quotes:
      - '- ''access administration pages'' - ''access content overview'''
      - '- ''revert all revisions'' - ''view all revisions'' - ''view own unpublished content'''
  - url: https://github.com/drupal/drupal/blob/12.0.1/core/profiles/standard/config/install/user.role.administrator.yml
    quotes:
      - 'label: Administrator weight: 3 is_admin: true'
  - url: https://github.com/drupal/drupal/blob/12.0.1/core/modules/node/src/NodePermissions.php
    quotes:
      - '%type_name: Create new content'
      - '%type_name: Edit own content'
      - '%type_name: Edit any content'
  - url: https://github.com/drupal/drupal/blob/12.0.1/core/modules/user/src/UserAccessControlHandler.php
    quotes:
      - 'Administrators can view/update/delete all user profiles.'
  - url: https://github.com/drupal/drupal/blob/12.0.1/core/modules/user/user.permissions.yml
    quotes:
      - 'This includes editing all user information, changes of email addresses and passwords'
      - 'title: ''Administer roles and permissions'' restrict access: true'
  - url: https://github.com/drupal/drupal/blob/12.0.1/core/modules/user/src/Entity/Role.php
    quotes:
      - 'label_collection: new TranslatableMarkup(''Roles''),'
  - url: https://github.com/drupal/drupal/blob/12.0.1/core/modules/config/config.permissions.yml
    quotes:
      - 'title: ''Import configuration'' restrict access: true'
  - url: https://github.com/drupal/drupal/blob/12.0.1/core/modules/filter/src/FilterPermissions.php
    quotes:
      - 'This permission may have security implications depending on how the text format is configured.'
  - url: https://git.drupalcode.org/project/asset_injector/-/raw/8.x-2.25/asset_injector.permissions.yml
    quotes:
      - 'title: "Administer JS Assets"'
  - url: https://github.com/drupal/drupal/blob/12.0.1/core/modules/node/node.permissions.yml
    quotes:
      - 'To revert a revision, you also need permission to edit the content item.'
      - 'View, edit and delete all content regardless of permission restrictions.'
      - 'Edit the published status of a node across all content types.'
      - 'Promote, change ownership, edit revisions, and perform other tasks across all content types.'
  - url: https://www.drupal.org/api-d7/node.json?field_project_machine_name=role_delegation
    quotes:
      - 'This module allows site administrators to grant specific roles the authority to assign selected roles to users'
  - url: https://packages.drupal.org/files/packages/8/p2/drupal/role_delegation.json
    quotes:
      - '"version":"1.7.0"'
      - '"drupal/core":"^10.3 || ^11"'
  - url: https://git.drupalcode.org/project/google_tag/-/raw/2.1.0/google_tag.permissions.yml
    quotes:
      - 'title: ''Administer Google Tag containers'''
  - url: https://github.com/drupal/drupal/blob/12.0.1/core/modules/user/user.links.action.yml
    quotes:
      - 'title: ''Add role'' appears_on: - entity.user_role.collection'
  - url: https://github.com/drupal/drupal/blob/12.0.1/core/modules/user/user.links.task.yml
    quotes:
      - 'title: ''Permissions'' route_name: entity.user_role.edit_permissions_form'
  - url: https://github.com/drupal/drupal/blob/12.0.1/core/modules/content_moderation/src/Permissions.php
    quotes:
      - '%workflow workflow: Use %transition transition.'
order: 3
---

Drupal has few ready-made roles, because it expects each site to make its own. These are the roles of a new site installed with the Standard profile of Drupal 12.0.1:

| Role | Starts with |
|---|---|
| Anonymous user | Viewing published content [^1] |
| Authenticated user | The same, plus deleting their own files and writing in Basic HTML [^2] |
| Content editor | The administration pages, the content and file lists, URL aliases, and old versions of content [^3] |
| Administrator | Everything [^4] |

**Content editor may not be able to edit your content.** The rights to create, edit and delete exist separately for every content type,[^5] and the role as installed names none.[^3] It cannot restore an old version either until it may edit that content.[^12] After you add a content type, open **People > Permissions** and tick its boxes for each role that works on it.

## Permissions that give away more than they say

| Permission | Why to be careful |
|---|---|
| **Administer users** | Covers every account, including administrators and user 1, with their email addresses and passwords [^6][^7] |
| **Administer roles and permissions** | The holder can give themselves anything else [^7] |
| **Import configuration** | Roles are configuration,[^8] so an import can change them [^9] |
| **Use the Full HTML text format** | Drupal warns that a format may be a security risk, depending on how it is set up [^10] |
| **Administer JS Assets** (Asset Injector) | Runs any script for every visitor [^11] |
| **Bypass content access control** | Views, edits and deletes all content, whatever else is unticked [^12] |

**Administer users is close to being an administrator.** Someone who holds it can set a new password for an administrator's account and log in with it. Do not give it to a client contact so that they can "just add editors". The Role Delegation module lets a role hand out only the roles you name.[^13] Its latest release, 1.7.0, supports Drupal 10.3 and 11 but not yet 12.[^14]

To let a marketer manage tags, give **Administer Google Tag containers**[^15] rather than a broad role. It still lets them load any tag, so treat it as a trusted right.

## Make a role of your own

1. Go to **People > Roles** and click **Add role**.[^16]
2. Open the role's **Permissions** tab,[^17] which shows that role alone. The full grid with every role is easy to misclick.
3. For each content type, choose between **Edit own content** and **Edit any content**.[^5]
4. Test with a real account that has only this role. Your own account proves nothing if it is an administrator.

If some people write and others publish, use the Content Moderation module instead of splitting edit rights. It adds a permission for each step, such as moving from Draft to Published.[^18] Do not add **Administer content** to solve a publishing problem. It also covers changing ownership and other tasks for all content types.[^12] **Administer node published status** is narrower.[^12]

## Roles that go back after a deployment

A role and its permissions are configuration, not content.[^8] If your deployments import configuration, a box ticked on the live site is undone by the next import, unless you export it and commit it first. Which role a person has is content, so it stays.
