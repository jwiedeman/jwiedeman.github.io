---
title: How access works
summary: "Umbraco keeps five separate kinds of access: backoffice users, website members, API users, Umbraco Cloud team members and Umbraco Forms permissions."
status: proven
checked: 2026-12-22
sources:
  - url: https://docs.umbraco.com/umbraco-cms/19.latest/manage-and-publish-content/users-and-members
    quotes:
      - 'Members are front-end website users who register and log in on your public site.'
      - 'They are separate concepts managed in different sections of the backoffice.'
  - url: https://docs.umbraco.com/umbraco-cms/19.latest/manage-and-publish-content/users-and-members/users
    quotes:
      - 'User Group (determines the scope of access in the backoffice).'
  - url: https://docs.umbraco.com/umbraco-cms/19.latest/manage-and-publish-content/users-and-members/users/api-users
    quotes:
      - 'It has no password. In fact, API Users are not allowed to log into the backoffice like regular Users.'
      - 'API Users allow for authorizing external access to the Management API.'
      - 'Since API Users are identical to regular Users their backoffice access can be controlled in the same way.'
  - url: https://docs.umbraco.com/umbraco-cloud/begin-your-cloud-journey/project-features/team-members
    quotes:
      - 'Users added through the backoffice do not have access to the Umbraco Cloud Portal.'
      - 'Team members are automatically added as users in the Backoffice of all environments for the project.'
      - 'A backoffice user is only created once the user logs into the backoffice of the project for the first time.'
      - 'By default, they are added as an admin in the backoffice so they can make changes in the backoffice.'
      - 'You can assign backoffice user groups to the user for each environment.'
      - 'They have access to the git repositories and can push local changes to the environment.'
  - url: https://docs.umbraco.com/umbraco-forms/19.latest/developer/security
    quotes:
      - 'Details are managed in the Forms section of the backoffice, within a tree named Security.'
      - 'it''s necessary to update the ManageSecurityWithUserGroups configuration setting to true'
      - 'each user with a backoffice account is listed. Clicking on a user allows each functional permission to be set'
      - 'users will automatically be granted access to them, unless the configuration setting DefaultUserAccessToNewForms has been set to a value of Deny'
      - 'View Entries - user can view the submitted entries'
  - url: https://docs.umbraco.com/umbraco-cms/19.latest/develop-with-umbraco/templating-and-rendering/managing-views-and-assets
    quotes:
      - 'In Production runtime mode, creating, editing, renaming, and deleting templates and partial views in the backoffice is blocked entirely.'
  - url: https://docs.umbraco.com/umbraco-cms/19.latest/get-started/backoffice-essentials/tips-and-tricks/audit-trail
    quotes:
      - 'Here, you can get a quick overview of the actions performed on that node, by whom, when and any additional comments.'
      - 'Go to the Info Workspace View.'
      - 'Locate the History box.'
  - url: https://docs.umbraco.com/umbraco-forms/18.latest/release-notes
    quotes:
      - 'Access to the Forms Security area now depends on a new Security permission.'
      - 'The upgrade grants the permission to the built-in Administrators group only.'
order: 1
---

"Give her access to Umbraco" can mean five different things, and an account of one kind does nothing for the others.

| Account | Lets someone | Managed in |
|---|---|---|
| **User** | Log in to the backoffice and edit | **Users** section |
| **Member** | Log in to the public website [^1] | **Members** section |
| **API user** | Let another system call the Management API. It has no password and cannot log in [^3] | **Users** section |
| **Cloud team member** | See the project in the Umbraco Cloud portal, and deploy or push code if given Write permission [^4] | **Edit Team** in the Cloud portal |
| **Forms permissions** | See or change forms and their entries, per user [^5] | **Forms** section, under **Security** [^5] |

Since Forms 18.1.2 the Forms **Security** tree opens only for user groups with its **Security** permission, which an upgrade gives to Administrators alone.[^8]

What a user can do depends on their [user groups](doc:umbraco/admin/roles).[^2] To add or remove one, see [Add and remove users](doc:umbraco/admin/add-users).

## Two defaults that give away too much

**Cloud team members become backoffice administrators.** A team member gets a backoffice account in every environment, made at their first login there. Even someone invited with only Read permission is an administrator in it by default.[^4] Assign their backoffice group for each environment when you add them,[^4] and after their first login check the profile in the live site's backoffice. The reverse does not happen: a user added in the backoffice gets no access to the Cloud portal.[^4]

**New forms are open to every user.** Each time a form is created, users are granted access to it unless `DefaultUserAccessToNewForms` is set to `Deny`. That is the default, per-user model. `ManageSecurityWithUserGroups` switches to permissions by user group.[^5] Form entries are often the most personal data on the site, so check who has **View Entries**.[^5]

## What someone needs to work on tracking

| Task | Access |
|---|---|
| Change a tag ID stored in a page property | A user group with update and publish permission on that page |
| Change the script itself | The code repository, and someone who can deploy. In Production mode the backoffice refuses template edits to everyone [^6] |
| Same, on Umbraco Cloud | Write permission on the environment, which includes pushing to its Git repository [^4] |

So an agency that manages tags usually needs no backoffice account at all if the site already loads a tag manager.

## See who changed a page

Open the page in **Content**, choose **Info** and look at **History**. It lists each action, who did it and when.[^7]
