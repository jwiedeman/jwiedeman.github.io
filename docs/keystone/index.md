---
title: Keystone
summary: Open-source headless CMS and GraphQL API framework for Node.js, configured entirely in TypeScript.
status: imported
---

Keystone turns a schema written in code into a database, a GraphQL API and an Admin UI. It is closer to an application framework than to a finished CMS. There is no hosted version from the makers; you run it like any Node.js app.

## How it works

- **Lists** are your content types. Fields, access rules and behavior are all defined in TypeScript files.
- **Database.** Prisma connects it to PostgreSQL, MySQL or SQLite. Schema changes need a migration.
- **Access control** is written as functions, for whole operations, for rows and for single fields.
- **Hooks** run your code before and after content is saved.
- **Admin UI** is generated from the lists and can be extended.

It renders no public pages.

## Versions

The numbering confuses people. "Keystone 6" is the product; the package is `@keystone-6/core`, which has its own version number and reached 9.0.0 in November 2026.

| Generation | State |
|---|---|
| Keystone Classic (4 and earlier) | Repository archived September 2026. A different, MongoDB-based product |
| Keystone 5 | Repository archived March 2026 |
| Keystone 6 | Current. Released for general use in December 2021 |

Version 8, in July 2026, moved to Prisma 7, renamed the `graphql` export to `g`, and replaced `keystone migrate` with Prisma's own commands. Version 9 replaced the `session` setting with `getSession`. Examples written for earlier versions often fail on these points.

## Who it suits

TypeScript teams building a custom application that also needs an editing screen.

## When to choose something else

- Non-developers must change the content model. Here that needs code and a deployment.
- You want drafts, previews, localization or scheduled publishing ready-made.
- You want a hosted service. Most other headless CMSs offer one.
