---
title: Concrete CMS
summary: Concrete CMS is open-source PHP software for building websites by editing directly on the page. Its former name is concrete5.
status: imported
---

Concrete CMS is open-source content management software in PHP. Editors change pages directly on the page instead of in a separate form. PortlandLabs develops it and sells hosting. Older guides use its former name, concrete5.

It suits organizations with many non-technical editors and detailed permissions. Its choice of add-ons and themes is much smaller than that of WordPress.

To add tracking code, see [Add scripts and tags](doc:concrete-cms/setup/add-scripts).

## How it works

Concrete builds pages from a theme and from blocks that editors place in areas of the page.

**Theme structure** in Concrete CMS is built around a `page_theme.php` class and a set of page type templates. The `page_theme.php` class defines registered asset groups, CSS/JS includes, and layout-level configuration. Each page type (e.g., `default.php`, `full.php`, `blog_entry.php`) is a PHP template that renders the page body. The outer HTML wrapper comes from either `elements/header.php` and `elements/footer.php` files within the theme, or from the `default.php` template itself if it includes the full HTML structure.

**The block system** is Concrete's content model. Content editors place blocks (rich text, image, HTML, etc.) into areas defined in page templates. Each block type has a `view.php` template that renders the block's output. Custom blocks can include JavaScript in their `view.php`, which fires when the block renders.

**Full-page caching** in Concrete CMS stores the complete rendered HTML output. When enabled (via `Dashboard > System & Settings > Optimization > Cache & Speed Settings`), the cached page includes all inline scripts. Data layer values that vary per user or session will be frozen at cache time. Concrete's cache can be configured per page: "No caching," "Use custom settings," or "Use global settings." For pages with dynamic analytics data, either disable caching or populate the data layer client-side.

**The Dashboard** provides a code injection interface at `Dashboard > System & Settings > SEO & Statistics > Tracking Codes`. This lets administrators paste GTM or GA4 code into the header or footer of every page without touching theme files.

## Data Layer Implementation

### Global Data Layer via elements/header.php

Push page-level metadata before the GTM snippet in your theme's header element:

```php
<?php
// elements/header.php (before GTM snippet)
$c = Page::getCurrentPage();
$pageType = $c ? $c->getCollectionTypeHandle() : 'unknown';
$pageName = $c ? $c->getCollectionName() : '';
$pageId = $c ? $c->getCollectionID() : 0;
$user = new User();
$isLoggedIn = $user->isRegistered();
$parentPage = $c ? $c->getCollectionParentID() : 0;

// Get page attributes
$pageCategory = '';
if ($c && $c->getAttribute('page_category')) {
    $pageCategory = $c->getAttribute('page_category');
}
?>

<script>
window.dataLayer = window.dataLayer || [];
window.dataLayer.push({
    'pageType': '<?php echo htmlspecialchars($pageType); ?>',
    'pageName': '<?php echo htmlspecialchars($pageName); ?>',
    'pageId': <?php echo (int)$pageId; ?>,
    'parentPageId': <?php echo (int)$parentPage; ?>,
    'isLoggedIn': <?php echo $isLoggedIn ? 'true' : 'false'; ?>,
    'pageCategory': '<?php echo htmlspecialchars($pageCategory); ?>'
});
</script>
```

### Page Attributes for Custom Dimensions

Concrete CMS page attributes let editors set per-page metadata. Create custom attributes via `Dashboard > Pages & Themes > Attributes`:

- `analytics_content_group` (Select) - Content grouping for GA4
- `analytics_author` (Text) - Content author
- `analytics_campaign` (Text) - Associated campaign

Access them in the data layer:

```php
$contentGroup = $c->getAttribute('analytics_content_group');
$author = $c->getAttribute('analytics_author');
$campaign = $c->getAttribute('analytics_campaign');
```

## Common Issues

| Issue | Cause | Fix |
|-------|-------|-----|
| Tracking code disappears after theme update | Code was added directly to theme files that were overwritten during update | Use the Dashboard Tracking Codes interface or a package instead of editing theme files |
| Data layer values are the same for all users | Full-page caching stores the HTML with the first user's data layer values | Disable full-page caching for pages with user-specific data, or load user data via AJAX |
| Duplicate tracking on edit mode | Edit mode renders the page with toolbars; tracking scripts fire in both view and edit mode | Check `$c->isEditMode()` and skip analytics injection when true |

## Platform-Specific Considerations

**Single Pages for custom routes.** Concrete CMS uses Single Pages for custom URL routes (similar to controllers). Single Pages at `application/single_pages/` render via `view.php` files and can include page-specific data layer pushes. For checkout flows built as Single Pages, inject ecommerce tracking in the Single Page's `view.php`.

**CDN and reverse proxy.** When Concrete CMS runs behind a CDN (Cloudflare, AWS CloudFront), the CDN may cache full HTML responses including inline scripts. Configure the CDN to respect `Vary` headers or set cache-control headers on pages with dynamic data layer content.
