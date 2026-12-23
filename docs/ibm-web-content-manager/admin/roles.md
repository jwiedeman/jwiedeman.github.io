---
title: Roles and permissions
summary: What each Web Content Manager role can do, how access is inherited from the library, and which workflow setting lets people change live content without a draft.
status: proven
checked: 2026-12-22
applies_to: HCL Digital Experience 9.5
sources:
  - url: https://help.hcl-software.com/digital-experience/9.5/CF240/deployment/manage/security/people/authorization/controlling_access/wcm_security/wcm_cms_access/wcm_cms_roles/
    quotes:
      - "Users require \"user\" access to an item before it is rendered"
      - "run approve, next stage, and previous stage operations for workflowed items"
      - "access the create draft button if the user also has editor access"
      - "view libraries that they are assigned contributor access to in an authoring portlet"
      - "delete items they have created"
      - "edit access settings - next stage - purge - unlock"
      - "all actions in the authoring portlet and Content Composer for library item types that they are assigned administrator access to"
      - "These roles have no access to Web Content Manager items."
      - "Digital Experience (DX) Administrators automatically have Administrator access to all item-types."
      - "simplifies access rights maintenance and improves overall system performance"
      - "Define role assignments as high as possible in the library so that they apply to the largest set of items."
      - "A user who is assigned access to an item can always view that item in the All Items view"
      - "they can still view, but not edit, the presentation template from the All items view"
  - url: https://help.hcl-software.com/digital-experience/9.5/CF240/deployment/manage/security/people/authorization/controlling_access/wcm_security/wcm_cms_access/wcm_security_items/
    quotes:
      - "Inheritance from a library is based on the role that is assigned to the overall library, not on the role that is assigned to specific item types."
      - "Inheritance does not apply to draft items."
      - "By default, inheritance is enabled for all roles and items."
      - "If you grant a user editor access to an item in a workflow stage that uses a publish action, then those users are able to edit the published item directly. No draft is created."
      - "those users are able to edit and delete the published item directly"
      - "If you grant a user reviewer access to an item in a workflow stage that uses a publish action, then those users are able to create drafts of the published item."
      - "the creator is given manager access to the item only in the first workflow stage"
      - "you automatically inherit all administration access down to the item-level. It cannot be turned off."
      - "You need at least user access to the presentation template used to display the current content item."
      - "The same is true for administrator defined security when applied to published items."
      - "the item security is determined by the combined workflow and system defined security"
      - "you are able to view and edit that presentation template from the All Items view"
  - url: https://help.hcl-software.com/digital-experience/9.5/CF240/manage_content/wcm_authoring/authoring_portlet/web_content_libraries/wcm_configure_library_role/
    quotes:
      - "Click the Administration menu icon in the toolbar. Then, click Portal Content > Web Content Libraries."
      - "The permissions set for item types in a library do not automatically give you access to individual items. They give you access only to specific tasks and views within the authoring portlet."
      - "Propagation from the web content library is the preferred strategy"
      - "You must have administrator access to edit web content libraries."
      - "Click on the library you would like to edit. Click on the role you would like to edit. Click Add and search for any users or groups"
  - url: https://help.hcl-software.com/digital-experience/9.5/CF240/deployment/manage/security/people/authorization/controlling_access/wcm_security/wcm_cms_access/wcm_cms_security_architecture/
    quotes:
      - "The simplest method of setting library access is to grant contributor access to all your groups."
      - "You must also assign the ContentReviewers group approve access in the properties section of any workflow stages"
      - "The following example describes the type of security architecture that is required for an authoring environment."
      - "This strategy prevents users from being able to edit content and disables features like authoring tools from being displayed on the published site."
  - url: https://help.hcl-software.com/digital-experience/9.5/CF240/deployment/manage/security/people/authorization/controlling_access/user_group_permission/h_ug_roles/
    quotes:
      - "The Contributor role does not include the permission to edit resources. You can create only new resources."
  - url: https://help.hcl-software.com/digital-experience/9.5/CF240/manage_content/wcm_authoring/content_composer/configuration/access_control_levels_author_editor/
    quotes:
      - "Contributor No No Yes Yes Yes No No"
      - "Editor Yes Yes Yes Yes Yes No Yes"
  - url: https://help.hcl-software.com/digital-experience/9.5/CF240/manage_content/wcm_delivery/syndication/wcm_syndication_overview/
    quotes:
      - "access control settings for the libraries are not included as part of syndication"
      - "you must manually set access permissions on the subscriber's library when you syndicate for the first time"
