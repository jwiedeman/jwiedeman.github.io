---
title: Roles
summary: Organization members are Member, Admin or Owner; on paid packages you can also restrict each project and each resource (dashboards, flags, recordings) to No access, Viewer, Editor or Manager.
status: reviewed
checked: 2026-12-16
sources:
  - https://posthog.com/docs/settings/access-control
  - https://posthog.com/docs/settings/organizations
order: 3
---

## Organization levels

| Level | Can do | Give it to |
|---|---|---|
| **Member** | View and query project data; invite people at their own level (unless turned off) | Most people |
| **Admin** | Also billing, projects, reverse proxies, SSO and 2FA settings, roles, member management | People who run PostHog |
| **Owner** | Also transfer ownership and delete the organization; cannot leave | One or two founders or leads |

Every organization needs at least one Owner. New members join as Member. Admins and Owners always have admin access to every project.

## Project access

A project's default can be **Member** (everyone in the organization) or **No access** (only people or roles given a rule). Project Admins can manage access, edit settings and delete the project.

## Resource access

Dashboards, insights, feature flags, experiments, session recordings, surveys, notebooks, data warehouse tables and more can each be set to:

| Level | Meaning |
|---|---|
| No access | Cannot see it |
| Viewer | Can see, not change |
| Editor | Can see and change (the default for new resources) |
| Manager | Can also change who has access |

A rule for a person beats a rule for their role, and a rule on one object beats a rule for the whole resource type. **Property access control** can hide sensitive properties such as `email` from SQL and the MCP server.

## Plans

The three organization levels exist on every plan. Project, resource and role-based access control are paid features; PostHog's documentation marks them as unavailable on the Free and basic pay-as-you-go plans, so check the pricing page for which package includes them.

To add someone, see [add a user](doc:posthog/admin/add-users).
