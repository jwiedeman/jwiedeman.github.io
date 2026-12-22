---
title: Add scripts and tags
summary: Add site-wide scripts to the page layout Twig template. Each site in the installation can have its own, and cached pages are shared between visitors.
status: proven
checked: 2026-12-22
sources:
  - url: https://doc.ibexa.co/en/6.0/templating/design_engine/design_engine/
    quotes:
      - 'means that this template is searched at locations like'
      - "At application level, theme's templates are placed in a directory under templates/themes"
      - 'finally the default standard'
  - url: https://doc.ibexa.co/en/6.0/templating/templates/template_configuration/
    quotes:
      - 'page_layout defines the general layout of the whole site.'
  - url: https://doc.ibexa.co/en/6.0/administration/configuration/dynamic_configuration/
    quotes:
      - 'your dynamic settings must have the following name format'
      - '# Defining a default value, for other SiteAccesses'
  - url: https://doc.ibexa.co/en/6.0/templating/templates/templates/
    quotes:
      - 'ibexa.configResolver'
      - 'you can use variables related to the current content item'
      - '@=content.contentType.identifier'
  - url: https://doc.ibexa.co/en/6.0/templating/components/
    quotes:
      - 'You can use an unique group name when creating a Twig Component to create your own group.'
      - 'storefront-before-head:'
      - 'They are combined into groups that are rendered in designated templates.'
  - url: https://doc.ibexa.co/en/6.0/templating/layout/customize_storefront_layout/
    quotes:
      - 'The available groups for the storefront are'
      - 'storefront-after-add-to-cart'
      - 'main layout of the storefront'
      - 'main layout for the login and registration pages'
  - url: https://doc.ibexa.co/projects/userguide/en/6.0/content_management/block_reference/
    quotes:
      - 'Enter the HTML code for the content you want to display.'
      - 'Enables you to use custom HTML to add customized text, links, images, and more to your page.'
  - url: https://doc.ibexa.co/en/6.0/infrastructure_and_maintenance/cache/http_cache/context_aware_cache/
    quotes:
      - 'there are variations of cache shared only among users that have the exact same permissions'
      - 'Ajax/JS lookup to "uncached" custom Symfony controllers'
  - url: https://doc.ibexa.co/en/6.0/templating/twig_function_reference/recommendations_twig_functions/
    quotes:
      - 'If hasConsented is set to false, tracking should be enabled by dispatching a custom JavaScript event after consent is granted'
      - "If it's set dynamically, avoid enabling the HTTP cache for users without consent."
  - url: https://doc.ibexa.co/en/6.0/infrastructure_and_maintenance/devops/
    quotes:
      - 'execute the cache:clear command on every web server'
  - url: https://doc.ibexa.co/en/6.0/infrastructure_and_maintenance/cache/http_cache/content_aware_cache/
    quotes:
      - 'bin/console fos:httpcache:invalidate:tag ez-all'
      - 'Usually this triggers an expiry (soft purge)'
  - url: https://doc.ibexa.co/en/saas/ibexa_products/cohesivo_saas_guide/
    quotes:
      - 'deliver it through the REST and MCP APIs'
  - url: https://doc.ibexa.co/en/6.0/templating/twig_function_reference/component_twig_functions/
    quotes:
      - 'function renders the specified Twig Component group'
  - url: https://doc.ibexa.co/projects/userguide/en/5.0/content_management/block_reference/
    quotes:
      - 'Enter the HTML code for the content you want to display.'
order: 1
---

Site-wide scripts go in the project's page layout, a Twig template. That is a job for a developer and needs a deployment.

## Every page

The layout is the file named by the `page_layout` setting,[^2] normally `pagelayout.html.twig` in a theme folder such as `templates/themes/standard/`.[^1] Put the script in its head:

```html+twig
<head>
    <script async src="https://example.com/tag.js"></script>
</head>
<body>
    {% block content %}{% endblock %}
</body>
```

The Commerce storefront has a layout of its own, `storefront/layout.html.twig`.[^6] If you use it, add the script there too. Its login and registration pages have a separate layout, `storefront/security/layout.html.twig`,[^6] so check those as well.

Then clear two caches: the system cache on every web server with `php bin/console cache:clear --env=prod`,[^10] and the HTTP cache with `php bin/console fos:httpcache:invalidate:tag ez-all`.[^11] Without the second, visitors keep getting the old pages until they expire. It marks every page of the site as out of date,[^11] and each has to be built again, so avoid peak hours.

## Different scripts per site

One installation can serve several sites through SiteAccesses. Do not hard-code an ID in a shared layout. Define it as `<namespace>.<SiteAccess>.<name>`, with `default` for all the others:[^3]

```yaml
# config/services.yaml
parameters:
    app.default.tag_id: ''
    app.site_en.tag_id: 'SITE-EN'
    app.site_de.tag_id: 'SITE-DE'
```

Read it in the layout through the config resolver:[^4]

```html+twig
{% set tag_id = ibexa.configResolver.getParameter('tag_id', 'app') %}
{% if tag_id %}
    <script async src="https://example.com/tag.js" data-site="{{ tag_id }}"></script>
{% endif %}
```

The middle part must match your SiteAccess names. We have not run the samples on this page against a live installation.

## Page details for a data layer

Templates that show a content item can use `content` and `location`.[^4] Not every page has them, so test first:

```html+twig
{% if content is defined and location is defined %}
<script>
window.dataLayer = window.dataLayer || [];
window.dataLayer.push({{ {
    content_type: content.contentType.identifier,
    content_name: ibexa_content_name(content),
    location_id: location.id,
    siteaccess: ibexa.siteaccess.name
}|json_encode(constant('JSON_HEX_TAG'))|raw }});
</script>
{% endif %}
```

Send the location as well as the name, because one item can sit in [several places](doc:ibexa-dxp#the-parts-to-know).

## Nothing personal in the template

Cached pages are shared by everyone with the same permissions,[^8] so all anonymous visitors get the same HTML. Never print a user ID, a consent choice or a cart into a script. Fetch such values from the browser through a route that is not cached, which is one of the methods Ibexa itself suggests.[^8]

## Twig Components are not a shortcut

Twig Components add a script to a named group from a YAML file, without touching the template. A group only shows where a template renders it.[^5] The storefront's listed groups sit around the cart, the add-to-cart button and the cart summary, with none in the head.[^6]

Ibexa's own example puts a Google Tag Manager script in a group called `storefront-before-head`,[^5] which is not on that list. You may invent group names,[^5] but then the layout has to print them:[^13]

```html+twig
{{ ibexa_twig_component_group('storefront-before-head') }}
```

Groups that begin with `admin-ui-` belong to the back office. Visitor tracking does not.

## One page, by an editor

Page Builder has a **Custom code** block that takes HTML[^7] (**Code** in version 5[^14]). The documentation speaks of text, links and images and does not say whether script tags survive, so test it. It covers only the page it sits on.

## Headless sites and SaaS

If another application draws the site, these templates are not used. Add the script there. On Cohesivo SaaS that is always the case, since it only delivers content through APIs.[^12]

## Raptor's own tracking

`ibexa_tracking_script()` loads tracking for the recommendation service Raptor. It does not replace a web analytics tag. By default it waits: your consent banner must send the browser event `enableTracking`. Setting `hasConsented` for each visitor on the server conflicts with the shared cache, and Ibexa advises against caching pages for visitors without consent if you do.[^9]

## Check that it works

View the source in a private window on each site and language, and search for the script's domain. If it is missing somewhere, see [common problems](doc:ibexa-dxp/troubleshoot/common-problems#a-script-is-missing-on-one-site).
