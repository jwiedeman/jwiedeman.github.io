---
title: Roles and permissions
summary: Sanity has five built-in project roles, but the Free plan has only Administrator and Viewer. Custom roles need Enterprise, and permissions only ever add up.
status: proven
checked: 2026-12-30
sources:
  - url: https://www.sanity.io/docs/user-guides/roles
    quotes:
      - "Administrator (All plans)"
      - "Viewer (All plans)"
      - "Editor (Growth and Enterprise)"
      - "Developer (Growth and Enterprise)"
      - "Contributor (Growth and Enterprise)"
      - "Can write but not publish documents."
      - "Custom roles are available for Enterprise customers."
      - "Users with the Viewer role are free and don't count toward a plan's available seats."
      - "Any custom role, even if it only grants read-only access, is billed as a regular user."
      - "That means you cannot remove a permission that has been granted elsewhere"
      - "Editors can modify existing datasets, but cannot create new ones."
      - "which evaluates to true, granting access to all matching documents"
      - "By default, all permissions are set to No access."
      - "To define custom roles, select Access › Roles in your project's sidebar."
      - "In order for a role to have access to the project, Project Details should be set to read."
      - "Custom roles that work with datasets also need Project datasets set to Read"
      - "A role scoped only to your own document types blocks these features"
      - "The filter does not support dereferencing!"
      - "This means a misconfigured filter can silently escalate privileges rather than deny access."
      - "To create a new content resource, select Access › Resources in your project's sidebar."
  - url: https://www.sanity.io/docs/content-lake/roles-concepts
    quotes:
      - "Viewer: Can view all documents in all datasets within the project."
      - "A project member can have many roles and grants"
      - "| Administrator | Yes | Yes | Full (datasets, tokens, CORS, webhooks, GraphQL, deploy) | Full, including adding administrators |"
      - "| Editor | Yes | Yes | No | Read-only |"
      - "| Viewer | No (read-only) | No | No | Read-only |"
      - "| Contributor | No (drafts only) | Drafts only | No | Read-only |"
      - "| Developer | Yes | Yes | Full (datasets, tokens, CORS, webhooks, GraphQL, deploy) | Invite, read, and update (cannot delete members) |"
  - url: https://www.sanity.io/docs/platform-management/platform-terminology
    quotes:
      - "administrators can manage billing details, legal contacts, organization members, and project ownership"
      - "billing managers can manage billing details and legal contacts, and attach projects to the organization"
      - "developers can create and attach projects to the organization"
      - "this is the default role for users in an organization"
      - "are able to identify any other user that exists in a project across the organization"
      - "confirm that your users do not have the Organization Member role"
      - "To ensure that newly added users do not automatically inherit this role, you can remove the default organization role in your organization settings."
  - url: https://www.sanity.io/docs/platform-management/plans-and-payments
    quotes:
      - "you need the Administrator or Billing manager role in that organization"
      - "Project roles do not grant billing access."
order: 3
---

Sanity has five project roles: Administrator, Developer, Editor, Contributor and Viewer. The Free plan has only Administrator and Viewer, Growth has all five, and custom roles need Enterprise.[^1]

Roles are assigned per project, and each member can have several.[^2] The plans in this table come from Sanity's roles guide[^1] and the abilities from its permissions reference.[^2]

| Role | Plans | Content | Datasets, tokens, CORS, webhooks | Members |
|---|---|---|---|---|
| Administrator | All | Edit and publish | Yes | Full control |
| Developer | Growth, Enterprise | Edit and publish | Yes | Invite and change, not delete |
| Editor | Growth, Enterprise | Edit and publish | No | See only |
| Contributor | Growth, Enterprise | Edit drafts, not publish | No | See only |
| Viewer | All | Read, drafts included | No | See only |

The two sources differ on one point. The roles guide says an Editor can modify an existing dataset but not create one.[^1] Check this in your own project if it matters.

## On the Free plan every editor is an administrator

Free has no Editor role. Anyone who writes content must be an Administrator, with full control of datasets, tokens and colleagues.[^2] If you work with freelancers or a large team, this is a better reason to pay for Growth than its extra features.

## Viewers are free

The built-in Viewer role does not use a seat. A custom read-only role does, and so does a Viewer who is given any second role.[^1]

## Custom roles

These need an Enterprise plan. Create them under **Access → Roles** in the project's sidebar. To limit a role to certain documents, first define a content resource, which is a GROQ filter, under **Access → Resources**.[^1]

What goes wrong most often:

- **Permissions add up.** You cannot take away in one place what another role or a wider setting grants. Someone with a restricted role and the Editor role can edit everything. Start from "No access" and open what is needed.[^1]
- **The role cannot open the project.** Set **Project Details** and **Project datasets** to read. The second is easy to miss.[^1]
- **Drafts and releases stop working.** Sanity keeps them under special document IDs, so a role limited to your own document types blocks them.[^1]
- **The filter follows a reference.** `author->name` does not work in these filters. Compare `author._ref` with an ID instead.[^1]
- **The filter opens too much.** If a filter compares a document field with a user attribute and both are missing, it matches. Add a `!= null` check to the attribute.[^1]

Test each custom role by signing in as a member who holds nothing else.

## Organization roles

These are separate from project roles and apply to the whole organization.[^3]

| Role | Can do |
|---|---|
| Administrator | Billing, legal contacts, members and project ownership |
| Billing manager | Billing, legal contacts, attach projects |
| Developer | Create and attach projects |
| Member | The default. Sees people in all the organization's projects |

An agency that keeps several clients in one organization should look at that last row: a client with the Member role can see who works on the other clients' projects. Take the Member role away from the people who have it, and remove the default organization role in the organization settings so that new people do not get it.[^3]

Only an organization's Administrator or Billing manager can change the payment method. A project administrator cannot.[^4]
