---
title: Roles and permissions
summary: A role needs the page-edit permission and must also be allowed on each template. One without the other gives no edit access.
status: proven
checked: 2026-12-22
sources:
  - url: https://processwire.com/docs/user-access/roles/
    quotes:
      - 'You should not give this role any access other than page-view permission.'
      - 'The guest role is automatically given to all anonymous site users.'
      - 'Superuser has all permissions regardless of what you assign with the superuser role.'
      - 'All users also inherit permissions assigned to the guest role.'
      - "they won't be able to actually edit any pages until a template also has that same role selected"
      - 'as editing the role in your admin at Access > Roles > your_role'
      - 'You can enable access control for a template from the template editor Access tab (Setup > Templates > your_template > Access).'
      - 'When not enabled, pages using the template inherit access from the closest parent page that has access control enabled.'
      - 'only roles that have at least page-edit permission are assignable for edit/add/create access'
  - url: https://processwire.com/docs/user-access/permissions/
    quotes:
      - 'For non-superusers, removing a page implies moving it to the trash.'
      - 'These permissions are not installed by default, but are recognized by the core and can be installed from Access > Permissions > Add New.'
      - 'User roles without this permission cannot make edits to existing published content or publish new content.'
      - 'this optional permission limits a user to editing only pages that they created'
      - 'Enables user to change the template used by a page.'
      - 'Enables a user to administer all other users in the system (except superusers).'
      - 'Change the name of published pages the user is allowed to edit.'
      - 'Use the image editor to manipulate (crop, resize, etc.) images.'
      - "if($user->hasPermission('permission-name', $page)) {"
  - url: https://github.com/processwire/processwire/blob/d55d6db6dc11be2e65babcc0eabe2818878799c3/wire/modules/Process/ProcessPermission/ProcessPermission.module
    quotes:
      - 'When NOT installed, permission is assumed if user already has edit access to described resource.'
      - 'As a result, if installed, this permission may remove existing access until it is assigned to roles.'
      - 'Install predefined system permissions'
  - url: https://processwire.com/docs/security/admin/
    quotes:
      - 'in the same way you would trust someone with ftp access to the site'
      - 'do not assign roles edit permission to the home template'
      - 'edit access assigned at the homepage inherits down through the tree'
      - 'ProcessWire also supports field-level access control'
      - 'clone the template to a new one, set the page to use it, and assign the necessary edit access to the new template'
  - url: https://processwire.com/blog/posts/new-user-admin-permissions-automatic-version-change-detection-and-more-2.6.10
    quotes:
      - 'a user must have that permission (in addition to user-admin permission) in order to edit "all" users in the site (superusers excluded, as before)'
      - 'The format is user-admin-[role], where [role] is the name of any role in your system.'
      - 'Now users with the members-manager role can create, edit and delete users with the members role.'
  - url: https://github.com/processwire/processwire/commit/95f47665dfb09635880336195b302948f471b576
    quotes:
      - 'Field administration (Setup > Fields) and field imports are now available to superusers only.'
order: 3
---

ProcessWire checks two things before someone can edit a page: does one of their roles have the `page-edit` permission, and is that role allowed on the page's template?[^1] Forgetting the second is the usual reason a new editor signs in and can edit nothing.

## Superuser and guest

Every installation has these two roles:[^1]

- **guest** is what every visitor has, signed in or not. Whatever you allow for guest, you allow for everyone. Give it `page-view` and nothing else.
- **superuser** can do everything, whatever boxes are ticked. The vendor says to trust such a person as you would someone with FTP access, and says the same of anyone who can edit content.[^4]

All other roles are yours to create. A person can have several, and gets the permissions of all of them.

## Give a role edit access

1. Open **[[fact:processwire#roles_path]]**,[^1] add a role such as `editor`, and tick `page-edit`. Add `page-delete` if they may move pages to the trash.[^2]
2. Open **Setup → Templates → [template] → Access** and turn access control on for the template.[^1]
3. Allow the role to edit, create or add children there. Only roles that already have `page-edit` can be chosen for this.[^1]

You can also do step 3 for many templates at once from the role's own screen.[^1]

A template without access control takes its access from the nearest parent page that has it.[^1] For that reason, do not give editors access on the **home** template: it passes down to every page below that has no access control of its own.[^4]

To open up a single page, such as the terms and conditions, clone its template, switch the page to the clone, and give the role access to that.[^4] Fields can have their own access settings too.[^4]

## Optional permissions take access away

Some permissions are not installed at first. You add them under **Access → Permissions → Add New**,[^2] in the section "Install predefined system permissions".[^3]

Watch for the ones marked with an asterisk there. Until such a permission is installed, anyone who can edit a page can do what it describes. Once it is installed, only roles that have it can.[^3] So the moment you install `page-publish`, your editors can no longer change published pages.[^2] Assign the permission to the right roles straight away.

| Permission | What it controls |
|---|---|
| `page-publish` | Publishing, and editing pages that are already published. Leave it off a role to make writers submit drafts |
| `page-edit-created` | Works the other way: a role that has it can edit only pages the person created |
| `page-rename` | Changing the name of published pages |
| `page-edit-images` | The image editor for cropping and resizing |

The table follows the vendor's permission list.[^2]

## Let someone manage users

`user-admin` lets a role manage every user except superusers.[^2] To narrow it to one group:[^5]

1. Install the permission `user-admin-all`. From then on, plain `user-admin` covers only users who have no role but guest.
2. Install `user-admin-[role]`, for example `user-admin-members`, and give it to the managing role along with `user-admin` and `page-edit`.

That person can then create, edit and delete users with the `members` role, but not a user who has other roles and lacks that one.

## Who can change tags and scripts

[Scripts live in template files](doc:processwire/setup/add-scripts), so no editor role reaches them. An editor can change a tag only if you made a field for it. Give the settings page that holds the field its own template, so that you decide who may edit it. Adding or changing fields themselves is for superusers only since version 3.0.261.[^6]

## Check a permission in a template

Pass the page as the second argument. Without it, you only learn that the person has the permission somewhere:[^2]

```php
<?php if($user->hasPermission('page-edit', $page)): ?>
<a href="<?= $page->editUrl() ?>">Edit this page</a>
<?php endif; ?>
```
