---
title: How access works
summary: A role lets a person into the CMS, and access rights on the content tree decide what they can edit. With Opti ID, people and roles are managed outside the CMS.
status: proven
checked: 2026-12-22
sources:
  - url: https://docs.optimizely.com/cms-12/docs/access-rights-with-opti-id
    quotes:
      - 'You must create custom roles in Opti ID, and then define the custom role''s level of access in CMS 12.'
      - 'The custom role syncs from Opti ID to CMS 12 when a user signs into CMS 12 with the custom role.'
      - 'You can optionally assign the role to yourself, and then sign in to initiate the sync.'
      - 'Go to Roles in the Opti ID Admin Center and click Add Role.'
      - 'Membership in this group does not provide editing access to the content structure.'
      - 'Add users to this group who need access to the editing functions. You can then add users to groups to give them editing rights to specific content.'
      - 'An administrator can access every part of the system and can edit all application content.'
      - 'This type of access does not provide access to the administrator page.'
      - 'Read - Users with the role can access the content as a reader; otherwise, the content is invisible.'
      - 'If you set conflicting access rights to content, selected access rights prevail over cleared access rights.'
      - 'Content inherits access rights from its closest parent item by default.'
      - 'Clear Inherit settings from parent item so you can create custom access rights for your selected branch'
      - 'resets the Opti ID role Content access access rights on Mosey Bank Header to Read access only'
      - 'Editors must have Create access rights to the global or site-specific folder'
      - 'you must login to access content, even if it is published'
      - 'In Opti ID, these user groups are called roles, which you assign to users or groups in Opti ID'
      - 'If your application has content in multiple languages, you can define access rights for each language'
      - 'Go to Group Access in the Opti ID Admin Center and click Add Group.'
  - url: https://docs.optimizely.com/cms-13/docs/administer-users
    quotes:
      - 'These accounts authenticate locally in CMS rather than through Opti ID, and the two authentication paths can coexist.'
      - 'If your organization migrated to Opti ID, you must manage users in Opti ID.'
      - 'Roles managed inside CMS 13 (PaaS) are not available to Opti ID users.'
      - 'Go to Settings > Administer Users.'
      - 'Click Create User.'
      - 'Deleted user accounts cannot be recovered.'
      - 'Develop a customized role and membership provider.'
  - url: https://docs.developers.optimizely.com/content-management-system/v13.0.0-CMS/docs/faqs-for-cms-13
    quotes:
      - 'Opti ID is only available in DXP (not on-prem or self-hosted Azure).'
  - url: https://docs.optimizely.com/cms-13/docs/set-access-rights-with-opti-id
    quotes:
      - 'Go to Settings > Set Access Rights in CMS 13 and select the content tree item you want.'
  - url: https://world.optimizely.com/csclasslibraries/cms/EPiServer.Authorization.Roles?version=13
    quotes:
      - 'A CmsAdmins can access admin view.'
      - 'A CmsEditors can access edit view.'
      - 'A WebAdmin can access both admin and edit views.'
      - 'A WebEditors can access to the edit view.'
      - 'A VisitorGroupAdmins can access visitor group definitions.'
  - url: https://docs.optimizely.com/cms-13/docs/virtual-roles
    quotes:
      - 'Virtual roles extend the standard role concept in CMS 13 by evaluating membership at runtime instead of storing it in the database.'
      - 'which maps groups to other groups'
      - 'The following example configures MappedRoles in appsettings.json'
  - url: https://docs.optimizely.com/cms-saas/docs/access-rights
    quotes:
      - 'CMS (SaaS) requires the Content Editors or Content Admins role for access to the editing functions. Configuration cannot remove this requirement.'
      - 'Custom roles do not give this access.'
      - 'This differs from CMS 12 and CMS 13 with Opti ID. There, you can configure CMS access without the Content Editors role.'
  - url: https://docs.optimizely.com/cms-13/docs/set-access-rights-without-opti-id
    quotes:
      - 'Selecting Apply settings for all subitems applies the access rights of the parent item to its subitems, even if a subitem has inheritance cleared.'
      - 'Content inherits access rights from its closest parent item by default.'
      - 'If you set conflicting access rights to content, selected access rights prevail over cleared access rights.'
      - 'When adding assets to a local For This Page folder, editors must have Create access rights to the current page instead.'
      - 'To let an editor manage audiences without providing access to the entire admin view, make the editor a member of AudienceAdmins.'
      - 'AudienceAdmins comes with Optimizely, but you must add it through Settings > Access Rights > Administer Groups > Create Group > AudienceAdmins.'
  - url: https://docs.optimizely.com/cms-13/docs/audiences
    quotes:
      - 'Members of the VisitorGroupAdmins role manage audiences from the Audiences tab.'
  - url: https://docs.optimizely.com/cms-12/docs/google-analytics-for-optimizely
    quotes:
      - 'The virtual roles GoogleAnalyticsGadget and GoogleAnalyticsAdministrators to authorize editors to the gadget and administrators to the admin view are added to the website context'
      - 'map.MappedRoles.Add("CmsAdmins");'
