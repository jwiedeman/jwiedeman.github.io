---
title: Organizations and projects
summary: An organization holds users, billing and its data center; each project has its own API key and data. Use one project per product, a test project beside it, and Portfolio or data views to combine or narrow them.
status: reviewed
checked: 2026-12-16
sources:
  - https://amplitude.com/docs/admin/account-management/manage-orgs-projects
  - https://amplitude.com/docs/get-started/create-project
  - https://amplitude.com/docs/get-started/cross-platform-vs-separate-platform
  - https://amplitude.com/docs/admin/account-management/about-data-views
  - https://amplitude.com/docs/data/cross-project-analysis
  - https://amplitude.com/docs/data/sources/instrument-track-unique-users
order: 2
---

| Level | Holds |
|---|---|
| **Organization** | Users, roles, SSO, billing, and the data center (US or EU) |
| **Project** | One dataset with its own API key, secret key, time zone, session definition and tracking plan |
| **Data view** (Growth, Enterprise) | A filtered slice of one project for a team or partner, applied at query time |
| **Portfolio** (Growth, Enterprise) | A combined view across several projects |

## How many projects

Amplitude suggests one project (one API key) across web, iOS and Android when people move between them and cross-platform funnels matter, which requires user IDs. Separate projects suit apps that behave differently per platform and are analyzed on their own; Portfolio can still combine them. Always add a test project for each production project: once data reaches a project, it cannot be modified, and the only removal tools are the [deletion features](doc:amplitude/admin/data-retention).

Identity reaches across projects even when you keep them apart: a device ID tied to a user ID in one project is treated as that user in all of them. Use the same kind of user ID in every project.

## Project settings

Open [[fact:amplitude#projects_path]] and click the project.

- **API key** is visible to every role. Only Managers and Admins can create, rotate or revoke keys.
- **Time zone** defaults to UTC. Changing it changes how every chart and API query in the project reads time.
- **Session definition** defaults to the SDK's session ID; you can base sessions on a property instead.
- Usage counters show event types, properties and events this month against the [limits](doc:amplitude/reference/limits).

## Create, delete, rename

Managers and Admins create projects in Projects → **Create Project**. Deleting a project is also done there. Renaming or deleting the organization, or changing its URL, goes through Amplitude support.
