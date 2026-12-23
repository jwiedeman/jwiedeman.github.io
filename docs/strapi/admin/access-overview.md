---
title: How access works
summary: "Strapi has two unrelated sets of users and roles: one for people who log in to the admin panel, one for whoever calls the API. Tokens are a third way in."
status: proven
checked: 2026-12-22
sources:
  - url: https://docs.strapi.io/cms/features/rbac
    quotes:
      - 'the management of the administrators, who are the users of the admin panel'
      - 'Path to configure the feature: Settings > Administration panel > Roles'
  - url: https://docs.strapi.io/cms/features/users-permissions
    quotes:
      - 'Unlike the administrators, they do not have access to the admin panel.'
      - 'Path: Users & Permissions plugin > Roles'
      - 'Any request without a token will assume the public role permissions by default.'
      - 'Authenticated: for end users to access content only if they are logged in to a front-end application.'
      - 'A role with the upload action can also update and replace any existing file, including files uploaded by other users or by administrators.'
      - 'Click on FALSE to prevent end-user registration to your front-end application(s).'
      - 'Path: Users & Permissions plugin > Advanced settings'
  - url: https://docs.strapi.io/cms/features/api-tokens
    quotes:
      - 'Path to configure the feature: Settings > Global settings > API Tokens'
      - 'Choose a token type: Read-only, Full access, or Custom.'
      - 'Choose a token duration: 7 days, 30 days, 90 days, or Unlimited.'
      - 'a Content API token is rejected on admin routes, and an admin token is rejected on Content API routes'
      - 'Strapi pre-generates 2 API tokens for you, a Full access one and a Read-only one.'
      - 'If no encryption key is set, tokens will only be viewable once, immediately after creation or regeneration.'
      - 'Changing the salt invalidates all the existing API tokens.'
  - url: https://docs.strapi.io/cms/features/admin-tokens
    quotes:
      - 'Each token is scoped to a subset of its owner''s permissions'
      - 'Path to configure the feature: Settings > Administration Panel > Admin Tokens'
  - url: https://docs.strapi.io/cms/api/rest
    quotes:
      - 'All content types are private by default'
  - url: https://github.com/strapi/strapi/blob/v5.67.0/packages/plugins/users-permissions/server/src/bootstrap/index.js
    quotes:
      - 'allow_register: true'
  - url: https://github.com/strapi/strapi/blob/v5.67.0/packages/plugins/users-permissions/server/src/services/users-permissions.js
    quotes:
      - '{ action: ''plugin::users-permissions.auth.register'', roleType: ''public'' }'
  - url: https://docs.strapi.io/cloud/projects/collaboration
    quotes:
      - 'Users invited to collaborate on a project, called maintainers, do not have the same permissions as the project owner.'
      - 'Cannot access the Billing section of project settings'
order: 1
---

Strapi keeps the people who write content apart from whoever reads it through the API. The two have separate accounts, separate roles and separate settings screens, and a role in one means nothing in the other.

| Who | Set in | What it controls |
|---|---|---|
| Administrators: editors, developers, anyone who logs in to the panel [^1] | **[[fact:strapi#admin_roles_path]]** | What they can see and change in the admin panel |
| End users: visitors and members of your site, with no access to the panel [^2] | **[[fact:strapi#api_roles_path]]** | Which API endpoints they can call |
| Programs reading or writing content [^3] | **[[fact:strapi#api_tokens_path]]** | Which API endpoints the token can call |
| Programs acting as an administrator [^4] | **Settings > Administration Panel > Admin Tokens** | Part of what the token's owner can do |

The most common mistake is to change an admin role to cure a 403 from the API. Admin roles have no effect there. [Roles and permissions](doc:strapi/admin/roles) covers the admin side. The rest of this page is about the API.

## Open content to the site

Every content type is private until you open it.[^5] There are two ways:

- **Public role.** A request with no token gets the permissions of the role named Public.[^2] Tick `find` and `findOne` for each type that anyone may read. Use this when the browser calls Strapi directly.
- **API token.** The server that builds your pages sends a token, and Public stays closed. Choose this when you can, because nobody can then read the API without going through your site.

The other built-in role, Authenticated, is for end users who have logged in on your front end.[^2]

A token has a type (Read-only, Full access or Custom) and a duration (7, 30 or 90 days, or Unlimited).[^3] A token with an expiry date takes the site's content down with it when it runs out, so put the date in a calendar. Never put any token in browser code, where every visitor can copy it.

## Check these on any project you take over

- **Sign-up is open.** A new project allows registration,[^6] and the Public role may call it.[^7] If the site has no member accounts, set **Enable sign-ups** to FALSE under **Settings > Users & Permissions plugin > Advanced settings**.[^2]
- **Two tokens already exist.** Strapi creates a Full access token and a Read-only one by itself.[^3] Delete the ones nobody uses.
- **The upload permission is wider than its name.** An API role that can upload can also replace any file in the Media Library, including those added by your editors.[^2]
- **Tokens depend on a secret.** Changing `API_TOKEN_SALT` cancels every API token at once. Without an encryption key, a token is shown only once, so a lost one has to be regenerated.[^3]

## Strapi Cloud has its own accounts

Access to the Cloud dashboard is separate again. The project's owner invites maintainers, who cannot see billing, share the project or delete it.[^8] Removing someone from the admin panel does not remove them from the dashboard, or the other way round.
