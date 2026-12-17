---
title: ExpressionEngine
summary: ExpressionEngine is a free, self-hosted PHP content management system with its own template language.
status: imported
---

ExpressionEngine is a content management system in PHP. It comes with no themes: you write the HTML yourself and fill it using its template tags. It was a paid product for many years and is now free and open source. Packet Tide has owned and developed it since October 2019.

It suits agencies and developers who want full control over the HTML and flexible content types. Its community is small, so check that the add-ons you need are still maintained.

To add tracking code, see [Add scripts and tags](doc:expressionengine/setup/add-scripts).

## How it works

Templates are organized in **template groups**, which normally match the first part of the URL. ExpressionEngine reads the tags in a template and replaces them with content in a fixed order.

**Template partials** (called snippets in older versions) are reusable pieces of template code. They are handled as if they were written in the template that uses them. They are stored in the database (or as files in `system/user/templates/_partials/`) and are editable in the control panel.

**System variables and global variables** provide access to site configuration and request context. `{site_url}`, `{current_url}`, `{logged_in}`, `{member_id}`, `{screen_name}`, and `{member_group}` are available in every template without any tag prefix. These are the building blocks of your data layer.

**Channel entries** are EE's content model. Each entry has a title, URL title, custom fields, categories, and status. When rendering a channel entry (via `{exp:channel:entries}`), all custom field tags are available inside the tag pair. Product pages, blog posts, and other content types are all channel entries with different field groups.

**Template caching** in EE caches the fully rendered template output. When caching is enabled on a template, the cached HTML (including inline scripts) is served to all visitors. Data layer values that include user-specific information (member ID, group) will show the first visitor's data to everyone. Use the `{if logged_in}` conditional with non-cached embeds or AJAX calls for user-specific data.

**Add-ons** (plugins, modules, extensions) can inject content into templates via custom tags, or hook into EE's extension system to modify output before it is sent to the browser. The `template_post_parse` hook is useful for injecting analytics code globally without editing every template.

## Data Layer Implementation

### Global Data Layer via Snippet

Create a snippet `_data_layer` that pushes page-level data using EE's system variables:

```html
<script>
window.dataLayer = window.dataLayer || [];
window.dataLayer.push({
    'siteId': '{site_id}',
    'siteName': '{site_name}',
    'currentUrl': '{current_url}',
    'templateGroup': '{template_group}',
    'template': '{template}',
    'isLoggedIn': {if logged_in}true{if:else}false{/if},
    {if logged_in}
    'memberId': '{member_id}',
    'memberGroup': '{member_group}',
    'screenName': '{screen_name}',
    {/if}
    'charset': '{charset}'
});
</script>
```

Include it before the GTM snippet:

```html
<head>
    {_data_layer}
    {_gtm_head}
    <!-- rest of head -->
</head>
```

### Channel Entry Data Layer

For pages that display a channel entry (blog posts, products, articles), push entry-specific data inside the `{exp:channel:entries}` tag pair:

```html
{exp:channel:entries channel="blog" limit="1" dynamic="yes"}
<script>
window.dataLayer = window.dataLayer || [];
window.dataLayer.push({
    'contentType': 'blog_post',
    'entryId': '{entry_id}',
    'entryTitle': '{title}',
    'urlTitle': '{url_title}',
    'channelName': '{channel_short_name}',
    'entryDate': '{entry_date format="%Y-%m-%d"}',
    'author': '{author}',
    'status': '{status}',
    'categories': [
        {categories backspace="1"}'{category_name}',{/categories}
    ]
});
</script>
{/exp:channel:entries}
```

### Custom Field Data in Data Layer

When channel entries have custom fields (select dropdowns, text fields, grids), include them:

```html
{exp:channel:entries channel="products" limit="1" dynamic="yes"}
<script>
window.dataLayer = window.dataLayer || [];
window.dataLayer.push({
    'productSku': '{product_sku}',
    'productName': '{title}',
    'productPrice': {product_price},
    'productCategory': '{categories limit="1"}{category_name}{/categories}',
    'productBrand': '{product_brand}',
    'inStock': {if product_stock > 0}true{if:else}false{/if}
});
</script>
{/exp:channel:entries}
```

### Search Results Data Layer

Track internal search with the `{exp:search}` module:

