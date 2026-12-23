---
title: Roles and permissions
summary: The three default roles, what a custom role can limit, which limits need an Enterprise plan, and the permissions that amount to full control.
status: proven
checked: 2026-12-22
sources:
  - url: https://www.datocms.com/docs/general-concepts/roles-and-permission-system
    quotes:
      - "Can do everything, including work with records, create and update models, configure project settings and work with API keys."
      - "Can work with records, does not have access to models, API keys or project settings."
      - "everything which is not explicitly allowed is denied"
      - "you also need to give them permissions to view them"
      - "Only the primary environment (useful for content editors)"
      - "it's possible to edit only the content which the user has created themselves (or users with its same role)"
      - "On an Enterprise plan, your project and models can have locale-specific permissions."
      - "for each existing role, DatoCMS duplicates the content-level permissions you had on the original environment to the copy"
      - "the permission to access the environments takes precedence over the content-level permissions"
      - "Inherits permissions from"
  - url: https://www.datocms.com/product-updates/new-projects-now-get-safer-api-tokens-by-default
    quotes:
      - "Both use a new Read-only role, which you'll find in your Roles settings next to Admin and Editor."
      - "If your project was created before this change, nothing changes for you"
  - url: https://www.datocms.com/pricing
    quotes:
      - "Tailor access rights to suit your unique requirements by creating custom roles and permissions"
      - "The free plan provides access to all the functionalities of the Professional plan but with lower limits on resources."
  - url: https://www.datocms.com/docs/content-management-api/resources/role
    quotes:
      - "Negative entries always win when they overlap."
      - "Can create and edit roles and invite/remove collaborators"
      - "Can manage API tokens"
      - "Can promote a sandbox environment to primary (atomic swap) and toggle the project's maintenance mode."
      - "require Workflows, an Enterprise feature"
      - "Can create and edit the project schema: models, block models, fields, fieldsets, validators, and plugins"
      - "When debugging \"why can't this user do X?\", read meta.final_permissions, not attributes."
      - "wrest a record from another user currently editing it"
      - "Can edit favicon, global SEO settings and no-index policy"
  - url: https://www.datocms.com/docs/content-management-api/resources/role/create
    quotes:
      - "Most custom roles are easier to build by duplicating the closest-matching built-in role"
  - url: https://www.datocms.com/docs/general-concepts/primary-and-sandbox-environments
    quotes:
      - "If enabled, no user can edit the primary environment and make changes to its schema and configuration, regardless of their role."
      - "You can do this by going to Project settings > Global properties"
  - url: https://www.datocms.com/docs/content-management-api/resources/access-token
    quotes:
      - "Returned on every endpoint (create, update, retrieve, list, rotate) to callers whose current role has can_manage_access_tokens"
order: 3
---

A role belongs to one project and is given to collaborators, single sign-on users and [API tokens](doc:datocms/admin/access-overview#api-tokens). Organization members have a [separate pair of roles](doc:datocms/admin/access-overview#organization-members), Owner and Viewer.

## Default roles

| Role | Can do |
|---|---|
| Admin | Everything: records, models, project settings and API tokens[^1] |
| Editor | Work with records. No models, tokens or project settings[^1] |
| Read-only | Read content. New projects have had it since November 2026; older ones were left as they were[^2] |

Any other role, such as translator or author, you make yourself. Custom roles are part of the Professional plan, and the free plan has the same features with lower limits.[^3]

The quickest start is to duplicate the nearest role and change the copy.[^5]

## Limit what a role can touch

Anything you do not allow is denied. That includes viewing: a role that may edit a model but not view it cannot open the record at all.[^1] You can limit a role by:

- **Environment.** All, only the primary, or only the sandboxes. Editors normally need the primary only.[^1]
- **Model and action.** View, create, edit, publish, delete and so on, for each model. "Take over" lets someone take a record away from a colleague who is editing it.[^4]
- **Creator.** Only records made by the person, or by anyone with the same role.[^1]
- **Language.** Enterprise plan only.[^1]
- **Workflow stage.** Enterprise plan only, because workflows are.[^4]

A role can inherit from other roles through **Inherits permissions from**.[^1] When roles disagree, a "not allowed" rule beats an "allowed" one.[^4] If someone cannot do what their role seems to allow, look at the role's `meta.final_permissions` in the Content Management API. It shows the result after inheritance.[^4]

## Permissions that amount to full control

Before you add one of these to a custom role, consider whether the person should simply be an Admin:

| Permission | Why it is risky |
|---|---|
| Manage users | It covers editing roles as well as inviting people[^4] |
| Manage API tokens | Shows the secret of every token, including any that can write[^7] |
| Edit the schema | Covers plugins as well as models and fields[^4] |
| Promote environments | Swaps the live content in one step, and also controls maintenance mode[^4] |
| Edit favicon and global SEO | Includes the setting that tells search engines not to index the site[^4] |

## Roles and environments

Content permissions are stored for each environment. When you fork one, they are copied to the sandbox.[^1] So you can change an editor's permissions in the sandbox, and they take effect when it becomes the primary. The editor cannot enter the sandbox meanwhile, because the permission to enter an environment is checked first.[^1]

If you want nobody, Admins included, to change models directly on the live content, turn on **Force the use of sandbox environments** under **Project settings → Global properties**.[^6]
