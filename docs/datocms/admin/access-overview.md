---
title: How access works
summary: Four separate things open a DatoCMS project - organization ownership, a collaborator seat, single sign-on and an API token - and removing one leaves the others working.
status: proven
checked: 2026-12-22
sources:
  - url: https://www.datocms.com/docs/general-concepts/organizations-and-accounts
    quotes:
      - "Collaborator roles determine what a person can see and edit inside a specific project."
      - "automatically enter any organization-owned project with full privileges"
      - "do not have automatic, implicit access to the organization's projects"
      - "the role as collaborator takes precedence"
      - "The owner account always enters the project with full privileges"
      - "They are also the only members who can delete the organization."
  - url: https://www.datocms.com/docs/content-management-api/resources/role
    quotes:
      - "The same role definition is applied to collaborators, SSO users, and API tokens alike"
  - url: https://www.datocms.com/docs/enterprise-apps/okta-sso
    quotes:
      - "Single Sign-On is only available for Enterprise plans."
  - url: https://www.datocms.com/docs/agency-partner-program/partners-dashboard
    quotes:
      - "your staff members will have complete access to the client's projects"
      - "They can enter all the projects available in the organization"
      - "Enter all projects with full proviledges (client's projects included)"
  - url: https://www.datocms.com/docs/content-management-api/resources/access-token
    quotes:
      - "The token's effective capabilities are the intersection of the two."
      - "Whether this API token can call the Content Delivery API with the X-Include-Drafts: true header"
      - "to callers whose current role has can_manage_access_tokens; otherwise null"
      - "When this API token was last used to access the Content Management API."
      - "the Content Delivery API exposes no write endpoints"
      - "No recent usage (beyond last month)"
  - url: https://www.datocms.com/product-updates/new-projects-now-get-safer-api-tokens-by-default
    quotes:
      - "November 9th, 2026"
      - "New projects now come with two tokens that can only read your content"
      - "your existing tokens keep working as they do today"
  - url: https://www.datocms.com/docs/content-delivery-api/authentication
    quotes:
      - "CDA Only (Published)"
      - "You can find them in the Settings > API tokens section of your administrative area"
      - "will be completely hidden from the GraphQL schema and response"
  - url: https://www.datocms.com/docs/content-management-api/resources/access-token/regenerate_token
    quotes:
      - "The previous secret is invalidated immediately"
      - "The role and API surface flags are preserved"
  - url: https://www.datocms.com/docs/general-concepts/audit-logs
    quotes:
      - "monitoring audit events happening in an Enterprise project"
      - "Actors can include both logged-in users as well as access tokens."
      - "By default, Audit Logs have a Time-to-Live (TTL) of two months from the date of writing."
  - url: https://www.datocms.com/docs/content-management-api/resources/sso-settings
    quotes:
      - "The default role assigned to SSO users that do not belong to any SSO group"
order: 1
---

To find out who can change a DatoCMS project, check four places. Each works on its own.

| Way in | What it gives | Where it is managed |
|---|---|---|
| Owner of the personal account or organization that holds the project | Full rights in the project, without appearing in its collaborator list[^1] | The account or organization |
| Collaborator | One [role](doc:datocms/admin/roles) in one project[^1] | The project's settings |
| Single sign-on user (Enterprise plan)[^3] | A role from their group, or the default role if they have none[^10] | Your identity provider and the project's settings |
| API token | A role, further limited to certain APIs[^5] | The project's settings |

The same roles are used for people, single sign-on users and tokens.[^2]

## Organization members

An organization has two kinds of member. An **Owner** controls billing and members and can enter every project with full rights. A **Viewer** can see settings and invoices but cannot enter a project without a collaborator seat.[^1]

If an Owner is also a collaborator on a project, the collaborator role wins.[^1] You can use this to keep a finance person who must be an Owner from editing content by accident. It also means that removing their seat gives them more access, not less.

Agencies in the partner program are a further way in. The agency's organization gets two extra member roles, Developer and Projects Manager. Once a client is connected, the agency's Owners, Developers and Projects Managers enter all of the client's projects with full rights and take up no collaborator seat. The agency's Viewers do not.[^4]

## API tokens

A token has a role plus three switches: published content, drafts, and the Content Management API. It can do only what both the role and the switches allow. A token limited to the delivery API cannot write anything, whatever its role says.[^5]

Since November 9, 2026, new projects start with two read-only tokens. Older projects keep the tokens they had, so look at what those can do.[^6] The defaults are called "CDA Only (Published)" and "CDA Only (Draft)", and you find them under **Settings → API tokens**.[^7]

- Use the published token on the live site and keep it on the server. In the browser, anyone can copy it and spend your API quota.
- Never send the draft token to the browser. It reads unpublished content.
- To hide some models from a token, give it a custom role. Those models disappear from its GraphQL schema.[^7]

Anyone whose role can manage API tokens can read every token's secret again at any time.[^5] Treat that permission like a password list.

Rotating a token keeps its role but stops the old secret at once, so every site still using it gets a 401 error.[^8] Before you delete or rotate one, check when it was last used. The Content Management API reports that separately for each API, but only as far back as last month: "never" means no use since then, so a token for a yearly job can look unused.[^5]

## See who did what

Audit logs cover people and tokens, but only on the Enterprise plan. They are kept for two months, unless you ask support to change that for a project.[^9]
