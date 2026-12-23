---
title: Add scripts and tags
summary: Hygraph renders no pages, so tags go in your front end; its live preview reloads your site on every save, so exclude preview traffic.
status: proven
checked: 2026-12-22
sources:
  - url: https://hygraph.com/faq
    quotes:
      - "best practices are to add your Tracking IDs in the front-end of your application or website"
      - "We provide the API for the content but not a full-stack solution to manage your frontend deployments."
  - url: https://hygraph.com/docs/developer-guides/visual-editing/live-preview
    quotes:
      - "Live preview loads your frontend in a side-by-side iframe inside Studio."
      - "The preview refreshes when the editor saves the content entry."
      - "Requests made by the preview count against your project's rate limits."
      - "The frontend reads ?preview=true and switches the GraphQL stage for that request."
      - "Studio hits a preview route that validates a secret, sets a cookie or session, and redirects to the content page."
      - "A separate host or environment always serves DRAFT."
      - "Create a Permanent Auth Token with DRAFT as the default stage for preview, and a second token with PUBLISHED as the default stage for production."
      - "Anyone who discovers that URL pattern can view unpublished draft content."
      - "add frame-ancestors 'self' https://*.hygraph.com to the header value"
      - "If X-Frame-Options is set, remove it from your application."
  - url: https://hygraph.com/docs/developer-guides/visual-editing/click-to-edit
    quotes:
      - "When your preview loads in a separate browser tab outside Studio."
      - "Set this if your Studio runs on a regional or custom domain."
  - url: https://hygraph.com/docs/developer-guides/visual-editing/live-preview-frontend
    quotes:
      - "Next.js uses the draftMode API from next/headers to toggle between DRAFT and PUBLISHED content."
order: 1
---

Hygraph supplies content through an API, and your own site turns it into pages. Its FAQ says to put tracking IDs in the front end.[^1] Nothing you set in Hygraph Studio adds code to your pages.

## Exclude live preview

Live preview shows your site in an iframe beside the entry and refreshes it each time the editor saves.[^2] One editing session can therefore look like dozens of page views.

Hygraph's guide for React, Vue, Nuxt and plain JavaScript sites uses `?preview=true` in the address.[^2] Check for it before you load the tag. Check for the iframe as well, since editors can click to other pages inside it:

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

The frame test alone is not enough either, because editors can open the preview in its own tab.[^3]

Other front ends need a different check:[^2]

| Front end | How preview is marked | Leave the tag out when |
|---|---|---|
| Next.js | A preview route turns on draft mode[^4] | `draftMode()` is enabled |
| Remix | A preview route sets a session | That session is active |
| Astro | A separate host that always serves drafts | The address is the preview one |

## Two tokens, two jobs

Hygraph's setup uses two Permanent Auth Tokens: one with **Draft** as its default stage for preview, and one with **Published** for the live site.[^2] If the live site uses the draft token by mistake, visitors see unpublished entries and your reports fill with pages that should not exist.

**`?preview=true` has no protection.** Anyone who works out the address can read drafts.[^2] Add a secret if unpublished content is sensitive.

## Security headers

A site that refuses to be framed shows a blank preview. Remove `X-Frame-Options` and allow Hygraph instead:[^2]

```
Content-Security-Policy: frame-ancestors 'self' https://*.hygraph.com
```

If your Studio runs on a custom domain,[^3] add that too. If you have a `script-src` policy, the tag's domain goes there.

Preview requests count toward the project's [rate limits](doc:hygraph/troubleshoot/common-problems#errors-429-402-and-413).[^2]

## Tag IDs as content

Keep IDs in your front end's environment variables. If staff must edit them, use a model with one entry and a plain text field. Never store and print whole scripts, because anyone who can edit that entry could then run code on your site.

## Check it is live

Test the published page in a private window, then open the entry's live preview and confirm the tag is absent from the Network tab.
