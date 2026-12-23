---
title: Common problems
summary: Data that is null without an error, sign-ins that do not last, a masked "Prisma error", blocked browser requests, and code that broke with version 8 or 9.
status: proven
checked: 2026-12-22
sources:
  - url: https://keystonejs.com/docs/config/access-control
    quotes:
      - 'Queries never return access denied errors, and instead treat items as if they didn''t exist'
  - url: https://keystonejs.com/docs/config/auth
    quotes:
      - 'secret (default: crypto.getRandomValues(new Uint8Array(32)))'
      - 'provide the same secret to every process and after restarts so that sessions remain valid through restarts'
      - 'It must be at least 32 characters or bytes long'
      - "secure (default: process.env.NODE_ENV === 'production')"
      - "Insecure sites (http:) can't set cookies with the secure attribute"
      - 'Only one domain is allowed. If a domain is specified then subdomains are always included'
  - url: https://keystonejs.com/docs/graphql/overview
    quotes:
      - 'KS_PRISMA_ERROR: An error occurred while running a Prisma client operation'
      - 'KS_LIMITS_EXCEEDED: The user has exceeded some query limits'
      - 'KS_ACCESS_RETURN_ERROR: An invalid value was returned from an access control function'
      - 'the operation is not allowed because of a validation rule'
      - 'the playground and introspection is disabled when running Keystone with NODE_ENV=production'
      - 'Keystone will always say "access denied" when you try to perform a mutation on an item that can''t be operated on, whether that is because there is no matching record in the database'
  - url: https://keystonejs.com/docs/guides/cli
    quotes:
      - 'It will not generate or apply any database migrations'
      - 'Be careful of running keystone dev while pointing to a production database as this can cause data loss'
      - 'Push database schema changes based on your Keystone schema'
  - url: https://keystonejs.com/docs/config/config
    quotes:
      - 'If left undefined cors will not be used'
      - "cors: { origin: ['http://localhost:7777'], credentials: true }"
      - 'schemaPath (default: schema.graphql)'
  - url: https://keystonejs.com/docs/guides/migrate-to-8
    quotes:
      - 'Make sure you are using Node.js 20.19 or newer'
      - 'The graphql export from @keystone-6/core has been renamed to g'
      - 'The old name is still exported as a deprecated alias'
      - 'a separate prisma migrate deploy release step, then keystone start'
      - 'Replace validateInput and validateDelete with operation-specific validate hooks'
      - "Keystone's removed runtime connection options"
      - 'Keystone no longer supplies named local or S3 storage strategies'
      - 'field.label becomes field.ui.label'
      - 'remove the top-level storage property and give each file() or image() field a strategy object'
      - 'Report the original error only to a trusted server-side service'
  - url: https://keystonejs.com/docs/guides/migrate-to-9
    quotes:
      - 'Move session loading from the top-level session option to an async getSession({ context }) callback'
      - 'Replace statelessSessions from @keystone-6/core/session with jwtSessions from @keystone-6/auth'
      - 'Replace secretField with passwordField'
      - 'Replace list-specific mutations such as authenticateUserWithPassword(email: ..., password: ...) with authenticateWithPassword(identity: ..., password: ...)'
      - "import { password } from '@keystone-6/auth'"
      - 'Use context.graphql.run when you need GraphQL fields'
      - 'register the upload middleware on your GraphQL endpoint in server.extendExpressApp'
      - 'Import image and file from @keystone-6/fields-media-multipart'
  - url: https://keystonejs.com/docs/guides/database-migration
    quotes:
      - 'If the database does not match the generated schema, Prisma Client and GraphQL operations may fail because expected tables or columns are missing'
      - 'then ask Prisma to create and apply a development migration'
  - url: https://keystonejs.com/docs/fields/image
    quotes:
      - 'Defaults to 64 KiB (65,536 bytes). Increase it to support JPEGs with larger metadata before the frame header'
  - url: https://raw.githubusercontent.com/keystonejs/keystone/main/packages/fields-media-multipart/src/image/index.ts
    quotes:
      - "if (!metadata) { throw new Error('File type not found') }"
  - url: https://github.com/keystonejs/keystone/issues/10141
    quotes:
      - 'every image upload fails with "view.u16be is not a function" on image-size 2.2.0 and later'
      - 'With "overrides": { "image-size": "2.1.0" } the same uploads are stored'
  - url: https://github.com/keystonejs/keystone/issues/10142
    quotes:
      - 'The field parses the size from the first 1,024 bytes of the upload''s stream'
      - 'Most JPEGs from cameras and phones qualify'
  - url: https://github.com/keystonejs/keystone/pull/10132
    quotes:
      - 'Fix image uploads with the latest image-size release'
      - 'The metadata read now defaults to 64 KiB and can be configured per field with maxImageMetadataBytes'
  - url: https://registry.npmjs.org/@keystone-6/fields-media-multipart
    quotes:
      - '"latest":"1.0.0"'
order: 1
---

## A query returns null, or items are missing

