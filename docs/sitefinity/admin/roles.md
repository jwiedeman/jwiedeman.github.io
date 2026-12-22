---
title: Roles and permissions
summary: Sitefinity's built-in roles, how allow and deny combine, and why permissions differ between sites that share an installation.
status: proven
checked: 2026-12-22
sources:
  - url: https://www.progress.com/documentation/sitefinity-cms/overview-roles
    quotes:
      - 'Sitefinity includes predefined roles that have permissions assigned by default, such as Authors, Editors, and Designers. You can delete these roles, if you do not need them.'
      - 'they are a functional boundary, not a security boundary'
      - 'Restrict the permissions granted to the Administrators role.'
      - 'Delete the last user in the Administrators role.'
      - 'The BackendUsers is a role for users who have access to the backend.'
      - 'Everyone is a role that includes all users, including the Anonymous users.'
      - 'These are registered users that have supplied their credentials.'
      - 'click Administration » Roles and click its Permissions link'
      - 'A user can be assigned zero, one, or many roles.'
      - 'This is a built-in role that serves as a placeholder. The role has no granted permissions.'
  - url: https://www.progress.com/documentation/sitefinity-cms/overview-permissions
    quotes:
      - 'The default behavior is to deny a permission, unless it is explicitly allowed.'
      - 'Explicit Deny always has precedence over implicit or explicit Allow'
      - 'User permissions do not have precedence over role permissions.'
      - 'they are also implicitly granted permissions to view it'
      - 'you must break the inheritance'
      - 'users and roles are global for the whole system'
      - 'If you change the permissions for this provider, the change affects all sites that use the provider.'
      - 'The permissions for content modules, such as News and Blogs, are not global.'
  - url: https://www.progress.com/documentation/sitefinity-cms/administration-create-and-delete-roles
    quotes:
      - 'To create a new role, on Roles page, click Create a role button in the toolbar.'
  - url: https://www.progress.com/documentation/sitefinity-cms/administration-manage-permissions-of-roles
    quotes:
      - 'To grant or deny certain permissions to a role, click Permissions link of the respective role.'
      - 'Sitefinity CMS displays the permissions in the context of the current site'
      - 'the page displays Used also in followed by the number of these sites'
  - url: https://www.progress.com/documentation/sitefinity-cms/administration-permissions-of-users-and-roles
    quotes:
      - 'you must display column Deny by clicking the Show link'
      - 'click Change button of the respective group of permissions'
      - 'If a role has already been explicitly denied permission for an action in the group of actions, the system displays column Allow and column Deny.'
  - url: https://www.progress.com/documentation/sitefinity-cms/best-practices-configure-the-output-cache
    quotes:
      - 'Pages with such widgets are not output cached for logged in users - both backend and frontend.'
      - 'you can set permissions per role for the whole page, instead for specific widgets'
  - url: https://www.progress.com/documentation/sitefinity-cms/overview-content-lifecycle-and-workflow
    quotes:
      - 'By default, you use the no approval workflow.'
      - 'You can create one, two, or three level of approval for managing the lifecycle of content items and pages.'
      - 'in the main menu, click Administration » Workflow'
order: 1
---

Manage roles at **Administration → Roles**. A user can have several roles, or none.[^1]

## Built-in roles

| Role | What it is[^1] |
|---|---|
| **Administrators** | Full access. You cannot restrict it, delete it or remove its last member |
| **BackendUsers** | Everyone who can open the back end. You cannot restrict or delete it |
| **Authors**, **Editors**, **Designers** | Ready-made job roles. You can change or delete them |
| **Authenticated** | Anyone signed in, including site members with no back-end access |
| **Anonymous** | Visitors who are not signed in |
| **Users** | A placeholder with no permissions until you add some |
| **Everyone** | All users, including anonymous visitors |

Progress warns that Authors, Editors, Designers and Administrators are "a functional boundary, not a security boundary", meant for highly trusted people only.[^1] Do not give one to an outside contributor on the assumption that it contains them.

To see what a role can do on your installation, open **Administration → Roles** and click its **Permissions** link.[^1] The defaults may have been changed, so check rather than trust a published table.

## Create a role

1. At **Administration → Roles**, click **Create a role**, name it and click **Create**.[^3]
2. Click the role's **Permissions** link.[^4]
3. In each group of permissions, click **Change** and select what to allow.[^5]

## How allow and deny combine

- Nothing is allowed until someone allows it.[^2]
- An explicit deny beats every allow. If any one of a user's roles is denied an action, allowing it for that user directly does not help.[^2]
- Being allowed to create or edit something also lets you view it, unless viewing is explicitly denied.[^2]
- Items inherit from their parent. To set one page or library differently, you break inheritance on that item first.[^2]

Leave a box unselected instead of using deny. To set a deny you must first click **Show**, which reveals the **Deny** column. Where a group already contains a deny, the column appears by itself,[^5] so look for it in each of a person's roles when they report missing access.

## Several sites on one installation

Users and roles are shared by all sites. Permissions on content such as news and blogs are not: they belong to the content source.[^2] Two sites with separate news sources need the role set up twice, and two sites that share one source change together.

The Permissions page shows the site you are working in. **Used also in** tells you how many other sites a change will affect.[^4] To keep people out of whole sites, see [limit a user to some sites](doc:sitefinity/admin/add-users#limit-a-user-to-some-sites).

## Things roles do not do

- **Approval.** By default there is no approval step. Set one up with one to three levels at **Administration → Workflow**.[^7]
- **Hide a widget at no cost.** A page containing a widget with restricted viewing is not served from the output cache to anyone signed in. Restrict the whole page by role instead, and it can still be cached.[^6]

Tags and trusted domains are administration settings. See [who can add scripts](doc:sitefinity/setup/add-scripts#who-can-do-this).