order: 3
---

Access to content is set on the web content library, then refined by item type or on single items. These are the roles in Web Content Manager:[^1]

| Role | Can do |
|---|---|
| User | See the item on the site. Visitors need this too |
| Reviewer | Also approve items and move them between workflow stages |
| Draft Creator | Use **Create Draft**, but only together with Editor access |
| Contributor | Open the library in the authoring portlet |
| Editor | Create, edit, copy and move items, and delete the ones they created |
| Manager | Also change access settings, move items to the next stage, purge and unlock |
| Administrator | Everything for the item types assigned |

Security Administrator, Privileged User and Markup Editor are portal roles that give no access to WCM items. Portal administrators have Administrator access to every item type without being added.[^1]

**Contributor is easy to misread.** HCL's general portal documentation describes it as a role that can create new resources.[^5] In WCM it mainly opens the library, and creating an item takes Editor.[^1] HCL's table for Content Composer says the same.[^6] That is why HCL suggests giving Contributor to every group that works in a library, then adding more per item type.[^4]

## Set access on a library

You need administrator access.[^3]

1. Open the **Administration** menu and go to **Portal Content > Web Content Libraries**.
2. Click the library, then the role.
3. Click **Add**, find the user or group, and click **OK**.
4. Click **Resources**, then **Done**.

Assign groups, not people, so that [adding or removing a user](doc:ibm-web-content-manager/admin/add-users) never means editing a library. HCL also advises setting roles as high in the library as possible, because inherited access is easier to maintain and faster than access set on each item.[^1]

## Library roles and item-type roles do different jobs

A role on the whole library is inherited by the items in it. A role on an item type, such as presentation templates, only controls which views and tasks a person gets in the authoring portlet. It does not open the items themselves.[^3]

Taking a view away is not a lock either. Someone who inherits Editor from the library still reaches presentation templates through the **All Items** view. HCL contradicts itself on what they can do there: one page says view and edit,[^2] another says view but not edit.[^1] Try it with a test account before you rely on it.

Inheritance is on by default for all roles, but it does not apply to drafts. An Administrator role on the library always reaches every item and cannot be blocked.[^2]

## Who can change a live page without approval

Once an item is in a workflow, the current stage decides who has access, together with anything an administrator has set on the item. The stage that publishes needs the most care, because its roles apply to the live item:[^2]

| Role in the publishing stage | Effect on the live item |
|---|---|
| Reviewer | Can start a draft, which goes through the workflow |
| Editor | Can edit the live item directly, with no draft |
| Manager | Can edit or delete the live item directly, with no draft |

Editor or Manager access that an administrator sets on the item itself has the same effect.[^2] If every change must be approved, give people Reviewer in that stage and nothing higher, and check the item for administrator-defined access. Reviewers also need approve access in the properties of each stage where they approve.[^4]

The person who creates an item is its Manager in the first workflow stage only.[^2] If an author suddenly cannot edit their own item, check whether it has moved on.

## The delivery server needs less

These roles are meant for the authoring environment. On a staging or delivery server, HCL describes a simpler setup in which visitors' groups get only User access to the library, so nobody can edit there and authoring tools stay off the page.[^4]

Set this up on each server. Syndication copies the content but not the library's access settings, and a library it creates on the receiving server starts with none.[^7]

Visitors also need User access to the presentation template, not only to the content.[^2] If a page is blank for anonymous visitors but fine for editors, check that first.
