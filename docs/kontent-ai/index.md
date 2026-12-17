---
title: Kontent.ai
summary: An enterprise headless CMS with detailed workflow and permission features. It delivers structured content by API and leaves the website to you.
status: imported
---

Kontent.ai began as a product of Kentico, under the names Kentico Cloud and Kentico Kontent. It is separate from Kentico's website platform, Xperience.

It suits organizations with many authors, approval steps and several channels or languages. For a single marketing site run by a small team, it is more process than the job needs. Either way you must build and host the front end yourself.

## How content gets out

| Interface | Use |
|---|---|
| Delivery API (REST) | Reading published content, or drafts with a preview key |
| Delivery GraphQL API | The same, choosing fields in each query |
| Management API | Creating and changing content from code. Never use its key in a browser |
| Webhooks | Telling your site that content changed |

In JavaScript and TypeScript, use `@kontent-ai/delivery-sdk`:

```typescript
import { createDeliveryClient } from '@kontent-ai/delivery-sdk';

const deliveryClient = createDeliveryClient({
    environmentId: process.env.KONTENT_ENVIRONMENT_ID!,
    // Optional: preview API key for draft content
    previewApiKey: process.env.KONTENT_PREVIEW_KEY,
});
```

---

## Scripts and webhooks

Scripts go in your front end: see [add scripts and tags](doc:kontent-ai/setup/add-scripts).

To check that a webhook came from Kontent.ai, compute a base64 HMAC-SHA-256 of the raw request body with the webhook's secret, and compare it with the `X-Kontent-ai-Signature` header. The `@kontent-ai/webhook-helper` package does this for you. The body holds a `notifications` array. Each entry has the changed item in `data.system` and the action in `message`.

## Data Layer Implementation

Fetch content from the Delivery API and build the data layer from the response:

```typescript
// lib/kontent.ts
import { createDeliveryClient } from '@kontent-ai/delivery-sdk';

const client = createDeliveryClient({
    environmentId: process.env.KONTENT_ENVIRONMENT_ID!,
});

export async function getArticle(slug: string) {
    const response = await client
        .items()
        .type('article')
        .equalsFilter('elements.slug', slug)
        .toPromise();

    return response.data.items[0];
}
```

```tsx
// app/articles/[slug]/page.tsx
import { getArticle } from '@/lib/kontent';
import { DataLayer } from '@/components/DataLayer';

export default async function ArticlePage({ params }: { params: { slug: string } }) {
    const article = await getArticle(params.slug);

    const dataLayerValues = {
        contentType: article.system.type,
        contentId: article.system.id,
        codename: article.system.codename,
        pageTitle: article.elements.title.value,
        pageSlug: article.elements.slug.value,
        language: article.system.language,
        lastModified: article.system.lastModified,
        collection: article.system.collection,
        workflow: article.system.workflowStep,
    };

    // Add taxonomy elements if present
    if (article.elements.category) {
        dataLayerValues.category = article.elements.category.value.map(
            (term: { codename: string; name: string }) => term.name
        );
    }

    return (
        <>
            <DataLayer data={dataLayerValues} />
            <article>
                <h1>{article.elements.title.value}</h1>
                {/* Render content */}
            </article>
        </>
    );
}
```

For listing pages with multiple items:

```tsx
// app/articles/page.tsx
export default async function ArticlesPage() {
    const response = await client
        .items()
        .type('article')
        .orderByDescending('system.last_modified')
        .limitParameter(20)
        .toPromise();

    return (
        <>
            <DataLayer data={{
                contentType: 'listing',
                listingType: 'article',
                itemCount: response.data.items.length,
                pagination: response.data.pagination,
            }} />
            {/* Render list */}
        </>
    );
}
```

---

## Common Issues

**Content item structure differs from content type schema.** Kontent.ai returns elements nested under `item.elements.[codename].value`. The element codename is not always the display name. Use the content type's codename (defined in Kontent.ai) rather than the display name when accessing elements.

**Rich text elements contain linked items.** Rich text fields can reference other content items inline. When building a data layer from rich text content, the linked items are in `item.elements.[field].linkedItems`, not in the value string. Parsing the rich text HTML for analytics (word count, link count) requires resolving these references.

**Preview vs. published content.** The Delivery API returns only published content by default. If using the Preview API (with `previewApiKey`), draft content will appear. Ensure analytics events distinguish between preview and production traffic by checking the API mode.

**Webhook delivery is not guaranteed.** Kontent.ai webhooks use at-least-once delivery. Your webhook handler should be idempotent. Notifications can arrive in batches, minutes late and occasionally out of order. Compare `last_modified` before acting on one.

**A fetch right after publishing can return old content.** Set the `waitForLoadingNewContent` option when you fetch content in response to a webhook.

---

## Platform-Specific Considerations

Kontent.ai is fully headless. There are no templates, themes, or server-side rendering in the CMS itself. Every analytics decision is a frontend architecture decision. The CMS only provides structured content via API.

Custom elements in Kontent.ai can embed external UIs inside the content editor. These custom elements can include their own tracking scripts for editor behavior analytics, but this is separate from frontend visitor analytics.

Kontent.ai's content model uses codenames (machine names) and display names. When building analytics taxonomies, use codenames for consistent programmatic values and display names only for human-readable reports.

The Management API allows reading content workflow states (Draft, Review, Published, Archived). You can build content lifecycle analytics by periodically querying the Management API for workflow step distributions, but this requires a Management API key with read permissions, which should never be exposed to the frontend.

For multi-language sites, each content item has variants per language. The `system.language` field in the Delivery response indicates which variant was returned. Include this in the data layer to segment analytics by language.
