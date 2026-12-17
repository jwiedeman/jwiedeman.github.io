---
title: Decap CMS
summary: A free editor for static sites that saves every change to your Git repository. It was called Netlify CMS until February 2023.
status: imported
---

Decap CMS is a single page, usually at `/admin/`, that lets people edit a static site's Markdown and data files through forms. Each save is a commit. There is no server, database or content API, and no fee.

Netlify created it in 2016 as Netlify CMS. In February 2023 it was renamed, and the software company PM d.o.o. took over. It went quiet around that time, which is why older articles call it abandoned. It is maintained: fifteen stable releases came out between October 2025 and September 2026.

It suits small sites whose editors can wait for a build after each change. It is a poor fit for thousands of entries, or for content that several applications need by API.

## The parts

- **`admin/index.html`** loads the editor. **`admin/config.yml`** describes your content.
- **A backend** connects to your Git host. **Git Gateway** lets people edit without a Git account. **Decap Turbo** is the team's hosted option, with a free plan.
- **The editorial workflow**, if you turn it on, puts each draft on its own branch.

## Scripts

They go in your site generator's template, not in Decap: see [add scripts and tags](doc:decap-cms/setup/add-scripts).

## Data Layer Implementation

### Injecting Frontmatter Metadata at Build Time

Decap CMS stores content metadata in frontmatter. Your static site generator reads this at build time and can inject it into the data layer.

**Gatsby (GraphQL + template)**:

```tsx
// src/templates/blog-post.tsx
export default function BlogPost({ data }) {
  const post = data.markdownRemark;

  return (
    <>
      <script
        dangerouslySetInnerHTML={{
          __html: `window.dataLayer = window.dataLayer || [];
          window.dataLayer.push({
            event: 'page_data_ready',
            content_type: 'blog_post',
            content_id: '${post.fields.slug}',
            content_title: '${post.frontmatter.title.replace(/'/g, "\\'")}',
            content_author: '${post.frontmatter.author || "unknown"}',
            content_category: '${post.frontmatter.category || "uncategorized"}',
            content_date: '${post.frontmatter.date}',
            content_tags: '${(post.frontmatter.tags || []).join(",")}'
          });`
        }}
      />
      <div dangerouslySetInnerHTML={{ __html: post.html }} />
    </>
  );
}

export const query = graphql`
  query($slug: String!) {
    markdownRemark(fields: { slug: { eq: $slug } }) {
      html
      fields { slug }
      frontmatter {
        title
        date
        author
        category
        tags
      }
    }
  }
`;
```

**Hugo (Go templates)**:

```html
<!-- layouts/blog/single.html -->
<script>
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({
    event: 'page_data_ready',
    content_type: '{{ .Type }}',
    content_id: '{{ .File.UniqueID }}',
    content_title: '{{ .Title | safeJS }}',
    content_author: '{{ .Params.author | default "unknown" }}',
    content_category: '{{ index .Params.categories 0 | default "uncategorized" }}',
    content_date: '{{ .Date.Format "2006-01-02" }}',
    content_tags: '{{ delimit .Params.tags "," }}'
  });
</script>
```

**Jekyll (Liquid templates)**:

```html
<!-- _layouts/post.html -->
<script>
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({
    event: 'page_data_ready',
    content_type: 'post',
    content_id: '{{ page.url | slugify }}',
    content_title: '{{ page.title | escape }}',
    content_author: '{{ page.author | default: "unknown" }}',
    content_category: '{{ page.categories | first | default: "uncategorized" }}',
    content_date: '{{ page.date | date: "%Y-%m-%d" }}',
    content_tags: '{{ page.tags | join: "," }}'
  });
</script>
```

### Adding Tracking Fields to config.yml

Define analytics-specific fields in your Decap CMS configuration:

```yaml
# static/admin/config.yml
collections:
  - name: blog
    label: Blog
    folder: content/blog
    create: true
    fields:
      - { label: Title, name: title, widget: string }
      - { label: Publish Date, name: date, widget: datetime }
      - { label: Author, name: author, widget: string }
      - { label: Category, name: category, widget: select,
          options: [tech, business, design, marketing] }
      - { label: Tags, name: tags, widget: list }
      - { label: Body, name: body, widget: markdown }
      # Analytics fields
      - { label: Campaign ID, name: campaign_id, widget: string, required: false }
      - { label: Tracking Group, name: tracking_group, widget: select,
          options: [organic, paid, email, social], required: false }
```

