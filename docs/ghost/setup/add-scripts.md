---
title: Add scripts and tags
summary: Use Code Injection for the whole site or one post, or edit default.hbs; signups happen in Portal, which needs separate handling.
status: reviewed
checked: 2026-12-16
sources:
  - https://ghost.org/help/code-injection-styles/
  - https://docs.ghost.org/themes/helpers/utility/ghost_head_foot
  - https://docs.ghost.org/themes/members
  - https://ghost.org/pricing/
order: 1
---

Go to **Settings → Advanced → Code Injection** in Ghost Admin. Code in **Site Header** is printed inside `<head>`, and code in **Site Footer** just before `</body>`, on every page:

```html
<script async src="https://example.com/tag.js"></script>
```

Save, then reload the site. Code injection survives a theme change, which is the main reason to prefer it over editing the theme.

## One post or page

Open the post in the editor, open Post settings, and choose Code injection. Each post or page has its own header and footer fields.

## In the theme

Put the script in `default.hbs` when it needs data from the page. Handlebars expressions such as `{{slug}}` belong in theme files, not in the code injection fields.

```handlebars
{{#is "post"}}
<script>window.pageInfo = { type: 'post', slug: '{{post.slug}}' };</script>
{{/is}}
```

On Ghost(Pro), the Starter plan is limited to the built-in theme. Higher plans accept custom themes.

Both injection fields are delivered by the theme, through `{{ghost_head}}` and `{{ghost_foot}}`. If injected code is missing from some pages, the template for those pages does not include the helpers.

## Navigation and signups

A normal Ghost theme loads a new document for every page, so page tags need no extra work. A headless front end that reads Ghost through its API does not use code injection at all; the script belongs in that front end.

Portal, the signup and account window, opens over the current page through links or the `data-portal` attribute. The page does not reload, so a tag that counts page loads sees nothing. A signup form built into the theme with `data-members-form` is easier to follow: the form gets a different class while it is loading, when it succeeds and when it fails, and a script can watch for the success state.

## Check that it works

View the source of the live page and search for `tag.js`. If it is there but does not run, look for a Content-Security-Policy error in the console. On a self-hosted install, such a policy usually comes from the proxy in front of Ghost.
