---
title: Organizations and projects
summary: An organization holds the plan, users and teams; each project holds one dataset, with a data residency and identity system you cannot change later.
status: proven
checked: 2026-12-22
sources:
  - url: https://docs.mixpanel.com/docs/orgs-and-projects/organizations
    quotes:
      - 'An Organization is an entity that links your projects, users, and subscription plan.'
      - 'will be prompted to create a new organization. This is the only way a new organization is created.'
      - 'existing organizations that are on an Enterprise plan and do not have SSO enabled'
      - 'Only organization owners and billing admins can access Organization Discoverability'
      - 'Users will maintain access for 90 days before the organization and all its data are permanently deleted.'
  - url: https://docs.mixpanel.com/docs/orgs-and-projects/managing-projects
    quotes:
      - 'This can''t be changed once the project is created.'
      - 'For projects created before January 1st, 2023, Mixpanel converts event timestamps to your project timezone before writing the event'
      - 'Note that changing the timezone will not affect any data; it only affects the timezone in which we output results.'
      - 'The project API secret is deprecated and will be retired on March 3, 2027.'
      - 'Resetting the project''s token immediately invalidates the current one.'
      - 'using the old token will be automatically discarded and can''t be recovered'
      - 'Mixpanel deactivates the project and all its data and settings, and then generates a new project.'
      - 'Resetting a project does not remove the billing tallies it accumulated during the current billing month.'
      - 'Only project owners and organization owners may delete projects.'
      - 'Only project owners and organization owners may reset projects.'
      - 'Organization owners and project owners in a project can transfer that project to another organization'
      - 'Data will be retained for 60–90 days before being permanently deleted and unrecoverable.'
      - 'the project members and service accounts don''t transfer with the project'
      - 'export that data via the raw data export API and import the data into the new project via Mixpanel''s import API'
      - 'ensure you have stopped sending data to the old project(s) before beginning to export'
  - url: https://docs.mixpanel.com/docs/data-governance/data-views-and-classification
    quotes:
      - 'Users on a Growth plan or above can access the Data View and Data Classification features.'
  - url: https://docs.mixpanel.com/docs/tracking-best-practices/developer-environments
    quotes:
      - 'we generally recommend sending data from all platforms to a single project'
      - 'An organization is charged based on data across all projects.'
  - url: https://docs.mixpanel.com/docs/tracking-methods/id-management
    quotes:
      - 'Once there are any data in your project, your Identity API version cannot be changed.'
  - url: https://docs.mixpanel.com/reference/service-accounts
    quotes:
      - 'You must have Owner or Admin permissions to manage a project''s Service Accounts.'
      - 'you won''t be able to access it again after creation'
      - 'By default, service accounts have no expiration.'
  - url: https://docs.mixpanel.com/docs/pricing
    quotes:
      - 'old events will be included in billing tallies since they''re calculated based on ingestion time'
recheck: 2027-03-03
order: 2
---

| Level | Holds |
|---|---|
| **Organization** | The plan, the users and all projects[^1] |
| **Project** | One dataset with its own token, time zone, data residency, identity system and reports |
| **Data view** (Growth and Enterprise)[^3] | A filtered slice of a project for a group of users |

Anyone who signs up without an invitation is asked to create a new organization.[^1] Colleagues who do that end up alone in an empty one. Invite them instead. On Enterprise without SSO, **Organization Discoverability** can let people with your email domain find the existing organization when they sign up; an organization Owner or Billing Admin turns it on.[^1]

## How many projects

Use one production project per product, plus a development project. Mixpanel recommends sending all platforms to the same project,[^4] which is what lets you follow one user from web to app. Every project's events count toward the same bill.[^4]

## Settings to get right early

- **Data residency.** Fixed when the project is created.[^2]
- **Identity merge system.** Fixed once data arrives;[^5] see [identify users](doc:mixpanel/setup/user-id).
- **Time zone.** You can change it, and only the display changes. Projects created before January 1, 2023 are the exception: their events were stored in the project's time zone,[^2] so data from before and after a change will not line up.

## Keys

The project token only identifies the project; see [install](doc:mixpanel/setup/install). Resetting it cuts off every site and server that still uses the old one, and data they send is lost for good.[^2]

**The API secret stops working on March 3, 2027.**[^2] Find scripts that use it and move them to service accounts. Owners and Admins create those. Copy the secret when it is shown, because you cannot see it again, and set an expiry date yourself, because the default is none.[^6]

## Reset, delete, move or merge

Only project Owners and organization Owners can reset, delete or transfer a project.[^2]

| Action | What happens[^2] |
|---|---|
| **Reset** | The project, its data and its settings are deactivated and a new one is created. Events already counted this month stay on the bill |
| **Delete** | The project is inaccessible at once; its data is destroyed after 60 to 90 days |
| **Transfer** to another organization | The data moves. Members and service accounts do not |
| **Merge** | There is no merge button. Stop sending to the old project, export its events and import them into the new one |

The import in a merge is billed as new events on most accounts.[^7]

Deleting a whole **organization** works differently: people keep access for 90 days, then everything is destroyed.[^1]
