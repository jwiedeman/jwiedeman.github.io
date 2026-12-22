---
title: Roles and permissions
summary: Add a role field to your users, protect it so nobody can promote themselves, then check it in each collection's access functions.
applies_to: Payload 3
status: proven
checked: 2026-12-22
sources:
  - url: https://github.com/payloadcms/payload/blob/3.x/docs/admin/overview.mdx
    quotes:
      - "To do this, add a `roles` or similar field to your auth-enabled Collection, then use the `access.admin` property to grant or deny access based on the value of that field."
  - url: https://github.com/payloadcms/payload/blob/3.x/docs/access-control/overview.mdx
    quotes:
      - "Payload sets a default function that simply checks if a user is present on the request."
  - url: https://github.com/payloadcms/payload/blob/3.x/docs/access-control/collections.mdx
    quotes:
      - "Allow any other users to update only themselves"
      - "Allow users with a role of 'admin' to update any user"
  - url: https://github.com/payloadcms/payload/blob/3.x/packages/next/src/views/CreateFirstUser/index.tsx
    quotes:
      - "In create-first-user we should always allow all fields"
  - url: https://github.com/payloadcms/payload/blob/3.x/packages/payload/src/auth/operations/registerFirstUser.ts
    quotes:
      - "overrideAccess: true"
  - url: https://github.com/payloadcms/payload/blob/3.x/docs/versions/drafts.mdx
    quotes:
      - "You can use `update` [Access Control](../access-control/collections#update) to restrict who can publish documents"
      - "the Admin UI automatically hides the Publish and Unpublish buttons"
      - "only documents where `_status` is not `published` can be updated by editors"
      - "Creating scheduled events requires permission to publish the target document or global."
      - "This also blocks scheduled publish jobs from executing for those users."
      - "The `create` function uses a `data` check instead since there is no existing document to query against."
  - url: https://github.com/payloadcms/payload/blob/3.x/docs/authentication/api-keys.mdx
    quotes:
      - 'you can create a "user" that reflects an integration with a specific external service and assign a "role" or specific access'
      - "Generate a non-expiring API key for that user to request with."
  - url: https://github.com/payloadcms/payload/blob/3.x/docs/access-control/fields.mdx
    quotes:
      - "Returns a boolean which allows or denies the ability to update a field's value."
order: 3
---

Payload ships no roles. You add a field to the users collection and test its value in [access functions](doc:payload/admin/access-overview).[^1] Without them, any logged-in user can do everything.[^2]

The code below follows Payload's documentation. We have not run it against a live project.

## Add the role field

```ts
// src/access/roles.ts
import type { PayloadRequest } from 'payload'

export const isAdmin = ({ req }: { req: PayloadRequest }) =>
  req.user?.collection === 'users' && req.user.role === 'admin'

export const isStaff = ({ req }: { req: PayloadRequest }) =>
  req.user?.collection === 'users'
```

```ts
// src/collections/Users.ts
import type { Access, CollectionConfig } from 'payload'
import { isAdmin, isStaff } from '../access/roles'

const adminOrSelf: Access = ({ req }) => {
  if (isAdmin({ req })) return true
  if (!isStaff({ req }) || !req.user) return false
  return { id: { equals: req.user.id } }
}

export const Users: CollectionConfig = {
  slug: 'users',
  auth: true,
  access: {
    admin: isStaff,
    create: isAdmin,
    read: adminOrSelf,
    update: adminOrSelf,
    delete: isAdmin,
    unlock: isAdmin,
  },
  fields: [
    {
      name: 'role',
      type: 'select',
      options: ['admin', 'editor'],
      defaultValue: 'editor',
      required: true,
      access: { create: isAdmin, update: isAdmin },
    },
  ],
}
```

Letting people edit only their own account is the pattern Payload documents.[^3] **The `access` on the role field is the part not to skip.** People may edit their own account, and the role is a field on that account. Without the lock, an editor can set themselves to `admin`.[^8]

The check on `collection` matters once customers can log in too. In a SQL database, customer 1 and staff user 1 can have the same `id`.

Regenerate your types after adding the field, or TypeScript will not know `role`.

## The first administrator

On an empty database, the screen that creates the first user ignores the lock and shows every field.[^4] The account is saved without access checks.[^5] Choose `admin` there. Because the default in this example is `editor`, clicking past it leaves you with no administrator.

If you add roles to a project that already has users, they have no role yet. Set your own to `admin` in the database, or in a script, before you deploy the access functions.

## Let editors write but not publish

This needs drafts turned on for the collection. Limit `update` for editors to documents whose status is `draft`:[^6]

```ts
// in the collection's access
create: ({ req, data }) =>
  isAdmin({ req }) || (isStaff({ req }) && data?._status !== 'published'),
update: ({ req }) => {
  if (isAdmin({ req })) return true
  if (!isStaff({ req })) return false
  return { _status: { equals: 'draft' } }
},
```

The Publish button disappears for editors. `create` needs its own check, because there is no stored document to query yet.[^6]

There are two side effects:[^6]

- Editors cannot update a document whose status is `published`. Try your real workflow before you promise that they can prepare changes to a live page.
- Editors cannot schedule a publish. If one is already waiting under an editor's name, it will not run.

## Give integrations their own user

Create a user for each outside service, with a role that allows only what the service needs, and give it an API key. The key does not expire,[^7] so an administrator's key in a third-party tool is a lasting risk.

## Who can affect your tags

Tags are in the code, so editors cannot reach them. The exception is a tag ID [stored in a Global](doc:payload/setup/add-scripts#let-editors-change-the-id). Its default allows every logged-in user to change it.[^2] Set `update: isAdmin` there.
