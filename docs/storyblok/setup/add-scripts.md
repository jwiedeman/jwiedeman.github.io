---
title: Add scripts and tags
summary: Storyblok renders no pages, so scripts go in your front end; keep them out of the Visual Editor preview.
status: reviewed
checked: 2026-12-16
sources:
  - https://www.storyblok.com/docs/concepts/visual-editor
order: 1
---

Storyblok delivers content through an API. It does not print your pages, so there is nowhere in it to paste site-wide code. Put third-party scripts in the document shell of the front end that renders the content, such as the root layout in Next.js or the app head in Nuxt:

```html
<script async src="https://example.com/tag.js"></script>
```

Whether a click reloads the page is also decided by that framework, not by Storyblok.

## Keep scripts out of the Visual Editor

The Visual Editor loads your real pages in an iframe, and reloads them when an editor saves or publishes. Your tags count each of those as a visit. Storyblok adds a `_storyblok` parameter to the address, so check for it before loading anything:

```html
<script>
  if (!new URLSearchParams(location.search).has('_storyblok')) {
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://example.com/tag.js';
    document.head.appendChild(s);
  }
</script>
```

A redirect that drops query parameters defeats this check. Anyone can type the parameter, so use it to skip tags, not to grant access to drafts. For that, validate `_storyblok_tk[token]` on the server.

A separate preview deployment is cleaner: give it no tag ID and nothing fires.

## Content Security Policy

If your site sends a policy, it needs two unrelated entries: your script's host in `script-src`, and the editor in `frame-ancestors`, or the preview is blocked:

```
Content-Security-Policy: script-src 'self' https://example.com; frame-ancestors 'self' https://app.storyblok.com
```

The inline check above also needs a nonce or hash under that policy.

## Storing tag IDs as content

A settings story with an ID field lets marketers change a tag without a deploy. Two cautions. Anyone who can publish that story changes what runs on the site, so store an ID and build the script tag in code; never store raw script. And request `version: "published"` in production, or an unfinished edit goes live.

## Check that it works

Open the production address outside Storyblok and look for `tag.js` in the Network panel. Then open the same page in the Visual Editor and confirm it is absent.
