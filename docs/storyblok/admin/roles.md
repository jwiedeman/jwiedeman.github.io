---
title: Roles and permissions
summary: What Owner, Admin and Editor can do, what custom roles add, and why a second role can take access away.
status: proven
checked: 2026-12-22
sources:
  - url: https://www.storyblok.com/docs/concepts/roles
    quotes:
      - "Each space includes default roles with predefined permissions that you can’t change"
      - "Admin Manage users, content, apps, and any other aspect of the space."
      - "Editor Manage content, assets, and tags. Create and view datasources."
      - "Owner All admin-level permissions. Can manage subscriptions and grant similar access to Admin and Editor roles."
      - "If a user has multiple roles, where one role can access specific resources and another can’t, the role without access takes priority."
      - "By default, the role can access any resource that isn’t explicitly restricted."
      - "open Settings → Roles. Choose an existing custom role and update its permissions, or select + Add new role"
      - "To avoid having to add each new resource to an allowlist, create a parent folder, add it to the list of allowed items"
      - "pair this with the Hide content if unauthorized and Hide folders if unauthorized options in the General tab"
      - "Manage access to selected block fields using an allowlist/denylist."
      - "Blocks → Apply permissions to sub-items."
      - "Automatically apply permissions to asset subfolders."
  - url: https://www.storyblok.com/pricing
    quotes:
      - "Custom Roles --- Not available --- Not available --- Not available 10 Unlimited"
      - "Content Folder, Datasource and Asset Permissions --- Not available --- Not available --- Not available --- Not available Yes"
  - url: https://www.storyblok.com/docs/api/management/space-roles/the-space-role-object
    quotes:
      - "If none is selected, all stories are accessible. Available on the Elite plan only."
      - "An array of read-only fields for this role (based on the block schema)."
      - "view_draft_json View the draft JSON payload of stories"
      - "publish_stories Publish stories"
      - "read_stories Read-only access to stories"
  - url: https://www.storyblok.com/docs/manuals/spaces
    quotes:
      - "Space owners or admins have access to the Settings area"
order: 3
---

Every space has three fixed roles. You cannot change what they allow.[^1]

| Role | Can do |
|---|---|
| Owner | Everything an Admin can, plus the subscription |
| Admin | Users, content, apps and every other part of the space |
| Editor | Content, assets and tags; create and view datasources |

The descriptions are Storyblok's.[^1] There is no built-in read-only or developer role. A developer who needs the space's Settings has to be an Admin or Owner.[^4]

## Custom roles

Custom roles exist only on Premium, which allows 10, and Elite, which has no limit.[^2] On Starter, Growth and Growth Plus the choice is Admin or Editor.

Create one under [[fact:storyblok#roles_path]] with **+ Add new role**.[^1] The tabs cover actions on stories, languages and folders, blocks and their fields, datasources, and assets. Reading and publishing are separate permissions,[^3] so a role can let someone draft without publishing.

Elite is needed for more than it first appears. The price list puts permissions by content folder, datasource and asset folder on Elite only,[^2] and the API reference says the same of the list of allowed stories.[^3] If you plan to separate brands or countries by folder on Premium, have sales confirm it in writing.

## Everything is open until you close it

A new custom role can reach anything you have not restricted.[^1] A denylist therefore leaks over time, because each new folder or block is open to the role until someone adds it to the list.

An allowlist is safer. To avoid updating it for every new page, allow one parent folder and keep the work inside it.[^1] Three settings are easy to miss:[^1]

- **Hide content if unauthorized** and **Hide folders if unauthorized** in the General tab. Use them with an allowlist to hide everything else.
- **Apply permissions to sub-items** for blocks.
- **Automatically apply permissions to asset subfolders** for assets.

## Two roles can cancel each other

A person can hold several custom roles in one space, and the denial wins.[^1] If one role can open a story and the other cannot, the person cannot open it. So a second role never fixes missing access that the first role denies. Edit the first role, or build one role that has everything the person needs.

## Protect a field that holds a tag ID

If a [settings story stores an analytics ID](doc:storyblok/setup/add-scripts#storing-tag-ids-as-content), every Editor can change it. On a plan with custom roles, open the role's **Blocks** tab and restrict that one field.[^1] The API has a separate list for fields a role can see but not change.[^3] On other plans, keep the ID in the front end's environment variables.

## What roles do not cover

Roles limit people, not [space tokens](doc:storyblok/admin/access-overview#tokens-for-websites). Hiding a draft from a role does not hide it from someone who holds a preview token.
