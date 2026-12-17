---
title: Add scripts and tags
summary: ButterCMS renders no pages, so tags go in your site's layout; skip them when the address has preview=1, which its preview window adds.
status: reviewed
checked: 2026-12-16
sources:
  - https://buttercms.com/docs/create-content/publishing-lifecycle/previewing-changes
  - https://buttercms.com/docs/create-content/publishing-lifecycle/managing-drafts
  - https://buttercms.com/docs/api/concepts/pages-key-concepts
order: 1
---

ButterCMS returns content through a REST API, usually into an existing Rails, Django, Laravel, .NET or JavaScript application. Add the script to that application's shared layout. If the app already loads your tags on every page, Butter's blog and landing pages get them too, provided they use the same layout.

That last point is the usual mistake: the blog was added later with its own template, and has no tags.

## Skip previews

When an editor clicks **Preview**, ButterCMS opens your site with `preview=1` in the address. By default it does so in an iframe under a ButterCMS banner. Leave the tag out when the parameter is present. In an Express app with EJS templates:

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

A staging site normally asks the API for drafts all the time. Give it its own tag IDs, or none.

## If previews are blank

Your site is refusing to be shown in an iframe. Either allow it in the `frame-ancestors` policy, or turn the iframe off at **Settings → Previews**, which makes previews open directly on your site.

Do not let `preview=1` work for everyone if drafts are confidential. Butter passes it in the open, so add your own check.

## Scripts inside content

Do not paste tags into a post or page body. They would run only on that page, frameworks such as React do not execute script tags inserted as HTML, and the next editor may delete them.

If marketing needs to change a tag ID, put it in a Collection with one item and a short text field. Read it on the server, check its format, and print only the ID.

## Check it is live

Open a blog post, a landing page and an ordinary page of the app in a private window. The script should be in the source of all three. Then add `?preview=1` and confirm it is gone.
