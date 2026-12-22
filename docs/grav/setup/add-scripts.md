---
title: Add scripts and tags
summary: "Install a plugin made for the tool, or add the tag to a child theme with the Asset Manager and keep it out of the asset pipeline."
status: proven
checked: 2026-12-22
sources:
  - url: https://learn.getgrav.org/2/content/markdown
    quotes:
      - 'so they render as visible text rather than active markup'
      - 'Set it under Configuration → System → Markdown'
      - 'title, textarea, style, xmp, iframe, noembed, noframes, script, and plaintext'
  - url: https://github.com/getgrav/grav-theme-quark2/blob/1.1.33/README.md
    quotes:
      - 'an update copies the theme''s own files back over it'
      - 'creates one for you'
      - 'create a child theme that inherits from Quark 2 and holds only the files you change'
  - url: https://github.com/getgrav/grav-theme-quark2/blob/1.1.33/templates/partials/base.html.twig
    quotes:
      - "{% do assets.addJs('theme://js/theme-toggle.js', {group:'head', priority: 100}) %}"
      - "{% do assets.addJs('theme://js/site.js', {group:'bottom', priority: 100}) %}"
      - "{{ assets.js('bottom')|raw }}"
  - url: https://learn.getgrav.org/2/themes/asset-manager
    quotes:
      - 'Position - before, pipeline(default), and after.'
      - 'js_pipeline: false # The JS pipeline is the unification of multiple JS resources into one file'
      - 'js_pipeline_include_externals: true # Include external URLs in the pipeline by default'
      - 'While InlineCSS, InlineJS and Inline JS Module default to be in the after position.'
      - 'supports any loading type such as, async, defer, async defer or inline'
  - url: https://github.com/getgrav/grav/blob/2.2.48/system/src/Grav/Common/Assets/Pipeline.php
    quotes:
      - "$uid = md5($json_assets . (int)$shouldMinify . $group);"
      - 'if (file_exists($filepath)) {'
  - url: https://learn.getgrav.org/2/cookbook/twig-recipes
    quotes:
      - "{% extends '@quark/partials/base.html.twig' %}"
      - 'You can add Quark as a Twig namespace'
  - url: https://learn.getgrav.org/2/themes/core-templates
    quotes:
      - "from inside that file would include itself"
  - url: https://github.com/sbinfo67/grav-plugin-google-tag-manager/blob/main/README.md
    quotes:
      - 'the GTM script right at the top of `<head>`, and its `<noscript>`'
      - 'and Grav 2, tested up to Grav 2.2.1 with Admin2 2.1.24.'
      - 'The plugin loads GTM on every page, without waiting for the visitor''s consent.'
  - url: https://learn.getgrav.org/2/api/endpoints/configuration
    quotes:
      - 'Requires `api.config.write`'
  - url: https://learn.getgrav.org/2/cli-console/grav-cli
    quotes:
      - 'There are several aliases for compatibility (cache, cache-clear, clearcache, clear).'
  - url: https://github.com/getgrav/grav/blob/2.2.48/system/src/Grav/Common/Cache.php
    quotes:
      - "protected static $standard_remove_no_images = ["
      - "'cache://validated-', 'asset://', ];"
  - url: https://learn.getgrav.org/2/themes/customization
    quotes:
      - 'Install the DevTools plugin if it is not already done.'
      - 'Change your default theme to use your new mytheme by editing the pages: theme: option'
  - url: https://github.com/getgrav/grav/blob/2.2.48/system/config/system.yaml
    quotes:
      - 'theme: quark2 # Default theme'
order: 1
---

Look in the [plugin directory](https://getgrav.org/downloads/plugins) first. A plugin works with any theme and survives a change of theme. For Google Tag Manager, `google-tag-manager` is a community plugin that supports Grav 2 and puts both parts of the snippet in the right place. It does not wait for consent.[^8]

If there is no plugin, add the script to your theme's base template.

A script pasted into a page's text does not work in Grav 2. It shows up as text, because Grav escapes `<script>`, `<iframe>`, `<style>` and a few other tags in Markdown. The switch is under **Configuration → System → Markdown**,[^1] but it opens the whole site, so use a template instead.

## Every page

Do not edit the theme you downloaded, because an update copies its files back. Make a child theme, which holds only the files you change. With the DevTools plugin installed,[^12] `bin/plugin devtools new-theme` with the "inheritance" template creates one.[^2] Then set `pages: theme:` in `user/config/system.yaml` to its folder name,[^12] or the site keeps using the parent.

Copy `templates/partials/base.html.twig` from the parent to the same path in the child. Find the `javascripts` block and add the last line. This is the block from Quark 2,[^3] the default theme:[^13]

```twig
{% block javascripts %}
    {% do assets.addJs('theme://js/theme-toggle.js', {group:'head', priority: 100}) %}
    {% do assets.addJs('theme://js/site.js', {group:'bottom', priority: 100}) %}
    {% do assets.addJs('https://example.com/tag.js', {group: 'head', position: 'after', loading: 'async'}) %}
{% endblock %}
```

Use `group: 'bottom'` to print the tag near `</body>`.[^3]

**Set `position: 'after'`.** By default an asset joins the pipeline, which merges scripts into one file. The pipeline is off in a new site, but when someone turns it on it takes external files too.[^4] The vendor's script then becomes a copy on your server. Grav names that copy after your list of scripts and reuses it while it exists,[^5] so vendor updates do not arrive until the cache is cleared.

Inline code already sits outside the pipeline:[^4]

```twig
{% do assets.addInlineJs("window.exampleConfig = { site: 'main' };", {group: 'head'}) %}
```

These samples follow the documented syntax. We did not run them on a live site.

## Some pages only

Test the page in the same block:

```twig
{% if page.route == '/thank-you' or page.header.load_example_tag %}
    {% do assets.addJs('https://example.com/tag.js', {position: 'after', loading: 'async'}) %}
{% endif %}
```

The second condition reads a setting from the page's own frontmatter. An editor can then add `load_example_tag: true` to any page.

## Who can do this

Template changes need access to the server's files. Plugin settings can be changed in the admin by an account with `api.config.write`.[^9] See [roles and permissions](doc:grav/admin/roles).

## Things that catch people out

- **A copied base template goes stale.** Theme updates no longer reach that file, so compare it with the parent after each update. To avoid the copy, register the parent as a Twig namespace and extend it. [Grav's recipe](https://learn.getgrav.org/2/cookbook/twig-recipes) shows this for the older Quark theme.[^6]
- **A template cannot include its own name.** Without a namespace, `partials/base.html.twig` in the child finds itself, not the parent.[^7]
- **Caching.** Run `bin/grav cache`[^10] if a change does not show. It also deletes the merged script files.[^11]
- **Content-Security-Policy.** If your site sends one, [allow the tag's domain](doc:concepts/security/csp-violations).

## Check it is live

Open the site in a private window and search the page source for the script's address. If you find a file on your own site instead, the script went through the pipeline. If you find nothing, see [events not firing](doc:grav/troubleshoot/events-not-firing).
