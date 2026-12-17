---
title: Add scripts and tags
summary: Add site-wide scripts to the page layout Twig template. Each site in the installation can have its own, and cached pages are shared between visitors.
status: reviewed
checked: 2026-12-16
sources:
  - https://doc.ibexa.co/en/5.0/recommendations/raptor_integration/tracking_functions/
  - https://doc.ibexa.co/en/5.0/templating/components/
  - https://doc.ibexa.co/en/5.0/templating/layout/customize_storefront_layout/
  - https://doc.ibexa.co/en/5.0/infrastructure_and_maintenance/cache/http_cache/context_aware_cache/
order: 1
---

There is no field for tracking code in the back office. Scripts go in the project's Twig templates, so this is a job for a developer and needs a deployment.

## Every page

Edit the page layout, normally `pagelayout.html.twig` in your theme folder, such as `templates/themes/standard/pagelayout.html.twig`:

```html+twig
<head>
    <script async src="https://example.com/tag.js"></script>
</head>
<body>
    {% block content %}{% endblock %}
</body>
```

Clear the Symfony cache in production (`php bin/console cache:clear`) and purge the HTTP cache, or visitors keep getting the old page.

## Different scripts per site

One installation can serve several sites through SiteAccesses. Do not hard-code an ID in a shared layout. Define it per SiteAccess and read it in the template:

```yaml
# config/packages/app.yaml
parameters:
    app.default.tag_id: ''
    app.site_en.tag_id: 'SITE-EN'
    app.site_de.tag_id: 'SITE-DE'
```

```html+twig
{% set tag_id = ibexa.configResolver.getParameter('tag_id', 'app') %}
{% if tag_id %}
    <script async src="https://example.com/tag.js" data-site="{{ tag_id }}"></script>
{% endif %}
```

The names in the middle must match your SiteAccess names.

## Without editing the template

**Twig Components** add a piece of HTML to a named group in an existing template. They exist for the back office and for the Commerce storefront. The storefront groups are around the cart, the add-to-cart button and the order summary. There is none for `<head>`, so site-wide scripts still belong in the layout.

Components in an `admin-ui-` group run in the **back office**. Do not put visitor tracking there.

## Caching

Public pages are normally served by Varnish, Fastly or Symfony's own proxy. The cache is shared by all users with the same permissions, so all anonymous visitors get the same HTML. Do not print personal values into a script. Load them in the browser after the page opens.

A Content-Security-Policy exists only if your project or host adds one. If so, allow the script's domain.

## Headless projects

If another application renders the site through the REST or GraphQL API, these templates are not used. Add the script there.

## Built-in tracking

The platform has functions for its own partner product, Raptor (`ibexa_tracking_script()`). They serve recommendations and customer data and do not replace a web analytics tag. If both are present, each needs its own consent handling. The Raptor script loads only after consent is passed to it.

## Check that it works

View the source in a private window on each site and language, and search for the script's domain.
