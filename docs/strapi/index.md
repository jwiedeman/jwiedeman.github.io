---
title: Strapi
summary: Open-source headless CMS built on Node.js that you host yourself or run on Strapi Cloud.
status: proven
checked: 2026-12-22
sources:
  - url: https://docs.strapi.io/cms/api/rest
    quotes:
      - 'Strapi automatically creates API endpoints when a content-type is created.'
      - 'All content types are private by default and need to be either made public or queries need to be authenticated with the proper permissions.'
      - 'the REST API responses only include top-level fields and does not populate any relations, media fields, components, or dynamic zones'
  - url: https://docs.strapi.io/cms/plugins/graphql
    quotes:
      - 'The GraphQL plugin adds a GraphQL endpoint to fetch and mutate your content.'
  - url: https://docs.strapi.io/cms/features/content-type-builder
    quotes:
      - 'Available in Development environment only.'
      - 'Single types: content-types that can only manage one entry.'
  - url: https://docs.strapi.io/cms/faq
    quotes:
      - 'Strapi stores model configuration files (what defines the model schema) in files'
      - 'Strapi is designed to run as an always-on service'
  - url: https://docs.strapi.io/cms/api/rest/status
    quotes:
      - 'returns either published versions (default) or drafts by passing status=draft'
  - url: https://docs.strapi.io/cms/backend-customization
    quotes:
      - 'As a headless CMS, the Strapi software as a whole can be considered as the "back end" of your website or application.'
      - 'The Strapi back end runs an HTTP server based on Koa, a back-end JavaScript framework.'
      - 'more routes can be added and configured'
  - url: https://docs.strapi.io/cms/migration/v4-to-v5/breaking-changes/new-response-format
    quotes:
      - 'The Content API returns all the attributes of requested content wrapped inside an attributes parameter'
      - 'without wrapping them in an attributes object, and a documentId is used instead of an id'
  - url: https://docs.strapi.io/cms/migration/v4-to-v5/breaking-changes/publication-state-removed
    quotes:
      - 'the publicationState parameter is replaced with status'
  - url: https://github.com/strapi/strapi/releases/tag/v4.26.2
    quotes:
      - 'this release serves as the final version of Strapi 4 which is considered EOL (End-Of-Life) as of April 30th, 2026'
  - url: https://strapi.io/pricing-self-hosted
    quotes:
      - 'Open-Source under MIT License'
      - 'Includes 3 users (+$15/month/user)'
      - '$45 per month'
      - 'Unlimited Usage (Entries, API calls, etc.)'
  - url: https://strapi.io/pricing-cloud
    quotes:
      - 'Starter $35 per project / month'
      - 'Pro $90 per project / month'
      - 'Business $450 per project / month'
      - 'Yearly•save up to 17%'
  - url: https://support.strapi.io/articles/6650214304-understanding-strapi-support-coverage
    quotes:
      - 'Strapi Cloud subscriptions cover hosting services only. CMS features (like Content History, Audit Logs, etc.) require separate CMS Growth or Enterprise licenses.'
  - url: https://docs.strapi.io/cms/features/preview
    quotes:
      - 'With the Free plan, Preview will be full screen only.'
      - 'you can also edit the content directly within the preview itself by double-clicking on any content'
      - 'Live Preview available only with the CMS Growth and Enterprise plans.'
  - url: https://docs.strapi.io/cms/deployment
    quotes:
      - 'Only Active LTS or Maintenance LTS versions are supported (currently v22, v24, and v26)'
      - 'Strapi does not support MongoDB (or any NoSQL databases)'
---

Strapi gives editors an admin panel and gives developers an API. You define the content types, and Strapi creates REST endpoints for them.[^1] GraphQL is a plugin.[^2] It is the back end of a site, not the site itself.[^6] You build the pages separately, in whatever framework you like.

## How it works

- **Content types.** Collection types hold many entries. Single types hold one,[^3] such as a home page. They are defined in files in the project,[^4] and the tool that edits them works only in development.[^3] A new field therefore reaches the live site by deployment, not by an editor's click.
- **Draft and publish.** An entry can have a draft and a published version. The REST API returns the published one unless asked for drafts.[^5]
- **Permissions.** API access is closed by default. Each content type must be opened to the public or to a token.[^1] [How access works](doc:strapi/admin/access-overview) explains the two separate sets of roles.
- **Server code.** The server is ordinary Node.js built on Koa, and you can add routes of your own.[^6]

## Versions

Strapi 5 changed the shape of API responses. Strapi 4 wraps fields in `data.attributes`. Strapi 5 puts them directly on the entry and identifies it by `documentId`.[^7] The `publicationState` parameter became `status`.[^8] Code and tutorials written for one version fail on the other, usually with `undefined` values.

Strapi 4 reached its end of life on April 30, 2026. Version 4.26.2 was the last release.[^9]

## What it costs

There are two separate bills, as listed in December 2026:

| | Price | Notes |
|---|---|---|
| Community, on your own server | Free, MIT license | No limit on entries or API calls [^10] |
| Growth license | $45 a month | Includes 3 admin users, then $15 each [^10] |
| Enterprise license | By quote [^10] | |
| Strapi Cloud hosting | $35, $90 or $450 per project a month [^11] | Starter, Pro, Business, billed monthly. Paying by the year costs less [^11] |

Paying for Cloud does not unlock the paid CMS features. It covers hosting only, and Growth or Enterprise is bought on top.[^12]

## Who it suits

Teams with developers who want to own the database and the code, or who feed several sites or apps from one place.

## When to choose something else

- **Nobody will run a Node.js server and a database.** You need a supported Node.js release and an SQL database.[^14] Use Strapi Cloud or a hosted headless CMS.
- **Everything else you run is serverless.** Strapi is designed as an always-on service and starts too slowly for that.[^4]
- **Editors expect to work on the page itself.** The free plan has a full-screen preview only. Editing inside the preview needs Growth or Enterprise.[^13]
- **You need one ordinary website.** A traditional CMS is less work.

When something breaks, start with [common problems](doc:strapi/troubleshoot/common-problems).
