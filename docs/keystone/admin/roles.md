---
title: Roles and permissions
summary: Build roles as a field on your user list, then check that field in access functions. Protect the role field itself, or users can promote themselves.
status: proven
checked: 2026-12-22
sources:
  - url: https://keystonejs.com/docs/config/access-control
    quotes:
      - 'functions that provide the context and session to help decide if a request should be granted access to the list'
      - 'functions which return a filter that is applied to database queries on this list'
      - 'functions that provide the context and session to determine if a request can execute the respective mutative action'
      - 'Rules can be set for read, create and update operations'
      - 'Item-level access control is not available for query operations'
      - 'Filter based access control cannot be used for create operations'
      - 'If any of the provided fields fail their access control check, the whole operation is aborted'
      - 'These functions must return true if the operation is allowed, or false if it is not allowed'
  - url: https://raw.githubusercontent.com/keystonejs/keystone/main/packages/core/src/lib/core/access-control.ts
    quotes:
      - "if (typeof result !== 'boolean') { throw accessReturnError("
  - url: https://keystonejs.com/docs/config/config
    quotes:
      - 'This function controls whether a user can view the Admin UI'
      - 'isAccessAllowed (default: (context) => context.session !== undefined)'
  - url: https://keystonejs.com/docs/fields/overview
    quotes:
      - 'fieldMode only controls the Admin UI. Use field access control to protect field values'
  - url: https://keystonejs.com/docs/config/lists
    quotes:
      - 'Controls whether the create button is available in the Admin UI for this list'
  - url: https://raw.githubusercontent.com/keystonejs/keystone/main/examples/usecase-roles/schema.ts
    quotes:
      - 'canManageRoles: checkbox({ defaultValue: false })'
      - "ref: 'Role.assignedTo'"
  - url: https://keystonejs.com/docs/guides/migrate-to-9
    quotes:
      - 'Implement the lookup that used to be configured with sessionData in getSession'
order: 3
---

Keystone ships no roles. You add a role to your user list, load it into the session, and test it in access functions.

## The four kinds of rule

| Rule | Decides | Limits |
|---|---|---|
| `access.operation` | Whether this person may query, create, update or delete in the list at all | Does not see the item |
| `access.filter` | Which items they can reach, as a filter added to the database query | Not for create |
| `access.item` | Whether this change to this item is allowed | Not for queries |
| Field `access` | Whether one field may be read or written | A refused field in a mutation aborts the whole mutation |

All four are described in the access control reference.[^1]

## An example with two roles

Admins do everything. Editors write posts and edit their own account. The public reads published posts. This is written for version 9 and was not run against a live project.

```ts
import { list } from '@keystone-6/core';
import { allOperations, allowAll } from '@keystone-6/core/access';
import { select, text } from '@keystone-6/core/fields';
import { password } from '@keystone-6/auth';
import type { Lists, Session } from './generated/keystone/types';

declare module './generated/keystone/types' {
  interface Session {
    user: Lists.User.Item;
  }
}

type Args = { session?: Session };
const signedIn = ({ session }: Args) => Boolean(session);
const isAdmin = ({ session }: Args) => session?.user.role === 'admin';
const isStaff = ({ session }: Args) =>
  session?.user.role === 'admin' || session?.user.role === 'editor';

const selfOrAdmin = ({ session }: Args) => {
  if (!session) return false;
  if (session.user.role === 'admin') return true;
  return { id: { equals: session.user.id } };
};

export const lists = {
  User: list({
    access: {
      operation: { ...allOperations(isAdmin), query: signedIn, update: signedIn },
      filter: { query: selfOrAdmin, update: selfOrAdmin },
    },
    fields: {
      name: text(),
      email: text({ isIndexed: 'unique', validation: { isRequired: true } }),
      password: password({ validation: { isRequired: true } }),
      role: select({
        options: ['admin', 'editor'],
        defaultValue: 'editor',
        access: { create: isAdmin, update: isAdmin },
      }),
    },
  }),
  Post: list({
    access: {
      operation: { ...allOperations(isStaff), query: allowAll, delete: isAdmin },
      filter: {
        query: ({ session }: Args) =>
          isStaff({ session }) ? true : { status: { equals: 'published' } },
      },
    },
    fields: {
      title: text(),
      status: select({ options: ['draft', 'published'], defaultValue: 'draft' }),
    },
  }),
};
```

Your `getSession` must return `{ user }` with the role on it. Up to version 8 the `sessionData` option did that lookup. It is gone in version 9.[^7]

## Mistakes that open or break things

- **The role field is not protected.** If people may edit their own account and `role` has no field rule, an editor can make themselves an admin with one mutation.
- **The function returns `undefined`.** Operation rules must return `true` or `false`.[^1] A rule such as `session?.user.isAdmin` gives `undefined` for a visitor who is not signed in, and Keystone throws an error for anything that is not a boolean.[^2] Wrap it in `Boolean()`.
- **The filter is built without a session.** Return `false` first when there is no session, as `selfOrAdmin` does.
- **Everyone with an account gets into the Admin UI.** By default a session is enough.[^3] If site members and staff share one user list, set `ui.isAccessAllowed: isStaff`.
- **Hiding is mistaken for protecting.** `hideCreate` removes a button[^5] and `fieldMode` changes a form, but only access rules protect the data.[^4]

## Let staff edit the roles

In the example a new role means a code change. The official roles example instead makes `Role` a list of its own with a checkbox for each permission, such as `canManageRoles`, and links users to it.[^6] Admins can then create and change roles in the Admin UI. Guard that list as strictly as the `role` field, for the same reason.
