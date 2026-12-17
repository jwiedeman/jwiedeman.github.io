---
title: Slow loading (LCP)
summary: Improve SilverStripe LCP by enabling partial caching, using resampled image methods, and optimizing SilverStripe template includes.
status: imported
order: 3
---

Optimize LCP (Largest Contentful Paint) for better Core Web Vitals scores on SilverStripe sites.

## Image Optimization

### Use SilverStripe Image Resizing

**File:** `themes/yourtheme/templates/Layout/Page.ss`

```html
<!-- Instead of original image -->
<img src="$HeroImage.URL" alt="$HeroImage.Title">

<!-- Use resized version -->
<img src="$HeroImage.FitMax(1920,1080).URL"
     alt="$HeroImage.Title"
     width="1920"
     height="1080"
     loading="eager">
```

### Configure Image Formats

**File:** `app/_config/config.yml`

```yaml
SilverStripe\Assets\Image:
  default_quality: 85
```

### Preload Hero Images

**File:** `themes/yourtheme/templates/Page.ss`

```html
<head>
    <% if $HeroImage %>
    <link rel="preload"
          as="image"
          href="$HeroImage.FitMax(1920,1080).URL">
    <% end_if %>
</head>
```

## Template Caching

### Enable Partial Caching

**File:** `themes/yourtheme/templates/Layout/Page.ss`

```html
<% cached 'header', $LastEdited %>
    <header>
        <!-- Header content -->
    </header>
<% end_cached %>
```

## PHP Caching

### Enable OPcache

**File:** `php.ini`

```ini
opcache.enable=1
opcache.memory_consumption=256
opcache.max_accelerated_files=20000
```

## CDN Integration

### Configure Assets CDN

**File:** `.env`

```bash
SS_ASSETS_URL="https://cdn.yoursite.com/assets"
```

## Database Optimization

### Add Indexes

```php
private static $indexes = [
    'Title' => true,
    'URLSegment' => true,
];
```

## Reduce JavaScript

### Combine Requirements

**File:** `app/src/PageController.php`

```php
protected function init()
{
    parent::init();

    Requirements::combine_files(
        'app.js',
        [
            'themes/yourtheme/javascript/main.js',
            'themes/yourtheme/javascript/utils.js',
        ]
    );
}
```

## Testing

1. Use [PageSpeed Insights](https://pagespeed.web.dev/)
2. Check LCP element
3. Optimize that specific element

## Next Steps

- [Troubleshoot Tracking Issues](doc:silverstripe/troubleshoot/events-not-firing)

## Additional Resources

- [Web.dev LCP Guide](https://web.dev/lcp/)
- [SilverStripe Performance](https://docs.silverstripe.org/en/4/developer_guides/performance/)
