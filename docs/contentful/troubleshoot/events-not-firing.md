---
title: Events not firing
summary: Contentful sends no events itself. Check that the tag was built in, that you are not testing in preview, and that content values reach the data layer resolved and clean.
status: proven
checked: 2026-12-22
sources:
  - url: https://nextjs.org/docs/app/guides/environment-variables
    quotes:
      - "After being built, your app will no longer respond to changes to these environment variables."
  - url: https://nextjs.org/docs/app/guides/draft-mode
    quotes:
      - "Subsequent requests that carry this cookie skip every cache layer listed above."
  - url: https://nextjs.org/docs/app/guides/scripts
    quotes:
      - "Next.js will ensure the script will only load once, even if a user navigates between multiple pages."
  - url: https://github.com/contentful/contentful.js/blob/master/README.md
    quotes:
      - "Resolvable linked entries will be inlined while unresolvable links will be kept as link objects."
      - "contentType: { sys: { type: 'Link', linkType: 'ContentType', id: 'zoo' } }"
      - "Returns entries in all locales."
  - url: https://github.com/contentful/skills/blob/main/skills/contentful-api/references/content-delivery/localization.md
    quotes:
      - "Response fields become locale-keyed (same structure as CMA)"
  - url: https://github.com/contentful/live-preview/blob/main/packages/content-source-maps/README.md
    quotes:
      - "These invisible Unicode characters will not alter the visual presentation of your content."
  - url: https://github.com/contentful/apps/blob/master/apps/google-analytics-4/README.md
    quotes:
      - "displays real-time page-based analytics data from your organization’s Google Analytics 4 properties alongside relevant content entries"
      - "Google's deprecated Universal Analytics is not supported in the Google Analytics 4 app"
  - url: https://github.com/contentful/apps/blob/master/apps/google-analytics-4/frontend/src/components/main-app/constants/noteMessages.ts
    quotes:
      - "ensure the URL prefix and slug value accurately reflect a page path within your Google Analytics account"
      - "entry has not yet been published. Please publish the entry to view this Google Analytics 4 sidebar app."
      - "Please add a field of type short text to this entry"
      - "Please either enable your Google Analytics Data API or ensure you have valid permissions."
order: 2
---

Contentful is not involved when a visitor loads your site, so a missing event is a front-end fault. The general checks are in [events not firing](doc:concepts/tracking/events-not-firing). This page covers what a Contentful site adds to them.

## Nothing arrives

- **You are testing in preview.** If the site is set up well, [tags are off there](doc:contentful/setup/add-scripts#keep-editors-out-of-your-data). In Next.js a cookie keeps your browser in draft mode after the first visit,[^2] and that includes the public pages if preview runs on the same address. Test in a private window.
- **The switch was off at build time.** Next.js copies `NEXT_PUBLIC_` variables into the code when it builds. Changing one on the host does nothing until the next build.[^1]
- **The ID comes from an entry.** A changed ID has to be published, and the site's cache has to let go of the old one. See [a published change does not show](doc:contentful/troubleshoot/common-problems#a-published-change-does-not-show).

## Only the first page is recorded

Most Contentful front ends change pages without reloading. In Next.js, a script in the root layout loads once, however many pages the visitor goes on to open.[^3] Send a page view on each route change, or let the analytics tool watch the browser history, but not both. [Single-page apps](doc:concepts/tracking/spa-tracking) has the methods.

## The event arrives with empty or odd values

This is the part that Contentful causes. Look at what your code pushes:

| You see | Cause | Fix |
|---|---|---|
| `[object Object]`, or an object with `sys.type: "Link"` | The author or category is a linked entry that was not resolved, because it is unpublished or too deep[^4] | [Fix the link](doc:contentful/troubleshoot/common-problems#a-linked-entry-or-image-is-missing) and send a text field such as `category.fields.name` |
| `{"en-US": "Shoes"}` | The code asked for all locales, so each field is keyed by locale[^4][^5] | Pick the page's locale before you push |
| `blogPost` where you expected "Blog post" | `sys.contentType.sys.id` is the ID, not the display name[^4] | Keep the ID. It is steadier than a name that editors can reword |
| Two rows in a report that look the same | Preview text with invisible characters[^6] | [Keep tags out of previews](doc:contentful/setup/add-scripts#hidden-characters-in-preview-text) |

Send `sys.id` along with the title. The title can be edited, and the ID ties the old and new names together.

```js
window.dataLayer = window.dataLayer || [];
window.dataLayer.push({
  event: 'content_view',
  content_id: entry.sys.id,
  content_type: entry.sys.contentType.sys.id,
  content_category: entry.fields.category?.fields?.name ?? 'none',
});
```

The field names are examples, so use your own content model's. We have not run this against a live space.

## The Google Analytics panel in Contentful is empty

Contentful has a Google Analytics 4 app that shows page figures beside an entry.[^7] It only reads reports. It does not tag your site, so removing or repairing it has no effect on collection. If it shows nothing:[^8]

- The entry must be published, and its content type needs a short text field for the slug.
- The URL prefix plus the slug must match the page path that Google Analytics records.
- The Google Analytics Data API has to be enabled in the Google project, and the service account needs permission.
