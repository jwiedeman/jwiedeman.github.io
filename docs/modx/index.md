---
title: MODX
summary: An open-source PHP content management system that leaves the HTML entirely to you and builds pages from templates, chunks and snippets.
status: imported
---

MODX Revolution is the current product. MODX Evolution, the older line, continued separately as a community project. MODX runs on your own hosting. It adds no markup of its own, so it suits developers who want exact control of the HTML. Site owners who expect ready-made themes will find few.

## How pages are built

- **Templates** define the page structure.
- **Chunks** are reusable pieces of HTML, called with `[[$name]]`.
- **Snippets** are PHP that returns output, called with `[[name]]`, or `[[!name]]` to skip the cache.
- **Plugins** are PHP that runs on system events.
- **Template variables** are extra fields on a page, printed with `[[*name]]`.

Scripts usually go in a chunk or a plugin. See [add scripts and tags](doc:modx/setup/add-scripts).

## Data Layer Implementation

### Using Snippets for Dynamic Data

Create a snippet called `buildDataLayer` that assembles page metadata:

```php
<?php
// Snippet: buildDataLayer

$resource = $modx->resource;

$data = [
    'page_type' => $resource->get('class_key'),
    'page_id' => $resource->get('id'),
    'page_title' => $resource->get('pagetitle'),
    'template' => $resource->get('template'),
    'parent_id' => $resource->get('parent'),
    'published' => $resource->get('publishedon'),
    'content_type' => $resource->get('content_type'),
];

// Pull Template Variable values
$tvValues = ['product_category', 'page_section', 'author_name'];
foreach ($tvValues as $tvName) {
    $tv = $modx->getObject('modTemplateVar', ['name' => $tvName]);
    if ($tv) {
        $data[$tvName] = $tv->getValue($resource->get('id'));
    }
}

// Build context from resource groups
$groups = $resource->getResourceGroupNames();
if (!empty($groups)) {
    $data['content_groups'] = $groups;
}

return '<script>
window.dataLayer = window.dataLayer || [];
window.dataLayer.push(' . json_encode($data, JSON_UNESCAPED_SLASHES) . ');
</script>';
```

Call it in your template before the GTM container:

```html
[[!buildDataLayer]]
[[$gtmContainer]]
```

### Using MODX Tags Directly

For simpler data layers, use MODX resource tags inline:

```html
<script>
window.dataLayer = window.dataLayer || [];
window.dataLayer.push({
  'page_title': '[[*pagetitle]]',
  'page_id': '[[*id]]',
  'parent_id': '[[*parent]]',
  'template_id': '[[*template]]',
  'longtitle': '[[*longtitle]]',
  'description': '[[*description]]',
  'alias': '[[*alias]]',
  'published_on': '[[*publishedon]]',
  'product_sku': '[[*productSKU]]',
  'page_section': '[[*pageSection]]'
});
</script>
```

Template variable values are accessed with `[[*tvName]]` just like built-in resource fields.

### User Context Data

Expose logged-in user data via a snippet:

```php
<?php
// Snippet: userDataLayer

if (!$modx->user->hasSessionContext($modx->context->get('key'))) {
    return '';
}

$profile = $modx->user->getOne('Profile');
$data = [
    'user_logged_in' => true,
    'user_id' => $modx->user->get('id'),
    'user_groups' => array_values($modx->user->getUserGroupNames()),
];

return '<script>window.dataLayer.push(' . json_encode($data) . ');</script>';
```

## Common Issues

### Cached vs Uncached Tags

MODX caches output by default. Analytics snippets that depend on user state or request data must use uncached syntax:

```html
<!-- Cached (wrong for user-specific data) -->
[[buildDataLayer]]

<!-- Uncached (correct) -->
[[!buildDataLayer]]
```

Chunks containing only static tracking scripts can remain cached (`[[$analyticsHead]]`). Snippets generating per-request data must be uncached (`[[!snippetName]]`).

### Plugin Execution Order

When multiple plugins bind to the same system event, execution order matters. The events most used for tracking:

- **OnWebPagePrerender** fires after template rendering but before output. Ideal for modifying final HTML.
- **OnLoadWebDocument** fires when the resource is loaded. Ideal for setting placeholders consumed by templates.
- **OnPageNotFound** fires on 404 responses. Use this for 404 tracking.

If two plugins change `$modx->resource->_output`, the second works on the result of the first. Set the order with the priority next to each event on the plugin's **System Events** tab.

### Context-Aware Tracking

MODX supports multiple contexts (e.g., `web`, `mobile`, `staging`). Ensure tracking code respects context boundaries:

```php
<?php
// In a plugin or snippet
$ctx = $modx->context->get('key');

if ($ctx === 'staging') {
    // Use debug/staging GA property
    $propertyId = 'G-STAGING';
} else {
    $propertyId = 'G-PRODUCTION';
}
```

### Friendly URLs and Virtual Pageviews

MODX friendly URLs rewrite `/index.php?id=5` to `/about/`. Verify that your analytics tool receives the friendly URL, not the query-string version. Check `[[~[[*id]]]]` output in your data layer to confirm the resolved URL.

For AJAX-loaded content or tabbed interfaces, fire virtual pageviews manually:

```javascript
// After AJAX content load
gtag('event', 'page_view', {
  page_path: '/products/detail-tab',
  page_title: 'Product Detail Tab'
});
```

## Platform-Specific Considerations

**System Events for Analytics Hooks:** The useful ones for analytics:
- `OnWebPagePrerender` -- modify final HTML output (script injection)
- `OnLoadWebDocument` -- set placeholders before template rendering
- `OnPageNotFound` -- track 404 errors
- `OnHandleRequest` -- earliest hook for request-level tracking
- `OnWebLogin` / `OnWebLogout` -- user authentication tracking

**Template Variable Performance:** Accessing TVs via `$tv->getValue()` in a snippet runs a database query per TV. For pages with many TVs, use `$modx->getCollection('modTemplateVarResource', ['contentid' => $resourceId])` to batch-fetch values.

**MIGX and Custom TVs:** If using MIGX (multi-item grid) TVs for repeating data like product variants, parse the JSON value in your data layer snippet:

```php
$migxData = json_decode($modx->resource->getTVValue('product_variants'), true);
$data['variant_count'] = is_array($migxData) ? count($migxData) : 0;
```

**Multi-Context Sites:** For MODX sites serving multiple domains or languages through contexts, ensure each context has its own analytics property or uses a single property with context-based custom dimensions.

**Static Elements vs Database Elements:** MODX can load chunks, snippets, and plugins from static files (`core/components/`). If your analytics elements are stored as static files, changes require cache clearing (`Site > Clear Cache`) to take effect.
