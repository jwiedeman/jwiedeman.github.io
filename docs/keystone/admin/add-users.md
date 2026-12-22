---
title: Add and remove users
summary: Users are items in a list you define. Create them in the Admin UI or with a mutation, and plan for the first account, lost passwords and open sessions yourself.
status: proven
checked: 2026-12-22
sources:
  - url: https://keystonejs.com/docs/guides/auth-and-access-control
    quotes:
      - 'In your app, Users are just another List that you create and specify fields for'
      - 'an identity field (e.g username or email address, it should be unique)'
      - 'or when the person no longer exists'
  - url: https://keystonejs.com/docs/graphql/overview
    quotes:
      - 'createUser(data: UserCreateInput!): User'
      - 'deleteUser(where: UserWhereUniqueInput!): User'
  - url: https://keystonejs.com/docs/fields/password
    quotes:
      - 'validation.length.min (default: 8)'
      - 'The default uses bcryptjs and rejects truncated inputs'
  - url: https://keystonejs.com/docs/guides/migrate-to-8
    quotes:
      - 'The default bcrypt KDF now rejects inputs longer than 72 UTF-8 bytes'
      - 'This pattern is only suitable for development seeding'
      - 'passwordResetLink'
      - 'See the magic link example for how you could implement magic link & password reset flows in your own project'
      - 'initFirstItem'
  - url: https://raw.githubusercontent.com/keystonejs/keystone/main/packages/create/starter/keystone.ts
    quotes:
      - 'WARNING: do not use this in production'
      - 'Created initial user: admin@example.com'
  - url: https://keystonejs.com/docs/context/get-context
    quotes:
      - 'If you have previously run keystone build or keystone dev, then you can use getContext'
      - 'does not have an implicit session, nor is it a sudo() context'
      - 'Running the example requires Node.js 22.18 or newer'
      - 'You can also use tools like tsx'
  - url: https://raw.githubusercontent.com/keystonejs/keystone/main/examples/custom-session-invalidation/keystone.ts
    quotes:
      - 'data.iat <= Math.floor(user.passwordChangedAt.getTime() / 1000)'
  - url: https://keystonejs.com/docs/config/auth
    quotes:
      - 'maxAge (default: 60 * 60 * 8 (8 hours))'
      - 'verification also rejects tokens whose iat is older than maxAge'
      - 'A sign in page at the path /signin will be added to the Admin UI'
  - url: https://raw.githubusercontent.com/keystonejs/keystone/main/packages/auth/src/session.ts
    quotes:
      - "cookie.serialize(cookieName, '', {"
      - 'await store.delete(sessionId)'
  - url: https://keystonejs.com/docs/config/lists
    quotes:
      - 'Controls whether the create button is available in the Admin UI for this list'
  - url: https://raw.githubusercontent.com/keystonejs/keystone/main/packages/auth/src/fields/password/index.ts
    quotes:
      - 'const min = isRequired ? (validation.length?.min ?? 8) : validation.length?.min'
  - url: https://keystonejs.com/docs/fields/checkbox
    quotes:
      - 'defaultValue (default: false)'
  - url: https://raw.githubusercontent.com/keystonejs/keystone/main/packages/create/starter/auth.ts
    quotes:
      - 'maxAge: 60 * 60 * 24 * 30,'
order: 2
---

A user is an item in a list you define, with at least a unique field to sign in with and a password field.[^1] The examples here assume that list is called `User` and has `email`, `password` and [`role`](doc:keystone/admin/roles).

## Add a user

In the Admin UI, open your user list and create an item, as you would for any content. If the create button is missing, look for `ui.hideCreate` on the list.[^10] Then send the person the address and the password yourself. The sign-in page is at `/signin`.[^8]

Through the API, use the mutation Keystone generates from the list name:[^2]

```graphql
mutation {
  createUser(
    data: { name: "Ana", email: "ana@example.com", password: "a-long-passphrase", role: "editor" }
  ) {
    id
  }
}
```

Set `validation: { isRequired: true }` on the password field. The documentation gives a minimum of 8 characters as the default,[^3] but the code applies it only to a required field.[^11] The default hashing refuses anything over 72 bytes, so a very long passphrase fails.[^4]

## Create the first admin

Older guides mention an `/init` page and an `initFirstItem` option. Both were removed with version 8.[^4] The starter project now creates `admin@example.com` when the user list is empty and prints a random password to the log. Its comment says not to use that in production,[^5] and the migration guide calls the pattern suitable only for development.[^4] Remove it before you go live.

For production, run a script once. It uses `getContext`, which works after `keystone build`. That context has no session, so it needs `sudo()` to get past the access rules. Run it with Node.js 22.18 or newer and `allowImportingTsExtensions` in `tsconfig.json`, or with `tsx`.[^6] This was not run against a live project:

```ts
import { getContext } from '@keystone-6/core/context';
import config from './keystone.ts';
import * as PrismaModule from './generated/prisma/client.ts';

const { ADMIN_EMAIL: email, ADMIN_PASSWORD: password } = process.env;
if (!email || !password) throw new Error('Set ADMIN_EMAIL and ADMIN_PASSWORD');

const context = getContext(config, PrismaModule).sudo();
await context.db.User.createOne({
  data: { name: 'Admin', email, password, role: 'admin' },
});
await context.prisma.$disconnect();
```

## Remove a user

Delete the item in the Admin UI, or use `deleteUser(where: { email: "ana@example.com" }) { id }`.[^2] If your `getSession` looks the user up on every request, as the documentation's version does, a deleted user is signed out at the next request.[^1]

To keep the account but shut it, add a checkbox such as `isActive` and refuse the session when it is off. Give it `defaultValue: true`, because a checkbox is off by default[^12] and new users could not sign in:

```ts
async getSession({ context }) {
  const data = await sessionStrategy.get({ context });
  if (!data) return;
  const user = await context.sudo().db.User.findOne({ where: { id: data.sub } });
  return user?.isActive ? { user } : undefined;
}
```

Protect `isActive` with the same field rule as `role`, or people can switch themselves back on.

## End sessions after a password change

A new password does not end sessions that are already open. With `jwtSessions`, a session lasts until it expires: 8 hours by default,[^8] but 30 days in the starter project.[^13] Signing out only clears the cookie in that browser, so a copied token keeps working until then.[^9]

- Keystone's session invalidation example stores the time of the last password change and refuses tokens issued before it.[^7]
- `storedSessions` keeps sessions in a store you provide. Signing out deletes the entry there.[^9]

## Lost passwords

There is no reset flow. The `passwordResetLink` option was removed with version 8.[^4] An admin can type a new password on the user's item, or you build the emails yourself, for which the migration guide points to Keystone's magic link example.[^4]
