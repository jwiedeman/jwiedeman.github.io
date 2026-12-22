---
title: Roles and permissions
summary: Project manager is the role that can do everything. You build the others from permissions, and the workflow, not the role, decides who can publish.
status: proven
checked: 2026-12-22
sources:
  - url: https://kontent.ai/learn/docs/users-roles/roles
    quotes:
      - "By default, the Project manager role in Kontent.ai can do anything."
      - "In Environment settings, select Roles."
      - "you need the Manage custom roles permission to configure roles in your project"
      - "You cannot delete the Project manager role from your project."
      - "The role is not assigned to any user."
      - "The role is not used as a limitation in any workflow step."
      - "Users can have different roles in each collection and language."
  - url: https://kontent.ai/learn/docs/users-roles/permissions
    quotes:
      - "Publish content items. Unpublish and archive content."
      - "All other permissions – such as Agents, Content model, and Settings – apply across the entire environment"
      - "To restrict an environment-wide permission, remove it from every role assigned to the user."
      - "You can allow users to work with all content or only the content items assigned to them."
      - "Limit the Approved workflow step to the Project manager user role."
      - "Add, modify, and delete custom roles."
      - "View, add, modify, and delete webhooks."
      - "Delete the environments in which the users are active."
      - "Invite and deactivate users."
  - url: https://kontent.ai/learn/docs/workflows-publishing/workflows
    quotes:
      - "Only roles listed under Roles that can work with this step can: Edit the content item and its elements."
      - "By default, the predefined workflow steps (Draft, Published, and Archived) are limited to the Project Manager role"
      - "Roles that can create new versions of published content items"
      - "Roles that can unpublish and archive, and cancel scheduling"
      - "In Environment settings > Workflows"
  - url: https://kontent.ai/learn/docs/apis/api-keys
    quotes:
      - "Delivery API keys are shared between all project managers."
      - "By default, only project managers can view the API key."
      - "Management API keys with a static set of customizable permissions."
      - "The API key has the same permissions as its owner."
      - "By default, the API key expires in six months."
      - "By default, the API key expires in one year."
      - "In Permissions, select at least one permission for the API key."
  - url: https://kontent.ai/learn/docs/subscriptions-payments/subscriptions
    quotes:
      - "Subscription admins are Project managers in projects under their subscription and cannot be removed by other Project managers."
      - "Change subscription plan."
  - url: https://kontent.ai/learn/docs/environments
    quotes:
      - "Project managers have access to all environments."
order: 1
---

**Project manager** can do anything and cannot be deleted.[^1] It also has access to every environment in the project.[^6] Every narrower role is one you create, so keep Project manager for the few people who need it.

Above the project sits the **subscription admin**, who manages plans, users and all projects under a subscription. Subscription admins are Project managers in all of those projects, and other Project managers cannot remove them.[^5]

## Create a role

1. Open **Environment settings → Roles** and click **Create new**.
2. Name the role and select its permissions.
3. Click **Save changes**.

You need the **Manage custom roles** permission. A role can be deleted only when no user has it and no workflow step is limited to it.[^1]

## Publishing is not a permission

The permission list has no "publish" switch. Publishing and unpublishing come with **View** on content items.[^2] What stops a reader from publishing is the workflow: each step lists the roles that can work with it.

Out of the box the Draft, Published and Archived steps are limited to Project manager.[^3] A new writer role can therefore do little until you add it to the Draft step.

To control who publishes, go to **Environment settings → Workflows**. Let only one step, such as Approved, lead to Published, and limit that step to the roles that may publish.[^2] The Scheduled / Published step has two more settings: who can create a new version of published content, and who can unpublish or archive it or cancel its schedule.[^3] Check both, or the wrong people can still take pages down.

## Roles add up in a way that surprises

A person can have different roles for different collections and languages.[^1] The two kinds of permission then behave differently:[^2]

| Permission | Where it applies |
|---|---|
| Content items and assets | Only in the collection and language where the role was given |
| Everything else, such as content model and settings | The whole environment |

If someone has "manage content types" through a role for one small collection, they can change content types everywhere. To take such a permission away, remove it from every role the person has.

A role can also be limited to certain content types and content groups, or to items assigned to the person.[^2]

## Permissions to hand out with care

- **Manage environment** includes deleting environments the person is active in.
- **Manage custom roles** lets the person change any custom role, which can include their own.
- **Invite and manage project members** lets the person assign roles, not only send invitations.
- **Manage development settings** covers webhooks and preview addresses. Developers need it. An editor who changes it can stop the site from updating.

All four are described in the vendor's permission reference.[^2]

## API keys are separate

A key works without a role attached, except the personal kind:[^4]

| Key | What it can do | Default life |
|---|---|---|
| Delivery | Read published content behind secure access, preview drafts, or both | One year |
| Management | The permissions chosen for that key | Six months |
| Personal | Whatever its owner can do | Six months |

Use a Management key for each integration, not a personal one. A personal key changes with its owner's role. All Project managers can read the Delivery and Management keys, so [replace them when one leaves](doc:kontent-ai/admin/add-users#replace-the-keys).
