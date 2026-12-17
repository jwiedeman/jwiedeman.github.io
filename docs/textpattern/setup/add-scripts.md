---
title: Add scripts and tags
summary: Save the script as a misc form and call it from every page template in the theme.
status: reviewed
checked: 2026-12-16
sources:
  - https://docs.textpattern.com/tags/output_form
  - https://docs.textpattern.com/administration/
  - https://docs.textpattern.com/administration/forms-panel
  - https://docs.textpattern.com/administration/sections-panel
  - https://docs.textpattern.com/tags/if_status
  - https://github.com/textpattern/textpattern/tree/HEAD/textpattern/setup/themes/five-point-zero/pages
order: 1
---

Textpattern keeps reusable pieces of template in **forms**. Put the script in one.

1. Go to **Presentation > Forms**, create a form named `head_tags` with the type **misc**, and paste:

```html
<script async src="https://example.com/tag.js"></script>
```

2. Go to **Presentation > Pages**. Open each page template and add this before `</head>`:

```html
<txp:output_form form="head_tags" />
```

3. Save both.

The supplied theme has three page templates: `default`, `archive` and `error_default`. Each writes its own `<head>`, so each needs the tag. Pages and forms belong to a theme. If you switch themes, add them again.

## One section or page type

Put a condition around the call:

```html
<txp:if_section name="shop">
  <txp:output_form form="head_tags" />
</txp:if_section>
```

`<txp:if_individual_article>` limits it to article pages. `<txp:if_status status="404">` limits it to missing pages, which is useful for finding broken links.

## Printing values into a script

Textpattern tags work inside JavaScript. Add `escape="json"` so a quote mark in a title cannot break the script:

```html
<script>
  window.pageInfo = { "site": "<txp:site_name escape="json" />" };
</script>
```

## Caching and security headers

If a plugin or your host caches pages, clear that cache after a change. Textpattern's own Content Security Policy covers the admin area. If a script is blocked on the public site, look at the server's configuration.

Every click loads a full page, so the script runs each time.

## Check that it works

View the source of the home page, an article and a missing address, and look for `tag.js` in each.
