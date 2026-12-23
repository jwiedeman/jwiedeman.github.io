---
title: How access works
summary: Keystone has no built-in users or roles. Three separate checks, all written in your code, decide who gets in and what they see.
status: proven
checked: 2026-12-22
sources:
  - url: https://keystonejs.com/docs/guides/auth-and-access-control
    quotes:
      - "it doesn't come with a built-in concept of Users"
      - 'an opinionated implementation of authentication features for Keystone apps'
      - 'The result of the query is stored in context.session, and available to almost every function and hook in Keystone'
  - url: https://keystonejs.com/docs/config/session
    quotes:
      - 'determines the session for each request'
      - "authorization?.startsWith('Bearer ')"
  - url: https://keystonejs.com/docs/config/config
    quotes:
      - 'This function controls whether a user can view the Admin UI'
      - 'isAccessAllowed (default: (context) => context.session !== undefined)'
  - url: https://raw.githubusercontent.com/keystonejs/keystone/main/packages/core/src/schema.ts
    quotes:
      - '(config.getSession ? ({ session }) => session !== undefined : () => true)'
  - url: https://keystonejs.com/docs/config/access-control
    quotes:
      - 'Queries never return access denied errors, and instead treat items as if they didn''t exist'
      - 'All operations must be configured'
      - 'Each filter type defaults to an empty filter, unless configured'
      - 'Each item access type defaults to public unless configured'
      - 'the specific field will return null'
      - 'A user can still read fields as part of a return query when using a mutation'
      - 'Keystone does not automatically configure nor leverage database row security policies'
  - url: https://raw.githubusercontent.com/keystonejs/keystone/main/packages/create/starter/schema.ts
    quotes:
      - 'for this starter project, anyone can create, query, update and delete anything'
  - url: https://keystonejs.com/docs/context/overview
    quotes:
      - 'Returns a new Context that bypasses Keystone access control'
      - 'Access through context.prisma bypasses the GraphQL schema and Keystone access control'
  - url: https://keystonejs.com/docs/config/auth
    quotes:
      - 'still returns a sessionToken that can be sent as a Bearer token'
      - 'A sign in page at the path /signin will be added to the Admin UI'
  - url: https://raw.githubusercontent.com/keystonejs/keystone/main/packages/core/src/lib/core/access-control.ts
    quotes:
      - 'read: { item: allowAll, filter: allowAll, order: allowAll, }, create: allowAll, update: allowAll,'
order: 1
---

Keystone has no built-in users,[^1] so it has no fixed roles either. You define a list for users, and functions in your code answer three separate questions. The optional `@keystone-6/auth` package adds password sign-in[^1] and a sign-in page.[^8]

| Question | Where it is set | If you leave it out |
|---|---|---|
| Who is asking? | `getSession` in the config, run for each request[^2] | No session |
| May they open the Admin UI? | `ui.isAccessAllowed`[^3] | Anyone with a session gets in.[^3] With no `getSession` at all, everyone gets in[^4] |
| What may they read or change? | `access` on each list and field | On a list, every operation must be configured. Filters and per-item rules default to open,[^5] and so do field rules[^9] |

The Admin UI check protects only the Admin UI. The GraphQL API answers anyone who can reach it, and only the `access` rules limit what it returns.

## A new project is wide open

The starter project uses `allowAll` on every list. Its own comments warn that anyone can create, read, update and delete anything.[^6] Signing in to the Admin UI does not change that, because the API next to it stays open. Replace every `allowAll` before the server is reachable from the internet. [Roles and permissions](doc:keystone/admin/roles) has a pattern to start from.

## A refused query looks like missing data

A mutation that is refused returns an access denied error. A query that is refused returns no error: a single item comes back as `null`, and a list simply leaves the item out. A field you may not read is `null` as well.[^5] When data seems to be missing, check the access rules first.

A refused query is also not the whole story. Someone who may update an item but not query it can still read its fields in the answer to the update. Use field access to hide a value in every API answer.[^5]

## Code that skips the rules

`context.sudo()` ignores access control, and so does `context.prisma`.[^7] Both are useful in `getSession` and in scripts. In a custom endpoint or resolver they hand the caller everything you select. Keystone does not use the database's own row-level security, so nothing underneath catches a mistake.[^5]

## Access for programs

There are no built-in accounts for programs either. A front end or script reads what the public can read, or it sends a token. Signing in through `@keystone-6/auth` returns a `sessionToken` that works as an `Authorization: Bearer` header,[^8] but it expires like any session. For a long-lived key, check a token of your own in `getSession`, as Keystone's documentation shows.[^2]
