---
title: Common problems
summary: Debug analytics issues on Bludit — flat-file CMS caching, theme hook conflicts, plugin loading order, and JSON database quirks affecting tracking.
status: imported
order: 1
---

Bludit is a flat-file CMS that uses JSON files instead of a database. Its simplicity is a strength, but analytics troubleshooting is different from database-driven CMS platforms because there are no SQL queries to debug, no database caching layers, and theme/plugin issues trace back to PHP files and JSON configs on disk.

## Bludit-Specific Debugging Approach

Since Bludit stores everything in JSON files under `bl-content/`, you can directly inspect the state of the system by reading files. No database client needed.

### Check Plugin Status and Loading Order

```bash
# SSH into your Bludit server

# Check which plugins are active and their loading order
cat bl-content/databases/plugins.php
# This is actually a JSON file despite the .php extension

# Check if your analytics plugin exists
ls -la bl-plugins/ | grep -i "analytics\|gtm\|google\|tracking"

# Check the site head output for your tracking tag
curl -s http://localhost/ | grep -iE "gtag|gtm|analytics|tracking" | head -5
```

### Verify Theme Hook Execution

Bludit themes must call specific hooks for plugins to inject code. If the theme skips a hook, plugin-based analytics will silently fail:

```php
<?php
// Check your active theme's php files for these required hooks:
// In bl-themes/[your-theme]/php/head.php or similar:

// This hook is where analytics plugins inject <head> scripts
Theme::plugins('siteHead');  // MUST be present in <head>

// This hook is where body-end scripts get injected
Theme::plugins('siteBodyEnd');  // MUST be present before </body>
?>
```

```bash
# Quick check: does your active theme call the required hooks?
THEME=$(php -r "echo json_decode(file_get_contents('bl-content/databases/site.php'))->theme;")
grep -r "plugins('siteHead')" bl-themes/$THEME/
grep -r "plugins('siteBodyEnd')" bl-themes/$THEME/
```

## Most Common Bludit Analytics Issues

### 1. Theme Missing Plugin Hook Calls

**Symptoms:** Analytics plugin is enabled in the admin panel but no tracking code appears in the page source.

**Root cause:** The active theme does not call `Theme::plugins('siteHead')` or `Theme::plugins('siteBodyEnd')` where the analytics plugin expects to inject its code.

**Fix:** Edit your theme's template file:
```php
<!-- In bl-themes/[your-theme]/php/head.php -->
<head>
  <meta charset="utf-8">
  <title><?php echo $page->title(); ?></title>
  <!-- Add this line if missing: -->
  <?php Theme::plugins('siteHead'); ?>
</head>

<!-- In bl-themes/[your-theme]/php/footer.php, before </body>: -->
<?php Theme::plugins('siteBodyEnd'); ?>
</body>
```

### 2. Code in the HTML Code plugin does not appear

The plugin prints its boxes only where the theme calls `Theme::plugins('siteHead')`, `siteBodyBegin` and `siteBodyEnd`. Check the theme's `index.php` for those calls, and check that the plugin is activated. See [add scripts and tags](doc:bludit/setup/add-scripts).

### 3. An old page is still served

Bludit's core does not cache pages. An old copy comes from the browser, a caching plugin, the web server or a CDN. Try a private window first, then purge the CDN.

### 4. Slug-Based Routing Causing Duplicate Pageviews

**Symptoms:** Some posts show double pageviews. The same content appears accessible at multiple URL paths.

**Root cause:** Bludit can serve content at both `/post-slug` and `/category/post-slug` depending on URL configuration in **Settings > General > URL**.

**Diagnosis:**
```javascript
// Check for canonical URL consistency
console.log('Path:', window.location.pathname);
console.log('Canonical:', document.querySelector('link[rel="canonical"]')?.href || 'NONE');
```

**Fix:** Ensure your Bludit URL scheme is consistent in **Settings > General**, and that your theme includes a canonical link tag.

### 5. Plugin Loading Order Conflicts

**Symptoms:** Analytics code appears in the source but JavaScript errors prevent it from executing. Other plugins' scripts throw errors first.

**Root cause:** Bludit loads plugins in alphabetical order by directory name. A broken plugin loading before yours can halt JavaScript execution.

**Diagnosis:**
```bash
# Check plugin loading order (alphabetical by folder name)
ls -1 bl-plugins/
# Plugins starting with 'a' load before 'g' (google-analytics)
```

**Fix:** Rename your analytics plugin folder to load it earlier (e.g., `aa-analytics` instead of `google-analytics`), or check the browser console for errors from plugins that load before yours.

## Environment Considerations

- **Flat-file system:** No database means no database caching issues, but file-level caching (OS page cache, PHP OPcache) can still serve stale content
- **Shared hosting:** Most Bludit sites run on shared hosting. Check that PHP OPcache is not aggressively caching old plugin files
- **No .htaccess by default:** Bludit relies on its own router. URL rewrite issues can cause 404s on pages that should be tracked
- **Backup before changes:** Since everything is files, always backup `bl-content/` before modifying plugins or themes

## Performance Issues

- **[LCP Issues](doc:bludit/troubleshoot/slow-loading)** - Flat-file read latency and theme rendering bottlenecks
- **[CLS Issues](doc:bludit/troubleshoot/layout-shift)** - Layout shifts from plugin-injected elements

## Tracking Issues

- **[Events Not Firing](doc:bludit)** - Debug theme hook gaps, plugin conflicts, and cache serving stale pages
