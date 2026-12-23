---
title: Roles and permissions
summary: "Umbraco's roles are called user groups. What the five default groups can do, how permissions combine, and two defaults that surprise people."
status: proven
checked: 2026-12-22
sources:
  - url: https://docs.umbraco.com/umbraco-cms/19.latest/manage-and-publish-content/users-and-members/users
    quotes:
      - 'Can do anything when editing nodes in the content section (has all permissions).'
      - 'All Document permissions except Culture and Hostnames'
      - 'Document permissions limited to Read, Create, Notifications, and Update'
      - 'Document permissions limited to Read and Update'
      - 'Any users added to this User group will have access to view any data marked as sensitive.'
      - 'In previous versions of Umbraco, "Send to publish" was enabled for Writers.'
      - 'Since Umbraco 16, approval processes can be configured using the official Umbraco Workflow package.'
      - 'Define which sections and languages users can access, and which content, media, elements, and Document Blueprints they can access.'
      - 'Use Granular permissions to assign access to specific documents.'
      - 'Allow users to edit and publish shared (invariant) properties on content that varies by culture.'
  - url: https://github.com/umbraco/Umbraco-CMS/blob/release-19.0.0/src/Umbraco.Infrastructure/Migrations/Install/DatabaseDataCreator.cs
    quotes:
      - 'UserGroupId = 2, AppAlias = Constants.Applications.Content'
      - 'UserGroupId = 3, AppAlias = Constants.Applications.Media'
      - 'UserGroupId = 3, AppAlias = Constants.Applications.Forms'
      - 'UserGroupId = 4, AppAlias = Constants.Applications.Translation'
      - 'UserGroupId = 1, AppAlias = Constants.Applications.Settings'
  - url: https://github.com/umbraco/Umbraco-CMS/blob/release-19.0.0/src/Umbraco.Core/Services/UserService.cs
    quotes:
      - 'then the permissions assigned to the path will be the ''deepest'' node found that has permissions'
      - 'if there was no explicit permissions assigned in this branch for this group, then we will'
      - 'iterate through each group'
      - 'return Attempt.FailWithStatus<IUser?, UserOperationStatus>(UserOperationStatus.AdminUserGroupMustNotBeEmpty, existingUser);'
  - url: https://docs.umbraco.com/umbraco-cms/19.latest/run-in-production/security/sensitive-data-on-members
    quotes:
      - 'it is also not possible to export members or member data'
      - 'Locate the Is sensitive data option at the bottom of the Property settings dialog.'
  - url: https://docs.umbraco.com/umbraco-cms/19.latest/get-started/upgrading-and-migrating/version-specific
    quotes:
      - 'New user groups start without the permission.'
  - url: https://docs.umbraco.com/umbraco-cms/19.latest/extend-your-project/backoffice-extensions/property-level-ui-permissions
    quotes:
      - 'The Document Property Value User Permissions are not enforced on the server side.'
      - 'a user can still access the property value through the API, even if the property is restricted in the UI'
  - url: https://github.com/umbraco/Umbraco-CMS/blob/release-19.0.0/src/Umbraco.Core/Models/Membership/EntityPermissionCollection.cs
    quotes:
      - 'this.SelectMany(x => x.AssignedPermissions).Distinct().ToHashSet()'
order: 3
---

Every user belongs to one or more **user groups**. A group decides which sections of the backoffice open, what may be done to pages, and which part of the site is visible.[^1]

## The default groups

| Group | Sections on a new site | What they can do to pages |
|---|---|---|
| **Administrators** | All | Everything |
| **Editors** | Content, Media, Forms, Library | Create, edit, publish and delete, but not set hostnames and languages |
| **Writers** | Content, Library | Read, create and update. They cannot publish |
| **Translators** | Translation only | Read and update |
| **Sensitive data** | None | Nothing extra. It only reveals hidden values |

The permissions are from Umbraco's documentation.[^1] The sections are from the version 19 installer, which writes them to the database.[^2]

Three things follow that the names do not tell you:

- **A new translator cannot open the Content section.** The group has permission to update pages but not the section where pages live.[^2] Tick **Content** in the group, or add the person to a second group that has it.
- **Writers have nobody to send a page to.** Writers no longer have the "Send to publish" step of older versions. Since version 16, approval needs the separate Umbraco Workflow package.[^1] Without it, writers save and tell an editor.
- **Sensitive data is an add-on group.** Give it alongside another one. Without it, administrators included, a user cannot see fields marked sensitive or export members.[^4]

## Make your own group

1. Go to **Users → User Groups** and click **Create**.
2. Under **Assign access**, choose sections, languages and the start nodes, meaning the branch of content and media the group can see.
3. Set the document permissions.

Use the **Granular permissions** list for exceptions on particular pages.[^1] On a multilingual site, also decide on **Allow editing shared content**. Without it, the group cannot change fields that all languages share.[^1] In version 19, new groups start without it.[^5]

## How permissions combine

In one group, the setting on the nearest page up the tree wins. If no page in the branch has its own setting, the group's general permissions apply.[^3]

Umbraco works this out for each group separately and then adds the results together.[^3][^7] So one group cannot take away what another allows. To restrict someone, remove them from the wider group rather than adding a stricter one.

The last person in the Administrators group cannot be taken out of it.[^3]

**Property permissions guard the screen, not the data.** Read and write limits on single fields are not enforced on the server, so a user can still get the value through the API.[^6] For member data, mark the property **Is sensitive data** instead.[^4]
