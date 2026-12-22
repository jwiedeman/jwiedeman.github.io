---
title: Roles and permissions
summary: A user needs both an ACL, which opens database tables, and a role, which opens functions on one site. With only one of them, buttons are missing or actions fail.
status: proven
checked: 2026-12-22
sources:
  - url: https://docs.oracle.com/en/middleware/webcenter/sites/14.1.2/admin/working-acls-and-roles.html
    quotes:
      - "If the user's roles match the roles that are assigned to the interface functions, the functions are enabled for the user. Otherwise, the functions are hidden."
      - 'While users have one user account and one set of ACLs, no matter how many sites they have access to, they can have one set of roles for one site and a different set of roles for another site.'
      - 'the user assigned that role must also be assigned the ElementEditor ACL, because creating templates writes data to the ElementCatalog table'
      - 'Never modify any of the system ACLs.'
      - 'Do not delete any of the system default roles'
      - 'Unlike ACLs, roles are objects that you will most likely have to create'
      - 'expand the Admin node, expand the User Access Management node, expand the Roles node, and then double-click Add New.'
      - 'enter a unique name of up to 32 characters'
      - 'you cannot change the name of a role after you have created it'
      - 'Add the role to the default tree tabs'
  - url: https://docs.oracle.com/en/middleware/webcenter/sites/14.1.2/admin/system-defaults1.html
    quotes:
      - 'Browser, Element Reader, PageReader, UserReader, xceleditor'
      - 'Browser, ElementReader, PageReader, RemoteClient, UserReader, Visitor (for Engage), xceleditor'
      - 'xceladmin, TableEditor, UserEditor, VisitorAdmin (for Engage)'
      - 'xceladmin, ElementEditor, PageEditor, TableEditor, Visitor (for Engage), Visitor Admin (for Engage)'
      - 'Assign the SiteAdmin role to users who will manage, but not create, other site users.'
      - 'A user with the GeneralAdmin role must also have the xceladmin ACL to use any of the functions in the Admin tab.'
      - 'Default system role for workflow administrators.'
      - 'Grants WebCenter Sites users access to the Admin interface.'
      - 'Grants WebCenter Sites users access to the Contributor interface.'
      - 'Enables complete access to all the tables in the WebCenter Sites database.'
      - 'Grants users the ability to view the Publish Console.'
  - url: https://docs.oracle.com/en/middleware/webcenter/sites/14.1.2/admin/understanding-publishing.html
    quotes:
      - 'you must assign each user the Publisher role'
      - 'You must have the xcelpublish ACL to view the Publish Console.'
  - url: https://docs.oracle.com/en/middleware/webcenter/sites/14.1.2/admin/using-realtime-publishing.html
    quotes:
      - 'Select the roles to which you are assigning asset approval privileges. All users assigned these roles are able to approve assets.'
      - 'All users assigned these roles are able to publish and view the Publish Console.'
  - url: https://docs.oracle.com/en/middleware/webcenter/sites/14.1.2/admin/managing-access-content-management-site-components.html
    quotes:
      - 'If no levels of authorization are defined, permission to perform the function on the asset is granted, by default.'
      - 'by assigning the same role to the user and the start menu item'
      - 'function privileges override the asset'
      - 'xcelerate.grant.functionname = rolelist'
      - 'the access permission specified from the Contributor user interface is used along with the value specified in wcs_properties.json file'
      - 'All other roles are denied permission to perform the selected function on that asset unless explicitly granted permission.'
      - "In the asset's Inspect form, select Access Permissions from the asset toolbar."
  - url: https://docs.oracle.com/en/middleware/webcenter/sites/14.1.2/admin/creating-and-authorizing-users.html
    quotes:
      - 'Groups provide access to REST.'
  - url: https://docs.oracle.com/en/cloud/paas/webcenter-sites/wcsites-redwood-ui/index.html
    quotes:
      - 'Assign users the role RedwoodUser in order to grant those users access to the Redwood UI application.'
  - url: https://docs.oracle.com/en/middleware/webcenter/sites/14.1.2/admin/setting-external-security.html
    quotes:
      - 'Handle any user account that has the SiteGod ACL as you would the UNIX root user.'
