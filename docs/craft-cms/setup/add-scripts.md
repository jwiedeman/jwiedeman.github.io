---
title: Add scripts and tags
summary: Put the script in the base Twig layout, load it only in production and skip previews.
status: reviewed
checked: 2026-12-16
sources:
  - https://craftcms.com/docs/5.x/reference/twig/tags.html
  - https://craftcms.com/docs/5.x/reference/twig/functions.html
  - https://craftcms.com/docs/5.x/configure.html
  - https://github.com/craftcms/cms/blob/5.x/src/web/Request.php
order: 1
---

Scripts go in the Twig templates. The control panel does not edit those, so you need access to the project's files. Find the layout that the other templates extend, often `templates/_layout.twig`:

```twig
<head>
  <title>{{ siteName }}</title>
  {% if getenv('CRAFT_ENVIRONMENT') == 'production' and not craft.app.request.isPreview %}
    <script async src="https://example.com/tag.js"></script>
  {% endif %}
</head>
```

The environment check keeps development and staging out of your data. `CRAFT_ENVIRONMENT` is usually set in the `.env` file. Use the name your project uses, which may be `live` or `prod`. The preview check skips the pages Craft loads while an author is editing.

## One template or section

A child template can add to the page without touching the layout:

```twig
{% html at head %}
  <script async src="https://example.com/tag.js"></script>
{% endhtml %}
```

The position can be `at head`, `at beginBody` or `at endBody`. The last is the default. `{% js %}` does the same for plain JavaScript, without the `<script>` tags.

In a layout that already knows the page, you can test the section instead:

```twig
{% if entry is defined and entry.section.handle == 'news' %}
```

## Account IDs

Keep IDs in `.env` and print them with `{{ getenv('EXAMPLE_TAG_ID') }}`. Anything printed this way is public, so never do it with a secret key. If editors should change an ID, use a field in a global set, and store the ID only.

## Caching

- The `{% cache %}` tag also saves scripts registered inside it with `{% js %}`, `{% script %}` or `{% css %}`. Do not print visitor data inside a cached block.
- Full-page caching, from a plugin or a CDN, freezes the whole page. Purge it after changing the layout, and load anything personal in the browser.

A normal Craft site loads a full page on every click. A headless one needs the script in its own front end. If your server or a plugin sends a Content Security Policy, allow the tag's host there.

## Check that it works

View the source of the live site for `tag.js`. Then open an entry's preview and confirm that it is missing.
