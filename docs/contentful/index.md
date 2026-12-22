---
title: Contentful
summary: A hosted headless content management system, owned by Salesforce since September 2026, that serves content to any front end through APIs.
status: proven
checked: 2026-12-22
sources:
  - url: https://github.com/contentful/skills/blob/main/skills/contentful-guide/references/lexicon.md
    quotes:
      - "separates content from presentation and delivers content through APIs"
      - "**Organization**: Top-level account boundary for users, billing, and one or more spaces."
      - "**Space**: Project container for content, settings, and API keys."
      - "Isolated version of a space (for example `master`, staging, sandbox)"
      - "Reusable schema definition (for example `blogPost`) for entries."
      - "Structured content item based on a content type."
      - "Media object (image/video/file) stored in Contentful."
  - url: https://www.salesforce.com/news/stories/salesforce-signs-definitive-agreement-to-acquire-contentful/
    quotes:
      - "Salesforce completed its acquisition of Contentful on September 1, 2026."
      - "Contentful will be integrated natively across Customer 360 while preserving the composability"
      - "June 1, 2026"
  - url: https://techcrunch.com/2013/06/26/contentful-out-today-in-beta-wants-to-be-the-cms-for-the-next-generation-of-screens/
    quotes:
      - "Contentful, a startup out of Berlin, is today releasing a beta"
      - "had originally developed a product called StorageRoom"
      - "We don’t want to replace WordPress or other CMS’s which publish content on the Web"
  - url: https://github.com/contentful/skills/blob/main/skills/contentful-api/references/authentication.md
    quotes:
      - "| Content Delivery API (CDA) token | CDA, GraphQL, Images (optional) | Read published content | Settings → API keys |"
      - "| Content Preview API token | Preview API | Read draft + published content | Settings → API keys |"
      - "| Content Management API (CMA) token | CMA | Read/write all content and settings | Settings → CMA tokens |"
  - url: https://github.com/contentful/skills/blob/main/skills/contentful-api/references/graphql/overview.md
    quotes:
      - "Contentful provides a GraphQL endpoint for querying published content."
  - url: https://github.com/contentful/skills/blob/main/skills/contentful-api/references/images/overview.md
    quotes:
      - "The Images API transforms images on-the-fly via URL parameters."
  - url: https://github.com/contentful/contentful.js/blob/master/README.md
    quotes:
      - "contentType: { sys: { type: 'Link', linkType: 'ContentType', id: 'zoo' } }"
      - "revision: 1, contentType: { sys:"
  - url: https://github.com/contentful/apps/blob/master/apps/google-analytics-4/README.md
    quotes:
      - "alongside relevant content entries"
---

Contentful stores structured content and delivers it through APIs.[^1] It does not build web pages. Your own front end, often made with Next.js, Nuxt, Gatsby or Astro, asks for the content and displays it.

It suits teams that publish the same content to several sites or apps and have developers for each. A single marketing site with no developer is easier on a traditional CMS or a site builder. Every design change on Contentful is a change to your own code, and the hosting is yours to arrange.

## The parts

| Part | What it is |
|---|---|
| Organization | The account: users, billing and one or more spaces |
| Space | One project, with its content, settings and API keys |
| Environment | A separate copy inside a space, such as `master` or a staging version |
| Content type | The definition of a kind of content: its fields |
| Entry | One item made from a content type |
| Asset | An image, video or file |

These terms are Contentful's own.[^1] The two levels at the top matter most in practice, because people get access [to the organization and to each space separately](doc:contentful/admin/access-overview).

## Which API does what

| API | Returns | Token |
|---|---|---|
| Content Delivery | Published content, read only | Delivery token, under Settings → API keys |
| Content Preview | Drafts as well as published content | Preview token, in the same place |
| Content Management | Reads and writes content and settings | Management token, under Settings → CMA tokens |

A public site uses the first.[^4] There is also a GraphQL endpoint for the same content,[^5] and an Images API that resizes pictures through the URL.[^6]

## What it means for tracking

- All tags live in the front end. See [add scripts and tags](doc:contentful/setup/add-scripts).
- Each entry comes with an ID, a content type and a revision number.[^7] Together with your own fields, such as category and author, they make useful data for reports, but only if your code [passes them on](doc:contentful/troubleshoot/events-not-firing#the-event-arrives-with-empty-or-odd-values).
- Editors see drafts in a preview of the real site. [Keep that traffic out of your reports](doc:contentful/setup/add-scripts#keep-editors-out-of-your-data).
- The Google Analytics 4 app shows page figures beside an entry in Contentful.[^8] It reads reports and tags nothing.

## Where it came from

Contentful, then a startup in Berlin, released a beta on June 26, 2013. The team had earlier built StorageRoom, a service that fed content to mobile apps, and said at the time that it did not want to replace WordPress.[^3]

Salesforce announced the purchase on June 1, 2026 and completed it on September 1, 2026. It plans to build Contentful into its own products and says it will keep the composability that developers expect.[^2]
