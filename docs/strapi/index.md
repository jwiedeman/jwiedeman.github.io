---
title: Strapi
summary: Open-source headless CMS built on Node.js that you host yourself or run on Strapi Cloud.
status: imported
---

Strapi gives editors an admin panel and gives developers an API. You define the content types, and Strapi creates REST endpoints for them, with GraphQL as a plugin. It has no themes and renders no pages. You build the site separately in whatever framework you like.

## How it works

- **Content types.** Collection types hold many entries; single types hold one, such as a home page. They are defined in files in the project, so changes go through version control and deployment.
- **Draft and publish.** Each entry can have a draft and a published version. The REST API returns published content unless asked for drafts.
- **Permissions.** API access is closed by default. Each content type must be opened to the public or to a token.
- **Server code.** Controllers, routes, middleware and hooks are ordinary Node.js, so you can add your own behavior.

## Versions

Strapi 5 changed the shape of API responses. Strapi 4 wraps fields in `data.attributes`. Strapi 5 puts them directly on the entry and identifies it by `documentId`. Code and tutorials written for one fail on the other, usually with `undefined` values. The `publicationState` parameter became `status` at the same time.

## Who it suits

Teams with developers who want to own the database and the code, or who feed several sites or apps from one place.

## When to choose something else

- Nobody will run a Node.js server and database. Use Strapi Cloud or a hosted headless CMS.
- Editors expect to arrange pages visually. In-page editing is limited and needs a paid plan.
- You need one ordinary website. A traditional CMS is less work.

## Common faults

| Symptom | Cause |
|---|---|
| 403 from the API | The public role or token lacks permission for that type |
| Related content is missing | Relations are not returned unless you ask with `populate` |
| Values are `undefined` after an upgrade | The front end still reads `attributes` |