```html
{exp:search:search_results}
    {if count == 1}
    <script>
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({
        'event': 'view_search_results',
        'search_term': '{exp:search:keywords}',
        'search_results_count': {total_results}
    });
    </script>
    {/if}
{/exp:search:search_results}
```

### Conditional Data Layer Based on Template

Use EE conditionals to push different data based on which template is rendering:

```html
<script>
window.dataLayer = window.dataLayer || [];
window.dataLayer.push({
    'pageType':
    {if template_group == "blog"}'article'
    {if:elseif template_group == "products"}'product'
    {if:elseif template == "index"}'homepage'
    {if:else}'page'{/if}
});
</script>
```

## Common Issues

| Issue | Cause | Fix |
|-------|-------|-----|
| Data layer values show raw EE tags like `{title}` | Data layer script is outside a `{exp:channel:entries}` tag pair, so channel fields are not parsed | Wrap the data layer `<script>` block inside the `{exp:channel:entries}` tag pair where the fields are available |
| Template caching serves stale user data | Template caching is enabled; the cached HTML includes `{member_id}` values from the first visitor | Move user-specific data layer pushes to an uncached embed, or populate user data via a client-side AJAX call to an EE template that outputs JSON |
| Nested tag pairs do not parse correctly | EE parses innermost tags first; nested `{exp:channel:entries}` within another tag pair may not resolve as expected | Use embeds for nested tag pairs: `{embed="_includes/data_layer" entry_id="{entry_id}"}` passes the resolved entry_id to the embed |
| JavaScript syntax error from unparsed conditionals | EE conditionals like `{if count == 1}` are rendered as-is if the conditional is not properly formatted | Ensure conditionals are on their own lines and match EE's conditional syntax exactly; check for missing `{/if}` closings |
| Backspace parameter breaks JSON syntax | Using `backspace` in tag pairs (e.g., `{categories backspace="1"}`) does not account for edge cases like single-item loops | Use `{if count != total_results},{/if}` pattern instead of `backspace` for JSON array separators |
| Embed variables are not available in the parent | Embeds parse in their own context; parent template variables are not accessible in the embed | Pass needed values as embed parameters: `{embed="_includes/analytics" entry_id="{entry_id}" title="{title}"}` |
| AJAX-loaded content does not fire data layer pushes | Content loaded via AJAX (e.g., load-more on product listings) is not parsed by EE with data layer scripts | Include data attributes on the AJAX response elements and push data layer events from the JavaScript that handles the AJAX response |
| Multi-site installation sends data to wrong property | Same GTM snippet across all MSM sites | Use `{if site_id == "1"}GTM-AAAAAA{if:elseif site_id == "2"}GTM-BBBBBB{/if}` in the GTM snippet, or use separate snippets per site |

## Platform-Specific Considerations

**Template routes.** EE maps URLs to templates using template groups and template names. `/blog/my-post` routes to the `blog` template group, `my-post` template (or the `blog/index` template with `{segment_2}` containing `my-post`). For analytics, use `{template_group}` and `{template}` in your data layer to identify page types. Segment variables (`{segment_1}` through `{segment_n}`) give you the raw URL path.

**Multiple Site Manager (MSM).** EE supports multiple sites from a single installation. Each site has its own channels, templates, and configuration. Snippets can be shared across sites or site-specific. For analytics, use site-specific snippets with different GTM container IDs, or use `{site_id}` conditionals in a shared snippet.

**PHP in templates.** EE allows PHP in templates (disabled by default for security). While you could use PHP to generate complex data layer output, this is discouraged. PHP in templates bypasses EE's template security model and makes templates harder to maintain. Use add-ons (plugins or modules) for server-side logic that needs to feed the data layer.

**Low variables and Grid fields.** EE's Grid and Fluid field types output data using tag pair syntax with row iteration. To include Grid field data in a data layer (e.g., product variants), iterate within the `{exp:channel:entries}` block:

```html
{exp:channel:entries channel="products" limit="1" dynamic="yes"}
<script>
var variants = [
    {product_variants}
    {
        'sku': '{product_variants:variant_sku}',
        'size': '{product_variants:variant_size}',
        'price': {product_variants:variant_price}
    }{if product_variants:count != product_variants:total_rows},{/if}
    {/product_variants}
];
</script>
{/exp:channel:entries}
```
