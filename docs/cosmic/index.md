---
title: Cosmic
summary: A headless CMS with a simple object model and a free plan. It serves content by API and leaves the website to you.
status: imported
---

Cosmic, earlier called Cosmic JS, stores content and media and returns them as JSON. It also sells AI agents and an AI site builder on top. Otherwise the website is your own project in any framework.

It suits small teams that want a plain API and little setup. Paid project plans start at $99 a month, so compare prices before you outgrow the free plan. Apart from the AI builder, it is not for people who do not write code.

## How content is organized

- A **bucket** holds one site's content. Use a second one for staging.
- An **object type** defines fields, called metafields.
- An **object** is one piece of content of that type.
- The bucket has a **read key** and a **write key**. The write key must stay on a server.

## Scripts

Add them in your front end, and leave them out of previews: see [add scripts and tags](doc:cosmic/setup/add-scripts).

## Data Layer Implementation

### Pushing Object Metadata from the Cosmic SDK

Fetch Object fields with the Cosmic SDK and push content metadata to the data layer:

```tsx
// app/blog/[slug]/page.tsx
import { createBucketClient } from '@cosmicjs/sdk';

const cosmic = createBucketClient({
  bucketSlug: process.env.COSMIC_BUCKET_SLUG,
  readKey: process.env.COSMIC_READ_KEY
});

export default async function BlogPost({ params }) {
  const { object } = await cosmic.objects.findOne({
    type: 'posts',
    slug: params.slug
  }).props('id,title,slug,metadata,created_at,modified_at,type');

  return (
    <>
      <script
        dangerouslySetInnerHTML={{
          __html: `window.dataLayer = window.dataLayer || [];
          window.dataLayer.push({
            event: 'page_data_ready',
            content_type: '${object.type}',
            content_id: '${object.id}',
            content_title: '${object.title.replace(/'/g, "\\'")}',
            content_author: '${object.metadata?.author || "unknown"}',
            content_category: '${object.metadata?.category || "uncategorized"}',
            content_created: '${object.created_at}',
            content_modified: '${object.modified_at}'
          });`
        }}
      />
      {/* render post */}
    </>
  );
}
```

### Using Metafields for Campaign Tracking

Add custom metafields to your Object Type for tracking parameters:

```json
{
  "key": "campaign_id",
  "type": "text",
  "title": "Campaign ID"
},
{
  "key": "utm_source",
  "type": "text",
  "title": "UTM Source"
}
```

Then include them in your data layer:

```ts
window.dataLayer.push({
  campaign_id: object.metadata?.campaign_id,
  utm_source: object.metadata?.utm_source
});
```

### Webhooks

Create one in **Bucket Settings → Webhooks**. Cosmic sends a POST request with `resource` (`objects` or `media`), `event` (`created`, `edited` or `deleted`), `triggered_at`, and the properties you picked in `data`.

Cosmic documents no signature. Add a custom header with a secret value when you create the webhook, and reject requests that lack it.

## Common Issues

### `.props()` not returning needed fields

The Cosmic SDK uses `.props()` to select fields. If you omit a field, it will not appear in the response. Always include `metadata` and timestamp fields for analytics:

```ts
// Missing metadata -- data layer will show undefined
const { object } = await cosmic.objects.findOne({ type: 'posts', slug })
  .props('title,slug');

// Correct -- include all analytics-relevant fields
const { object } = await cosmic.objects.findOne({ type: 'posts', slug })
  .props('id,title,slug,metadata,created_at,modified_at,type');
```

### Client-side routing not firing page views

React SPAs using React Router or Next.js client-side navigation skip full page loads. Implement a route change listener:

```tsx
import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

function RouteTracker() {
  const location = useLocation();
  useEffect(() => {
    window.dataLayer?.push({
      event: 'page_view',
      page_path: location.pathname
    });
  }, [location.pathname]);
  return null;
}
```

### Drafts showing on the live site

Reads return published content unless you ask for `status=any`. That setting returns drafts to anyone with the read key, with or without a preview token. Pass it only when the request carries a token.

## Platform-Specific Considerations

**Bucket isolation** -- Each Cosmic Bucket is a separate content namespace. If you operate multiple Buckets (e.g., staging and production), ensure your frontend only loads analytics scripts when connected to the production Bucket.

**Keys** -- The write key can change and delete content, so keep it on a server. Keep the read key there too if you have drafts, because it can read them.

**Image optimization** -- Cosmic's media pipeline at `imgix.cosmicjs.com` supports URL-parameter transforms. Like other image CDNs, different transform parameters produce different URLs. This can inflate unique asset counts in network analytics.

**Extensions** -- Cosmic Extensions are custom UI panels embedded in the dashboard. They run in an iframe with access to the Cosmic SDK. You can build an Extension that displays analytics data alongside content editing, but Extensions cannot inject scripts into the public frontend.

**Rate limits** -- The REST API enforces rate limits per Bucket. If you run analytics queries against the Cosmic API (e.g., counting published Objects), batch your requests or cache results to avoid hitting limits during high-traffic periods.
