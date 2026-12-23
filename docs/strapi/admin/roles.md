---
title: Roles and permissions
summary: "Three admin roles come with Strapi: Super Admin, Editor and Author. You can add your own on every plan, down to single fields."
status: proven
checked: 2026-12-22
sources:
  - url: https://docs.strapi.io/cms/features/rbac
    quotes:
      - 'Author: to be able to create and manage their own content.'
      - 'Editor: to be able to create content, and manage and publish any content.'
      - 'Super Admin: to be able to access all features and settings. This is the role attributed by default to the first administrator'
      - 'It isn''t possible to edit the permissions of the Super Admin role.'
      - 'It is displayed as a table, split into 4 categories: Collection types, Single types, Plugins and Settings.'
      - 'For each content-type, the administrators can have the permission to perform the following actions: create, read, update, delete and publish.'
      - 'Untick the field and action-related boxes to prevent access and/or action for the fields of your choice.'
      - 'Click on that Add new role button to create a new role'
      - 'click on the duplicate button to create a new role by duplicating an existing one'
      - 'they can only be deleted once they are no more attributed to any administrator'
      - 'the administrator must be the creator, the administrator must have the same role as the creator.'
      - 'If you are not a Super Admin, you can only grant permissions that you hold yourself'
      - 'choose a new role, and/or add it to the already attributed one'
      - 'Learn how to create custom RBAC conditions from scratch by customizing the code of your Strapi application.'
  - url: https://github.com/strapi/strapi/blob/v5.67.0/packages/core/admin/server/src/services/role.ts
    quotes:
      - '.filter(({ action }: any) => action !== ACTIONS.publish)'
      - 'permissionDomain.create({ ...permission, conditions: [''admin::is-creator''] })'
      - 'The roles already exist at this point and are never seeded again'
      - '{ action: ''plugin::upload.assets.create'' }'
      - 'editorPermissions.push(...getDefaultPluginPermissions());'
      - 'const someRolesExist = await exists(); if (someRolesExist) { return; }'
      - 'Gets the content-type permissions of the Editor and Author roles created at first boot'
  - url: https://strapi.io/pricing-self-hosted
    quotes:
      - 'Roles ∞Unlimited ∞Unlimited ∞Unlimited'
      - 'Role Based Access Control'
  - url: https://docs.strapi.io/cms/features/content-type-builder
    quotes:
      - 'Available in Development environment only.'
  - url: https://docs.strapi.io/cms/features/review-workflows
    quotes:
      - 'CMS Enterprise Plan'
      - 'create and manage workflows for your various content-types'
  - url: https://docs.strapi.io/cms/features/audit-logs
    quotes:
      - 'searchable and filterable display of all activities performed by users of the Strapi application'
      - 'CMS Enterprise plan'
      - 'The retention period defaults to 90 days.'
order: 3
---

These roles govern the admin panel only. What the API returns is set [somewhere else](doc:strapi/admin/access-overview). Roles are at **[[fact:strapi#admin_roles_path]]**.[^1] The free plan has no limit on how many you create.[^3]

| Role | Content | Publish | Settings |
|---|---|---|---|
| Super Admin | Everything | Yes | Everything. Its permissions cannot be changed [^1] |
| Editor | Anyone's | Yes [^1] | None [^2] |
| Author | Only what they created [^1] | No [^2] | None [^2] |

Editor and Author can also upload files to the Media Library.[^2]

**An Author cannot publish.** That comes as a surprise on small teams, where a new writer finishes an article and finds no way to release it. Give them Editor, or tick Publish in a copy of the Author role.

## New content types are invisible to Editors

Strapi gives Editor and Author their content permissions once, when the project first starts.[^2] A content type added later is not included, so only Super Admins see it in the Content Manager. After each deployment that adds a type, open every role that needs it and tick the new row. Do the same for the [API role or token](doc:strapi/admin/access-overview#open-content-to-the-site).

## Make a role of your own

1. Click **Add new role**, or use the duplicate button on the role that comes closest.[^1]
2. Under **Collection types** and **Single types**, tick create, read, update, delete and publish for each type. Click the name of a type to do this field by field.[^1]
3. Use the **Plugins** and **Settings** categories for the Media Library, webhooks, tokens and users.
4. Save, then log in as a test user with that role.

A person can hold more than one role.[^1] A role in use cannot be deleted until nobody has it.[^1]

Someone who manages roles without being a Super Admin can hand out only the permissions they hold themselves.[^1]

## Limit a permission to some entries

The **Settings** button beside a ticked permission adds a condition. Two come with Strapi: the person created the entry, or the person has the same role as whoever created it.[^1] The second suits departments that share one content type. Anything else, such as "only entries of my country", has to be written in code.[^1]

## Give marketing the tag IDs and nothing else

If you keep analytics IDs in Strapi, [as a single type](doc:strapi/setup/add-scripts#store-tag-ids-as-content), fill in the entry once yourself, then make a role with read, update and publish on that type alone. The person can then change an ID without touching articles or settings. They cannot add a new field, because the Content-Type Builder works only in development.[^4]

## What roles do not give you

Roles do not add an approval step or a record of who did what. Review Workflows and Audit Logs do, and both need the Enterprise plan.[^5][^6] Audit Logs keep 90 days by default.[^6]
