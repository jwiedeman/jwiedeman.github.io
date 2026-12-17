---
title: Organizations and projects
summary: An organization holds members, billing and the region; each project has its own token and data. Use separate projects for production and development, and set IP capture and retention per project.
status: reviewed
checked: 2026-12-16
sources:
  - https://posthog.com/docs/settings/organizations
  - https://posthog.com/docs/settings/projects
  - https://posthog.com/docs/settings/access-control
  - https://posthog.com/docs/privacy/data-storage
order: 2
---

| Level | Holds |
|---|---|
| **Instance** | US Cloud, EU Cloud, or your own server |
| **Organization** | Members, roles, billing, SSO, proxy, default IP and retention settings |
| **Project** | One dataset with its own token, settings and access rules |

A person can belong to several organizations on Cloud. Self-hosted hobby instances have one organization and one project.

## How many projects

PostHog recommends separate projects for production, staging and development so test data stays out of reports. Projects can be grouped so related environments sit together in the project switcher. The Free plan allows one project.

Reports and queries work within a project; group a product's web and app traffic into one project if you want to follow people across them.

## Settings to decide early

- **Region.** Fixed by where the organization was created.
- **IP data capture.** Organization default for new projects (off by default in the EU), overridable per project.
- **Events retention.** Organization default, overridable per project, up to the plan's maximum.
- **Cookieless mode** must be enabled per project before cookieless events are accepted.

## Tokens and keys

The **project token** only sends data and is public. **Personal API keys** read and change data and belong to a user; Admins and Owners can list every key with access to the organization. Regenerating a project token revokes the old one immediately.

## Move or delete

- Projects can be moved to another organization in the same region from project settings. Moving between regions needs PostHog's help.
- Deleting a project removes all its data. Deleting an organization (Owner only) removes all its projects. Neither can be undone.
