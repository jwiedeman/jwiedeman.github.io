---
title: Add scripts and tags
summary: ButterCMS renders no pages, so tags go in your site's layout; skip them when the address has preview=1, which its preview window adds.
status: proven
checked: 2026-12-22
sources:
  - url: https://buttercms.com/docs/create-content/publishing-lifecycle/previewing-changes
    quotes:
      - "ButterCMS shows an iFrame preview page with a ButterCMS banner at the top and your actual page content below"
      - "to disable the iFrame preview"
  - url: https://buttercms.com/docs/create-content/publishing-lifecycle/managing-drafts
    quotes:
      - "your developer needs to configure the staging site to use"
  - url: https://buttercms.com/docs/api/concepts/pages-key-concepts
    quotes:
      - "and are redirected to your preview URL with"
      - "Your application detects the parameter and includes it in API calls"
  - url: https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Content-Security-Policy/frame-ancestors
    quotes:
      - "specifies valid parents that may embed a page"
  - url: https://developer.mozilla.org/en-US/docs/Web/API/Element/innerHTML
    quotes:
      - "While the property does prevent <script> elements from executing when they are injected"
order: 1
---

ButterCMS returns content through a REST API, and your own application prints the page. Add the script to that application's shared layout. If the app already loads your tags on every page, Butter's blog and landing pages get them too, provided they use the same layout.

Check that last point first. A blog that was added later may have its own template, without the tags.

## Skip previews

When an editor clicks **Preview**, ButterCMS opens your site with `preview=1` in the address.[^3] By default it does so in an iframe under a ButterCMS banner.[^1] Leave the tag out when the parameter is present. In an Express app with EJS templates:

```js
app.use((req, res, next) => {
  res.locals.loadTags = req.query.preview !== '1';
  next();
});
```

```html
<% if (loadTags) { %>
  <script src="https://example.com/tag.js" async></script>
<% } %>
```

The parameter is on the first page only. If an editor follows a link, it is lost. Filter your staff's traffic in the analytics tool as well.

A staging site that shows drafts has to be set up to add `preview=1` to its own API calls,[^2] so its page addresses may not contain the parameter. Give it its own tag IDs, or none.

## If previews are blank

Your site may be refusing to be shown in an iframe. The `frame-ancestors` policy lists which sites may embed a page.[^4] Either allow Butter's dashboard in it, or turn the iframe off at **[[fact:buttercms#preview_path]]**, so that previews open directly on your site.[^1]

Do not let `preview=1` work for everyone if drafts are confidential. Your application is what turns the parameter into a request for drafts,[^3] and anyone can type it, so add your own check.

## Scripts inside content

Do not paste tags into a post or page body. They would run only on that page, and the next editor may delete them. They may also not run at all: browsers do not execute a script tag that is inserted as HTML by other code,[^5] which is how a JavaScript front end usually prints a body.

If marketing needs to change a tag ID, put it in a collection with one item and a short text field. Read it on the server, check its format, and print only the ID.

## Check it is live

Open a blog post, a landing page and an ordinary page of the app in a private window. The script should be in the source of all three. Then add `?preview=1` and confirm it is gone.
