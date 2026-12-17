---
title: ButterCMS
summary: Hosted headless CMS with a ready-made blog engine, marketing pages and collections, delivered through a REST API.
status: imported
---

ButterCMS is meant to be added to an application you already have. Developers connect it once, and marketing staff can then publish posts and pages without a deployment. Tiugo Technologies bought it in December 2022. Tiugo also owns TinyMCE, CKEditor and Uploadcare.

## How it works

- **Blog engine.** Posts, authors, categories, tags and search fields are already modeled. You supply the templates.
- **Pages.** Single pages, or page types with a fixed set of fields. Components let editors arrange sections.
- **Collections.** Tables of reusable items, such as locations or testimonials.
- **API.** REST, with libraries for most languages. Published content comes from a CDN. Drafts need `preview=1` in the request.
- **Webhooks** tell your app when content changes, so it can clear a cache or rebuild.

It renders no pages.

## Who it suits

Companies with an existing web app that need a blog or landing pages inside it, and would otherwise run WordPress on the side.

## When to choose something else

- Content is highly structured, with many linked types. Other headless CMSs have more flexible modeling.
- You want GraphQL or an open-source product you can host.
- There is no developer to connect it.

## Common faults

| Symptom | Cause |
|---|---|
| Drafts show on the live site | Production requests include `preview=1` |
| A published change does not appear | Your own app or build has cached the old response |
| The API token is visible in the browser | Content is being fetched on the client. Fetch it on the server instead |
