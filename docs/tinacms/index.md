---
title: TinaCMS
summary: An open-source CMS for Markdown sites in Git. On React sites, editors change the page and see the result beside the form.
status: imported
---

TinaCMS edits Markdown, MDX and JSON files in your Git repository. You describe the content in `tina/config.ts`, and Tina builds an editor at `/admin` and a typed API from it. Each save is a commit.

Forestry.io started it, and it replaced Forestry's own CMS. SSW, an Australian software company, bought it in May 2024 and maintains it.

It suits developer blogs, documentation and marketing sites in Next.js or another React framework, where visual editing works best. Very large sites, and content shared between several applications, are better served by an API-based CMS.

## The parts

- **The content API** answers GraphQL queries over your files. It runs locally in development, and on **TinaCloud** or your own server in production.
- **TinaCloud** handles logins and commits for your editors.
- **`useTina`** connects a page to the editor for live updates. On the public site it only passes the data through.

## Scripts

They go in your site's layout, with a check for the editor's iframe: see [add scripts and tags](doc:tinacms/setup/add-scripts).

## Data Layer Implementation

### Pushing Content Metadata from Tina GraphQL

Tina generates typed GraphQL queries from your content model. Query content fields and push to the data layer:

```tsx
// app/blog/[slug]/page.tsx
import { client } from '@/tina/__generated__/client';

export default async function BlogPost({ params }) {
  const { data } = await client.queries.post({ relativePath: `${params.slug}.mdx` });
  const post = data.post;

  return (
    <>
      <script
        dangerouslySetInnerHTML={{
          __html: `window.dataLayer = window.dataLayer || [];
          window.dataLayer.push({
            event: 'page_data_ready',
            content_type: 'post',
            content_id: '${post._sys.filename}',
            content_title: '${post.title?.replace(/'/g, "\\'") || ""}',
            content_author: '${post.author || "unknown"}',
            content_category: '${post.category || "uncategorized"}',
            content_date: '${post.date || ""}'
          });`
        }}
      />
      {/* render post */}
    </>
  );
}
```

### Tracking Inline Rich Text Interactions

Tina's rich text field renders custom components. Add event tracking to embedded interactive elements:

```tsx
// components/mdx-components.tsx
const components = {
  Cta: ({ label, url, id }) => (
    <a
      href={url}
      onClick={() => {
        window.dataLayer?.push({
          event: 'cta_click',
          cta_id: id,
          cta_text: label,
          cta_location: 'content_body'
        });
      }}
    >
      {label}
    </a>
  ),
  Video: ({ src, title }) => (
    <video
      src={src}
      onPlay={() => {
        window.dataLayer?.push({
          event: 'video_play',
          video_title: title,
          video_src: src
        });
      }}
    />
  )
};
```

### Using Content Model Fields for Tracking

Define tracking-specific fields in your Tina schema:

```ts
// tina/config.ts
import { defineConfig } from 'tinacms';

export default defineConfig({
  schema: {
    collections: [
      {
        name: 'post',
        label: 'Blog Posts',
        path: 'content/posts',
        fields: [
          { name: 'title', label: 'Title', type: 'string', required: true },
          { name: 'author', label: 'Author', type: 'string' },
          { name: 'category', label: 'Category', type: 'string' },
          { name: 'date', label: 'Publish Date', type: 'datetime' },
          // Analytics-specific fields
          { name: 'campaign_id', label: 'Campaign ID', type: 'string' },
          { name: 'tracking_group', label: 'Tracking Group', type: 'string',
            options: ['organic', 'paid', 'email', 'social'] },
          { name: 'body', label: 'Body', type: 'rich-text', isBody: true }
        ]
      }
    ]
  }
});
```

### Server-Side Events via Git Webhooks

Since TinaCMS content is Git-backed, use Git platform webhooks (GitHub, GitLab) to track content changes:

```
GitHub Webhook Settings:
  URL: https://yoursite.com/api/content-webhook
  Events: push
  Filter: content/** (if supported by your webhook handler)
```

Webhook handler:

```ts
// app/api/content-webhook/route.ts
import { NextResponse } from 'next/server';
import crypto from 'crypto';

export async function POST(req: Request) {
  const body = await req.text();
  const signature = req.headers.get('x-hub-signature-256');

  const expected = 'sha256=' + crypto
    .createHmac('sha256', process.env.GITHUB_WEBHOOK_SECRET)
    .update(body)
    .digest('hex');

  if (signature !== expected) {
    return NextResponse.json({ error: 'unauthorized' }, { status: 401 });
  }

  const payload = JSON.parse(body);
  const contentCommits = payload.commits?.filter(
    (c) => c.added.some(f => f.startsWith('content/')) ||
           c.modified.some(f => f.startsWith('content/'))
  );

  if (contentCommits?.length > 0) {
    await fetch(
      `https://www.google-analytics.com/mp/collect?measurement_id=G-XXXXXXX&api_secret=SECRET`,
      {
        method: 'POST',
        body: JSON.stringify({
          client_id: 'tinacms-git',
          events: [{
            name: 'content_published',
            params: {
              files_changed: contentCommits.flatMap(c => [...c.added, ...c.modified]).length,
              commit_message: contentCommits[0].message
            }
          }]
        })
      }
    );
  }

  return NextResponse.json({ ok: true });
}
```

---

## Common Issues

### Static pages show old values

Values written into a static page at build time stay until the next build. Because each save is a commit, let your host build on every push.

### `_sys` fields not included in query

Tina's generated GraphQL includes `_sys` fields (`filename`, `path`, `extension`, etc.) on every document. These are useful for the data layer but must be explicitly queried:

```graphql
query {
  post(relativePath: "my-post.mdx") {
    _sys {
      filename
      path
      extension
    }
    title
    author
  }
}
```

### Branch-based content causing analytics divergence

TinaCloud supports branch-based content editing. If editors work on a non-main branch, preview deployments of that branch will have different content than production. Ensure analytics tracking IDs differ between preview and production deployments:

```ts
const GA_ID = process.env.NEXT_PUBLIC_VERCEL_ENV === 'production'
  ? 'G-PROD'
  : 'G-PREVIEW';
```

---

## Platform-Specific Considerations

**Git commit history as analytics** -- Every content change in TinaCMS creates a Git commit. You can parse the Git log for content change frequency, authorship patterns, and editorial velocity without any external analytics platform.

**TinaCloud vs. self-hosted** -- TinaCloud provides hosted authentication and GraphQL. Self-hosted Tina uses a local GraphQL server. Both serve the same content, but with self-hosting you run the login, the database and the API yourself.

**MDX component tracking** -- TinaCMS supports MDX, allowing React components in Markdown content. Each custom component is an opportunity for event tracking, but components must be registered both in the Tina schema (for editing) and in the MDX renderer (for display). Mismatches cause components to render as raw text, losing tracking capabilities.

**Content file format** -- Tina supports Markdown, MDX, and JSON content files. Markdown frontmatter fields are available in GraphQL queries. If you store tracking metadata in frontmatter, it is queryable and can be included in the data layer.

**Local development** -- `tinacms dev` starts a local GraphQL server alongside the Next.js dev server. Analytics scripts will fire during local development unless you gate them behind an environment check:

```ts
const isProduction = process.env.NODE_ENV === 'production';
```
