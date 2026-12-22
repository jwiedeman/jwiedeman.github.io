---
title: Remove a user
summary: Delete the person under Organization Settings, Users & Teams; with single sign-on, block them in the identity provider first or they can be added back.
status: proven
checked: 2026-12-22
sources:
  - url: https://docs.mixpanel.com/docs/orgs-and-projects/roles-and-permissions
    quotes:
      - 'Find the user(s) to remove and click the checkbox next to their name.'
      - 'Click the Delete button that appears at the top of the table.'
      - 'will remove them from all projects and teams within the organization and is non-reversible'
      - 'Removing a user from one project does not affect their access to other projects within the organization.'
      - 'Any assets the user created (such as boards or reports) remain available in the project'
      - 'Only users with Organization Owner or Organization Admin roles can remove users who have access to a project granted through a Team.'
      - 'You can only remove users with a role permission below your own.'
      - 'each organization must have at least one Owner'
      - 'please reach out to the support team'
  - url: https://docs.mixpanel.com/docs/access-security/single-sign-on
    quotes:
      - 'IdP Managed Access adds users to your organization but never removes them.'
      - 'anyone who signs in successfully is added as an organization Member'
      - 'the user can''t sign in to Mixpanel, but keeps their organization and Team memberships'
      - 'Delete: permanently deletes the user''s Mixpanel account. This can''t be undone.'
      - 'Many IdPs let you choose which one happens when a user is unassigned.'
  - url: https://docs.mixpanel.com/reference/service-accounts
    quotes:
      - 'intended to represent a non-human entity such as a script or back end service'
      - 'Deleting a service account from the organization will immediately revoke access to all projects in the organization.'
order: 5
---

## From the whole organization

1. Open [[fact:mixpanel#org_users_path]].
2. Tick the box next to the person.
3. Click **Delete** at the top of the table.

This removes them from every project and team and cannot be undone.[^1] To give access back, invite them again.

## From one project

1. Open [[fact:mixpanel#project_users_path]].
2. Tick the box next to the person and click **Delete**.

They keep their other projects. If the access came through a team, only an organization Owner or Admin can remove them.[^1]

## If you use single sign-on

Block the person in your identity provider first.

- **IdP Managed Access** adds people but never removes them. Anyone who can still sign in is added back as a Member.[^2]
- **SCIM** has two outcomes, and many identity providers let you choose. **Deactivate** stops the person signing in but leaves them on your user and team lists. **Delete** destroys their Mixpanel account for good.[^2]

## What stays behind

- Boards and reports they created stay in the project.[^1]
- Service accounts are separate from people.[^3] If the person knew a service account's secret, delete that account and create a new one.

## Before removing an Owner

You can only remove people whose role is below yours, and an organization must always have an Owner. If the last one has already left, ask Mixpanel support to appoint another.[^1]
