---
title: Ibexa DXP
summary: Ibexa DXP is a Symfony-based content and commerce platform, formerly eZ Platform. Version 6 is sold as Cohesivo.
status: imported
---

Ibexa DXP is a content management and commerce platform built on the PHP framework Symfony. Large European organizations use it for multilingual sites, customer portals and business-to-business sales.

It has had several names:

| Name | Period |
|---|---|
| eZ Publish | From 1999, by eZ Systems in Norway |
| eZ Platform | From 2015, rebuilt on Symfony |
| Ibexa DXP | From 2020, when the company became Ibexa |
| Cohesivo | From 2026, for version 6. The documentation for version 5 still says Ibexa DXP. |

QNTM Group bought Ibexa in November 2021. Since 2026 the group itself trades as Ibexa, so the name now covers other products as well, such as Raptor and Actito.

It needs Symfony developers. Choose something else for a simple website.

To add tracking code, see [Add scripts and tags](doc:ibexa-dxp/setup/add-scripts).

## How it works

The parts that matter for tracking:

- **Twig templates** handle all frontend rendering with full access to the content object and location tree
- **Symfony bundles** package reusable functionality including analytics services
- **SiteAccess** configuration defines per-site or per-channel settings (language, design, analytics property IDs)
- **Content types** and **field definitions** expose structured data for data layers
- **REST API** provides headless content delivery for decoupled frontends
- **Event subscribers** hook into kernel and content events for server-side tracking

The content model separates content (Content objects) from placement (Location objects), so your data layer must reference both for complete context.

## Data Layer Implementation

The Twig functions below have the names used since version 4. Older projects use the prefix `ez_`.

### Twig-Based Data Layer

Build the data layer directly in Twig using content and location objects:

```twig
{# templates/themes/my_theme/blocks/data_layer.html.twig #}

{% set location = content.contentInfo.mainLocation %}

<script>
window.dataLayer = window.dataLayer || [];
window.dataLayer.push({
  'content_id': {{ content.id }},
  'content_type': '{{ content.contentType.identifier }}',
  'content_name': '{{ ibexa_content_name(content)|e('js') }}',
  'location_id': {{ location.id }},
  'location_depth': {{ location.depth }},
  'location_path': '{{ location.pathString }}',
  'language_code': '{{ content.contentInfo.mainLanguageCode }}',
  'section_id': {{ content.contentInfo.sectionId }},
  'published_date': '{{ content.contentInfo.publishedDate|date('Y-m-d') }}',
  'modified_date': '{{ content.contentInfo.modificationDate|date('Y-m-d') }}',
  'owner_id': {{ content.contentInfo.ownerId }}
});
</script>
```

Include it in the base layout:

```twig
{% block data_layer %}
  {% include 'themes/my_theme/blocks/data_layer.html.twig' %}
{% endblock %}
```

### Content Type-Specific Data

Override the data layer block in content type templates to add type-specific fields:

```twig
{# templates/themes/my_theme/full/article.html.twig #}

{% extends 'themes/my_theme/pagelayout.html.twig' %}

{% block data_layer %}
  {{ parent() }}
  <script>
  window.dataLayer.push({
    'article_author': '{{ ibexa_field_value(content, 'author')|e('js') }}',
    'article_category': '{{ ibexa_field_value(content, 'category').text|default('')|e('js') }}',
    'article_tags': {{ ibexa_field_value(content, 'tags').tags|default([])|json_encode|raw }},
    'word_count': {{ ibexa_field_value(content, 'body').text|default('')|split(' ')|length }}
  });
  </script>
{% endblock %}
```

### Service-Based Data Layer Builder

For complex data layer logic, use a dedicated service:

