---
title: Storyblok
summary: Headless CMS with a visual editor; it stores content and serves it by API, and your own front end prints the pages.
status: imported
---

Storyblok is a headless CMS. Editors build pages from reusable blocks in a visual editor, and an API delivers the result to a website or app that you build and host. Dominik Angerer and Alexander Feiglstorfer founded it in 2017; it is based in Linz, Austria.

It suits a team with front-end developers whose editors still want to see the page while they work. Without developers it is the wrong choice, because Storyblok alone shows nothing to the public.

How it works:

- A **story** is one entry, usually a page. It is made of nested **blocks** whose fields you define.
- The **Content Delivery API** returns stories. `version: "published"` is for visitors; `version: "draft"` needs a preview token.
- The **Management API** creates and changes content.
- The **Visual Editor** opens your real site in an iframe. A small script, the preview bridge, connects the two.

Everything about page loading, tags and consent belongs to your front end. [Add scripts and tags](doc:storyblok/setup/add-scripts) covers the parts Storyblok does affect.

## Data Layer from Storyblok Content

Every Storyblok story object contains structured metadata. Push this data to the data layer on each page render so GTM tags can reference content attributes as variables.

```javascript
// hooks/useStoryblokAnalytics.js
import { useEffect } from 'react';

export function useStoryblokAnalytics(story) {
  useEffect(() => {
    if (!story) return;
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({
      event: 'storyblok_page_view',
      content_type: story.content.component,
      story_name: story.name,
      story_id: story.id,
      story_slug: story.full_slug,
      first_published: story.first_published_at,
      tag_list: story.tag_list?.join(',') || ''
    });
  }, [story?.id]);
}
```

Use `story.id` as the `useEffect` dependency, not the full `story` object. The story object reference changes on every re-render even when the content has not changed, which would cause duplicate pushes.

In a page component, call the hook after fetching the story:

```jsx
// app/[...slug]/page.tsx
import { useStoryblokAnalytics } from '@/hooks/useStoryblokAnalytics';

export default function StoryblokPage({ story }) {
  useStoryblokAnalytics(story);
  // render story content
}
```

For Nuxt, the same logic applies in a composable using `watch` on the story ref with `{ immediate: true }`. The data layer keys remain identical across frameworks.

If you use Storyblok's folder structure for content organization, `story.full_slug` will include the folder path (e.g., `blog/2024/my-post`). Decide whether to track the full slug or just the final segment based on your reporting needs.

For multi-language sites using Storyblok's internationalization, add the locale to your data layer push. The story object includes a `lang` field (`default` for the primary language, or the locale code for translated versions). Track this as a custom dimension to segment analytics by language:

```javascript
window.dataLayer.push({
  event: 'storyblok_page_view',
  content_type: story.content.component,
  story_id: story.id,
  story_slug: story.full_slug,
  content_language: story.lang === 'default' ? 'en' : story.lang
});
```

## SPA Route Change Tracking

Single-page applications do not trigger traditional page load events on navigation. Without explicit route change tracking, GA4 and other tools will only record the initial landing page.

Create a provider component that listens for path changes:

```jsx
// app/providers.tsx
'use client';
import { usePathname } from 'next/navigation';
import { useEffect } from 'react';

export function AnalyticsProvider({ children }) {
  const pathname = usePathname();
  useEffect(() => {
    window.dataLayer?.push({
      event: 'virtual_page_view',
      page_path: pathname
    });
  }, [pathname]);
  return <>{children}</>;
}
```

Wrap your layout with this provider:

```jsx
// app/layout.tsx
import { AnalyticsProvider } from './providers';

export default function RootLayout({ children }) {
  return (
    <html>
      <body>
        <AnalyticsProvider>{children}</AnalyticsProvider>
      </body>
    </html>
  );
}
```

In GTM, create a trigger on the custom event `virtual_page_view` and use the `page_path` data layer variable to set the page path on your GA4 page view tag. This replaces the built-in page view trigger, which only fires on full page loads.

If you use Storyblok with Gatsby or another static site generator that pre-renders pages, route change tracking still applies. Gatsby performs client-side navigation after the initial static load, so subsequent page views are not full loads. The `gatsby-plugin-google-tagmanager` plugin handles this automatically by firing a `gatsby-route-change` event, but if you manage GTM manually, you need the same virtual page view pattern shown above.

For search query parameters or UTM tracking, include `window.location.search` in the data layer push so campaign attribution is preserved across SPA navigations.

## Storyblok Rendering Modes and Analytics Impact

How you render your Storyblok site determines when and how analytics scripts execute.

**Static Site Generation (SSG):** Pages are pre-built at deploy time. Analytics scripts are embedded in the HTML and load immediately. Data layer pushes must happen client-side because the story data is baked into the page at build time. Use `useEffect` or `onMounted` to push after hydration. Stale content is only updated on the next build, so the data layer reflects the content version at build time, not the latest draft.

**Server-Side Rendering (SSR):** Pages are rendered on each request. The Storyblok API is called server-side, and the story object is available during rendering. However, `window.dataLayer` does not exist on the server. Any data layer pushes must still run client-side after hydration. The advantage of SSR is that the story data is always current, so the data layer reflects the latest published content.

**Incremental Static Regeneration (ISR):** A hybrid of SSG and SSR. Pages are statically generated but revalidated at a configured interval. Analytics behavior matches SSG, but the content freshness depends on the revalidation period. If you track `first_published_at` in the data layer, it will update when the page is regenerated.

For all three modes, the analytics script itself loads identically. The difference is in the story data available for the data layer push and the timing of that data relative to the analytics container initialization.

When using ISR or SSG with Storyblok webhooks to trigger rebuilds, there is a delay between content publishing and the updated data layer appearing on the live site. This means analytics data will reflect the previous content version until the rebuild completes. For time-sensitive content tracking, SSR eliminates this delay at the cost of higher server load.

If you use Storyblok's preview deployment feature (separate URL for draft content), run a separate analytics property or a GTM environment for the preview site to keep draft traffic out of production reports.

## Common Errors

| Error | Cause | Fix |
|---|---|---|
| Data layer empty on first render | SSR hydration timing pushes data before GTM loads | Push data layer in `useEffect` or `onMounted`, not during server render |
| Duplicate page views | SPA re-renders trigger the effect multiple times | Use `story.id` as the dependency, not the full `story` object |
| Draft content tracked in production | Preview mode is not filtered from analytics | Check for the `_storyblok` query parameter before pushing events |
| Missing story data in data layer | Storyblok API rate limit or network error | Implement caching with ISR or SSG and add null checks before pushing |
| Events fire in visual editor | Bridge loads the page in an iframe during preview | Check `window.location !== window.parent.location` and skip analytics |
| GTM container not loading | Content Security Policy blocks inline scripts | Add a `nonce` attribute to the script tag or update the CSP `script-src` directive |
| Wrong page path tracked | `full_slug` includes the Storyblok folder structure | Use `pathname` from the router instead of `story.full_slug` for page path |
| Analytics blocked by ad blockers | Client-side GTM and GA scripts are on common blocklists | Use server-side GTM, a custom subdomain proxy, or the GA4 Measurement Protocol |

Most of these issues stem from the headless architecture: the CMS and the frontend are separate systems, and the analytics layer must account for the gap between when content is fetched and when the page is interactive in the browser.
