---
title: Add scripts and tags
summary: Hygraph renders no pages, so tags go in your front end; its live preview reloads your site on every save, so exclude preview traffic.
status: reviewed
checked: 2026-12-16
sources:
  - https://hygraph.com/docs/developer-guides/visual-editing/live-preview
  - https://hygraph.com/docs/developer-guides/visual-editing/click-to-edit
order: 1
---

Hygraph answers GraphQL queries. Your own site turns the answers into pages, so that is where the script goes. Nothing in Hygraph Studio can add code to it.

## Exclude live preview

Live preview shows your site in an iframe beside the entry and refreshes it each time the editor saves. One editing session can therefore look like dozens of page views.

Hygraph's guide for React, Vue, Nuxt and plain JavaScript sites uses `?preview=true` in the address. Check for it before you load the tag, and check for the iframe as well, since editors can click to other pages inside it:

```html
<script>
  (function () {
    var isPreview = new URLSearchParams(location.search).get('preview') === 'true';
    var isFramed = window.self !== window.top;
    if (isPreview || isFramed) return;
    var tag = document.createElement('script');
    tag.async = true;
    tag.src = 'https://example.com/tag.js';
    document.head.appendChild(tag);
  })();
</script>
```

The frame test also skips real visitors if another site embeds yours. Remove it if you allow that.

Other frameworks need a different check:

| Front end | How preview is marked | Leave the tag out when |
|---|---|---|
| Next.js, Remix | A preview route sets a cookie or session | That session is active |
| Astro | A separate preview address | The address is the preview one |

## Two tokens, two jobs

Create one Permanent Auth Token with **Draft** as its default stage and one with **Published**. If the live site uses the draft token by mistake, visitors see unpublished entries and your reports fill with pages that should not exist.

**`?preview=true` has no protection.** Anyone who adds it to an address sees drafts. Add a secret if unpublished content is sensitive.

## Security headers

A site that refuses to be framed shows a blank preview. Allow your Studio address in `frame-ancestors`. The default is `https://app.hygraph.com`, and some projects use a regional or custom one. If you have a `script-src` policy, the tag's domain goes there.

Preview requests count toward the project's API rate limits, as normal visits do.

## Tag IDs as content

Keep IDs in your front end's environment variables. If staff must edit them, use a model with one entry and a plain text field, and give the public token read access to it. Never store and print whole scripts.

## Check it is live

Test the published page in a private window, then open the entry's live preview and confirm the tag is absent from the Network tab.
