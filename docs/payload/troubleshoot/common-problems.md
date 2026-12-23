---
title: Common problems
summary: Login loops, drafts showing in public, changes that do not appear, lost uploads, missing emails, schedules that never run, and version clashes.
applies_to: Payload 3
status: proven
checked: 2026-12-22
sources:
  - url: https://github.com/payloadcms/payload/blob/3.x/docs/troubleshooting/troubleshooting.mdx
    quotes:
      - "This means that your auth cookie is not being set or accepted correctly upon logging in."
      - "The login request should have a Set-Cookie header on the response"
      - "make sure your domain is whitelisted within the csrf domains"
      - "All `payload` and `@payloadcms/*` packages must be on exactly the same version and installed only once."
      - "TypeError: Cannot destructure property 'config' of..."
      - "useUploadHandlers must be used within UploadHandlersProvider"
      - "Some special characters need to be URI encoded in order to be parsed correctly from the connection string."
      - "Cannot read properties of undefined (reading 'searchParams')"
      - "In package.json remove `^` or `~` from all versions of:"
  - url: https://github.com/payloadcms/payload/blob/3.x/docs/authentication/cookies.mdx
    quotes:
      - "If your frontend is on a different domain than your Payload API then you will not be able to use HTTP-only cookies for authentication by default"
      - "Setting up `secure: true` will not work if you're developing on `http://localhost` or any non-https domain."
      - "Cookies can cross subdomains without being considered third party cookies"
  - url: https://github.com/payloadcms/payload/blob/3.x/docs/versions/drafts.mdx
    quotes:
      - "the `draft` argument on its own will not restrict documents with `_status: 'draft'` from being returned from the API"
      - "When you first create a document, it's always written to the main collection"
      - "_will not have a `_status` field_ until you resave them"
      - "If you do not have any mechanism in place to run jobs, your scheduled publish / unpublish jobs will never be executed."
  - url: https://github.com/payloadcms/payload/blob/3.x/docs/local-api/access-control.mdx
    quotes:
      - "By default, **local API operations skip access control**."
  - url: https://github.com/payloadcms/payload/blob/3.x/templates/website/README.md
    quotes:
      - "pages, posts, and projects will need to be regenerated as changes are made to published documents"
      - "if an image has been changed, for example it's been cropped, you will need to republish the page it's used on"
      - "When deployed on Vercel, depending on the plan tier, you may be limited to daily cron only."
  - url: https://github.com/payloadcms/payload/blob/3.x/templates/website/src/collections/Pages/hooks/revalidatePage.ts
    quotes:
      - "revalidatePath(path)"
      - "if (!context.disableRevalidate) {"
  - url: https://github.com/payloadcms/payload/blob/3.x/docs/production/deployment.mdx
    quotes:
      - "any files uploaded to your server only last until the server restarts or shuts down"
      - "- DigitalOcean Apps"
      - "make sure you either use a host with a persistent filesystem or have an integration with a third-party file host like Amazon S3"
      - "- [Vercel Blob Storage]"
  - url: https://github.com/payloadcms/payload/blob/3.x/packages/payload/src/email/consoleEmailAdapter.ts
    quotes:
      - "Email attempted without being configured."
  - url: https://github.com/payloadcms/payload/blob/3.x/docs/email/overview.mdx
    quotes:
      - "[@payloadcms/email-nodemailer]"
      - "Resend email via their REST API."
  - url: https://github.com/payloadcms/payload/blob/3.x/docs/authentication/operations.mdx
    quotes:
      - "if you do not have a `config.serverURL` set, Payload will attempt to create one for you"
      - "But this is not supported if you are calling `payload.forgotPassword()` via the Local API."
  - url: https://github.com/payloadcms/payload/blob/3.x/docs/jobs-queue/queues.mdx
    quotes:
      - "the jobs won't run unless a worker picks up your jobs and runs them"
      - "should not be used on serverless platforms like Vercel"
      - "You can execute jobs by making a fetch request to the `/api/payload-jobs/run` endpoint"
      - "pnpm payload jobs:run --cron"
      - "Allow logged in users to execute this endpoint (default)"
      - "Vercel automatically makes the `CRON_SECRET` environment variable available to the endpoint as the `Authorization` header"
  - url: https://github.com/payloadcms/payload/blob/3.x/docs/database/migrations.mdx
    quotes:
      - "you'll need to update the shape of your database to match your Payload Config (otherwise you'll see errors upon trying to read / write your data)"
      - "you can run `pnpm payload migrate:create`"
      - "Generally, you want to run migrations before you build Payload for production."
      - "Warning: do not mix \"push\" and migrations with your local development database."
  - url: https://github.com/payloadcms/payload/blob/3.x/docs/live-preview/server.mdx
    quotes:
      - "you can whitelist the Admin Panel's domain in your CSP by setting the `frame-ancestors` directive"
  - url: https://github.com/payloadcms/payload/blob/3.x/docs/production/building-without-a-db-connection.mdx
    quotes:
      - "to only compile the code without static generation, which does not require a DB connection"
  - url: https://github.com/payloadcms/payload/blob/3.x/docs/getting-started/installation.mdx
    quotes:
      - "Not all Next.js 15/16 releases are compatible"
  - url: https://github.com/payloadcms/payload/blob/3.x/templates/website/src/payload.config.ts
    quotes:
      - "const secret = process.env.CRON_SECRET"
