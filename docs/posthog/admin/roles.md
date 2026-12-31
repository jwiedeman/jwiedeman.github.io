---
title: "Roles and permissions"
summary: "PostHog has three organization roles, Member, Admin and Owner, on every plan. Rules for single people need at least Boost, and custom roles only take effect on Enterprise."
status: proven
checked: 2026-12-22
sources:
  - url: https://posthog.com/docs/settings/access-control
    quotes:
      - "The three access levels are: Member, Admin, and Owner. An organization must have at least one Owner but can have more than one."
      - "Organization owners and admins always have project admin access. Member and role rules do not apply to them."
      - "Changing authentication settings (SAML, SSO settings, 2FA enforcement, etc.)"
      - "No access – Members need explicit permission to access the project"
      - "PostHog uses the most specific rule for a user, in this order"
      - 'By default, new resources are set to "Editor" access.'
      - "Manager - Can change metadata about the resource like access controls"
      - "At each level, a rule for the member beats a rule for one of their roles, and a role rule beats the default."
      - "A rule on a specific object beats a rule for the whole resource type"
      - "These plans do not currently offer any access control features."
      - "Configure specific access levels for individual members (but not roles)"
      - "While you can create roles on any plan, they can only be used for access control on Enterprise plans."
      - "Queries to the core PostHog tables (events, sessions, persons, groups) through the SQL editor or MCP still work."
      - "When a property is restricted, explicit reads return NULL, and results that include all properties omit it."
      - "We can give members read-only access to the Usage and Spend tabs, without the rest of billing."
      - "Resource creators, organization admins, and users with"
  - url: https://posthog.com/docs/settings/organizations
    quotes:
      - "Newly-joined users get the basic Member access level."
  - url: https://posthog.com/platform-packages
    quotes:
      - "RBAC, dedicated support, training, and more. Includes all features in the Scale and Boost packages."
  - url: https://posthog.com/docs/settings/property-access-control
    quotes:
      - "It requires the Enterprise plan."
order: 3
---

PostHog has three organization roles on every plan: Member, Admin and Owner.[^1] Control over single projects and resources needs a paid package: people from Boost up, roles only on Enterprise.[^1]

## Organization levels

| Level | Can do | Give it to |
|---|---|---|
| **Member** | View and query project data; invite people at their own level, unless that is turned off | Most people |
| **Admin** | Also billing, projects, reverse proxies, SSO and 2FA settings, roles, and managing members | People who run PostHog |
| **Owner** | Also transfer ownership and delete the organization; cannot leave | One or two leads |

These come from PostHog's permission table.[^1] There is always at least one Owner, and there can be several.[^1] New people join as Member.[^2]

A Member who needs to watch spending can get read-only access to the Usage and Spend tabs, but you have to ask PostHog support for it.[^1]

## What your plan allows

| Plan | Control below the organization level |
|---|---|
| Free, pay-as-you-go | None. Every member can open every project and edit everything |
| Boost, Scale | Defaults for projects and resources, plus rules for single people |
| Enterprise | The same, plus rules for roles |

The trap is that you can *create* roles on any plan, but they change nobody's access until you are on Enterprise.[^1][^3]

## Project access

A project's default is **No access**, **Member** or **Admin**. A rule for a person beats a rule for their role, and both beat the default. Organization Admins and Owners always have full access, so no rule can keep them out.[^1]

## Resource access

Dashboards, insights, feature flags, experiments, session recordings, surveys, notebooks and other resources each take one of four levels:[^1]

| Level | Meaning |
|---|---|
| No access | Cannot see it |
| Viewer | Can see, not change |
| Editor | Can see and change. The default for new resources |
| Manager | Can also change who has access |

A rule on one object beats a rule for the whole resource type, even if the object rule is for a role and the other is for the person. Whoever created an object always keeps full access to it.[^1]

These rules guard screens, not raw data. Someone with No access to insights can still query events and persons in the SQL editor. To hide a field such as `email`, use **property access control**, which returns `NULL` for it.[^1] It needs the Enterprise plan.[^4]
