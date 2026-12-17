---
title: Organizations and projects
summary: An organization holds the plan, the users and any number of projects; each project has its own token, data, time zone and residency, and data cannot be moved between them except by export and import.
status: reviewed
checked: 2026-12-16
sources:
  - https://docs.mixpanel.com/docs/orgs-and-projects/organizations
  - https://docs.mixpanel.com/docs/orgs-and-projects/managing-projects
  - https://docs.mixpanel.com/docs/tracking-best-practices/developer-environments
  - https://docs.mixpanel.com/docs/data-governance/data-views-and-classification
order: 2
---

| Level | Holds |
|---|---|
| **Organization** | The plan and bill, users, teams, SSO, and all projects |
| **Project** | One dataset with its own token, time zone, data residency, identity system, Lexicon and reports |
| **Data view** (Enterprise) | A filtered slice of a project for a group of users |

A person signing up without an invitation creates a new organization. Colleagues who do that end up in separate, empty organizations; invite them instead, or turn on **Organization Discoverability** (Enterprise, without SSO) so people with your email domain can find the existing one.

## How many projects

Use one production project per product, so web and app users can be followed across devices, plus a development project. Every project's events count toward the same plan.

## Settings to get right early

- **Time zone.** Events are stored in UTC and the time zone only changes how reports are shown, for projects created from January 1, 2023. Older projects stored events in the project time zone, so changing it there shifts history.
- **Residency.** Fixed at creation.
- **Identity merge system.** Fixed once data arrives; see [identify users](doc:mixpanel/setup/user-id).

## Keys

The project token sends data and is public. The API secret is deprecated and stops working on March 3, 2027; use **service accounts** for API access, created by Owners and Admins.

## Reset, delete, move or merge

- **Reset** creates a fresh project and deactivates the old data.
- **Delete** makes the project inaccessible at once; Mixpanel keeps the data 60 to 90 days, then deletes it permanently.
- **Transfer** to another organization keeps the data but not the members or service accounts.
- **Merge** is not a feature. You stop sending to the old project, export its events and import them into the new one, and the import is billed.

Only Owners can reset, delete or transfer projects.