### Editor Event Handlers

Decap emits `preSave`, `postSave`, `prePublish`, `postPublish`, `preUnpublish` and `postUnpublish`. Use them to log what editors do:

```html
<!-- static/admin/index.html -->
<script>
  CMS.registerEventListener({
    name: 'preSave',
    handler: ({ entry }) => {
      console.log('Content saving:', entry.get('data').toJS());
      // Send to analytics endpoint
      fetch('/api/track-editor', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          event: 'content_save',
          collection: entry.get('collection'),
          slug: entry.get('slug'),
          timestamp: new Date().toISOString()
        })
      });
      return entry.get('data');
    }
  });
</script>
```

### Server-Side Events via Git Webhooks

Since Decap CMS creates Git commits, use Git platform webhooks to track content changes:

```
GitHub Webhook:
  URL: https://yoursite.com/api/content-webhook
  Events: push, pull_request (if using editorial workflow)
```

With the editorial workflow enabled, content goes through a PR-based review process. Track the full lifecycle:

```ts
// api/content-webhook.ts
export async function POST(req: Request) {
  const body = await req.json();

  if (body.action === 'opened' && body.pull_request) {
    // Draft content submitted for review
    await trackEvent('content_draft_submitted', {
      pr_number: body.pull_request.number,
      title: body.pull_request.title
    });
  }

  if (body.action === 'closed' && body.pull_request?.merged) {
    // Content published (PR merged)
    await trackEvent('content_published', {
      pr_number: body.pull_request.number,
      files_changed: body.pull_request.changed_files
    });
  }
}
```

---

## Common Issues

### Static site stale data layer

Decap CMS sites are statically generated. The data layer is baked into the HTML at build time. If content changes but the site has not been rebuilt, the data layer contains stale metadata. Configure automatic deploys on Git push:

```yaml
# netlify.toml
[build]
  command = "npm run build"
  publish = "public"

[build.environment]
  NODE_ENV = "production"
```

Most hosting platforms (Netlify, Vercel, Cloudflare Pages) automatically rebuild on Git push, which is triggered by Decap CMS saves.

### Netlify Identity sessions inflating user counts

If you use Netlify Identity for CMS authentication, logged-in editors have identity cookies. Analytics platforms may count editor sessions separately from anonymous visitors. Use the identity state to tag editor sessions:

```js
if (window.netlifyIdentity?.currentUser()) {
  window.dataLayer.push({ user_role: 'editor' });
}
```

## Platform-Specific Considerations

**Build-time-only data** -- Unlike API-based headless CMSs, Decap CMS content is only available at build time (for SSG) or from the filesystem (for SSR). There is no runtime API to query for analytics enrichment. All content metadata must be injected during the build.

**Git Gateway latency** -- Git Gateway proxies CMS saves through Netlify's infrastructure to the Git provider. There is a delay between an editor clicking "Publish" and the commit appearing in the repository. Deploy hooks triggered by the commit will fire after this delay, meaning analytics events for "content published" may lag behind the editor's action.

**Decap CMS vs. Netlify CMS naming** -- The project was renamed from Netlify CMS to Decap CMS in February 2023. Package names changed from `netlify-cms` to `decap-cms`. Both npm packages exist. Ensure you are importing from `decap-cms-app` for current versions.

**config.yml location** -- The CMS configuration file is typically at `static/admin/config.yml` (Gatsby), `static/admin/config.yml` (Hugo), or `public/admin/config.yml` (generic). This file is served publicly. Do not include API keys or tracking secrets in it.

**Media handling** -- Decap CMS stores media files in the Git repository (default) or in an external media library (Cloudinary, Uploadcare). Git-stored media increases repository size, which can slow builds and delay analytics data freshness. External media libraries serve assets from their own CDN, producing separate domain entries in network analytics.

**Identity widget** -- The Netlify Identity widget (`netlify-identity-widget`) adds its own JavaScript to the page. This script makes network requests to Netlify's identity service. These requests appear in network analytics and should be filtered out of meaningful traffic analysis.
