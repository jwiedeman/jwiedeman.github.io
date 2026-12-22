---
title: How access works
summary: People get one role in the organization and separate roles in each space. API keys and personal tokens are a third way in, and API keys keep working after a person leaves.
status: proven
checked: 2026-12-22
sources:
  - url: https://ejnlabs.com/technologies/contentful-security-review/
    quotes:
      - "Organisation roles, Owner, Admin, Developer and Member, control access to billing, apps and taxonomy at the organisation level, separately from the five default space roles"
      - "decide what a user can create, edit or publish inside one space"
      - "so a key or a role scoped to an alias can start serving a different environment’s content overnight"
      - "A personal access token authenticates the Content Management API as the Contentful user who created it"
  - url: https://github.com/contentful/contentful-management.js/blob/master/lib/entities/space-membership.ts
    quotes:
      - "admin: boolean roles: SysLink[]"
  - url: https://github.com/contentful/contentful-management.js/blob/master/lib/entities/team-space-membership.ts
    quotes:
      - "sys: MetaSysProps & { team: { sys: MetaLinkProps }; space: { sys: MetaLinkProps } }"
  - url: https://github.com/contentful/skills/blob/main/skills/contentful-api/references/authentication.md
    quotes:
      - "| Content Delivery API (CDA) token | CDA, GraphQL, Images (optional) | Read published content | Settings → API keys |"
      - "| Content Preview API token | Preview API | Read draft + published content | Settings → API keys |"
      - "| Content Management API (CMA) token | CMA | Read/write all content and settings | Settings → CMA tokens |"
      - "CDA tokens are safe for client-side use (read-only, published content)"
      - "CMA and Preview tokens must be kept server-side only"
  - url: https://github.com/contentful/skills/blob/main/skills/contentful-env-analysis/references/security.md
    quotes:
      - "a token is not automatically restricted to the space selected by this tool"
      - "CMA tokens inherit their owner's access rights"
  - url: https://docs.mia-app.co/en/connectors/contentful
    quotes:
      - "An active but unauthorized token cannot access that organization."
  - url: https://learn.microsoft.com/en-us/entra/identity/saas-apps/contentful-provisioning-tutorial
    quotes:
      - "has a subscription that supports System for Cross-domain Identity Management (SCIM) provisioning"
      - "Organization settings > Access Tools > User provisioning"
      - "Provision groups and group memberships in Contentful"
  - url: https://github.com/contentful/apps/blob/master/apps/audit-log-viewer/README.md
    quotes:
      - "(Organization settings → Audit logs) to your S3 bucket"
      - "Install it only into a restricted, admin-only space."
      - "any member of a space where the app is installed can invoke the action and read the whole org's audit logs"
      - "Contentful org on a plan with **Functions** (Premium) and **Audit Logs**"
  - url: https://github.com/contentful/skills/blob/main/skills/contentful-guide/references/lexicon.md
    quotes:
      - "**Space**: Project container for content, settings, and API keys."
  - url: https://www.stitchflow.com/user-management/contentful/manual
    quotes:
      - "Being an Organization Member does not grant any space access by default; space roles must be assigned explicitly."
  - url: https://growthx.ai/docs/product/connections/contentful
    quotes:
      - "A Contentful token can do everything its user can, in every space that user reaches."
order: 1
---

There are three layers, and removing someone properly means checking all of them.

| Layer | Where | What it controls |
|---|---|---|
| Organization role | Organization settings | Billing, apps and the account as a whole |
| Space role | Each space | What a person can create, edit or publish there |
| Tokens | Space settings | What code can read or change |

The first two are independent.[^1] A new colleague who is a Member of the organization and has no space role, directly or through a team, cannot open any space.[^10]

## People and teams

A person's membership of a space is either admin or a list of one or more roles.[^2] A team can be given a space in the same way,[^3] so access can follow a team rather than each person. [Roles](doc:contentful/admin/roles) explains what each one can do, and [add and remove users](doc:contentful/admin/add-users) has the steps.

## Tokens

| Token | Can | Made in |
|---|---|---|
| Delivery | Read published content | Settings → API keys |
| Preview | Read drafts too | Settings → API keys |
| Management | Read and write content and settings | Settings → CMA tokens |

These locations and rights are from Contentful's own guide, which allows only the delivery token in browser code.[^4] API keys belong to the space, not to a person.[^9]

**A management token acts as the person who made it.**[^1] It has that person's rights in every space they can reach.[^5][^11] So a token made by an organization owner for a small import script is a key to everything that owner can reach. Make such tokens from a dedicated account that belongs to one space.

An organization can also require each token to be authorized. A valid token that has not been authorized gets no access to it.[^6]

## Watch the alias

A role or key can be tied to an environment alias such as `master`. When someone points the alias at another environment, everything tied to it follows, with no change to the role or key.[^1]

## Larger organizations

- **Provisioning.** On subscriptions that support SCIM, an identity provider such as Microsoft Entra ID can create users, remove them and manage groups. It is under **Organization settings → Access Tools → User provisioning**.[^7]
- **Audit logs.** On plans that include them, they are set up under **Organization settings → Audit logs** and delivered to your own cloud storage. Contentful also has an app for reading them. It shows the whole organization's log to everyone who can use the space it is installed in, so Contentful says to install it only in an admin-only space.[^8]

Some of this page rests on outside sources: a security firm, Microsoft and three other companies whose products connect to or cover Contentful. We could not read Contentful's help center for this check.