```php
<?php
// src/Service/DataLayerBuilder.php

namespace App\Service;

use Ibexa\Contracts\Core\Repository\ContentService;
use Ibexa\Contracts\Core\Repository\LocationService;
use Ibexa\Contracts\Core\Repository\Values\Content\Content;

class DataLayerBuilder
{
    public function __construct(
        private ContentService $contentService,
        private LocationService $locationService
    ) {}

    public function build(Content $content): array
    {
        $location = $this->locationService->loadLocation(
            $content->contentInfo->mainLocationId
        );

        $data = [
            'content_id' => $content->id,
            'content_type' => $content->getContentType()->identifier,
            'location_depth' => $location->depth,
            'path_string' => $location->pathString,
        ];

        // Add children count for landing pages
        if ($content->getContentType()->identifier === 'landing_page') {
            $data['child_count'] = $this->locationService->getLocationChildCount($location);
        }

        return $data;
    }
}
```

## Common Issues

### SiteAccess Matching and Mixed Properties

When SiteAccess matching uses URI prefixes (`/en`, `/fr`), the wrong analytics property can load if matching rules overlap. Verify the active SiteAccess in your data layer:

```twig
<script>
window.dataLayer.push({
  'siteaccess': '{{ ibexa.siteaccess.name }}',
  'siteaccess_group': '{{ ibexa.siteaccess.groups|first }}'
});
</script>
```

### Content View Cache and User Data

Ibexa DXP aggressively caches content views via HTTP cache (Varnish/Symfony HttpCache). User-specific data layer values will be cached and served to all users.

Solutions:
- Use ESI (Edge Side Includes) for user-specific fragments:

```twig
{{ render_esi(controller('App\\Controller\\AnalyticsController::userDataLayer')) }}
```

- Use client-side JavaScript to fetch user state from an uncached API endpoint

### Field Type Value Access

Different field types require different Twig access patterns:

```twig
{# Text fields #}
{{ ibexa_field_value(content, 'title') }}

{# Rich text (returns XML) -- extract plain text #}
{{ ibexa_field_value(content, 'body').xml|striptags }}

{# Selection fields #}
{{ ibexa_field_value(content, 'category').selection|join(', ') }}

{# Relation fields (returns Content IDs) #}
{% set related = ibexa_field_value(content, 'related_articles').destinationContentIds %}

{# Date fields #}
{{ ibexa_field_value(content, 'publish_date').date|date('Y-m-d') }}
```

### REST API and Headless Tracking

For decoupled frontends consuming the REST API, the server does not control script injection. The frontend application must handle analytics:

```javascript
// Fetch content via REST API
const response = await fetch('/api/ibexa/v2/content/objects/42', {
  headers: { 'Accept': 'application/json' }
});
const content = await response.json();

// Push to data layer in the SPA
window.dataLayer.push({
  content_id: content.ContentInfo.Content._id,
  content_type: content.ContentInfo.Content.ContentType._href.split('/').pop(),
  page_title: content.ContentInfo.Content.Name
});
```

## Platform-Specific Considerations

**Content/Location Duality:** Every piece of content can exist in multiple locations (multi-placement). Your data layer should track both `content_id` (what the content is) and `location_id` (where it appears in the tree). The same article appearing in two site sections should generate different location-level data.

**Translation Tracking:** Ibexa DXP stores translations per content object. Track which translation is being viewed:

```twig
{% set current_language = app.request.locale %}
{% set available_languages = content.versionInfo.languageCodes %}
<script>
window.dataLayer.push({
  'content_language': '{{ current_language }}',
  'available_translations': {{ available_languages|json_encode|raw }}
});
</script>
```

**Symfony Profiler in Dev:** The Symfony debug toolbar in development mode can interfere with DOM-based analytics testing. Disable it for analytics QA or test in production mode (`APP_ENV=prod`).

**Page Builder / Landing Pages:** Ibexa DXP's Page Builder uses drag-and-drop blocks. Each block renders via its own Twig template. If you need per-block analytics (e.g., block visibility tracking), add `data-block-type` attributes to block wrapper elements and track via JS observers.

**URL Aliases:** Ibexa DXP generates URL aliases from content names. Renamed content creates new aliases while old ones redirect (301). Ensure your analytics tool handles these redirects correctly and does not double-count pageviews on redirect chains.

**Permission System:** Content visibility depends on user roles and section policies. If anonymous users cannot see certain content, those pages won't generate pageviews. Track permission-denied events separately via the 403 error handling in your Symfony configuration.