Keystone never reports a refused query. It answers as if the item did not exist.[^1] Run the same query signed in as an admin. If the data appears, an access rule is hiding it: see [how access works](doc:keystone/admin/access-overview).

Mutations blur the same line from the other side. "Access denied" on an update or delete can also mean that no such item exists.[^3]

## Everyone is signed out after a restart

If the session strategy gets no `secret`, Keystone makes up a random one at startup. Every restart then invalidates every session, and two servers behind a load balancer reject each other's. Set one fixed secret of at least 32 characters for all processes.[^2] An environment variable that is not set counts as no secret, so check that `SESSION_SECRET` really reaches the production process.

## Sign-in works locally but not in production

In production the session cookie is marked `secure` by default, and a browser does not accept such a cookie from a plain `http:` address.[^2] The password is right, yet you land on the sign-in page again. Put HTTPS in front of the server. Setting `secure: false` makes it work and sends the session unencrypted.

## "Prisma error" with no detail

The code `KS_PRISMA_ERROR` hides the details from the caller on purpose.[^3] Read the real error on the server. `graphql.apolloConfig.formatError` receives it, so you can log it there.[^6]

After a deployment, suspect a missing migration first. `keystone start` does not apply migrations,[^4] and a database that lags behind the schema causes this kind of failure.[^8] Run `prisma migrate deploy` as a step before the start.

Never point `keystone dev` at the production database to fix it. That command pushes your schema straight into the database and can lose data.[^4]

## The browser blocks the request

If your site and Keystone have different addresses, code in the browser needs permission to call the API, and Keystone sends no CORS headers until you configure them. Name your site in `server.cors`:[^5]

```ts
server: {
  cors: { origin: ['https://www.example.com'], credentials: true },
}
```

Requests from your own server do not need this.

## The playground is gone in production

The playground and schema introspection are switched off when `NODE_ENV` is `production`.[^3] Tools that read the schema from the live address fail for the same reason. Point them at the `schema.graphql` file in your project instead.[^5]

## Error codes worth knowing

| Code | Look at |
|---|---|
| `KS_ACCESS_RETURN_ERROR` | An access function that returned something invalid, often `undefined` for a visitor with [no session](doc:keystone/admin/roles) |
| `KS_LIMITS_EXCEEDED` | A `take` above the list's `maxTake` |
| `KS_VALIDATION_FAILURE` | A field's validation rule or a `validate` hook |

The full list is in the GraphQL reference.[^3]

## Code from an older version fails

Check `@keystone-6/core` in `package.json` first. Anything written before July 2026 predates version 8.

| Old code | Now | Since |
|---|---|---|
| `db.url`, `db.enableLogging` | A Prisma adapter in `db.prismaClientOptions` | 8[^6] |
| `keystone migrate`, `start --with-migrations` | `prisma migrate dev` to create a migration,[^8] `prisma migrate deploy` to apply it | 8[^6] |
| `import { graphql } from '@keystone-6/core'` | `g`. The old name still works, but is deprecated | 8[^6] |
| `validateInput`, `validateDelete` | `validate: { create, update, delete }` | 8[^6] |
| `label` on a field | `ui.label` | 8[^6] |
| Named `storage` in the config, with `kind: 's3'` or `'local'` | An object with `put`, `delete` and `url` on each file or image field | 8[^6] |
| `session` in the config | `getSession` | 9[^7] |
| `statelessSessions` | `jwtSessions` from `@keystone-6/auth`. The contents are signed but no longer encrypted | 9[^7] |
| `secretField` | `passwordField` | 9[^7] |
| `authenticateUserWithPassword` | `authenticateWithPassword(identity, password)` | 9[^7] |
| `password` from `@keystone-6/core/fields` | From `@keystone-6/auth` | 9[^7] |
| `context.query` | `context.graphql.run` or `context.db` | 9[^7] |

Version 8 needs Node.js 20.19 or newer.[^6]

## Uploads stopped working after version 9

Keystone no longer handles file uploads by itself. Import `image` and `file` from `@keystone-6/fields-media-multipart`, install `graphql-upload`, and register its middleware on the GraphQL address in `server.extendExpressApp`. The Cloudinary field needs the middleware too.[^7]

If images still fail, the message tells you why:

- **`view.u16be is not a function`, for every image.** Version 1.0.0 of the package breaks with image-size 2.2.0 and later, which a fresh install brings in. Pin image-size to 2.1.0 with `overrides` in `package.json`.[^11]
- **"Corrupt JPG, exceeded buffer limits".** Version 1.0.0 may read only the first kilobyte of an upload that arrives in pieces. Most photos from phones and cameras store their size further in, so they fail on slow connections and work on your own machine.[^12]
- **"File type not found".** The file is not a JPG, PNG, WebP or GIF.[^10]

Version 1.0.1 fixes the first two. It reads 64 KB and adds a `maxImageMetadataBytes` setting to the field[^13] for JPGs with even more embedded data.[^9] On December 22, 2026 it was not on npm yet, although the documentation already described the setting.[^14]