order: 1
---

Two things have to be right before someone can edit a page:

1. **A role that lets them into the CMS**, such as Content Editors.
2. **Access rights on the content**, given to a role or group for a branch of the page tree.

The first gives no rights to any page by itself. The same holds for administration: Content Admins opens the settings but gives no right to edit pages.[^1]

## Find out where your users are managed

- **Opti ID** is Optimizely's own login. If your organization has moved to it, people and roles are managed there, and groups made inside the CMS do not work for those people.[^2] It is available only on Optimizely's hosting.[^3]
- **Local accounts** are kept in the CMS, under **Settings → Administer Users**. A site can have both kinds.[^2] Self-hosted sites have only this, or a login that your developers connected.[^2]

## Give an editor access with Opti ID

1. In the Opti ID Admin Center, go to **Roles → Add Role**. Create a role for the area of the site, for example Marketing.[^1]
2. Go to **Group Access → Add Group**. Add the people, and give the group both Content Editors and your new role.[^1]
3. Have someone with the new role sign in to the CMS once. Until then the CMS does not know the role and you cannot select it. You can give it to yourself for a moment to get past this.[^1]
4. In the CMS, go to **Settings → Set Access Rights**, select the branch, and clear **Inherit settings from parent item**.[^4]
5. Add the role, tick its rights, and save.

In CMS (SaaS), a custom role alone never opens the editor. Everyone who edits also needs Content Editors or Content Admins, and no setting changes that. CMS 12 and 13 can be configured to let people in without Content Editors.[^7]

## Give an editor access with a local account

Go to **Settings → Administer Users → Create User** and select the person's groups.[^2] Then set the group's rights on the page tree as in steps 4 and 5. When someone leaves, remember that a deleted account cannot be recovered.[^2]

## The built-in roles

| Role | What it opens |
|---|---|
| Administrators | Everything, including all content[^1] |
| Content Admins (`CmsAdmins` in code) | The settings, not the content[^1][^5] |
| Content Editors (`CmsEditors` in code) | The editing screens. Rights to content come separately[^1][^5] |
| `WebAdmins`, `WebEditors` | Group names you will also meet in projects. The first opens settings and editing, the second only editing[^5] |
| Everyone | All visitors. Take away its Read right and the page needs a login, even when published[^1] |

`CmsAdmins` and `CmsEditors` are *virtual* roles: a developer decides in `appsettings.json` which real groups count as members.[^6] If someone is in the right group and still cannot get in, ask for that mapping.

Audiences have a role of their own, but Optimizely's documentation uses two names for it. One page says `AudienceAdmins`, which you have to create as a group first.[^8] Another says `VisitorGroupAdmins`,[^9] and that is also the name in the CMS code.[^5] Try it first, before you make someone an administrator.

## Rights on content

The rights are Read, Create, Change, Delete, Publish and Administer. The last one allows a person to set rights and approval steps on that content. It does not open the settings.[^1]

- **Children inherit from the parent** until you clear **Inherit settings from parent item**.
- **A tick wins.** If one of a person's groups may publish and another may not, the person may.
- **Apply settings for all subitems can take rights away.** Where a page below already lists the same role, its rights are replaced with the parent's. Giving a role Read at the top this way can remove its full rights further down.
- **Images and blocks have folders with their own rights.** An editor who cannot upload to a shared folder needs Create on that folder. For a page's own folder, **For This Page**, the right on the page is what counts.[^8]
- **Languages have rights too**, on sites with more than one.

These rules are the same with Opti ID[^1] and with local accounts.[^8]

## Who can add a tracking script?

Normally only a developer, because [scripts go in the site's code](doc:optimizely-cms/setup/add-scripts). The exception is the [Google Analytics add-on](doc:optimizely-cms/with/google-analytics). Its settings are open to a role called `GoogleAnalyticsAdministrators`, which includes Content Admins by default, and its reports to `GoogleAnalyticsGadget`.[^10]

An agency that manages your tags needs access to the tag manager, not to the CMS.
