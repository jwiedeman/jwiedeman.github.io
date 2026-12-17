---
title: Add scripts and tags
summary: Grav has no script field; add the tag to an inherited theme with the Asset Manager, or install a plugin made for the tool.
status: reviewed
checked: 2026-12-16
sources:
  - https://learn.getgrav.org/2/themes/asset-manager
  - https://learn.getgrav.org/2/themes/customization
  - https://learn.getgrav.org/2/advanced/performance-and-caching
  - https://github.com/getgrav/grav-theme-quark2/blob/HEAD/templates/partials/base.html.twig
  - https://getgrav.org/downloads/plugins
order: 1
---

Check the [plugin directory](https://getgrav.org/downloads/plugins) first. Common tools have a plugin, and a plugin survives a change of theme. Otherwise add the script to your theme's base template.

## Every page

Do not edit the theme you downloaded, because an update overwrites it. Make an inherited theme, then copy `templates/partials/base.html.twig` from the parent into the same path in yours. Find the `javascripts` block and add the second line:

```twig
{% block javascripts %}
    {% do assets.addJs('theme://js/site.js', {group: 'bottom'}) %}
    {% do assets.addJs('https://example.com/tag.js', {group: 'head', position: 'after', loading: 'async'}) %}
{% endblock %}
```

Keep whatever lines the parent theme already has there. Use `group: 'bottom'` to print before `</body>`.

**Set `position: 'after'`.** By default an asset joins the pipeline, which can merge and minify scripts. If the JavaScript pipeline is on, Grav also pulls in external files. That freezes the vendor's script at the version Grav downloaded, and `loading: 'async'` is ignored.

For inline code, use `addInlineJs`, which already sits outside the pipeline:

```twig
{% do assets.addInlineJs("window.exampleConfig = { site: 'main' };", {group: 'head'}) %}
```

## Some pages only

Test the page in the same block:

```twig
{% if page.route == '/thank-you' or page.header.load_example_tag %}
    {% do assets.addJs('https://example.com/tag.js', {position: 'after', loading: 'async'}) %}
{% endif %}
```

The second condition reads a setting from the page's own header. An editor can then add `load_example_tag: true` to any page.

## Who can do this

Template changes need file access. Plugin settings need an admin account allowed to manage plugins.

## Things that catch people out

- **Copy the whole base template** into the inherited theme. A file that extends the file of the same name refers to itself and fails.
- **Caching.** Clear the cache with `bin/grav clearcache` if template changes do not show. If a CDN or full-page cache sits in front of Grav, clear that too.
- **Navigation** is a normal page load unless the theme adds its own page transitions.
- **Content-Security-Policy**, if there is one, usually comes from your web server. Allow the tag's domain there.

## Check it is live

Log out, open the site in a private window and search the page source for the script's address. If the address has changed to a file on your own site, the script went through the pipeline.
