---
title: Add scripts and tags
summary: Storyblok renders no pages, so scripts go in your front end; keep them out of the Visual Editor preview.
status: proven
checked: 2026-12-22
sources:
  - url: https://www.storyblok.com/docs/concepts/technical-requirements
    quotes:
      - "It doesn’t render or host your website."
  - url: https://www.storyblok.com/docs/concepts/visual-editor
    quotes:
      - "The Visual Editor loads your webpage in an iframe."
      - "Once activated, the bridge reloads the page each time the editor records a save or publish event."
      - "_storyblok: the numeric story ID"
      - "It also appends several parameters to the URL"
      - "A preview access token grants read access to draft content, so the frontend must confirm that the request originated from Storyblok before serving the draft."
      - "The _storyblok_tk parameters described in the Preview slug section above handle the check."
      - "Run the validation on the server and keep the preview access token out of client-side bundles."
      - "The preview environment can be a dedicated deployment that builds from the same codebase as the production deployment, and loads preview functionality based on variables."
      - "Content-Security-Policy: frame-ancestors https://app.storyblok.com"
      - "Storyblok hosts the script on a dedicated CDN"
      - "https://app.storyblok.com/f/storyblok-v2-latest.js"
      - "A request is valid when the hash matches _storyblok_tk[token] and the timestamp is less than one hour (3600 seconds) old"
      - "The website’s CSP might block clients from loading pages inside an <iframe>."
  - url: https://www.storyblok.com/docs/libraries/js/preview-bridge
    quotes:
      - "Returns true if the user previews the webpage within the Visual Editor and false if not. This method only returns a reliable value in the callback function of pingEditor()."
  - url: https://www.storyblok.com/docs/manuals/organizations
    quotes:
      - "Organizations can also configure a custom domain for the Visual Editor"
  - url: https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Content-Security-Policy/script-src
    quotes:
      - "directive specifies valid sources for JavaScript"
      - "a nonce-source or a hash-source that matches the inline block can be specified"
  - url: https://www.storyblok.com/docs/api/content-delivery/v2/stories/the-story-object
    quotes:
      - "The content version to retrieve: draft or published. Default is published."
order: 1
---

Storyblok delivers content through an API. It does not render your pages,[^1] so there is nowhere in it to paste site-wide code. Put third-party scripts in the document shell of the front end that renders the content, such as the root layout in Next.js or the app head in Nuxt:

```html
<script async src="https://example.com/tag.js"></script>
```

Whether a click reloads the page is also decided by that framework, not by Storyblok.

## Keep scripts out of the Visual Editor

The Visual Editor loads your real pages in an iframe, and the preview bridge reloads them each time an editor saves or publishes.[^2] Your tags count each of those as a visit. Storyblok adds a `_storyblok` parameter to the address,[^2] so check for it before loading anything:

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

The check fails if a redirect drops query parameters, or if an editor follows a link inside the preview and your link does not carry the parameter along. The bridge has its own test, `isInEditor()`, but it is reliable only inside the callback of `pingEditor()`,[^3] so tags would have to wait for the bridge to load.

A separate preview deployment is cleaner. It builds from the same code and differs only in its variables,[^2] so give it no tag ID and nothing fires.

Anyone can type `_storyblok` into an address. Use it to skip tags, not to grant access to drafts. For that, validate `_storyblok_tk[token]` and its timestamp on the server.[^2]

## Content Security Policy

If your site sends a policy, it needs two unrelated entries: your script's host in `script-src`,[^5] and the editor in `frame-ancestors`, or the preview can be blocked:[^2]

```
Content-Security-Policy: script-src 'self' https://example.com; frame-ancestors 'self' https://app.storyblok.com
```

The inline check above also needs a nonce or hash under that policy.[^5] If your organization runs the Visual Editor on its own domain,[^4] list that domain in `frame-ancestors` too. A preview that loads the bridge from its public address, `https://app.storyblok.com/f/storyblok-v2-latest.js`,[^2] also needs `https://app.storyblok.com` in `script-src`.

## Storing tag IDs as content

A settings story with an ID field lets marketers change a tag without a deploy. Anyone who can publish that story then changes what runs on the site, so store an ID and build the script tag in code; never store raw script. A [custom role](doc:storyblok/admin/roles#protect-a-field-that-holds-a-tag-id) can restrict who edits the field, on plans that have custom roles.

Production should request `version: "published"`, which is the default.[^6] With `draft`, an unfinished edit goes live.

## Check that it works

Open the production address outside Storyblok and look for `tag.js` in the Network panel. Then open the same page in the Visual Editor and confirm it is absent.
