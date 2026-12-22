---
title: Add scripts and tags
summary: Keystone renders no public pages, so tags go in your front end; a singleton list can hold tag IDs that staff need to change.
status: proven
checked: 2026-12-22
sources:
  - url: https://keystonejs.com/docs/config/lists
    quotes:
      - 'changes a list to only have support for a single row with an id of 1'
      - 'lists with isSingleton set do not have a list view, instead redirecting you to the item view page'
      - 'singular (null or an item)'
  - url: https://keystonejs.com/docs/guides/custom-admin-ui-pages
    quotes:
      - 'As the Admin UI is built on top of Next.js, it exposes the same pages directory for adding custom pages'
  - url: https://keystonejs.com/docs/guides/hooks
    quotes:
      - 'This function will be triggered whenever we execute a create, update, or delete mutation in our GraphQL API'
  - url: https://keystonejs.com/for-organisations
    quotes:
      - 'Manage your message from a single source of truth and expose it to any frontend application'
  - url: https://keystonejs.com/roadmap
    quotes:
      - 'Built-in tooling for you to give editors a sense of how their content will be consumed by end users'
      - 'Design your own journey from draft to published to meet the unique needs of your content team'
  - url: https://keystonejs.com/docs/config/access-control
    quotes:
      - 'Single item queries return null with no errors'
order: 1
---

Keystone gives you a database, a GraphQL API and an Admin UI. The public site is your own application,[^4] so add the script there, in the layout or HTML shell that every page shares. The hosting and framework of that application decide the details: whether navigation reloads the page, how caching works, and which security headers apply.

The Admin UI is also a web app, built with Next.js, and it can be extended.[^2] Do not put visitor tags in it. They would record staff, along with the titles and addresses of unpublished content.

## Let staff change a tag ID

Keystone has no settings screen until you define one. A list with `isSingleton` holds one row at most and opens straight to its form:[^1]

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

Add it to `lists` in your config, migrate the database, and read it from the front end with a `siteConfiguration { exampleTagId }` query. The example lets any signed-in user change the value; tighten `update` if you have [roles](doc:keystone/admin/roles).

- Store the ID only. A field that holds a whole script lets anyone with edit access run code on your site.
- Check the format before printing it, for example with a pattern such as `/^[A-Z0-9-]+$/`.
- Anything the public can query is public. Keep API secrets in environment variables.

## Drafts and previews

Keystone's roadmap still lists previews and publishing workflows as future work.[^5] If you add a status field and a preview route, leave the tags out of that route yourself, or editors are counted as visitors.

## Events from the server

Hooks such as `afterOperation` run when content is created, changed or deleted,[^3] not when it is viewed, so they cannot count page views. They can report a form or an order that your site saves in Keystone. [Events not firing](doc:keystone/troubleshoot/events-not-firing) covers what goes wrong there.

## Check it is live

Load the public site, not the Keystone address, and look for the script in the page source and the Network tab. If an ID from the settings list is missing, run the query without signing in. The answer is `null` in two cases: nobody has saved the settings yet,[^1] or the access rule blocks the public, which Keystone does not report as an error.[^6]
