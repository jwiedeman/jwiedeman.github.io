---
title: Roles and permissions
summary: "Grav has no built-in roles. You combine api.* permissions, put them in groups, and can narrow them page by page."
status: proven
checked: 2026-12-22
sources:
  - url: https://learn.getgrav.org/2/advanced/groups-and-permissions
    quotes:
      - 'By default, Grav does not provide any group. You need to define them.'
      - 'Groups are defined in the user/config/groups.yaml file.'
      - 'it''s enough that a group provides a permission, and it will be added to the user''s permissions'
      - 'With groups, you can define a global permission and deny it on a user level'
  - url: https://learn.getgrav.org/2/api/authentication
    quotes:
      - 'Super user for the API; must be granted on its own, a blanket api grant does not include it'
      - 'Create, update, delete pages'
      - 'Upload, delete media'
      - 'Create, modify, delete users'
      - 'Modify configuration'
      - 'Install, remove, update packages'
      - 'Cache management'
      - 'Create, download, delete backups'
  - url: https://github.com/getgrav/grav-plugin-api/blob/1.1.43/README.md
    quotes:
      - 'Basic API access (required for all authenticated requests)'
      - 'the archive includes account hashes and config secrets'
      - 'they override the account-wide `api.pages.*` permissions for that page and everything below it'
      - 'is enough to save and delete that page (and its children, unless they set `inherit: false`)'
      - 'a matching group that denies wins outright'
      - 'Super admins are not affected by page rules'
      - 'a `-` denies every letter after it until the next `+`'
      - 'Letters map to `create`, `read`, `update`, `delete`, `publish`, `list`, and `media`'
      - 'applies to every signed-in user'
      - 'including a group granted `m`'
  - url: https://learn.getgrav.org/2/admin-panel
    quotes:
      - 'recursive tri-state picker (Allowed / Denied / Not-set)'
  - url: https://github.com/getgrav/grav-plugin-api/blob/1.1.43/classes/Api/PermissionResolver.php
    quotes:
      - '"api.pages" implicitly covers "api.pages.read"'
  - url: https://learn.getgrav.org/2/api/endpoints/configuration
    quotes:
      - 'writes to system, security and plugins/api, and any access to the tool-managed scheduler and backups scopes, also need an API super user'
  - url: https://learn.getgrav.org/2/api/endpoints/users
    quotes:
      - 'Requires a super admin, since group membership can grant any permission.'
      - 'It is the storage key and cannot be changed later.'
  - url: https://github.com/getgrav/grav-plugin-login/blob/3.13.13/README.md
    quotes:
      - 'Users who have any of the listed ACL roles enabled will have access to the page.'
      - 'You can add ACL to any page by typing something like below into the page header'
      - 'is served by the web server without invoking Grav and cannot be blocked from PHP'
  - url: https://github.com/getgrav/grav-plugin-login/blob/3.13.13/login.yaml
    quotes:
      - 'parent_acl: false # Look to parent `access` rules for access requirements'
      - 'protect_protected_page_media: false'
  - url: https://github.com/getgrav/grav-plugin-api/blob/1.1.43/classes/Api/Controllers/GpmController.php
    quotes:
      - "private const PERMISSION_WRITE = 'api.gpm.write';"
      - 'public function upgrade(ServerRequestInterface $request): ResponseInterface { $this->requirePermission($request, self::PERMISSION_WRITE);'
order: 3
---

Grav ships no groups[^1] and no ready-made roles such as Editor or Author. An account has a set of permissions, given directly or through groups. In the admin, each permission on a user is Allowed, Denied or Not set.[^4]

## The permissions that matter

`api.access` is needed for everything else.[^3]

| Permission | Allows [^2] |
|---|---|
| `api.pages.write` | Create, change and delete pages |
| `api.media.write` | Upload and delete media |
| `api.config.write` | Change configuration |
| `api.users.write` | Create, change and delete users |
| `api.gpm.write` | Install, update and remove plugins and themes, and upgrade Grav itself [^10] |
| `api.system.write` | Clear the cache |
| `api.system.backup` | Create, download and delete backups |
| `api.super` | Everything |

Most have a `.read` version. Granting `api.pages` covers both read and write.[^5]

Three of these are stronger than they sound:

- **`api.gpm.write`** installs plugins, which are PHP code running on your server. Treat it like a super administrator.
- **`api.system.backup`** downloads an archive with password hashes and configuration secrets in it.[^3]
- **`api: true`** as a shortcut grants every permission except `api.super`,[^2] because each one inherits from the level above it.[^5] That includes the two in this list.

`api.config.write` is narrower than it looks. The system, security and API plugin settings still need a super administrator.[^6]

## Set up an editor group

Groups live in `user/config/groups.yaml`.[^1] Only a super administrator can create one in the admin, and its name cannot be changed later.[^7]

```yaml
editors:
  readableName: Editors
  description: Write pages and upload images
  access:
    api:
      access: true
      pages:
        read: true
        write: true
      media:
        read: true
        write: true
```

Then add the group to each account:

```yaml
groups:
  - editors
```

If someone is in several groups, a permission from any one of them counts. A setting on the account itself wins over the groups, so you can deny one thing to one person.[^1]

## Limit people to part of the site

Page rules in frontmatter override the account's page permissions for that page and everything below it:[^3]

```yaml
permissions:
  groups:
    handbook: 'ud'
```

Members of `handbook` can now update and delete here even if their account can only read pages elsewhere. The letters stand for create, read, update, delete, publish and list, with `m` for media.[^3]

Rules can also take rights away. A minus sign denies the letters after it, and `defaults` means every signed-in user, so `defaults: '-d'` stops people from deleting the page. **Here a denial wins over any grant**, which is the opposite of how groups combine on an account: adding that line would stop the `handbook` group too. Super administrators ignore page rules.[^3]

## Members-only pages

What visitors may read is a separate system, run by the Login plugin. Add this to the page:[^8]

```yaml
access:
  site.login: true
```

If you list several permissions, any one of them is enough.[^8] Two defaults catch people out:[^9]

- **Pages below a protected page stay public.** Turn on `parent_acl` in the Login plugin, or repeat the rule on every page.
- **Images and files on a protected page can still be opened by address.** `protect_protected_page_media` is off, and turning it on does not stop a direct request that the web server answers without Grav.[^8] Keep confidential files out of `user/pages`.
