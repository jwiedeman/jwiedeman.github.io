---
title: Add scripts and tags
summary: Keystone renders no public pages, so tags go in your front end; a singleton list can hold tag IDs that staff need to change.
status: reviewed
checked: 2026-12-16
sources:
  - https://keystonejs.com/docs/config/lists
  - https://keystonejs.com/docs/config/config
  - https://keystonejs.com/docs/config/hooks
  - https://keystonejs.com/blog/keystone-8
order: 1
---

Keystone gives you a database, a GraphQL API and an Admin UI. The public site is your own application, so add the script there, in the layout or HTML shell that every page shares. The hosting and framework of that application decide the details: whether navigation reloads the page, how caching works, and which security headers apply.

The Admin UI is also a web app, built with Next.js, and it can be extended. Do not put visitor tags in it. They would record staff, along with the titles and addresses of unpublished content.

## Let staff change a tag ID

Keystone has no settings screen until you define one. A list with `isSingleton` holds exactly one row and opens straight to its form:

```ts
import { list } from '@keystone-6/core';
import { text } from '@keystone-6/core/fields';

export const SiteConfiguration = list({
  isSingleton: true,
  access: {
    operation: {
      query: () => true,
      create: ({ session }) => Boolean(session),
      update: ({ session }) => Boolean(session),
      delete: () => false,
    },
  },
  fields: {
    exampleTagId: text(),
  },
});
```

Add it to `lists` in your config, migrate the database, and read it from the front end with a `siteConfiguration { exampleTagId }` query. The example lets any signed-in user change the value; tighten `update` if you have roles.

- Store the ID only. A field that holds a whole script lets anyone with edit access run code on your site.
- Check the format before printing it, for example with a pattern such as `/^[A-Z0-9-]+$/`.
- Anything the public can query is public. Keep API secrets in environment variables.

## Drafts and previews

Keystone has no built-in preview window or draft state. If you add a status field and a preview route, leave the tags out of that route yourself, or editors are counted as visitors.

## Events from the server

Hooks such as `afterOperation` run when content is saved, not when it is viewed. Use them to clear a cache or notify a service. They cannot measure visitors, and they also run for changes made in the Admin UI.

## Check it is live

Load the public site, not the Keystone address, and look for the script in the page source and the Network tab. If an ID from the settings list is missing, run the query without signing in. An empty result means the access rule blocks the public.
