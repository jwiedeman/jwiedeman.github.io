---
title: Remove a user
summary: Delete the person in Organization Settings → Users & Teams to remove them from every project, or in Project Settings → Project Users to remove them from one project; their reports stay.
status: reviewed
checked: 2026-12-16
sources:
  - https://docs.mixpanel.com/docs/orgs-and-projects/roles-and-permissions
  - https://docs.mixpanel.com/docs/orgs-and-projects/organizations
  - https://docs.mixpanel.com/docs/access-security/single-sign-on
order: 5
---

## From the whole organization

1. Open [[fact:mixpanel#org_users_path]].
2. Tick the box next to each person.
3. Click **Delete** at the top of the table.

This removes them from every project and team and cannot be undone; to restore access you invite them again.

## From one project

1. Open [[fact:mixpanel#project_users_path]].
2. Tick the box next to the person and click **Delete**.

They keep access to other projects. If they got the project through a team, only an organization Owner or Admin can remove them, or you remove them from the team.

## What stays

Boards and reports the person created stay in the project. Service accounts are separate from people; delete any the person made if they should not outlive them.

## Before removing an Owner

You can only remove people whose role is below yours. Make sure at least one other Owner remains. If the last Owner has already left, ask Mixpanel support to appoint a new one.

If you use IdP Managed Access, also remove the person in your identity provider, because a successful sign-in adds them back as a Member. With SCIM, deactivating them in the identity provider removes them from Mixpanel.
