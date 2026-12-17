---
title: Bolt CMS
summary: A small open-source PHP content management system built on Symfony and Twig, with content types defined in a configuration file.
status: imported
---

Bolt suits developers who know Symfony or Twig and want a light CMS for a custom site. Content types are written in YAML, not clicked together in the admin. The first version appeared in 2012. Bolt 6 is current and needs PHP 8.2. Bolt 3 was a different code base, and has had no security updates since the end of 2021. Moving from it to a current version is a rebuild of the templates, not an update.

The community and the choice of extensions are small. If you rely on ready-made plugins, WordPress or Drupal offers far more.

## How pages are built

- **Content types** live in `config/bolt/contenttypes.yaml`.
- **Themes** are folders in `public/theme/`. `partials/_master.twig` is the layout that other templates extend.
- A template for one item gets a `record` variable. A listing gets `records`.
- Project code and extensions go in `src/`, as in any Symfony application.

See [add scripts and tags](doc:bolt-cms/setup/add-scripts).

## Data Layer Implementation

Build the data layer before GTM loads using Bolt's Twig variables:

```twig
<script>
window.dataLayer = window.dataLayer || [];
window.dataLayer.push({
    'siteName': {{ config.get('general/sitename')|json_encode|raw }},
    'locale': '{{ config.get('general/locale') }}',
    {% if record is defined %}
    'contentType': '{{ record.contenttype.slug }}',
    'contentId': {{ record.id }},
    'pageTitle': {{ record.title|json_encode|raw }},
    'pageSlug': '{{ record.slug }}',
    'pageStatus': '{{ record.status }}',
    'pageDate': '{{ record.createdAt|date('c') }}',
    'pageModified': '{{ record.modifiedAt|date('c') }}',
    {% if record.author is defined %}
    'pageAuthor': {{ record.author.displayName|json_encode|raw }},
    {% endif %}
    {% if record.taxonomy is defined %}
    'pageTaxonomy': {{ record.taxonomy|json_encode|raw }},
    {% endif %}
    {% else %}
    'contentType': 'listing',
    {% endif %}
});
</script>
```

For content types with custom fields, access them by field name. Given a `contenttypes.yaml` definition:

```yaml
# config/bolt/contenttypes.yaml
products:
    name: Products
    singular_name: Product
    fields:
        title:
            type: text
        price:
            type: number
        sku:
            type: text
        category:
            type: select
            values: [electronics, clothing, accessories]
    taxonomy: [ tags ]
```

The data layer in a product template:

```twig
{# product.html.twig #}
{% if record.contenttype.slug == 'products' %}
<script>
window.dataLayer.push({
    'productSku': '{{ record.fieldValues.sku|default('') }}',
    'productPrice': {{ record.fieldValues.price|default(0) }},
    'productCategory': '{{ record.fieldValues.category|default('') }}'
});
</script>
{% endif %}
```

## Common Issues

**Block not rendering in child templates.** Bolt's Twig templates use strict block inheritance. If you define `{% block extrajavascript %}` in a child template without calling `{{ parent() }}`, the parent block content is replaced entirely. Always use `{{ parent() }}` to append.

**`record` is undefined on listing pages.** The `record` variable is only available on single content pages. On listing pages, use `records` (plural) to iterate. Wrap data layer pushes with `{% if record is defined %}`.

**Config values not loading.** In Bolt 5, configuration files moved from `app/config/` to `config/bolt/`. The access syntax changed from `{{ config.general.sitename }}` (Bolt 3) to `{{ config.get('general/sitename') }}` (Bolt 5).

**Twig autoescape breaks inline JavaScript.** Twig autoescapes output by default. When outputting values into JavaScript, use `|json_encode|raw` to produce valid JSON strings without HTML entity encoding.
