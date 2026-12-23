---
title: Events not firing
summary: Keystone runs no browser tags, but it can hand them an empty ID. Events sent from its hooks go missing when data is written past the hooks, and they carry no visitor details by themselves.
status: proven
checked: 2026-12-22
sources:
  - url: https://keystonejs.com/docs/config/access-control
    quotes:
      - 'Single item queries return null with no errors'
  - url: https://keystonejs.com/docs/config/lists
    quotes:
      - 'singular (null or an item)'
  - url: https://keystonejs.com/docs/context/db-items
    quotes:
      - 'This API executes the access control rules and hooks defined in your system'
      - 'To bypass these, you can directly use the Prisma Client at context.prisma'
  - url: https://keystonejs.com/docs/config/hooks
    quotes:
      - 'When operating on multiple values the hooks are called individually for each item being updated, created or deleted'
      - 'used to perform side effects after the data has been saved to the database'
  - url: https://raw.githubusercontent.com/keystonejs/keystone/main/packages/core/CHANGELOG.md
    quotes:
      - 'the client IP address, method, URL and body of the request are no longer available on the context'
      - "add them as request headers in your own middleware in server.extendExpressApp before Keystone's GraphQL handler"
  - url: https://raw.githubusercontent.com/keystonejs/keystone/main/packages/core/src/lib/core/mutations/index.ts
    quotes:
      - '// after operation await afterOperation(result)'
  - url: https://raw.githubusercontent.com/keystonejs/keystone/main/packages/core/src/lib/core/hooks.ts
    quotes:
      - 'throw extensionError(hookName, [{ error, tag: `${list.listKey}.hooks.${hookName}` }])'
order: 2
---

Browser tags run in your own front end, so most causes have nothing to do with Keystone. Start with [events not firing](doc:concepts/tracking/events-not-firing) and follow the event from click to server. Three causes do come from Keystone.

## The tag ID arrives empty

If the front end reads its tag IDs from [a settings list](doc:keystone/setup/add-scripts), ask for them the way a visitor would, without signing in:

```bash
curl -s https://cms.example.com/api/graphql \
  -H 'content-type: application/json' \
  -d '{"query":"{ siteConfiguration { exampleTagId } }"}'
```

- `null` means the public may not read the list, or nobody has saved the settings yet. Keystone gives the same answer for both and reports no error.[^1][^2]
- The right ID here and the wrong one on the site means the front end built or cached the page with an older value. Rebuild or clear that cache.

## An event sent from a hook is missing

An `afterOperation` hook is a good place to report a form or an order that visitors save through Keystone. It runs for GraphQL mutations and for `context.db`. It does not run for writes through `context.prisma`,[^3] nor for a script or another program that writes to the database directly. If only some records produce an event, compare how they were written.

The hook runs after the item is saved.[^4] Keystone waits for it,[^6] so a slow analytics server slows the visitor's form, and an error in the hook comes back as a failed mutation although the item exists.[^7] The visitor may then send the form again. Catch errors inside the hook and set a short timeout.

## An event is counted too often

A hook runs whoever makes the change. An editor who corrects an order in the Admin UI triggers the same `update` hook as the visitor. Send conversions from `afterOperation.create` only, and skip items that staff create, for example by checking for a session.

A mutation that creates several items calls the hook once for each.[^4] An import of 500 old orders therefore sends 500 conversions.

## The event arrives without the visitor

Since version 9, a hook sees only the request headers, not the IP address.[^5] If your analytics tool needs it, copy it into a header before Keystone handles the request. This was not run against a live project:

```ts
server: {
  extendExpressApp(app) {
    app.set('trust proxy', 1); // exactly one proxy in front of Keystone
    app.use('/api/graphql', (req, res, next) => {
      req.headers['x-visitor-ip'] = req.ip ?? '';
      next();
    });
  },
}
```

Read it in the hook with `context.req?.get('x-visitor-ip')`. If your front end's server makes the call, the address and browser are that server's, not the visitor's. Pass the visitor's details, the consent choice and the analytics client ID along as fields or headers of your own.
