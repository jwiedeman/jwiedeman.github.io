---
title: Ghost
summary: Open-source publishing platform with built-in memberships and newsletters, self-hosted or on Ghost(Pro).
status: imported
---

Ghost is an open-source platform for publications that earn from memberships and newsletters. It runs on Node.js and prints pages on the server from Handlebars themes. You can host it yourself or pay for Ghost(Pro). It was first released in October 2013 and is run by the non-profit Ghost Foundation.

It suits a writer or newsroom whose main product is posts sent by web and email. It is a poor fit for a store, or for a site made of many differently structured page types.

How it works:

- **Themes** are sets of `.hbs` files. `default.hbs` wraps every page; `post.hbs`, `page.hbs`, `tag.hbs` and `author.hbs` handle each type.
- **Members** can be free or paid. Payments go through Stripe. Signup and account screens open in a window called Portal.
- **Analytics** are built in, covering web traffic, newsletter opens and clicks, and where members came from. Turn parts off under Settings → Analytics.
- **The Content API** lets another front end show the content instead of a theme.

To add outside code, see [Add scripts and tags](doc:ghost/setup/add-scripts).

## Data Layer Setup

Ghost does not have a built-in data layer, but its Handlebars template system provides direct access to all post, author, tag, and site metadata at render time. This makes server-rendered data layer pushes straightforward and reliable.

### Post Metadata Data Layer

Add this script to your `post.hbs` template:

```handlebars
{{!-- post.hbs: data layer push with post metadata --}}
<script>
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({
    'event': 'post_view',
    'content_type': 'post',
    'post_id': '{{id}}',
    'post_title': '{{title}}',
    'post_slug': '{{slug}}',
    'post_published_at': '{{date published_at format="YYYY-MM-DD"}}',
    'post_updated_at': '{{date updated_at format="YYYY-MM-DD"}}',
    'post_reading_time': '{{reading_time}}',
    'post_primary_tag': '{{#primary_tag}}{{name}}{{/primary_tag}}',
    'post_primary_author': '{{#primary_author}}{{name}}{{/primary_author}}',
    'post_tags': [{{#foreach tags}}'{{name}}'{{#unless @last}}, {{/unless}}{{/foreach}}],
    'post_featured': {{#if featured}}true{{else}}false{{/if}},
    'post_visibility': '{{visibility}}'
  });
</script>
```

### Page Type Detection

For a site-wide data layer that identifies page type regardless of content, add to `default.hbs` before `{{ghost_foot}}`:

```handlebars
{{!-- default.hbs: global page type data layer --}}
<script>
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({
    'page_type': '{{#is "post"}}post{{/is}}{{#is "page"}}page{{/is}}{{#is "home"}}home{{/is}}{{#is "tag"}}tag{{/is}}{{#is "author"}}author{{/is}}{{#is "paged"}}archive{{/is}}',
    'site_title': '{{@site.title}}',
    'site_language': '{{@site.lang}}'
  });
</script>
```

### Member status

Themes can read the signed-in member through `@member`. `@member.paid` is true for an active subscription:

```handlebars
{{!-- default.hbs --}}
<script>
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({
    'member_status': '{{#if @member.paid}}paid{{else}}{{#if @member}}free{{else}}anonymous{{/if}}{{/if}}'
  });
</script>
```

### Handlebars Conditional Tracking

Ghost's `{{#has}}` and `{{#is}}` helpers let you conditionally include tracking code based on content attributes directly in the template:

```handlebars
{{!-- Only track posts tagged "sponsored" --}}
{{#has tag="sponsored"}}
<script>
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({
    'event': 'sponsored_content_view',
    'sponsor': '{{#primary_tag}}{{name}}{{/primary_tag}}',
    'post_slug': '{{slug}}'
  });
</script>
{{/has}}
```

## Headless Ghost: SPA Route Change Tracking

When using Ghost as a headless CMS with a frontend framework like Next.js, Gatsby, or Nuxt, you lose the server-rendered theme system. The frontend handles all rendering and routing, which means you need SPA-style route change tracking.

### Next.js with Ghost Content API

```javascript
// pages/_app.js or app/layout.js (Next.js + Ghost headless)
import { useEffect } from 'react';
import { useRouter } from 'next/router';

export default function App({ Component, pageProps }) {
  const router = useRouter();

  useEffect(() => {
    const handleRouteChange = (url) => {
      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push({
        'event': 'virtual_page_view',
        'page_path': url,
        'page_title': document.title,
        'content_source': 'ghost_content_api'
      });
    };

    router.events.on('routeChangeComplete', handleRouteChange);
    return () => {
      router.events.off('routeChangeComplete', handleRouteChange);
    };
  }, [router]);

  return <Component {...pageProps} />;
}
```

### Pushing Ghost Content API Metadata in Headless Mode

When fetching content from the Ghost Content API, include metadata in your data layer push:

```javascript
// Example: fetching a Ghost post and pushing metadata
import GhostContentAPI from '@tryghost/content-api';

const ghost = new GhostContentAPI({
  url: 'https://your-ghost-site.com',
  key: 'your-content-api-key',
  version: 'v5.0'
});

export async function getPostAndTrack(slug) {
  const post = await ghost.posts.read({ slug }, { include: 'tags,authors' });

  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({
    'event': 'ghost_post_view',
    'post_id': post.id,
    'post_title': post.title,
    'post_slug': post.slug,
    'post_reading_time': post.reading_time,
    'post_primary_tag': post.primary_tag ? post.primary_tag.name : null,
    'post_primary_author': post.primary_author ? post.primary_author.name : null,
    'post_published_at': post.published_at,
    'post_visibility': post.visibility
  });

  return post;
}
```

## Common Errors

| Error | Cause | Fix |
|---|---|---|
| Code injection scripts do not appear on the page | The active theme's `default.hbs` is missing `{{ghost_head}}` or `{{ghost_foot}}` helpers | Verify that `default.hbs` includes both `{{ghost_head}}` in `<head>` and `{{ghost_foot}}` before `</body>` |
| Data layer values render as literal Handlebars syntax | Handlebars expressions placed inside code injection (admin) instead of theme `.hbs` files | Handlebars helpers like `{{title}}` and `{{slug}}` only work in theme template files, not in the admin code injection fields; move the script to `post.hbs` |
| GTM fires on blog posts but not on static pages | The `page.hbs` template has a different layout that does not include `{{ghost_head}}` | Ensure `page.hbs` extends `default.hbs` or includes its own `{{ghost_head}}` and `{{ghost_foot}}` calls |
| Per-post code injection does not execute | Ghost caches rendered HTML aggressively; the code injection change has not propagated | Clear the Ghost content cache by restarting Ghost or toggling the post to draft and back to published |
| Duplicate page views in GA4 | Both a hardcoded GA4 snippet in code injection and a GTM GA4 tag fire page views | Remove the standalone GA4 snippet from code injection if you are using GTM to manage GA4 |
| Tag and author archive pages have no data layer | Data layer scripts in `post.hbs` do not run on `tag.hbs` or `author.hbs` templates | Add page-type-appropriate data layer pushes to `tag.hbs`, `author.hbs`, and `index.hbs` separately |
| Headless Ghost frontend sends no analytics events | The frontend framework was not configured with route change tracking | Implement a route change listener in your frontend framework that pushes virtual page views to the data layer |
| AMP pages bypass all custom tracking | Ghost AMP templates do not load standard JavaScript | Use `amp-analytics` components in Ghost's `amp.hbs` template or disable AMP via routes.yaml and redirect AMP URLs to canonical |
