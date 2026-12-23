---
title: How access works
summary: Access is set per repository. People get roles, programs get tokens or machine users, and published content is public unless you close the API.
status: proven
checked: 2026-12-22
sources:
  - url: https://prismic.io/docs/users
    quotes:
      - "Repository roles define what each user can do across the entire repository."
      - "Machine users let scripts, CI workflows, and AI agents work with a repository without a person signing in."
      - "Go to Settings > Users > Machine users. Repository Administrators and Owners can create a machine user, issue a token, and revoke a token."
      - "Give it a name and a role (Read-only, Writer, or Publisher). You cannot rename it, change its role, or delete it. Revoke its tokens to stop access."
      - "Enterprise customers can enable Single Sign-On (SSO) to control login through their company's IDP."
      - "Prismic supports OAuth2 identity providers (IdP) including Google, Okta, Microsoft Entra ID, and Auth0."
      - "Contact us via the Fin pop up chat from inside a repository to request SSO setup."
  - url: https://prismic.io/docs/fetch-content
    quotes:
      - "All published content is publicly accessible through the API by default."
      - "Public API for Master only (default)"
      - "The API access setting affects access to releases in the API."
  - url: https://prismic.io/docs/repository-settings
    quotes:
      - "Go to Settings → API & Security in your repository to control API access and manage tokens."
      - "Access tokens let applications read content when your API is private."
      - "Write tokens let applications update content models, upload media, and migrate content."
  - url: https://prismic.io/docs/nuxt
    quotes:
      - "The access token is public in Nuxt websites. Do not assume it is a secret."
  - url: https://prismic.io/docs/cli
    quotes:
      - "A write token is an administrator credential. Keep it secret."
      - "Commands that modify repository settings, like webhook create and preview remove, are not allowed with a write token."
  - url: https://prismic.io/docs/mcp
    quotes:
      - "The MCP server uses your Prismic identity, so you only have access to repositories your account can access."
      - "you stay signed in for 3 months"
      - "can deactivate Prismic MCP in Settings > Prismic MCP"
  - url: https://prismic.io/docs/environments
    quotes:
      - "Users (user permissions are shared between environments)"
      - "You must be the repository owner or have admin rights to access the Environments page."
      - "Environments are a Platinum and Enterprise plan feature available as a paid add-on."
  - url: https://prismic.io/pricing
    quotes:
      - "Paid option on yearly invoiced plan"
      - "Development environment $3000/year"
      - "2 development environments"
      - "A repository is an independent working space with its own set of content, users, endpoint, and subscription."
  - url: https://prismic.io/features/audit-log
    quotes:
      - "The audit log is included on every Prismic plan."
      - "The audit log records each publish as one unit, including every page that went live together, who published it, and why."
  - url: https://prismic.io/docs/overview
    quotes:
      - "It shows all the content repositories you have access to, one for each website."
order: 1
---

Access in Prismic is set repository by repository, and a repository is normally one website,[^10] with its own content and users.[^8] A person's [role](doc:prismic/admin/roles) covers the whole repository.[^1] Someone who works on five sites has to be [added](doc:prismic/admin/add-users) to five repositories.

## Who can read the content

Published content is open to anyone through the API by default. Drafts grouped in a release need a token.[^2] To change this, go to [[fact:prismic#tokens_path]].[^3]

| API access | Published content | Content in a release |
|---|---|---|
| Open API | Public | **Public** |
| Public API for Master only (default) | Public | Needs a token |
| Private API | Needs a token | Needs a token |

The table is Prismic's own.[^2] Avoid **Open API** if a release can hold unannounced news.

A private API protects less than it seems to on a Nuxt site. The access token there reaches the browser, and Prismic says not to treat it as a secret.[^4]

## What programs use

| Credential | What it can do |
|---|---|
| Access token | Read content when the API is private[^3] |
| Write token | Change content models, upload media, migrate content[^3] |
| Machine user | Act with the role Read-only, Writer or Publisher[^1] |

A write token counts as an administrator credential, although it cannot change repository settings such as webhooks.[^5] Prismic describes no narrower version, so give each program its own and keep it out of front-end code.

A machine user is the better choice for an AI agent, because it can be limited to reading or drafting. An administrator or the owner creates it under **Settings → Users → Machine users**. Choose its name and role with care: neither can be changed later, and the machine user cannot be deleted. Revoking its tokens is how you switch it off.[^1]

An AI assistant connected through Prismic's MCP server without a machine user acts as the person who signed in, for up to three months at a time. An administrator can turn the server off for the repository under **Settings → Prismic MCP**.[^6]

## Single sign-on

SSO is for Enterprise plans. It works with OAuth2 identity providers, including Google, Okta, Microsoft Entra ID and Auth0. There is no switch for it: ask support through the chat inside a repository.[^1]

## Environments

An environment is a copy of the repository for testing model changes. User permissions are shared between environments, so it is not a place to give a contractor wider rights than they have in production. Only the owner and administrators can open the Environments page.[^7]

Environments cost extra. The pricing page lists one at $3,000 a year on yearly invoiced Platinum plans, and two in Enterprise.[^8]

## Who published what

The audit log records each publish: who did it, which pages went live together and, if they gave one, the reason. Every plan has it.[^9]
