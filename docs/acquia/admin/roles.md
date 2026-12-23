---
title: Roles and permissions
summary: What each default Cloud Platform role can do, which one to give an agency or analyst, and the permission that lets people promote themselves.
status: proven
checked: 2026-12-22
sources:
  - url: https://docs.acquia.com/acquia-cloud-platform/default-cloud-platform-user-permissions
    quotes:
      - 'Developer: Access to Dev and Stage environments.'
      - 'Senior Developer: Access to Dev, Stage, and Prod environments.'
      - 'Team Lead: Full access to subscriptions and permissions to invite other members to the team.'
      - 'Clear caches for the production environment'
      - 'Add SSH key to git repository'
      - 'Add SSH key to non-production environments'
      - 'can be modified'
  - url: https://docs.acquia.com/acquia-cloud-platform/working-roles-and-permissions
    quotes:
      - 'role for the entire organization'
      - 'edit the other default roles'
      - 'Copy permissions from existing role'
      - 'You can delete a custom role, but you cannot delete the default roles.'
      - 'You cannot delete a custom role when an invite for that role is pending.'
      - 'A custom role can be created only if the organization includes at least one team'
  - url: https://docs.acquia.com/acquia-cloud-platform/about-cloud-platform-permissions
    quotes:
      - 'This permission enables users to assign themselves any user'
      - 'Many permissions distinguish between production and non-production environments.'
  - url: https://docs.acquia.com/source-cms/roles-and-permissions
    quotes:
      - 'Basic access requiring additional site-specific roles.'
      - 'Full site access and control across all assigned sites.'
order: 3
---

These roles cover the hosting only. For what an editor can do on the website, see [Drupal's roles](doc:drupal/admin/roles).

The main line runs between Developer and Senior Developer: a Developer works on development and staging, and a Senior Developer can also touch production.[^1]

## What the default roles can do

These are Acquia's defaults.[^1] An organization can change them, so check **Manage → your organization → Roles** before you rely on the table.

| Task | Developer | Senior Developer | Team Lead |
|---|---|---|---|
| Deploy code to development or staging | Yes | Yes | Yes |
| Deploy code to production | No | Yes | Yes |
| Clear caches on development or staging | Yes | Yes | Yes |
| Clear caches on production | No | Yes | Yes |
| Download production logs | No | Yes | Yes |
| Use an SSH key with the Git repository or any environment | No | Yes | Yes |
| Manage domains and SSL certificates | No | Yes | Yes |
| Change the production environment's configuration | No | No | Yes |
| Add or remove people in the team | No | No | Yes |

A default Developer has none of the three SSH key permissions: Git repository, non-production and production.[^1] If a new developer reports that they cannot push code or connect to staging, that is the likely reason.

There is also a **CMS User** role, which has none of the permissions in the table.[^1] **Administrator** is different in kind: it covers the whole organization, whatever teams the person is in, and cannot be edited.[^2]

## Which role to give

| Person | Role |
|---|---|
| Content editor | None. They need a Drupal account |
| Analyst or tag manager user | Usually none. A tag manager is run from its own website |
| Agency developer whose work you release | A custom role: Developer plus the SSH key permissions for Git and non-production |
| Agency that releases on its own | Senior Developer, in its own team |
| Whoever is responsible for the application | Team Lead |
| Two people in your company | Administrator |

## The permission to be careful with

**Add or remove a user of a team** sounds like clerical work. Someone who has it can give themselves any role, including Team Lead.[^3] Treat it as full control of the team's applications, and do not add it to a custom role for an outside party.

## Make a custom role

An Owner or Administrator can edit the default roles, except Administrator, and add new ones.[^2] We suggest leaving the defaults alone, so that Acquia's documentation still describes your setup.

1. Open **Manage → your organization → Roles** and create a role. The organization needs at least one team first.[^2]
2. Use **Copy permissions from existing role** to start from the closest default.[^2]
3. Change the few permissions that differ. Many come in two versions, one for production and one for the other environments.[^3]

A custom role cannot be deleted while an invitation for it is still open, and default roles cannot be deleted at all.[^2]

## On Source CMS

Source CMS has two starting roles. **Admin** has full control of all assigned sites. **Member** has basic access and needs further roles on each site, which you create there.[^4]
