---
title: Add scripts and tags
summary: Use Code Injection for the whole site or one post, or edit default.hbs when the script needs data from the page.
status: proven
checked: 2026-12-22
sources:
  - url: https://ghost.org/help/code-injection-styles/
    quotes:
      - "go to Settings → Advanced → Code Injection area of Ghost admin"
      - "Code added within the Site Header will be output within the <head> </head> of your site, and the code added to the Site Footer will be placed before the closing </body> tag."
      - "will appear on every single page of your site"
      - "You can also use code injection on individual posts and pages from within the Editor, in the Post Settings menu."
  - url: https://docs.ghost.org/themes/helpers/utility/ghost_head_foot
    quotes:
      - "Anything added in the Code Injection section globally, or at a page-level"
      - "belongs just before the </head> tag in default.hbs"
  - url: https://ghost.org/pricing/
    quotes:
      - "Our Starter plan comes with a built-in default theme"
      - "On higher plans, you can install and configure any custom theme you prefer"
  - url: https://docs.ghost.org/themes/helpers/utility/json
    quotes:
      - "safely serializes a value to JSON for inline output in your theme"
      - "Escapes unsafe characters such as <, > and & for inline script safety"
  - url: https://docs.ghost.org/themes/members
    quotes:
      - "A unique identifier for a member for use with analytics tracking such as Google Tag Manager"
  - url: https://github.com/TryGhost/Ghost/blob/v6.85.1/ghost/core/frontend/helpers/ghost_head.js
    quotes:
      - "head.push(globalCodeinjection);"
      - "head.push(postCodeInjection);"
      - "head.push(tagCodeInjection);"
      - "dataRoot && dataRoot.tag ? dataRoot.tag.codeinjection_head : null"
      - "settingsCache.get('codeinjection_head')"
  - url: https://github.com/TryGhost/Ghost/blob/v6.85.1/ghost/core/frontend/services/theme-engine/middleware/update-local-template-options.js
    quotes:
      - "paid: req.member.status !== 'free'"
  - url: https://ghost.org/help/cookie-notice/
    quotes:
      - "Ghost doesn't set any non-essential cookies by default"
      - "you'll need to consider adding a cookie banner"
  - url: https://ghost.org/help/can-i-run-a-headless-site-with-ghost-pro/
    quotes:
      - "Ghost(Pro) can be used as a Headless CMS with other third-party front-end frameworks"
  - url: https://ghost.org/help/post-settings/
    quotes:
      - "Custom code can be added to the header or footer of the post."
  - url: https://github.com/TryGhost/Ghost/blob/v6.23.0/ghost/core/core/frontend/helpers/json.js
    quotes:
      - "module.exports = function json(value, options) {"
order: 1
---

Go to **[[fact:ghost#site_code_path]]** in Ghost Admin. Code in **Site Header** is printed inside `<head>`, and code in **Site Footer** just before `</body>`, on every page:[^1]

```html
<script async src="https://example.com/tag.js"></script>
```

Save, then reload the site. The code is stored as a site setting, apart from the theme,[^6] so it survives a theme change. That is the main reason to prefer it over editing the theme.

## One post, page or tag

Open the post in the editor, then its settings, and choose **Code injection**. Each post or page has its own header and footer code.[^10] Tags have their own as well, printed on the tag's page and not on the posts that carry the tag. The site code always comes first,[^6] so code on a post or tag can use what it has already set up.

## In the theme

Ghost prints injected code exactly as you typed it.[^6] Handlebars expressions such as `{{slug}}` do nothing there. When a script needs data from the page, put it in the theme's `default.hbs`, above `{{ghost_head}}`, so it runs before your injected tags:

```handlebars
{{#is "post"}}
<script>
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({{json event="post_data" slug=post.slug title=post.title}});
</script>
{{/is}}
```

Use the `json` helper rather than putting `{{title}}` between quote marks. It escapes characters that would otherwise break the script.[^4] The helper is in Ghost 6.23 and later,[^11] so update an older site first. We have not run this sample on a live site.

`@member.uuid` identifies a signed-in member and is meant for analytics.[^5] `@member.paid` is true for every member whose status is not free,[^7] so do not treat it as proof of a payment.

On Ghost(Pro) you can upload an edited theme on [[fact:ghost#custom_theme_plans]]. Starter is limited to the built-in theme.[^3]

## Consent

Ghost sets no non-essential cookies itself, so it does not include a cookie banner. Once you add analytics or advertising tags, a banner is your job.[^8] Load the consent tool first in Site Header, above the tags it controls.

## Check that it works

View the source of the live page and search for `tag.js`. If it is missing, the usual cause is a theme template without `{{ghost_head}}` or `{{ghost_foot}}`, which print the injected code.[^2] If it is there but nothing arrives, see [Events not firing](doc:ghost/troubleshoot/events-not-firing).

A site that uses Ghost only as a source of content for another front end[^9] prints no injected code. Put the script in that front end.
