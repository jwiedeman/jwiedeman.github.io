---
title: Contentful
summary: A hosted headless content management system, owned by Salesforce since September 2026, that serves content to any front end through APIs.
status: imported
---

Contentful stores structured content and delivers it through APIs. It does not build web pages. Your own front end, often Next.js, Nuxt, Gatsby or Astro, requests the content and displays it. The company was founded in Berlin in 2013. Salesforce completed its purchase on 1 September 2026.

It suits teams that publish the same content to several sites or apps and have developers for each. A single marketing site with no developer is easier on a traditional CMS or site builder.

## What that means for tracking

- All tags live in the front end. See [add scripts and tags](doc:contentful/setup/add-scripts).
- Content fields, such as type, category and author, are useful data for analytics, but your code has to pass them on.
- Drafts come from the Content Preview API and published content from the Content Delivery API. Keep preview traffic out of your reports.

## Data Layer Setup

Every Contentful entry has a content type, sys metadata (ID, created/updated dates, locale, revision), and your custom fields. Push this metadata into the data layer to enable content-level analytics segmentation.

### Content Entry Tracking Utility

```typescript
// lib/analytics.ts
import { Entry } from 'contentful';

export function pushContentfulEntry(entry: Entry<any>, extraFields?: Record<string, unknown>) {
  if (typeof window === 'undefined') return;

  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({
    event: 'contentful_entry_view',
    content_id: entry.sys.id,
    content_type: entry.sys.contentType.sys.id,
    content_title: entry.fields.title || entry.fields.name || '',
    content_locale: entry.sys.locale || 'en-US',
    content_revision: entry.sys.revision,
    content_created_at: entry.sys.createdAt,
    content_updated_at: entry.sys.updatedAt,
    content_tags: entry.metadata?.tags?.map((t: any) => t.sys.id) || [],
    ...extraFields,
  });
}
```

### Client Component for Page-Level Tracking

```tsx
// components/ContentfulTracker.tsx
'use client';
import { useEffect } from 'react';
import { Entry } from 'contentful';
import { pushContentfulEntry } from '@/lib/analytics';

export function ContentfulTracker({ entry, pageType }: { entry: Entry<any>; pageType: string }) {
  useEffect(() => {
    pushContentfulEntry(entry, { page_type: pageType });
  }, [entry.sys.id]);

  return null;
}
```

Use `<ContentfulTracker entry={post} pageType="blog_post" />` in any page component that renders a Contentful entry.

### Category, Author, and Tag References

Contentful entries often reference other entries. Resolve references and push them:

```typescript
// lib/analytics.ts
export function pushContentfulBlogData(post: Entry<any>) {
  if (typeof window === 'undefined') return;

  const category = post.fields.category;
  const author = post.fields.author;

  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({
    event: 'blog_post_view',
    post_id: post.sys.id,
    post_title: post.fields.title,
    post_slug: post.fields.slug,
    post_category: category ? category.fields.name : 'uncategorized',
    post_author: author ? author.fields.name : 'unknown',
    post_published_date: post.fields.publishDate || post.sys.createdAt,
    post_tags: (post.fields.tags || []).map((t: Entry<any>) => t.fields.name),
  });
}
```

## SPA Route Change Tracking

All Contentful frontends that use client-side routing need virtual page view tracking. Add this component to your root layout:

```tsx
// components/RouteChangeTracker.tsx (Next.js App Router)
'use client';
import { usePathname, useSearchParams } from 'next/navigation';
import { useEffect, useRef } from 'react';

export function RouteChangeTracker() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const isFirstLoad = useRef(true);

  useEffect(() => {
    if (isFirstLoad.current) {
      isFirstLoad.current = false;
      return;
    }
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({
      event: 'virtual_page_view',
      page_path: pathname + (searchParams.toString() ? '?' + searchParams.toString() : ''),
      page_title: document.title,
    });
  }, [pathname, searchParams]);

  return null;
}
```

For **Gatsby**, use `onRouteUpdate` in `gatsby-browser.js`:

```javascript
// gatsby-browser.js
export const onRouteUpdate = ({ location }) => {
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({
    event: 'virtual_page_view',
    page_path: location.pathname + location.search,
    page_title: document.title,
  });
};
```

For **Nuxt 3**, create a client plugin using `router.afterEach()` to push on each navigation.

## Filtering Preview API Traffic

Contentful's Preview API lets editors see draft content. If your preview environment shares the same analytics property as production, preview traffic will pollute your data:

```typescript
// lib/analytics.ts
export function isPreviewMode(): boolean {
  if (typeof window === 'undefined') return false;
  return (
    window.location.hostname.includes('preview') ||
    window.location.search.includes('preview=true') ||
    process.env.NEXT_PUBLIC_CONTENTFUL_PREVIEW === 'true'
  );
}

export function pushDataLayer(data: Record<string, unknown>) {
  if (isPreviewMode()) {
    console.debug('[Analytics] Preview mode - skipping dataLayer push:', data);
    return;
  }
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push(data);
}
```

Next.js keeps its draft-mode cookie hidden from browser scripts, so this check cannot read it. If drafts are served from the production address, test for draft mode on the server instead.

Alternatively, push a flag and filter in GTM. Add `is_preview: process.env.NEXT_PUBLIC_CONTENTFUL_PREVIEW === 'true'` to your initial data layer push, then create an exception trigger in GTM where Data Layer Variable `is_preview` equals `true`.

## Common Errors

| Error | Cause | Fix |
|---|---|---|
| Data layer pushes fire with empty content fields | Entry data is fetched asynchronously and the tracking code runs before the API response resolves | Move `dataLayer.push` inside the `.then()` callback or `useEffect` that depends on the fetched entry data |
| Preview traffic inflates production page views | Preview and production environments use the same GA4 property without filtering | Add an `is_preview` flag to the data layer and create an exception trigger in GTM, or use separate GA4 properties |
| Content type IDs in data layer are machine names | Contentful `sys.contentType.sys.id` returns the API identifier (e.g., `blogPost`), not the display name | Map content type IDs to human-readable names in your analytics utility, or query the Content Type API to resolve display names |
| Linked entries show as unresolved `Link` objects | The Contentful API call did not include the `include` parameter to resolve references | Add `include: 3` (or appropriate depth) to your API query to resolve linked entries before pushing to the data layer |
| Duplicate virtual page views on initial load | Route change listener fires on first client-side mount in addition to the server-rendered page view | Use a ref flag (`isFirstLoad`) to skip the first `useEffect` execution, as shown in the route change tracking example |
| Rich Text word count returns 0 | The word count calculation does not traverse nested Rich Text nodes beyond the first level | Use `documentToPlainTextString` from `@contentful/rich-text-plain-text-renderer` to extract all text before counting |
| Localized entries push the wrong locale | The `sys.locale` field reflects the requested locale, but `locale: '*'` returns all locales in one response | Extract the active locale from your router or i18n context rather than from the entry's `sys` object |
| SSG pages have stale data layer values | Static pages were built with old Contentful data and ISR has not revalidated | Set `revalidate` to an appropriate interval in Next.js, or use on-demand revalidation triggered by Contentful webhooks |
| GA4 events show `(not set)` for custom dimensions | The data layer variable names in GTM do not match the exact keys in `dataLayer.push()` | Verify that GTM data layer variable names match your push keys exactly, including case sensitivity |
| Asset URLs lack the `https:` protocol prefix | `entry.fields.image.fields.file.url` returns `//images.ctfassets.net/...` as a protocol-relative URL | Prepend `https:` to Contentful asset URLs before pushing to the data layer |
