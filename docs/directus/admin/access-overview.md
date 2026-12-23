---
title: How access works
summary: Cloud accounts, Studio users, API users and the public are four separate kinds of access. This page shows where each is managed.
status: proven
checked: 2026-12-22
sources:
  - url: https://directus.com/docs/cloud/getting-started/accounts
    quotes:
      - "Accounts on Directus Cloud and Users in a Directus Project are two separate systems."
  - url: https://directus.com/docs/cloud/getting-started/introduction
    quotes:
      - "All team members have permissions to manage the team's projects, including billing, other team members, and the team itself."
  - url: https://directus.com/docs/guides/auth/access-control
    quotes:
      - "Policies are a group of permissions that can be applied to users or roles."
      - "Users with neither are considered API-only users and do not consume a seat"
      - "A public role defines access permissions for unauthenticated requests to the database, and for requests from users without a role."
      - "All public permissions are off by default."
      - "At least one policy with 'App Access' enabled, allowing access to the Data Studio."
  - url: https://directus.com/docs/guides/auth/tokens-cookies
    quotes:
      - "They are scoped to users, and have the same permissions that the associated user does."
      - "Each user can have one static token that does not expire."
      - "It is stored in plain text in the directus_users collection"
  - url: https://directus.com/docs/guides/security/best-practices
    quotes:
      - "Open Settings → User Roles → Public to see every policy attached to the Public role."
      - "Reading directus_activity exposes the network location and behavior of every user in the project."
  - url: https://directus.com/docs/guides/flows
    quotes:
      - "are available to users with admin access"
  - url: https://directus.com/docs/guides/auth/accountability
    quotes:
      - "any changes directly made to the database are not tracked in the activity feed"
  - url: https://directus.com/pricing
    quotes:
      - "Activity Log Retentions 30 days"
  - url: https://directus.com/docs/cloud/getting-started/teams
    quotes:
      - "Click \"Members\" to enter the members page"
  - url: https://raw.githubusercontent.com/directus/directus/main/packages/system-data/src/fields/users.yaml
    quotes:
      - "- field: token interface: system-token special: - conceal"
  - url: https://raw.githubusercontent.com/directus/directus/main/api/src/services/payload.ts
    quotes:
      - "if (action === 'read') return value ? '**********' : null;"
order: 1
---

In Directus, permissions belong to a policy. Policies are attached to roles or directly to users.[^3] Who can reach a project depends on which of these four groups they are in:

| Who | Can do | Managed in |
|---|---|---|
| Cloud account (Directus Cloud only) | Manage projects, billing and the team itself. Every member of a team can[^2] | The Cloud dashboard, under the team's **Members** page[^9] |
| Studio user | Log in to the Data Studio, because a policy grants App Access or Admin Access[^3] | [User Directory](doc:directus/admin/add-users) |
| API user | Call the API with a token. Uses no paid seat[^3] | [User Directory](doc:directus/admin/add-users) |
| The public, and users without a role | Whatever the Public role allows. Nothing by default[^3] | [[fact:directus#roles_path]] → Public[^5] |

Cloud accounts and project users are separate systems.[^1] When someone leaves, remove both. Taking away their project user does not stop them from managing the project in the Cloud dashboard.

## Tokens act as a user

An access token has the same permissions as the user it belongs to.[^4] Create a separate user for each integration, with a policy that covers only what it needs and has App Access off. You can then revoke one integration without breaking another.

Each user can have one static token. It never expires, and it is stored in plain text in `directus_users`.[^4] The API shows it only as asterisks,[^10][^11] but anyone with access to the database or a backup of it can act as those users.

## What only admins can do

Flows are available only to users with admin access.[^6] There is no lighter setting for someone who maintains automations, so count on giving that person full control.

The activity log records who changed what, but not changes made directly in the database.[^7] It is kept for 30 days on Core.[^8] It also shows everyone's IP address, so limit who can read it.[^5]

Continue with [roles and permissions](doc:directus/admin/roles) to set up policies.
