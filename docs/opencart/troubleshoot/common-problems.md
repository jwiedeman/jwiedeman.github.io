---
title: Common problems
summary: Troubleshoot common OpenCart issues including performance problems and tracking failures.
status: imported
order: 1
---

Common issues you may encounter with your OpenCart store and how to diagnose and fix them.

## Performance Issues

OpenCart performance impacts both user experience and conversions. Core Web Vitals are critical metrics that affect SEO rankings.

### [Largest Contentful Paint (LCP)](doc:opencart/troubleshoot/slow-loading)

LCP measures loading performance. OpenCart-specific LCP issues include:
- Unoptimized product images
- Large JavaScript files from extensions
- Slow server response times
- Blocking CSS and JavaScript
- Poor hosting configuration

### [Cumulative Layout Shift (CLS)](doc:opencart/troubleshoot/layout-shift)

CLS measures visual stability. OpenCart-specific CLS issues include:
- Images without dimensions
- Dynamic content from extensions
- Font loading issues
- Category and product sliders

### General Performance Best Practices

**Hosting:**
- Use PHP 8.0+ for best performance
- Enable OPcache
- Use SSD storage
- Consider VPS over shared hosting

**Caching:**
- Enable OpenCart's built-in caching
- Use server-level caching (Varnish, Redis)
- Implement browser caching headers

**Image Optimization:**
- Compress images before upload
- Use WebP format with fallbacks
- Implement lazy loading

## Tracking & Analytics Issues

### [Events Not Firing](doc:opencart/troubleshoot/events-not-firing)

Common causes of tracking failures on OpenCart:
- Extension conflicts
- JavaScript errors
- Missing or incorrect tracking code
- Cache showing stale pages
- Template modifications removing tracking

### Tracking Best Practices

**Consolidate Tracking:**
- Use GTM as single source for all tags
- Remove redundant tracking extensions
- Document all implementations

**Test Thoroughly:**
- Clear cache when testing
- Use browser developer tools
- Test in incognito mode
- Verify events in platform dashboards

## Common OpenCart-Specific Issues

### Extension Conflicts

**Problem**: Extensions causing errors or breaking functionality.

**Diagnosis:**
1. Check error logs (System > Maintenance > Error Logs)
2. Disable extensions one by one
3. Check browser console for JavaScript errors

**Fix:**
- Update conflicting extensions
- Contact extension developers
- Remove or replace problematic extensions

### Template Issues

**Problem**: Theme modifications breaking tracking or layout.

**Fix:**
- Use OCMOD instead of direct file edits
- Keep backups before modifications
- Test on staging before production

### Cache Issues

**Problem**: Changes not appearing or tracking not working.

**Fix:**
1. Clear OpenCart cache (System > Maintenance > Clear Cache)
2. Clear browser cache
3. Clear any server-side cache
4. Clear CDN cache if applicable

## Debugging Tools

### OpenCart Tools

**Error Logs:**
System > Maintenance > Error Logs

**Cache Management:**
System > Maintenance > Clear Cache

### Browser Developer Tools

- **Console**: Check for JavaScript errors
- **Network**: Verify tracking requests
- **Application**: Check cookies and localStorage

### Performance Testing

- [Google PageSpeed Insights](https://pagespeed.web.dev/)
- [GTmetrix](https://gtmetrix.com/)
- [WebPageTest](https://www.webpagetest.org/)

## Getting Help

- [OpenCart Documentation](https://docs.opencart.com/)
- [OpenCart Forum](https://forum.opencart.com/)
- [Extension Support](Contact individual extension developers)
