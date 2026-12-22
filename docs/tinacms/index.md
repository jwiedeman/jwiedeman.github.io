---
title: TinaCMS
summary: An open-source CMS for sites whose content is Markdown, MDX or JSON files in Git. Editors work at /admin on your own site, and each save is a commit.
status: proven
checked: 2026-12-22
sources:
  - url: https://tina.io/forestry
    quotes:
      - "Tina's UI is an open-source single page application that you host with your site (i.e. mysite.com/admin)."
      - "TinaCMS is the successor to Forestry.io, now maintained by SSW."
      - "Tina only supports GitHub repositories at this time."
  - url: https://tina.io/docs/features/data-fetching
    quotes:
      - "With TinaCMS, your content is stored in Git along with your codebase."
      - "The client's \"queries\" property is generated based on your schema."
      - "your site (based off main or another branch) won't show this new page immediately, often resulting in a 404 error"
  - url: https://tina.io/docs/reference/content-api/data-layer
    quotes:
      - "The TinaCMS Data Layer provides a GraphQL API that serves Markdown and JSON files backed by a database."
      - "the single source of truth for your content is really your Markdown/JSON files"
      - "MongoDB (mongodb-level)"
      - "Upstash Redis (upstash-redis-level)"
      - "edits made directly to GitHub outside of TinaCMS won't appear until the next build"
  - url: https://tina.io/docs/tinacloud/faq
    quotes:
      - "TinaCloud is a hosted datalayer for TinaCMS."
      - "The self-hosted backend does not currently have endpoints to support search functionality."
      - "In TinaCloud, there's a Git backed media feature."
      - "changing branches is restricted to the build phase only"
      - "Unfortunately we do not support Git LFS at this time"
      - "Currently, we do not have anything in place to paginate the reference field."
  - url: https://tina.io/blog/Tina-Joins-SSW
    quotes:
      - "By Scott Gallant · 14 May 2024"
      - "TinaCMS has been acquired by SSW, an Australian software development company"
  - url: https://tina.io/docs/contextual-editing/react
    quotes:
      - "In production, this hook will only pass through its initial data value."
  - url: https://tina.io/docs/contextual-editing/astro
    quotes:
      - "a vanilla-Astro renderer plus a small postMessage bridge that loads only inside the editor iframe"
      - "You need an SSR adapter."
  - url: https://tina.io/docs/frameworks/other
    quotes:
      - "Unless you're using \"visual editing\", the setup is mostly the same regardless of the site's framework."
  - url: https://tina.io/pricing
    quotes:
      - "$24/ project / month $290 billed annually"
      - "$249/ project / month $2,990 billed annually"
      - "Monthly Billing $29/month $299/month Custom"
      - "Included Users 2 3 20 Custom"
      - "User Limit 2 10 Unlimited Unlimited"
      - "Team support Editorial Workflow"
  - url: https://tina.io/docs/graphql/queries/advanced/limitations
    quotes:
      - "Combining conditions using a boolean OR operation"
      - "numeric values larger than 9999 may currently result in unexpected behavior"
  - url: https://tina.io/docs/tinacloud/deployment-options/vercel
    quotes:
      - "By default, TinaCMS will push a commit with changes every time you make a change."
  - url: https://github.com/tinacms/tinacms/blob/main/packages/tinacms/package.json
    quotes:
      - "\"license\": \"Apache-2.0\""
  - url: https://tina.io/docs/tina-folder/overview
    quotes:
      - "config.{ts,tsx,js} contains the schema (content model), as well as the TinaCMS configuration object."
---

TinaCMS puts an editor on top of files that already live in your repository. You describe the content in `tina/config.ts`.[^13] From that, Tina builds an editor that you host with your site at `/admin`,[^1] and a typed client for querying the files.[^2] Each save is pushed as a commit.[^11]

The code is under the Apache 2.0 license.[^12] TinaCMS is the successor to Forestry.io,[^1] and SSW, an Australian software company, bought it in May 2024.[^5]

## The parts

**The content API** answers GraphQL queries over your files. A database sits behind it as an index, but the files remain the source of truth.[^3]

**A backend** has to run that API in production, sign editors in and write to Git. TinaCloud is the hosted one.[^4] You can run your own instead, with MongoDB or Upstash Redis for the index.[^3]

**Visual editing** shows the page beside the form. In React, a page opts in with the `useTina` hook, which only passes its data through on the public site.[^6] Astro has its own package that does not need React, but does need a server adapter.[^7] On most other frameworks the form editor works much the same without the live page.[^8]

## TinaCloud or your own backend

Self-hosting costs features as well as work. There is no search, no Git-backed media manager, and editors cannot switch branch while they work.[^4] Edits pushed straight to GitHub do not show in the editor until the next build.[^3]

TinaCloud's Team and Business plans are priced per project, in US dollars:[^9]

| | Free | Team | Business |
|---|---|---|---|
| Monthly billing | $0 | $29 | $299 |
| Annual billing | $0 | $290 | $2,990 |
| Users included | 2 | 3 | 20 |
| Most users allowed | 2 | 10 | No limit |
| Editorial workflow | No | Yes | Yes |

The monthly figures in large type on the pricing page, $24 and $249, are the annual price spread over twelve months.[^9]

## When to choose something else

- **Your code is not on GitHub.** TinaCloud supports nothing else.[^1]
- **Large files are in Git LFS.** TinaCloud does not support them.[^4]
- **You need rich queries.** Filters have no OR or NOT, and numbers above 9999 can sort and filter wrongly.[^10]
- **Entries link to very large collections.** The reference field loads its choices without paging and can time out.[^4]
- **Edits must be live at once.** On a static site, a new page can return a 404 until the site is rebuilt.[^2]

Its strength is the opposite case: a site that developers already keep in Git, and a few people who should be able to change the words without learning Git.
