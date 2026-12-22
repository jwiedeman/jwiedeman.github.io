---
title: Roles and permissions
summary: The five built-in project roles, and why a custom role needs two separate sets of permissions before it works.
status: proven
checked: 2026-12-22
sources:
  - url: https://hygraph.com/docs/admin-guides/project/project-roles
    quotes:
      - "They cannot be edited or deleted."
      - "All Admin rights, and the ability to change billing settings, clone, share, and delete the project."
      - "All Developer rights, and the ability to manage team members and create or update projects."
      - "All Editor rights, and the ability to create, update, and delete models and enumerations."
      - "All Contributor rights, and the ability to delete content."
      - "Ability to create and update content."
      - "Custom roles are available on Enterprise plans only."
      - "Only project Admins and Owners can create and manage custom roles."
      - "Click a system role to view its permissions."
      - "Custom roles have no content permissions by default."
      - "Read access on the User system model."
      - "Content permissions are environment-specific."
      - "Management API permissions are global."
      - "System roles cannot be duplicated."
      - "Under Custom roles, click Add custom role."
      - "The new role is created with default Management API permissions."
      - "the organization's Owners and Admins clone it, and only the organization's Owners delete it and manage billing"
  - url: https://hygraph.com/pricing
    quotes:
      - "Standard Roles 2 4 4"
      - "4 standard roles"
      - "2 standard roles"
  - url: https://hygraph.com/docs/developer-guides/api-access/management-api-permissions
    quotes:
      - "Hiding a Studio button does not block the Content API."
      - "the user can still perform that action by calling the API"
  - url: https://hygraph.com/docs/getting-started/access-and-permissions/permission-combinations-by-job
    quotes:
      - "A button can render and still fail the moment someone clicks it"
      - "A role can have content Read and still see an empty Content tab."
      - "Publish non-published entries and Update published entries"
      - "Read existing environments is required to open the project. Do not disable it."
  - url: https://hygraph.com/docs/developer-guides/api-access/content-permissions
    quotes:
      - "Conditions cannot be applied to localized fields"
      - "If a field is renamed or a referenced document ID changes, the condition becomes invalid."
      - "the user or token must have access to the default locale"
      - "Read on Draft stage, and Publish on Draft and target stage"
      - "updating a Post to connect it to an Author also requires update permissions on the Author model"
order: 3
---

Roles are under **Project Settings → Team → Roles & Permissions**. Each built-in role includes everything in the one below it:[^1]

| Role | Adds |
|---|---|
| Owner | Billing, and cloning, sharing or deleting the project |
| Admin | Managing the team, and creating or updating projects |
| Developer | Creating, changing and deleting models and enumerations |
| Editor | Deleting content |
| Contributor | Creating and updating content |

You cannot edit, copy or delete these roles.[^1] Hygraph's price list includes two standard roles on Hobby and four on Growth, so expect fewer choices on the free plan.[^2]

There is no built-in read-only role, and the table above does not say who may publish. Click a role to see its exact permissions[^1] before you rely on Contributor to keep drafts from going live.

In a project that belongs to an [organization](doc:hygraph/admin/access-overview#projects-with-and-without-an-organization), the organization's Owners handle billing and deletion, and its Owners and Admins do the cloning.[^1]

## Custom roles need two sets of permissions

Custom roles are for Enterprise plans only. An Admin or Owner creates them with **Add custom role**.[^1] The work is in the permissions, which come in two sets:[^1]

| | Content permissions | Management API permissions |
|---|---|---|
| Decide | What the role can do to entries | What the role sees in Studio, and changes to the project |
| Apply to | One environment | Every environment |
| A new role has | None | Basic defaults |

Because content permissions belong to one environment, set them again in each.[^1]

If only one set is right, the role half works. Someone with Read permission can still see an empty Content tab, and a button can appear and then fail when clicked.[^4]

The reverse matters for security. Hiding a button in Studio does not stop the action: if the content permission is there, the person can still do it through the API.[^3] To block something, remove the content permission.

## What a custom editing role needs

- **Read** and **Read versions** on the models, and **Read** on the system model called User. Without the last one, saving can fail with a "not allowed" error.[^1]
- Access to the **default locale**, even for someone who only translates into another language.[^5]
- For publishing: **Publish** on both Draft and the target stage.[^5] In the other set, both **Publish non-published entries** and **Update published entries**.[^4]
- Permission on **related models**. Linking a post to an author also needs Update on the author model.[^5]
- **Read existing environments**, left on. Without it the project does not open.[^4]

## Limit a role to some entries

A condition narrows a permission to matching entries, for example one brand:

```json
{ "tags_contains_some": ["GraphQL", "SEO"] }
```

Conditions do not work on localized fields. They also break when someone renames the field they use.[^5] Check them whenever you change a model.