order: 3
---

Access has two layers, and a user needs both.

| Layer | Controls | Scope |
|---|---|---|
| **ACL** (access control list) | Reading and writing database tables | One set per user, for every site[^1] |
| **Role** | Which functions, menus and workflow steps the user gets | Chosen separately for each site[^1] |

If the role is missing, the function is hidden.[^1] If the function is there but the action fails, look for a missing ACL. The usual example is creating templates: the user needs a role that offers it and the `ElementEditor` ACL, because templates are written to a protected table.[^1]

There is a third layer for the REST interface. **Groups** decide what a user may do through it.[^6]

## Roles you will meet

| Role | Gives access to |
|---|---|
| **GeneralAdmin** | Everything, including the Admin tab[^2] |
| **SiteAdmin** | The Site Admin tab. Manages the users of a site but does not create them[^2] |
| **WorkflowAdmin** | The Workflow tab[^2] |
| **AdvancedUser** | The Admin interface[^2] |
| **SitesUser** | The Contributor interface, where editors work[^2] |
| **RedwoodUser** | The newer Redwood interface in 14c, once it is enabled for the site[^7] |
| **Publisher** | Publishing single assets from the Contributor interface[^3] |

The first three also need the `xceladmin` ACL before their tabs work.[^2] Do not delete the first five, which are system roles.[^1]

None of these means "editor of the news section" or "analyst". Oracle expects you to create roles for your own jobs.[^1]

## ACLs to give

| User | ACLs |
|---|---|
| Everyone who works in the system | `Browser`, `ElementReader`, `PageReader`, `UserReader`, `xceleditor` |
| Editor who uses Web Mode in the Contributor interface | The above and `RemoteClient` |
| Site or workflow administrator | The first row and `xceladmin` |
| Developer of templates | The first row and `xceladmin`, `ElementEditor`, `PageEditor`, `TableEditor` |
| General administrator | The first row and `xceladmin`, `TableEditor`, `UserEditor` |

This is Oracle's list.[^2] Sites that use the Engage personalization module need `Visitor` or `VisitorAdmin` in some rows. `xcelpublish` lets a user see the Publish Console.[^2]

`SiteGod` opens every table in the database.[^2] Oracle says to treat an account that has it like the root user on Unix,[^8] so never give it out to fix a permission error. Never change the built-in ACLs either.[^1]

## Create a role

1. In the General Admin tree, open **Admin > User Access Management > Roles** and double-click **Add New**.[^1]
2. Enter a name of up to 32 characters. It cannot be changed later.[^1]
3. Enter a description and click **Add New Role**.
4. Add the role to the tree tabs it should see.[^1]

A new role does nothing until something refers to it. Assign it to the **start menu items** for the asset types these users should create or search for. A user gets a menu item only when both have the same role.[^5]

## Restrict who can edit or publish

By default, anyone who can reach an asset can do everything with it: if no rule exists for a function, it is allowed.[^5] Restrict it in one of three places, checked in this order:[^5]

1. **Workflow** privileges, while the asset is in a workflow
2. **Access Permissions** on the asset itself, from the toolbar of its Inspect form
3. Properties for all assets, such as `xcelerate.grant.edit` with a list of roles

The first rule found wins. Granting a function to one role on an asset denies it to every other role that is not granted it too.[^5] Include your administrators when you set the first rule. Oracle's page also has an example in which `xcelerate.grant.edit` adds to the asset's own list instead of being ignored,[^5] so test the result with a real account.

Approving and publishing are set on the **publishing destination**, which has one list of roles that may approve and another of roles that may publish.[^4] Check it when an editor can write but not approve.

## Someone who manages tags

Adding [scripts to the page](doc:oracle-webcenter-sites/setup/add-scripts) means editing templates, which takes the developer ACLs above. That is far more access than an analyst or agency needs. Let a developer install a tag manager once, and give the analyst access to that instead.
