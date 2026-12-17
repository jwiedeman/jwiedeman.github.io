---
title: Common problems
summary: Troubleshoot common Volusion issues including performance problems and tracking failures.
status: imported
order: 1
---

Common issues you may encounter with Volusion stores and how to diagnose and fix them.

## Performance Issues

Volusion store performance impacts conversion rates and SEO rankings.

### [Largest Contentful Paint (LCP)](doc:volusion/troubleshoot/slow-loading)

LCP measures loading performance. Volusion-specific issues include:
- Large product images
- Unoptimized theme templates
- Third-party app scripts
- Legacy Volusion Classic overhead

### [Cumulative Layout Shift (CLS)](doc:volusion/troubleshoot/layout-shift)

CLS measures visual stability. Volusion-specific issues include:
- Product images without dimensions
- Dynamic pricing updates
- Cart flyout animations
- Late-loading promotional banners

### General Performance Tips

**Image Optimization:**
- Use Volusion's image sizing options
- Compress images before upload
- Set explicit dimensions in templates
- Enable lazy loading where possible

**Template Optimization:**
- Remove unused template code
- Minimize custom JavaScript
- Consolidate CSS files
- Use V2 templates for better performance

**App Management:**
- Audit installed apps
- Remove unused integrations
- Consolidate tracking through GTM

For general concepts, see [performance issues](doc:concepts/web-performance).

## Tracking & Analytics Issues

### [Events Not Firing](doc:volusion/troubleshoot/events-not-firing)

Common causes on Volusion:
- Code not in correct template file
- Template cache not cleared
- Variable placeholders not working
- JavaScript errors from other code
- Consent blocking scripts

**Common scenarios:**
- GA4 missing pageviews (template code missing)
- Purchase events not tracking (wrong confirmation template)
- Product views incomplete (variable syntax errors)

### Tracking Best Practices

**Template Placement:**
- Use header.html for head scripts
- Use footer.html for body scripts
- Use confirmation templates for purchase events

**Testing:**
- Clear template cache after changes
- Test in incognito mode
- Use debug extensions
- Verify in analytics platforms

For general concepts, see [tracking issues](doc:concepts/tracking).

## Common Volusion Issues

### Template Changes Not Appearing

**Problem:** Code changes not reflecting on live site.

**Causes:**
- Template cache
- CDN cache
- Browser cache

**Fix:**
1. Clear Volusion template cache
2. Hard refresh browser (Ctrl+Shift+R)
3. Wait for CDN propagation
4. Test in incognito mode

### Volusion Variables Not Populating

**Problem:** Variables like %product_name% showing as literal text.

**Causes:**
- Wrong page type
- Incorrect variable syntax
- Variable not available on page

**Fix:**
1. Verify you're on correct page type
2. Check variable syntax (% signs)
3. Use console to test variable availability

### Checkout Tracking Issues

**Problem:** Checkout or purchase events not tracking.

**Causes:**
- Code not in confirmation template
- Order variables not loading
- Redirect issues

**Fix:**
1. Edit order confirmation template
2. Use correct Volusion order variables
3. Test with actual purchase

## Debugging Tools

### Browser Tools
- Chrome DevTools (F12)
- Console for JavaScript errors
- Network tab for requests
- View Page Source

### Analytics Tools
- GA Debugger extension
- Meta Pixel Helper
- GTM Preview Mode
- GA4 DebugView

### Performance Tools
- PageSpeed Insights
- WebPageTest
- GTmetrix

## Getting Help

### Volusion Support
- Volusion Help Center
- Support tickets
- Community forums

### Developer Resources
- Template documentation
- Variable reference
- API documentation

## Next Steps

**Performance:**
- [Troubleshoot LCP](doc:volusion/troubleshoot/slow-loading)
- [Troubleshoot CLS](doc:volusion/troubleshoot/layout-shift)

**Tracking:**
- [Debug Events Not Firing](doc:volusion/troubleshoot/events-not-firing)
