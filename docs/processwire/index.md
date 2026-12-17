---
title: ProcessWire
summary: Open-source PHP content management system built around custom fields and a template API.
status: imported
---

ProcessWire is a free, open-source CMS written in PHP by Ryan Cramer. The first open-source release, version 2.0, came out in 2010. It gives you an admin area for content you define yourself and puts no markup on the page that you did not write.

It suits a developer building a custom site for editors who need a simple admin. There is no theme market to speak of, so it is the wrong tool for someone who wants a finished design without writing PHP.

How it works:

- Everything is a **page** in one tree, including users and settings.
- A **template** lists the fields a page has, and usually has a PHP file of the same name in `/site/templates/`.
- Template files use the API through variables such as `$page`, `$pages` and `$user`.
- `_init.php` and `_main.php` are often run before and after each template file, to set up values and print the shared layout.
- **Modules** and **hooks** change or extend what the core does.

For outside code, see [Add scripts and tags](doc:processwire/setup/add-scripts).

## Data Layer Implementation

### Building Data Layer in _init.php

Construct the data layer object in `_init.php` so it's available in every template:

```php
<?php
// site/templates/_init.php

$dataLayer = [
    'page_id' => $page->id,
    'page_title' => $page->title,
    'page_template' => $page->template->name,
    'page_path' => $page->url,
    'parent_id' => $page->parent->id,
    'parent_title' => $page->parent->title,
    'created' => date('Y-m-d', $page->created),
    'modified' => date('Y-m-d', $page->modified),
    'depth' => count($page->parents),
];

// Add template-specific fields
if ($page->template->name === 'product') {
    $dataLayer['product_name'] = $page->title;
    $dataLayer['product_sku'] = $page->product_sku;
    $dataLayer['product_price'] = (float) $page->product_price;
    $dataLayer['product_category'] = $page->product_category->title ?? '';
}

if ($page->template->name === 'blog-post') {
    $dataLayer['author'] = $page->author->title ?? '';
    $dataLayer['publish_date'] = date('Y-m-d', $page->published);
    $dataLayer['word_count'] = str_word_count(strip_tags($page->body));
    $dataLayer['tags'] = $page->tags->explode('title');
}

$dataLayerScript = '<script>
window.dataLayer = window.dataLayer || [];
window.dataLayer.push(' . json_encode($dataLayer, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE) . ');
</script>';
```

### Querying Related Pages for Context

Use `wire('pages')` to pull site-wide context into the data layer:

```php
<?php
// Count siblings in same section
$siblingCount = $page->parent->children->count;

// Get breadcrumb path
$breadcrumb = $page->parents->explode('title');
$breadcrumb[] = $page->title;

$dataLayer['breadcrumb'] = implode(' > ', $breadcrumb);
$dataLayer['section_page_count'] = $siblingCount;

// Total published products (for e-commerce context)
$dataLayer['total_products'] = wire('pages')->count('template=product');
```

### User Session Data

```php
<?php
if ($user->isLoggedin()) {
    $dataLayer['user_logged_in'] = true;
    $dataLayer['user_id'] = $user->id;
    $dataLayer['user_roles'] = $user->roles->explode('name');
} else {
    $dataLayer['user_logged_in'] = false;
}
```

## Common Issues

### Output Caching Conflicts

ProcessWire's template cache and the ProCache module store rendered output. Data layer values that change per-user (login state, session data) will serve stale values from cache.

Solutions:
- Disable ProCache on pages with user-specific data layer values
- Use JavaScript-based user detection instead of server-side:

```javascript
// Client-side user detection (cache-safe)
fetch('/api/user-status/')
  .then(r => r.json())
  .then(data => {
    window.dataLayer.push({
      'user_logged_in': data.loggedIn,
      'user_id': data.userId
    });
  });
```

With a corresponding template file:

```php
<?php
// site/templates/api/user-status.php
header('Content-Type: application/json');
header('Cache-Control: no-store');
echo json_encode([
    'loggedIn' => $user->isLoggedin(),
    'userId' => $user->isLoggedin() ? $user->id : null,
]);
```

### Multi-Language Sites

ProcessWire's multi-language support changes field values per language. Ensure your data layer reflects the active language:

```php
<?php
$dataLayer['language'] = $user->language->name;
$dataLayer['page_title'] = $page->getLanguageValue($user->language, 'title');
```

### URL Segments and Pagination

Pages with URL segments enabled (`$config->urlSegments`) can serve different content at the same base URL. Track the full URL including segments:

```php
<?php
$dataLayer['page_path'] = $page->url;
$dataLayer['url_segments'] = $input->urlSegments();
$dataLayer['pagination_page'] = $input->pageNum;

// Full request path
$dataLayer['request_path'] = $input->url;
```

### Hook Execution Order

When multiple modules hook `Page::render`, execution order depends on module load order. If your analytics module conflicts with a caching or minification module, set priority:

```php
$this->addHookAfter('Page::render', $this, 'injectAnalytics', ['priority' => 200]);
```

Higher priority numbers execute later. Default is 100.

## Platform-Specific Considerations

**Field Types and Data Layer Values:** ProcessWire field types return different PHP types. Handle them correctly:
- `FieldtypePage` (page reference) returns a `Page` or `PageArray` object -- use `->title` or `->explode('title')`
- `FieldtypeRepeater` returns a `RepeaterPageArray` -- iterate with `foreach`
- `FieldtypeOptions` returns a `SelectableOptionArray` -- use `->explode('title')` or `->explode('value')`
- `FieldtypeImage` returns `Pageimages` -- not useful for data layers directly

**Repeater and RepeaterMatrix Fields:** For repeating content blocks, extract structured data:

```php
<?php
if ($page->hasField('content_blocks')) {
    $blocks = [];
    foreach ($page->content_blocks as $block) {
        $blocks[] = $block->type; // RepeaterMatrix type name
    }
    $dataLayer['content_block_types'] = $blocks;
    $dataLayer['content_block_count'] = count($blocks);
}
```

**API-Generated Pages:** ProcessWire can serve JSON API responses via template files. For headless/API templates, skip HTML analytics injection and rely on client-side tracking in the consuming application.

**$config->scripts Array:** Templates can register JavaScript files to be included in the layout:

```php
<?php
// In a template file
$config->scripts->add($config->urls->templates . 'scripts/product-tracking.js');
```

These render in `_main.php` via the `foreach($config->scripts ...)` loop, keeping template-specific tracking scripts organized.

**Admin Template Exclusion:** Always check `$page->template->name !== 'admin'` in hooks and `_init.php` to avoid injecting analytics into the ProcessWire admin interface.
