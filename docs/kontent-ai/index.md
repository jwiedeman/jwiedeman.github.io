---
title: Kontent.ai
summary: An enterprise headless CMS with detailed workflow and permission features. It delivers structured content by API and leaves the website to you.
status: proven
checked: 2026-12-22
sources:
  - url: https://kontent.ai/about/
    quotes:
      - "2015 We were founded as an internal start-up to disrupt the CMS market."
      - "2016 The effort of the initial team of 5 people resulted in the launch of an MVP called Kentico Draft"
      - "2017 We relaunched our solution as Kentico Cloud."
      - "2019 We rebranded to Kentico Kontent."
      - "As we began operating as a standalone company, we evolved from Kontent to Kontent.ai."
  - url: https://brand.kentico.com/Who-are-we/Brand-evolution
    quotes:
      - "In 2022, the two divisions became two separate companies"
      - "Kentico Xperience (DXP) and Kontent by Kentico (headless CMS)"
      - "Kentico was founded in 2004 by Petr Palas."
      - "Petr Palas still owns the majority of both companies"
  - url: https://kontent.ai/learn/docs/apis/delivery-api/published-content-vs-preview
    quotes:
      - "Preview content – Get the latest versions of content items."
      - "Your published content is public by default."
  - url: https://kontent.ai/learn/docs/apis/api-keys
    quotes:
      - "Use Delivery API keys to retrieve content from Delivery REST API and Delivery GraphQL API."
      - "You always need an API key to preview content."
      - "Use Management API keys and Personal API keys to manage your project environments and their content via Management API."
  - url: https://kontent.ai/learn/docs/webhooks
    quotes:
      - "Webhooks provide an event-based notification mechanism"
      - "the X-Kontent-ai-Signature value is a base64-encoded hash generated using an HMAC-SHA-256 with the webhook’s secret key"
      - "use the raw JSON body of the webhook payload"
      - "The webhook helper package validates signatures and parses the payload into type-safe notifications."
      - "In rare cases, the deliveries might not follow chronological order."
      - "Kontent.ai tries to deliver the notification every hour for up to 3 days"
      - "The notification includes only the directly modified object."
  - url: https://cdn.jsdelivr.net/npm/@kontent-ai/delivery-sdk/README.md
    quotes:
      - "Node.js ≥ 24"
      - "ESM only: import the package with `import`, not `require`"
      - '{ property: "system.type", operator: "eq", value: "movie" }'
      - "returns the response directly"
      - "const starCodenames = item.elements.stars.value; // codenames"
  - url: https://raw.githubusercontent.com/kontent-ai/delivery-sdk-js/HEAD/migration.md
    quotes:
      - "v17 is a ground-up rewrite."
      - "| Response data | `response.data.items` | `response.payload.items` |"
  - url: https://kontent.ai/learn/docs/apis/delivery-api/content-items
    quotes:
      - '"workflow_step": "published"'
      - '"collection": "default"'
      - "the API follows the language fallbacks as configured in the Localization settings"
  - url: https://kontent.ai/learn/docs/apis/delivery-api/content-elements
    quotes:
      - "The element's value as an array of selected taxonomy terms."
  - url: https://kontent.ai/learn/docs/apis/delivery-api/api-limitations
    quotes:
      - "Flex subscriptions measure data transfer as bandwidth instead of API calls."
      - "on legacy plans, requests made to the Delivery API and Delivery Preview API count towards the overall API calls limit"
  - url: https://kontent.ai/headless-cms-guide/
    quotes:
      - "a headless CMS only handles content management and delivers content exclusively through APIs"
      - "This leaves the choice of frontend technology totally up to the developer"
---

Kontent.ai stores structured content and hands it out through APIs. It has no themes and draws no pages, so you build and host the front end.[^11]

It suits organizations with many authors, approval steps, and several channels or languages. For a single marketing site run by a small team, it is more process than the job needs.

## How content gets in and out

| Interface | Use | Key |
|---|---|---|
| Delivery REST API | Reading published content | None, unless you turn on secure access |
| Delivery Preview API | Reading the latest version, published or not | Always |
| Delivery GraphQL API | The same content, choosing fields in each query | As above |
| Management API | Changing content and settings from code | Management or personal key |

The keys work as listed.[^4] Published content is public by default: no login protects it.[^3] Turn on secure access before you store anything private.

Watch what your plan counts. Flex subscriptions measure bandwidth. Legacy plans count API calls, and preview calls are included.[^10]

## Reading content in JavaScript

Version 17 of `@kontent-ai/delivery-sdk` is a complete rewrite, with new method names and a new response shape.[^7] It needs Node.js 24 or later and `import` rather than `require`.[^6] Many published examples still use the older calls. See [what changed](doc:kontent-ai/troubleshoot/common-problems#code-breaks-after-an-sdk-update).

```typescript
import { createDeliveryClient } from '@kontent-ai/delivery-sdk';

const client = createDeliveryClient({
  apiMode: 'public',
  environmentId: process.env.KONTENT_ENVIRONMENT_ID!,
});

export async function getArticle(slug: string) {
  const { payload } = await client
    .listContentItems({
      filters: [
        { property: 'system.type', operator: 'eq', value: 'article' },
        { property: 'elements.slug', operator: 'eq', value: slug },
      ],
    })
    .fetchPage();
  return payload.items[0];
}
```

This assumes a content type `article` with an element `slug`. We have not run it against a live project.

## What to put in a data layer

Every item arrives with a `system` object: ID, name, codename, type, language, collection, last change, workflow and workflow step.[^8] Together with your own taxonomy elements, that is enough to group pages by topic or type in reports. A taxonomy value is a list of terms, so join the terms into one string if your analytics tool expects one.[^9]

Send codenames rather than display names. Editors reword display names, and each new wording starts a new row in your reports.

Send `system.language` rather than the language of the address. If a translation is missing, the API can return [another language instead](doc:kontent-ai/troubleshoot/common-problems#content-appears-in-the-wrong-language).[^8]

Tags themselves go in the front end. See [add scripts and tags](doc:kontent-ai/setup/add-scripts).

## Webhooks

A webhook tells your site that something changed.[^5] The notification names only the object that was changed, not the pages that show it, so your code has to work out what to rebuild.

Check that each call is genuine. Compute a base64 HMAC-SHA-256 of the raw request body with the webhook's secret and compare it with the `X-Kontent-ai-Signature` header, or let the `@kontent-ai/webhook-helper` package do it. Failed deliveries are retried for up to three days, and the order is occasionally wrong.[^5] Write the handler so that receiving the same news twice does no harm, and compare `last_modified` before you act.

## Where it came from

It began in 2015 as an internal start-up at Kentico. It was called Kentico Draft in 2016, Kentico Cloud from 2017 and Kentico Kontent from 2019.[^1] In 2022 it became Kontent.ai,[^1] a separate company. Kentico's founder, Petr Palas, still owns the majority of both, according to Kentico.[^2] Kentico's own website platform, Xperience, is a different product.
