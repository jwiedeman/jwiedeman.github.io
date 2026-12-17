---
title: Hygraph
summary: Hosted headless CMS built around GraphQL, which can also combine content from other APIs; called GraphCMS until 2022.
status: imported
---

Hygraph was founded in Germany in 2017 as GraphCMS and renamed in July 2022. Older tutorials, package names and asset addresses still use the old name. The product is the same one.

## How it works

- **Models** define content types, and Hygraph generates a GraphQL API from them. Queries and changes both use GraphQL.
- **Stages.** An entry exists in `DRAFT` and, once published, in `PUBLISHED`. What a request returns depends on the token's default stage or the stage named in the query.
- **Remote sources.** Fields can be filled from another REST or GraphQL service, so one query can return content and, for example, product prices. The result depends on that service being available.
- **Localization.** Fields can have a version per language.
- **Environments.** Copies of a project for testing schema changes.
- **Live preview and click to edit.** Show your own site beside the entry. Both need work in the front end.

It renders no pages.

## Who it suits

Teams that already use GraphQL, or that need one API over content spread across several systems.

## When to choose something else

- Your developers prefer REST. There is no equivalent REST API for content.
- You need to host the CMS yourself.
- You want a finished website without building a front end.

## Common faults

| Symptom | Cause |
|---|---|
| Drafts appear on the live site | The token's default stage is Draft |
| Query returns `null` | The entry is unpublished, or the token has no permission for that model |
| Only one language comes back | The query has no `locales` argument |
