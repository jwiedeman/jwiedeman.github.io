---
title: Payload
summary: Payload is an open-source headless CMS and app framework in TypeScript that runs inside a Next.js app.
status: proven
checked: 2026-12-22
recheck: 2027-03-01
sources:
  - url: https://payloadcms.com/docs/getting-started/what-is-payload
    quotes:
      - "Write a Payload Config and instantly get a full Admin Panel, a database with migrations, REST and GraphQL APIs"
  - url: https://github.com/payloadcms/payload/blob/3.x/LICENSE.md
    quotes:
      - "Permission is hereby granted, free of charge"
      - "MIT License Copyright (c)"
  - url: https://github.com/payloadcms/payload/blob/3.x/docs/getting-started/installation.mdx
    quotes:
      - "Payload installs directly in your Next.js `/app` folder"
      - "Any [compatible database](/docs/database/overview) (MongoDB, Postgres or SQLite)"
      - "Not all Next.js 15/16 releases are compatible"
      - "`16.4.5`+ (below `17.0.0`)"
  - url: https://github.com/payloadcms/payload/blob/3.x/docs/production/deployment.mdx
    quotes:
      - "Payload can be deployed _anywhere that Next.js can run_"
      - "most Payload projects will also need a database, file storage, an email provider, and a CDN"
  - url: https://payloadcms.com/cloud-pricing
    quotes:
      - "Although deployment of new projects is currently paused, existing Cloud projects will continue running as normal."
  - url: https://payloadcms.com/posts/blog/payload-is-joining-figma
    quotes:
      - "June 17, 2025"
      - "Payload has joined Figma"
      - "Payload remains open source"
  - url: https://www.figma.com/blog/websites-with-payload-in-figma/
    quotes:
      - "October 15, 2026"
      - "the open source content framework now integrated into Figma Make"
  - url: https://registry.npmjs.org/-/package/payload/dist-tags
    quotes:
      - '"latest":"3.'
      - '"beta":"4.0.0-beta'
  - url: https://github.com/payloadcms/payload/blob/main/docs/migration-guide/v4.mdx
    quotes:
      - "`overrideAccess` now defaults to `false` on Local API operations"
      - "Queries that omit `depth` now populate one relationship level instead of two."
      - "Payload 4 adds new tables and columns"
      - "applying an ordinary diff generated in the wrong order can fail or lose data"
      - "existing SQL databases can also require data conversions that a normal schema migration cannot perform"
  - url: https://github.com/payloadcms/payload/blob/main/docs/getting-started/concepts.mdx
    quotes:
      - "Built on Next.js or TanStack Start."
  - url: https://github.com/payloadcms/payload/blob/3.x/docs/getting-started/use-cases.mdx
    quotes:
      - "If you are building a website that fits within the limits of a tool like Webflow or Framer"
  - url: https://github.com/payloadcms/payload/blob/3.x/templates/website/src/blocks/Form/Component.tsx
    quotes:
      - "const req = await fetch(`${getClientSideURL()}/api/form-submissions`, {"
  - url: https://github.com/payloadcms/payload/blob/3.x/docs/hooks/overview.mdx
    quotes:
      - "Hooks are only triggered on the server"
---

You describe your content in a TypeScript config file. From that, Payload makes the database tables, an admin panel, and REST and GraphQL APIs.[^1] It is free under the MIT license.[^2]

Payload 3 is installed in the `/app` folder of a Next.js project, so the admin panel and the public site are usually one application. It stores content in MongoDB, Postgres or SQLite.[^3]

## When to use it

It suits a team that already builds with Next.js and wants to keep its content and code on its own servers.

It is a poor fit if nobody on the team writes code. New fields, [roles](doc:payload/admin/roles) and tags are all code changes followed by a deployment. Payload itself points people whose site would fit in Webflow or Framer elsewhere.[^11]

Payload is also tied to particular Next.js releases. It lists the supported ranges, and some 15 and 16 releases are left out.[^3] Check that list before you upgrade Next.js.

## Where to host it

Anywhere that runs Next.js. Plan for four more things: a database, file storage, an email provider and a CDN.[^4] Two of these are easy to forget, and then [uploads disappear](doc:payload/troubleshoot/common-problems#uploaded-files-disappear) or [password emails never arrive](doc:payload/troubleshoot/common-problems#password-emails-do-not-arrive).

Payload Cloud, the company's own hosting, takes no new projects. Existing ones keep running.[^5]

## What it means for tracking

- Tags go in [the front end's layout](doc:payload/setup/add-scripts), not in the admin panel.
- Forms are sent by JavaScript in the official website template,[^12] which [form triggers handle badly](doc:payload/troubleshoot/events-not-firing#form-submissions).
- Hooks run on the server,[^13] so they can [report things the browser never sees](doc:payload/troubleshoot/events-not-firing#events-sent-from-hooks).

## Version 4 is in beta

The stable release is still version 3, and 4.0 is in beta.[^8] These pages describe version 3. When you read Payload's documentation or copy code, check which version it is for, because some defaults change:

| | Version 3 | Version 4 |
|---|---|---|
| Server-side queries (Local API) | Skip access control | Obey access control |
| Related documents loaded by default | 2 levels | 1 level |
| Runs on | Next.js | Next.js or TanStack Start |

The first two are breaking changes.[^9] TanStack Start support is new.[^10] SQL databases also need migrations, some of which must run in a set order, or data can be lost.[^9]

## Who owns it

Figma. Payload announced on June 17, 2025 that it had joined the company and would stay open source.[^6] In October 2026 Figma built it into Figma Make, its tool for generating sites from prompts.[^7]
