---
title: Keystone
summary: Open-source headless CMS and GraphQL API framework for Node.js, configured in TypeScript and hosted by you.
status: proven
checked: 2026-12-22
sources:
  - url: https://keystonejs.com/docs/config/config
    quotes:
      - 'The keystone CLI expects to find a module named keystone.ts'
      - 'Keystone supports the database types PostgreSQL, MySQL and SQLite'
      - 'The sqlite provider is not intended to be used in production systems'
  - url: https://keystonejs.com/docs/graphql/overview
    quotes:
      - 'Keystone generates a CRUD (create, read, update, delete) GraphQL API based on the schema definition'
      - 'By default Keystone serves your GraphQL endpoint at /api/graphql'
  - url: https://keystonejs.com/docs/config/access-control
    quotes:
      - 'configures who can query, create, update, and delete items in your Keystone system'
      - 'Keystone also allows you to set up access control on a per-field basis'
  - url: https://keystonejs.com/docs/config/hooks
    quotes:
      - 'Hooks allow you to execute code at different stages of the mutation lifecycle when performing create, update, and delete operations'
  - url: https://keystonejs.com/docs/guides/custom-admin-ui-pages
    quotes:
      - 'As the Admin UI is built on top of Next.js, it exposes the same pages directory for adding custom pages'
  - url: https://keystonejs.com/docs/guides/database-migration
    quotes:
      - 'Keystone does not create or apply migrations'
  - url: https://registry.npmjs.org/@keystone-6/core
    quotes:
      - '"9.0.0":"2026-11-25T23:18:18.018Z"'
      - '"8.0.0":"2026-07-28T00:01:59.673Z"'
      - '"7.0.0":"2026-07-21T03:55:30.567Z"'
      - '"license":"MIT"'
  - url: https://github.com/keystonejs/keystone-classic
    quotes:
      - 'This repository was archived by the owner on Sep 14, 2026'
  - url: https://v4.keystonejs.com/
    quotes:
      - 'Built on Express and MongoDB'
  - url: https://github.com/keystonejs/keystone-5
    quotes:
      - 'This repository was archived by the owner on Mar 16, 2026'
  - url: https://keystonejs.com/blog/general-availability
    quotes:
      - 'Published on December 21, 2021'
      - 'Keystone 6 is now in General Availability'
  - url: https://keystonejs.com/blog/keystone-8
    quotes:
      - 'The release adds support for Prisma 7 and Next.js 16'
      - 'The previous keystone prisma and keystone migrate commands have been removed, use the prisma CLI directly instead'
      - 'The graphql export has also been renamed to g'
  - url: https://keystonejs.com/docs/guides/migrate-to-9
    quotes:
      - 'Move session loading from the top-level session option to an async getSession({ context }) callback'
      - 'Import image and file from @keystone-6/fields-media-multipart'
  - url: https://keystonejs.com/roadmap
    quotes:
      - 'Built-in tooling for you to give editors a sense of how their content will be consumed by end users'
      - 'Design your own journey from draft to published to meet the unique needs of your content team'
      - 'A built-in schema-driven approach to supporting multilingual content projects'
  - url: https://keystonejs.com/for-organisations
    quotes:
      - 'Host your own data and define your own access to stay in control'
      - 'Self-hosting options'
  - url: https://keystonejs.com/docs/reference/telemetry
    quotes:
      - 'Keystone only collects telemetry when you, the developer, explicitly start the software using keystone dev'
      - '$ keystone telemetry disable'
      - 'software developed and maintained by Thinkmill Labs Pty Ltd and the open source community'
  - url: https://keystonejs.com/docs/guides/migrate-to-8
    quotes:
      - 'the breaking changes in @keystone-6/core@7 were limited to upgrading to next@15 and react@19'
      - 'The old name is still exported as a deprecated alias'
---

Keystone turns a schema written in code into a database, a GraphQL API and an Admin UI. It is closer to an application framework than to a finished CMS. The code is under the MIT license,[^7] Thinkmill and the community maintain it,[^16] and you run it yourself like any Node.js app.[^15]

## How it works

- **Configuration** is a `keystone.ts` file. There you define lists, which are your content types, and their fields.[^1]
- **The API** is GraphQL, generated from the lists and served at `/api/graphql` by default.[^2]
- **The database** is PostgreSQL, MySQL or SQLite. SQLite is not intended for production.[^1] Prisma handles migrations, and Keystone does not create or apply them for you.[^6]
- **Access control** is functions you write for each list and field.[^3] There are [no built-in roles](doc:keystone/admin/roles).
- **Hooks** run your code while an item is created, updated or deleted.[^4]
- **The Admin UI** is a Next.js app, and you can add pages to it.[^5]

Your public pages belong in a separate front end, which is where [scripts and tags](doc:keystone/setup/add-scripts) go too.

`keystone dev` sends anonymous usage data to the makers unless you opt out with `keystone telemetry disable`. `keystone start` does not.[^16]

## Versions

The numbering is easy to misread. "Keystone 6" is the product. The package is `@keystone-6/core`, which has its own version number and is now at [[fact:keystone#core_version]].[^7]

| Generation | State |
|---|---|
| Keystone Classic (4 and earlier) | Repository archived in September 2026.[^8] A different product, built on Express and MongoDB[^9] |
| Keystone 5 | Repository archived in March 2026[^10] |
| Keystone 6 | Current. Generally available since December 2021[^11] |

Versions 7, 8 and 9 all came out between July and November 2026,[^7] so examples written for older ones often fail. Version 7 only moved to Next.js 15 and React 19.[^17] The other two changed the code you write:

- **Version 8** (July 2026)[^7] moved to Prisma 7, renamed the `graphql` export to `g` (the old name still works, but is deprecated),[^17] and removed `keystone migrate` in favor of Prisma's own commands.[^12]
- **Version 9** (November 2026)[^7] replaced the `session` setting with `getSession` and moved image and file fields to their own package.[^13]

[Common problems](doc:keystone/troubleshoot/common-problems) lists what to change.

## Who it suits

Choose it when developers own the content model, want it in version control, and need custom rules or logic around the data.

Look elsewhere when:

- Non-developers must change the content model. Here that needs code and a deployment.
- You want previews, a publishing workflow or translations ready-made. The makers' roadmap still lists all three as future work.[^14] You can build a simple version with your own fields.
- You want the vendor to host it.
