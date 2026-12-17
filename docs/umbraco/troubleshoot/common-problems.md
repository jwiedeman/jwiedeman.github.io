---
title: Common problems
summary: Troubleshoot common Umbraco issues including performance problems and tracking failures.
status: imported
order: 1
---

## Performance Issues

Umbraco performance impacts user experience and SEO. Core Web Vitals are critical metrics.

### [Largest Contentful Paint (LCP)](doc:umbraco/troubleshoot/slow-loading)

LCP measures loading performance. Umbraco-specific LCP issues include:
- Unoptimized media (images)
- Heavy Razor view processing
- Uncached database queries
- External API calls in views
- Large JavaScript bundles

### [Cumulative Layout Shift (CLS)](doc:umbraco/troubleshoot/layout-shift)

CLS measures visual stability. Umbraco-specific CLS issues include:
- Images without dimensions
- Dynamic content loading
- Font loading issues
- Lazy-loaded components

### General Performance Best Practices

**Caching:**
- Use Umbraco's output caching
- Implement distributed caching for multi-server
- Cache database queries and API responses

**Media Optimization:**
- Use Umbraco's image processor
- Implement lazy loading
- Serve responsive images

**Code Optimization:**
- Minimize Razor view complexity
- Use async/await for I/O operations
- Bundle and minify JavaScript/CSS

## Tracking & Analytics Issues

### [Events Not Firing](doc:umbraco/troubleshoot/events-not-firing)

Common causes of tracking failures on Umbraco:
- Output caching including cached tracking data
- JavaScript errors in bundled scripts
- Content Security Policy blocking tracking
- SPA navigation not triggering pageviews
- Server-side rendering issues

### Tracking Best Practices

**Test Caching Impact:**
- Verify tracking works with output caching enabled
- Use cache-busting for dynamic values
- Test authenticated vs. anonymous users

**Monitor JavaScript Errors:**
- Check browser console for errors
- Verify bundles load correctly
- Test across browsers

## Common Umbraco-Specific Issues

### Output Caching Conflicts

**Problem**: Cached pages showing incorrect tracking data.

**Fix:**
- Move dynamic data to data layer
- Use donut caching for tracking sections
- Generate tracking code client-side

### Content Security Policy

**Problem**: CSP blocking tracking scripts.

**Fix:**
- Add tracking domains to CSP whitelist
- Use nonce-based CSP
- Test in report-only mode first

### Media Performance

**Problem**: Large images slowing page loads.

**Fix:**
- Use Umbraco's ImageSharp processor
- Implement responsive images
- Enable lazy loading

## Debugging Tools

### Umbraco Tools

**Log Viewer:**
Settings > Log Viewer

**Health Check:**
Settings > Health Check

### Browser Developer Tools

- **Console**: Check for JavaScript errors
- **Network**: Verify tracking requests
- **Application**: Check cookies and storage

### Performance Testing

- [Google PageSpeed Insights](https://pagespeed.web.dev/)
- [GTmetrix](https://gtmetrix.com/)
- Application Insights (Azure)

## Getting Help

- [Umbraco Documentation](https://docs.umbraco.com/)
- [Umbraco Community](https://community.umbraco.com/)
- [Our Umbraco Forum](https://our.umbraco.com/)
