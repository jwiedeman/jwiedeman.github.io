---
title: Roles and permissions
summary: Permissions sit in roles, and a role needs three things to be useful, namely content access, web access and permission to open the app.
status: proven
checked: 2026-12-22
sources:
  - url: https://docs.magnolia-cms.com/product-docs/administration/iam/roles-and-access-control-lists/
    quotes:
      - 'the ACL with the longest pattern determines the permission'
      - 'The order of the rules isn’t considered.'
      - 'Of equally long patterns, the one that grants the broadest permissions is applied.'
      - 'In the Workspace access section, next to a workspace such as Website, click Add new to create a rule.'
      - 'In the Web access section of the role, click Add permission.'
      - 'Permission: Read-only, Read/Write or Deny access.'
      - 'When you duplicate roles, you must also configure app availability permissions for the new role.'
      - 'the new role inherits all JCR ACLs and Web access permissions from the original role'
      - 'In Magnolia 6.4.12 and earlier, admincentral-editor does not grant Get on /.resources/warp-frontend/*.'
      - 'Global Search and the Mark for deletion dialog show a login page instead of their content'
      - 'Get & Post on /.rest/warp/*, otherwise they cannot load or save content.'
      - 'Users who are already logged in keep the permissions they received at login.'
      - 'The following ACL first denies access to the complete website'
      - 'A custom role used without admincentral-editor needs these permissions:'
      - 'they need at least the Get & Post permissions to the root node'
      - 'click Role assignments in the action bar to view the users who have that role assigned to them'
      - 'This can be an exact node path or include subnodes through the use of the * wildcard.'
  - url: https://docs.magnolia-cms.com/product-docs/administration/iam/roles-groups-and-users/
    quotes:
      - 'In the Magnolia DX Core webapp, there are no pre-defined groups.'
      - 'In magnolia-core, however, these three default groups (JCR primary type mgnl:group) are available:'
      - 'Allows users to enter the Admincentral'
      - 'Allows users to access and update content in the website workspace and access the /page-app-editor path.'
      - 'Allows users to edit assets (stored in the dam workspace).'
      - 'Allow users to access update content in the marketings-app workspace.'
      - 'REST editor role.'
      - 'A user with unrestricted access to all content everywhere.'
  - url: https://docs.magnolia-cms.com/product-docs/administration/iam/users/
    quotes:
      - 'Users can have both roles and groups.'
      - 'Groups can have groups and roles.'
      - 'Roles can have only Access Control Lists (ACLs).'
      - 'That’s why you shouldn’t publish the anonymous role.'
      - 'allowing read access to all on the public instance, while denying the same on the author instance'
      - 'click User permissions in the action bar to view the permissions granted to that user'
  - url: https://docs.magnolia-cms.com/product-docs/administration/iam/default-permissions/
    quotes:
      - 'Installed by the workflow module (DX Core). Allows publishing of content.'
      - 'Installed by the workflow module (DX Core). Allows editing of content.'
      - 'The default permissions are just an example how to grant permissions in a typical website.'
      - 'However, for production use, you should create a custom REST role.'
  - url: https://docs.magnolia-cms.com/product-docs/administration/security/
    quotes:
      - 'Get & Post - Grants the HTTP GET, PUT, POST, and DELETE methods for a given URI.'
  - url: https://docs.magnolia-cms.com/product-docs/apps/list-of-apps/security-app/
    quotes:
      - 'Access the Security app from the App Launcher: Admin > Security.'
      - 'Only users assigned the superuser role have permission to access the subapps.'
  - url: https://docs.magnolia-cms.com/product-docs/Administration/IAM/App-permissions/
    quotes:
      - 'Members of the role can see the app in the launcher and can start the app.'
      - 'Create a permissions node under the app descriptor.'
  - url: https://docs.magnolia-cms.com/product-docs/Modules/List-of-modules/REST-module/REST-security/
    quotes:
      - 'the REST editor role grants GET/POST permissions to REST services APIs (nodes, properties), for a limited set of workspaces'
order: 1
---

Users can have groups and roles, groups can contain groups and roles, and only roles hold permissions.[^3] You manage all three in [[fact:magnolia#security_app_path]], which by default only a superuser can use.[^6]

## The three parts of a role

A user who "has the role" but still cannot work is usually missing one of these:

| Part | Controls | Where it is set |
|---|---|---|
| Workspace access | Reading and changing content, by path: Read-only, Read/Write or Deny[^1] | In the role |
| Web access | Which URLs may be requested, including AdminCentral[^1] | In the role |
| App permission | Which apps appear in the launcher and can be started[^7] | In the app's configuration, not the role |

"Get & Post" on a URL also allows PUT and DELETE.[^5] Take care with it on `/.rest` paths.

## Default roles

Magnolia calls its default permissions an example to adapt.[^4] The ones you will meet most are these:[^2]

| Role | Gives |
|---|---|
| `admincentral-editor` | Entry to AdminCentral |
| `pages-app-editor` | Editing in the `website` workspace |
| `asset-editor` | Editing assets in the `dam` workspace |
| `marketingTag-editor` | Editing marketing tags |
| `rest-editor` | Read and write through the nodes and properties REST APIs, for a limited set of workspaces[^8] |
| `superuser` | Everything |

`workflow-editor` and `workflow-publisher` come with the DX Core workflow module.[^4] The core also has the groups `developers`, `editors` and `publishers`, but Magnolia's documentation says the DX Core webapp has no predefined groups,[^2] so look in your own Security app before relying on them. For REST in production, Magnolia advises a custom role.[^4]

## Limit a role to part of a site

1. In the Security app, select the role and click **Edit role**, or create a role.
2. Under **Workspace access**, click **Add new** next to **Website**.
3. Choose the path and the permission. Add a second rule ending in `/*` to cover the pages below it.
4. Remove any rule in the role that opens the whole site, or change it to **Deny access** on `/`. The narrow rule does not limit a broad one.
5. Under **Web access**, click **Add permission** and allow the URLs the role needs. The app launcher needs at least Get & Post on `/`.
6. Click **Save changes**, then log in as a test user with that role.

These steps are from Magnolia's page on access control lists.[^1] The user's other roles count too: one that opens the whole site, such as `pages-app-editor`, undoes the limit. A new role also needs the app permission described above.

## Which rule wins

The rule with the longest matching pattern decides, and order does not matter. If two patterns are equally long, the more generous one applies.[^1] So "Deny" is not final: a deny on `/siteA` loses to Read/Write on `/siteA/news`. It also means that adding roles can take access away, when one of them carries a long deny rule.

To see the result, select a user and click **User permissions**.[^3] To see who has a role, select it and click **Role assignments**.[^1]

## Known traps

**A duplicated role does not open the same apps.** The copy keeps its content and web access, but nothing adds it to the apps' own role lists. Add it there, and to any page or site that is restricted by role.[^1]

**Search or deletion shows a login page in 6.4.** Global Search and the deletion dialogs load from `/.resources/warp-frontend/*` and `/.rest/warp/*`. Up to 6.4.12, `admincentral-editor` does not grant the first path, so users mapped straight to roles through single sign-on can be missing it. Grant Get on that path. A custom role used without `admincentral-editor` also needs Get & Post on the second.[^1]

**Publishing the `anonymous` role.** It means different things on each side: read access on public, denied on author. Publishing it overwrites the public version, so do not.[^3]

**Changes seem not to work.** People who are already logged in keep the permissions they had at login.[^1] Ask them to log out and in again.
