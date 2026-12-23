---
title: How access works
summary: Payload has no built-in roles. Functions in your code decide who can do what, and by default any logged-in user can do everything.
applies_to: Payload 3
status: proven
checked: 2026-12-22
sources:
  - url: https://github.com/payloadcms/payload/blob/3.x/docs/access-control/overview.mdx
    quotes:
      - "Payload sets a default function that simply checks if a user is present on the request."
      - "all Access Control is _skipped_ by default"
      - "Payload will **hide** that Collection from the Admin Panel entirely"
      - "the `id`, `data`, `siblingData`, `blockData` and `doc` arguments will be `undefined`"
  - url: https://github.com/payloadcms/payload/blob/3.x/docs/access-control/collections.mdx
    quotes:
      - "Used to restrict access to the [Admin Panel](../admin/overview)."
      - "Return a [Query](../queries/overview) to limit the Documents to only those that match the constraint."
      - "Returns a boolean which allows/denies access to the `create` request."
      - "Used to restrict which users can access the `unlock` operation."
      - "Used to control who can read versions, and who can't."
      - "Returning a [Query](../queries/overview) will apply the constraint to the [`versions` collection]"
      - "returns a boolean or a [query constraint](/docs/queries/overview) to limit which documents can be deleted by which users"
      - "Bulk updates and collection-level permission checks call this function without an `id`, so don't compare `id` to restrict access."
  - url: https://github.com/payloadcms/payload/blob/3.x/docs/access-control/globals.mdx
    quotes:
      - "allows you to define which users can read or update Globals"
      - "Returns a boolean result or optionally a [query constraint](../queries/overview) which limits who can read this global"
  - url: https://github.com/payloadcms/payload/blob/3.x/docs/access-control/fields.mdx
    quotes:
      - "**Note:** Field Access Control does not support returning [Query](../queries/overview) constraints"
      - "the operation will **not** throw an error however the field will be omitted from the update operation"
  - url: https://github.com/payloadcms/payload/blob/3.x/docs/admin/overview.mdx
    quotes:
      - "The Admin Panel can only be used by a single auth-enabled Collection."
      - "Any users authenticated as `customers` will be prevented from accessing the Admin Panel."
      - "To do this, add a `roles` or similar field to your auth-enabled Collection"
  - url: https://github.com/payloadcms/payload/blob/3.x/packages/payload/src/auth/defaultAccess.ts
    quotes:
      - "Intentionally permissive: any authenticated user passes."
  - url: https://github.com/payloadcms/payload/blob/3.x/templates/website/src/collections/Users/index.ts
    quotes:
      - "create: authenticated"
      - "delete: authenticated"
  - url: https://github.com/payloadcms/payload/blob/main/docs/access-control/overview.mdx
    quotes:
      - "_and_ that the user belongs to the collection used to access the [Admin Panel]"
  - url: https://github.com/payloadcms/payload/blob/main/docs/migration-guide/v4.mdx
    quotes:
      - "`overrideAccess` now defaults to `false` on Local API operations"
order: 1
---

Permissions live in your config files, not on a settings screen. You write a function for each action. It receives the request with the current user, and answers yes or no. To have roles at all, you add a role field to your users yourself.[^5] [Roles and permissions](doc:payload/admin/roles) has a setup to copy.

## The default is "anyone logged in"

For a collection or Global where you write no function, Payload only checks that somebody is logged in.[^1] The website template says the same out loud: every user can create and delete other users.[^7] So on a new project, everyone you add is in effect an administrator.

**It is worse if customers can log in.** A project can have a second collection with logins, for example `customers`. Those people cannot open the admin panel,[^5] but they pass the default check like any other user.[^6] Through the API they can read, change and delete every collection you left on the defaults. Write access functions for every collection before you open sign-ups. Version 4 closes this gap by also checking which collection the user is in.[^8]

## Where you can set it

| Level | Actions | Can limit to some documents |
|---|---|---|
| Collection | `create`, `read`, `update`, `delete`. Also `readVersions` with versions on, and `admin` and `unlock` for users | `read`, `update`, `delete` and `readVersions` only |
| Global | `read`, `update`, `readVersions` | Yes |
| Field | `create`, `read`, `update` | No, only yes or no |

To limit someone to some documents, return a query in place of `true`, such as "where the author is this user".[^2] Globals work in a similar way.[^3] Fields do not accept a query.[^4]

`admin` decides who may open the admin panel.[^2] It does not touch the API. A person you shut out of the panel can still log in and use the API as far as the other functions allow.

## Three traps

**Your own server code skips all of it.** Queries through the Local API, which is what Next.js pages normally use, ignore access control.[^1] That is how [drafts end up on a public page](doc:payload/troubleshoot/common-problems#drafts-show-on-the-public-site). Pass `overrideAccess: false`, and the `user` if there is one. In version 4 the default is reversed.[^9]

**A blocked field fails silently.** If someone may not update a field, their value is dropped and the save still succeeds.[^4] When an editor says a change "does not stick", look here first.

**Functions also run with no document.** To draw the admin panel, Payload calls them without `id` or `data`.[^1] Bulk updates leave out `id` too. Do not compare `id` in the function. Return a query, which Payload applies to single and bulk updates alike.[^2]

A collection that a user has no rights to disappears from their menu.[^1] That is expected, not a fault.
