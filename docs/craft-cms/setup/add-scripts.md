---
title: Add scripts and tags
summary: Put the script in the base Twig layout, load it only in production and skip previews.
status: proven
checked: 2026-12-22
sources:
  - url: https://craftcms.com/docs/5.x/reference/twig/tags.html
    quotes:
      - "The {% html %} tag can be used to register arbitrary HTML code on the page."
      - "In the page’s <head>"
      - "By default, at endBody will be used."
      - "Setting the position to on load or on ready will cause Craft to load its internal copy of jQuery onto the page"
      - "If a duplicate URL or JavaScript block is registered, Craft will only output it once."
  - url: https://craftcms.com/docs/5.x/reference/twig/functions.html
    quotes:
      - "Returns the value of an environment variable"
      - "Take care to not leak sensitive environment variables into your HTML!"
  - url: https://craftcms.com/docs/5.x/configure.html
    quotes:
      - "CRAFT_ENVIRONMENT=dev"
      - "matched against the CRAFT_ENVIRONMENT environment variable"
  - url: https://github.com/craftcms/cms/blob/5.12.7/src/web/Request.php
    quotes:
      - "Returns whether this is an element preview request."
      - "This will only return true when previewing entries at the moment. For all other element types, check"
      - "If there's a token but it expired, they're looking at the live site"
  - url: https://craftcms.com/docs/5.x/development/templates.html
    quotes:
      - "Templates are files that live within your templates/ folder."
  - url: https://github.com/craftcms/cms/blob/5.12.7/src/services/TemplateCaches.php
    quotes:
      - "should be captured and included in the cache."
      - "$view->startHtmlBuffer();"
      - "$view->startScriptBuffer();"
  - url: https://github.com/craftcms/cms/blob/5.12.7/src/web/twig/Extension.php
    quotes:
      - "$options = JSON_HEX_TAG | JSON_HEX_AMP | JSON_HEX_QUOT;"
      - "in_array(Craft::$app->getResponse()->getContentType(), ['text/html', 'application/xhtml+xml'], true)"
  - url: https://craftcms.com/docs/5.x/development/twig.html
    quotes:
      - "print statements will automatically HTML-encode the content before actually outputting it (called auto-escaping)"
  - url: https://github.com/craftcms/cms/blob/5.12.7/src/web/Application.php
    quotes:
      - "if ($isCpRequest) { $headers->add('Content-Security-Policy', \"frame-ancestors 'self'\");"
order: 1
---

Scripts go in the Twig templates, which are files in the project's `templates/` folder.[^5] You need access to those files, not only to the control panel. Find the layout that the other templates extend, often `templates/_layout.twig`:

```twig
<head>
  <title>{{ siteName }}</title>
  {% if getenv('CRAFT_ENVIRONMENT') == 'production' and not craft.app.request.isPreview %}
    <script async src="https://example.com/tag.js"></script>
  {% endif %}
</head>
```

The environment check keeps development and staging out of your data. `CRAFT_ENVIRONMENT` is normally set in the `.env` file.[^3] Use the name your project uses, which may be `live` or `prod`.

`isPreview` is true when an author previews an entry, including through a shared preview link that has not expired. Craft's own code comments say that it covers entries only. If you preview categories or other element types, test `craft.app.request.isLivePreview` as well.[^4]

## One template or section

A child template can add to the page without touching the layout:

```twig
{% html at head %}
  <script async src="https://example.com/tag.js"></script>
{% endhtml %}
```

The position can be `at head`, `at beginBody` or `at endBody`, and the last is the default. `{% js %}` does the same for plain JavaScript, without the `<script>` tags. Avoid its `on load` and `on ready` positions: they add Craft's own copy of jQuery to the page.[^1]

In the layout, you can test the section instead:

```twig
{% if entry is defined and entry and (entry.section.handle ?? '') == 'news' %}
  <script async src="https://example.com/tag.js"></script>
{% endif %}
```

## Page details for a data layer

Build the object in Twig, then print it with `json_encode` and `raw`:

```twig
{% if entry is defined and entry %}
  {% set page = { content_type: entry.section.handle ?? 'nested', content_id: entry.id, title: entry.title } %}
  <script>
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({{ page|json_encode|raw }});
  </script>
{% endif %}
```

Without `raw`, Twig HTML-encodes the output[^8] and the quotation marks break the script. It is safe here because, on an HTML page, Craft's `json_encode` escapes angle brackets, ampersands and double quotes.[^7] That protection is Craft's own, so do not copy the pattern to a plain Twig project. Put this above the tag manager snippet. [The data layer](doc:concepts/tracking/data-layers) covers what to send.

## Account IDs

Keep IDs in `.env` and print them with `{{ getenv('EXAMPLE_TAG_ID') }}`. Anything printed this way is public, so never do it with a secret key.[^2] If editors should change an ID, give them a plain text field for the ID only, not a field that accepts code.

## Caching

- The `{% cache %}` tag also saves anything registered inside it with `{% js %}`, `{% script %}`, `{% css %}` or `{% html %}`, and adds it again on later requests.[^6] Do not print visitor data inside a cached block.
- Full-page caching, from a plugin or a CDN, freezes the whole page. Purge it after changing the layout, and load anything personal in the browser.

Craft sends a Content Security Policy of its own only for the control panel.[^9] If the public site has one, it comes from your server, a plugin or custom code, and the tag's host has to be allowed there.

## Check that it works

View the source of the live site for `tag.js`. Then open an entry's preview and confirm that it is missing. If it is missing from both, see [events not firing](doc:craft-cms/troubleshoot/events-not-firing).
