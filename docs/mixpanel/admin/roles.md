---
title: "Roles and permissions"
summary: Mixpanel has four organization roles and four project roles; of the project roles only Owner can block data, edit alerts or delete the project, and no standard role sees classified data.
status: proven
checked: 2026-12-22
sources:
  - url: https://docs.mixpanel.com/docs/orgs-and-projects/roles-and-permissions
    quotes:
      - 'An account must be part of an organization, but it does not need to be part of all projects in the organization.'
      - 'Users on an Enterprise or Growth plan have access to four roles: Owner, Admin, Billing Admin, and Member.'
      - 'Users on a Free plan have access to two roles: Owner and Billing Admin.'
      - 'Organization Admins have the same permissions as Organization Owners except for the following'
      - 'Organization Billing Admins can only manage billing plans for your company.'
      - 'Organization Members have no permissions to control or manage organization settings.'
      - 'Users in a Project can be assigned to 4 roles: Owner, Admin, Analyst, and Consumer.'
      - 'they cannot delete or reset the project or manage its security'
      - 'Project Analysts can create and save Mixpanel reports and Boards.'
      - 'Boards created by Project Consumers will not be surfaced to other users in Mixpanel.'
      - 'Organization Owners, by default, have administrative permissions to assume an owner role in a project.'
      - 'You can only assign a role at or below your own permission level.'
      - 'all roles are additive and strictly give permissions to an action'
      - 'select a default role to provide all current and future users in your organization with this default access'
      - 'Users who are members of a Team will be provisioned with the same role and permissions that are assigned to the team.'
      - 'Edit Custom Alerts ✅ ❌ ❌ ❌'
      - 'Manage Billing Plans ✅ ❌ ✅ ❌'
      - 'Delete Projects ✅ ❌ ❌ ❌'
      - 'Export Cohorts ✅ ✅ ✅ ❌'
      - 'Changes to Classified Data Access (April 2026)'
      - 'Custom Roles is available to organizations on Enterprise plans.'
      - 'Each project can have up to 5 custom roles.'
      - 'automatically reassigned to the Consumer role'
      - 'No default role — including Owner and Admin — has the ability to view classified data by default.'
      - 'You can also grant Classified Data access by ticking the checkbox under Classified Data column.'
      - 'It is recommended to have at least 2 Organization Owners at all times'
      - 'you need to assign a new owner, please reach out to the support team'
  - url: https://docs.mixpanel.com/docs/data-governance/lexicon
    quotes:
      - 'Only project owners can block events and properties.'
  - url: https://docs.mixpanel.com/docs/data-governance/data-views-and-classification
    quotes:
      - 'Users on a Growth plan or above can access the Data View and Data Classification features.'
order: 3
---

Mixpanel has four organization roles (Owner, Admin, Billing Admin, Member) and four project roles (Owner, Admin, Analyst, Consumer). On the Free plan the organization has only Owner and Billing Admin.[^1]

Access has two layers. The organization role covers users, billing and projects. The project role covers the data in one project. A person must be in the organization, but need not be in every project.[^1]

## Organization roles

| Role | Can do[^1] | Give it to |
|---|---|---|
| **Owner** | Everything, including billing, and deleting or transferring projects | Two people, so access survives someone leaving |
| **Admin** | Create projects, manage users, teams, service accounts, SSO and two-factor login. Not billing, transfers, or deleting projects or the organization | People who run access day to day |
| **Billing Admin** | Plans, billing details and receipts only | Finance |
| **Member** | Nothing at organization level | Everyone else |

The Free plan has only Owner and Billing Admin.[^1]

Organization Owners and Admins can also take the same role in any project,[^1] so do not use Admin for someone who should see only one.

## Project roles

| Role | Can do[^1] | Give it to |
|---|---|---|
| **Owner** | Everything, including reset, delete and transfer | Project leads |
| **Admin** | Settings, access keys, project users, service accounts, Lexicon descriptions and hiding, user profiles | Whoever maintains tracking |
| **Analyst** | Reports, boards, cohorts, feature flags, downloads, exports and new alerts | Most regular users |
| **Consumer** | Reports, cohorts and boards, but their boards are not shown to others. No downloads, exports or alerts | Readers |

Two limits catch people out. Admins cannot merge or block events in Lexicon; only Owners can.[^2] And although Analysts and Admins can create a custom alert, only Owners can edit one.[^1]

## How roles combine

- Roles add up. Someone who is a Consumer personally and an Analyst through a team can do what an Analyst can.[^1] To reduce access, check every route by which it was given.
- **Teams** give a group the same role on a project.[^1]
- **All Users in the Organization** can get a default role on a project. It also covers people who join later.[^1]
- You can only give a role at or below your own.[^1]

## Custom roles

Enterprise organizations can define up to five custom roles per project. If you delete one, everyone who had it becomes a Consumer.[^1]

## Sensitive data

On Growth and Enterprise you can mark properties as classified, and use data views to show a group only part of the data.[^3] Since April 2026 none of the four standard roles can see classified data, not even Owner. Give access through a custom role or a team's **Classified Data** checkbox.[^1]

If every organization Owner has left, Mixpanel support has to appoint a new one.[^1]

To give or change a role, see [add a user](doc:mixpanel/admin/add-users).