order: 1
---

## Login returns you to the login page

The browser refused the login cookie. You may also see "Unauthorized, you must be logged in to make this request".[^1] Open the Network panel, log in, and look at the login request. It should have a `Set-Cookie` header,[^1] and the browser marks a cookie it rejected.

| Cause | Fix |
|---|---|
| A `csrf` list without your current domain | Add the domain |
| `secure: true` on a plain `http` address | Turn it off for local work |
| A wrong `domain` in the cookie settings | Correct it or remove it |
| Front end and Payload on unrelated domains | Put both under one domain, such as `example.com` and `api.example.com` |

Preview deployments with a new address each time run into the first cause. These come from Payload's own pages on [login errors](https://payloadcms.com/docs/troubleshooting/troubleshooting)[^1] and cookies.[^2]

## Drafts show on the public site

Two defaults combine here. The first save of a new document goes into the main table, even as a draft.[^3] And queries in your page code skip access control.[^4] So `payload.find({ collection: 'posts' })` returns unpublished posts to everyone. Leaving out `draft: true` does not prevent it.[^3]

Add a `read` rule to the collection that allows only published documents to visitors, then make the public query obey it:

```ts
const posts = await payload.find({
  collection: 'posts',
  overrideAccess: false,
})
```

If you turned drafts on for a collection that already had content, the old documents have no status until someone saves them again.[^3] A strict "published only" rule hides them all. Allow documents where `_status` does not exist as well.

## A published change does not show on the site

Next.js pages can be built ahead of time, and then Payload has to say when to rebuild one. The website template does this with hooks on its pages, posts, header and footer.[^5] A collection you added yourself has no such hook. Copy the `afterChange` hook from the template's pages, which calls `revalidatePath` with the page's address,[^6] and adapt the path.

Three gaps remain even with the hook:

- Changing an image does not refresh the pages that use it. Publish those pages again.[^5]
- The hook clears one address. A list or home page that shows the same title needs its own `revalidatePath`.
- The hook runs inside your Next.js app. If the site is a separate project, call an address there that clears its cache.

## Uploaded files disappear

By default files go to the server's disk. Some hosts wipe it at every restart, Heroku and DigitalOcean Apps among them. Use a host with a permanent disk, or one of Payload's storage adapters for S3, Azure, Google Cloud, Vercel Blob or Uploadthing.[^7] The database still lists the lost files, so the admin panel shows broken images rather than nothing.

## Password emails do not arrive

A new project has no email service. Payload writes "Email attempted without being configured" to the server log and carries on,[^8] and the person who asked sees no error. Install the Nodemailer or Resend adapter.[^9]

If the email arrives with a broken link, set `serverURL`. Payload can guess the address from a normal request, but not when your own server code sends the reset.[^10]

## Scheduled posts never publish

Scheduling only puts a job in a queue. Something has to run the queue,[^3] and nothing does by default.[^11]

- **On your own server:** run `pnpm payload jobs:run --cron "*/5 * * * *"` as a separate process.
- **On Vercel:** have a cron job call `/api/payload-jobs/run`. By default the address answers only to logged-in users, so set `CRON_SECRET` on Vercel and check for it in `jobs.access.run`. The website template already has that check.[^16] Do not use `autoRun` there.[^11] Some Vercel plans allow only one run a day,[^5] so a post set for 9:00 can appear many hours late.

## Errors after a deployment with Postgres

In development, Payload changes the tables for you. In production it does not, and a new field causes errors as soon as something reads or writes the collection.[^12]

1. Run `pnpm payload migrate:create` and commit the file.
2. Make the production build command run `payload migrate` before the build.

Do not run migrations on the development database that Payload updates by itself. The two methods conflict.[^12]

## Strange errors in the admin panel after an update

`Cannot destructure property 'config' of...` and `useUploadHandlers must be used within UploadHandlersProvider` usually mean two versions of the same package.[^1] Every `payload` and `@payloadcms/*` package must have exactly the same version. Remove `^` and `~` from these and from `react` and `react-dom`, delete `node_modules`, and install again. `pnpm why @payloadcms/ui` shows duplicates.

Also check that your Next.js release is [on the supported list](https://payloadcms.com/docs/getting-started/installation). Not every 15 or 16 release is.[^15]

## Other faults

| Symptom | Cause and fix |
|---|---|
| Postgres connection fails with `Cannot read properties of undefined (reading 'searchParams')` | Special characters in the database password. Encode it with `encodeURIComponent()`[^1] |
| Docker build fails because there is no database | Static pages query it while building. Run `next build --experimental-build-mode compile`,[^14] and then see [what that does to your tag IDs](doc:payload/troubleshoot/events-not-firing#the-tag-id-is-undefined-in-production) |
| Live Preview stays blank and the frame refuses to connect | Your site's Content Security Policy forbids it. Add the admin panel's domain to `frame-ancestors`[^13] |
| An editor's change to one field is not kept | [A field rule drops it silently](doc:payload/admin/access-overview#three-traps) |
