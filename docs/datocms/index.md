---
title: DatoCMS
summary: Hosted headless CMS that delivers content through a GraphQL API, with visual editing on top of your own site.
status: imported
---

DatoCMS is made by Dato srl, an Italian company. Editors work in a hosted admin area. Developers fetch the content with GraphQL and build the site in their own framework. DatoCMS renders no pages.

## How it works

- **Models and blocks.** Models define record types. Blocks are reusable groups of fields that editors can arrange inside a record.
- **Content Delivery API.** Read-only GraphQL for websites. It returns published content unless a request asks for drafts.
- **Content Management API.** For creating and changing content from code.
- **Structured Text.** Rich text stored as data, which can contain blocks and links to other records. It needs a renderer in your front end.
- **Environments.** Copies of the project for testing changes to models, which can then be promoted.
- **Visual editing.** Editors can click text on the real site to open the matching field. It needs setup in the front end.
- **Images** are resized through address parameters.

## Who it suits

Agencies and product teams that build sites with Next.js, Nuxt, Astro or similar and want editors to have a polished interface.

## When to choose something else

- You want to host the CMS yourself, or own the database.
- There is no developer to build the front end.
- Traffic or record counts are high and the budget is fixed. Plans are limited by usage, so check the overage prices.

## Common faults

| Symptom | Cause |
|---|---|
| A record is missing from the site | It is a draft, or in another environment |
| Preview is blank | Your site refuses to be framed |
| Text comparisons fail in preview | Visual editing adds invisible characters to text |
| Publish dates are empty | Fields such as `_publishedAt` must be requested in the query |
