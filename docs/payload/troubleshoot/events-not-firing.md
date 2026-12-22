---
title: Events not firing
summary: Test in a private window first, because preview mode hides tags. Then check the build variables, form triggers, missing values and server hooks.
applies_to: Payload 3
status: proven
checked: 2026-12-22
sources:
  - url: https://nextjs.org/docs/app/api-reference/functions/draft-mode
    quotes:
      - "Enables Draft Mode in a Route Handler by setting a cookie (`__prerender_bypass`)."
      - "By default, the Draft Mode session ends when the browser is closed."
  - url: https://nextjs.org/docs/app/guides/environment-variables
    quotes:
      - "After being built, your app will no longer respond to changes to these environment variables."
      - "you just have to prefix the variable with `NEXT_PUBLIC_`"
  - url: https://github.com/payloadcms/payload/blob/3.x/docs/production/building-without-a-db-connection.mdx
    quotes:
      - "environment variables prefixed with `NEXT_PUBLIC` will not be inlined and will be `undefined` on the client"
      - "use `pnpm next build --experimental-build-mode generate-env` if you do not have a DB connection"
  - url: https://github.com/payloadcms/payload/blob/3.x/templates/website/src/blocks/Form/Component.tsx
    quotes:
      - "const req = await fetch(`${getClientSideURL()}/api/form-submissions`, {"
      - "setHasSubmitted(true)"
      - "if (redirectUrl) router.push(redirectUrl)"
      - "<form id={formID} onSubmit={handleSubmit(onSubmit)}>"
  - url: https://raw.githubusercontent.com/react-hook-form/react-hook-form/master/src/logic/createFormControl.ts
    quotes:
      - "e.preventDefault && e.preventDefault();"
  - url: https://www.simoahava.com/gtm-tips/fix-problems-with-gtm-listeners/
    quotes:
      - "If Check Validation is on, it means that GTM's handlers will not fire even with a proper preventDefault()."
  - url: https://github.com/payloadcms/payload/blob/3.x/docs/queries/depth.mdx
    quotes:
      - "either as full objects, or only their IDs"
      - "By default, this is set to `2`."
  - url: https://github.com/payloadcms/payload/blob/3.x/docs/hooks/overview.mdx
    quotes:
      - "Hooks are only triggered on the server"
      - "Payload will wait for it to resolve before continuing that lifecycle step"
      - "consider [offloading it to the job queue]"
  - url: https://github.com/payloadcms/payload/blob/3.x/docs/database/transactions.mdx
    quotes:
      - "Payload uses transactions by default for data-changing operations with Postgres and with MongoDB when connected to a replica set"
      - "its database changes are committed on success or rolled back on failure"
  - url: https://github.com/payloadcms/payload/blob/3.x/docs/plugins/form-builder.mdx
    quotes:
      - "Override anything on the `form-submissions` collection by sending a [Payload Collection Config]"
  - url: https://github.com/payloadcms/payload/blob/3.x/templates/website/src/collections/Pages/hooks/revalidatePage.ts
    quotes:
      - "if (doc._status === 'published') {"
      - "if (previousDoc?._status === 'published' && doc._status !== 'published') {"
  - url: https://nextjs.org/docs/app/api-reference/config/next-config-js/reactStrictMode
    quotes:
      - "Strict Mode is true by default with app router"
  - url: https://react.dev/reference/react/StrictMode
    quotes:
      - "Your components will re-run Effects an extra time to find bugs caused by missing Effect cleanup."
      - "All of these checks are development-only and do not impact the production build."
  - url: https://github.com/payloadcms/payload/blob/3.x/packages/payload/src/collections/operations/updateByID.ts
    quotes:
      - "const docWithLocales = await getLatestCollectionVersion<"
order: 2
---

Tags run in your Next.js front end, so most faults have nothing to do with Payload. [Events not firing](doc:concepts/tracking/events-not-firing) covers those. This page covers the causes that come with a Payload project.

## Nothing fires, but only for you

If you [turn tags off in draft mode](doc:payload/setup/add-scripts), they stay off after you leave the preview. Draft mode is a cookie, and it lasts until the browser is closed or the cookie is removed.[^1] An editor who opened a preview this morning will report that tracking is broken on the live site.

Test in a private window.

## The tag ID is undefined in production

A browser variable must start with `NEXT_PUBLIC_`, and its value is fixed when the site is built. Changing it on the host does nothing until you build again.[^2]

There is a second cause that is common with Payload in Docker. To build without a database, people run `next build --experimental-build-mode compile`. That leaves every `NEXT_PUBLIC_` value undefined in the browser. Add a run with `--experimental-build-mode generate-env`, which fills them in without a database.[^3]

## Form submissions

The form block in the website template sends its data with `fetch`. It then shows a message in the same page, or moves to another page without a reload.[^4] That defeats two usual methods:

- **Google Tag Manager's form trigger.** The form library cancels the browser's own submission.[^5] With **Check Validation** on, the trigger therefore never fires, according to analytics developer Simo Ahava.[^6] With it off, it fires even when the server rejects the form.
- **A thank-you page view.** With an on-page message there is no second page at all.

Send your own event once the server has accepted the form. In `src/blocks/Form/Component.tsx`, add this right after `setHasSubmitted(true)`:

```tsx
const w = window as typeof window & { dataLayer?: object[] }
w.dataLayer = w.dataLayer || []
w.dataLayer.push({ event: 'form_sent', form_id: formID })
```

Then fire your tag on a custom event named `form_sent`. We have not run this in a live project.

## Values arrive as an ID or empty

A category or author is a separate document. Depending on the query's `depth`, Payload returns the whole document or only its ID.[^7] If a report shows `5f7dd05cd50d4005f8bcab17` instead of a category name, or `category.title` is empty, the depth is too low. The default is 2 in version 3,[^7] and 1 in [version 4](doc:payload#version-4-is-in-beta), so this can also appear after an upgrade.

## Events sent from hooks

A hook runs only on the server.[^8] It cannot push to `dataLayer` or call `gtag`. Use it for the server's side of a story, such as a stored lead, and send the event with an API like GA4's [Measurement Protocol](doc:google-analytics/setup/measurement-protocol). That page explains which visitor IDs to pass along from the browser.

Payload waits for an `async` hook,[^8] and on Postgres or a MongoDB replica set a failed operation is rolled back.[^9] So an error in your tracking call can lose the lead itself. Catch it, and limit how long it may take:

```ts
formBuilderPlugin({
  formSubmissionOverrides: {
    hooks: {
      afterChange: [
        async ({ doc, operation, req }) => {
          if (operation !== 'create') return doc
          try {
            await fetch('https://example.com/collect', {
              method: 'POST',
              body: JSON.stringify({ lead: doc.id }),
              signal: AbortSignal.timeout(2000),
            })
          } catch (err) {
            req.payload.logger.error({ err, msg: 'Lead event failed' })
          }
          return doc
        },
      ],
    },
  },
})
```

The plugin accepts hooks through that option.[^10] The sample was not run against a live project. For anything slow, use Payload's job queue instead.[^8]

**"Published" events that fire too often.** `afterChange` runs for saved drafts too, which is why the website template checks the status first.[^11] To skip saves of a page that is already live, require `doc._status === 'published'` and `previousDoc?._status !== 'published'`. An article that is edited as a draft and published again still passes, because `previousDoc` is then the draft.[^14] To count each article once, store the date of the first publication in a field and test that.

## Events fire twice on your machine only

New Next.js projects use React's Strict Mode,[^12] which runs effects an extra time in development. Production is not affected.[^13] Check a production build before you change anything.
