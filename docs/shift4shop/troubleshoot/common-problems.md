---
title: Common problems
summary: Troubleshoot common 3dcart/Shift4Shop issues including performance problems and tracking failures.
status: imported
order: 1
---

Common issues you may encounter with your 3dcart/Shift4Shop store and how to diagnose and fix them.

## Performance Issues

Store performance directly impacts conversion rates and SEO. Core Web Vitals are critical metrics that affect both user experience and search rankings.

### [Largest Contentful Paint (LCP)](doc:shift4shop/troubleshoot/slow-loading)

LCP measures loading performance. 3dcart/Shift4Shop-specific LCP issues include:
- Unoptimized hero images and banners
- Render-blocking scripts in Global Header/Footer
- Third-party modules adding overhead
- Theme JavaScript and CSS blocking render
- Template system performance impact

### [Cumulative Layout Shift (CLS)](doc:shift4shop/troubleshoot/layout-shift)

CLS measures visual stability. 3dcart/Shift4Shop-specific CLS issues include:
- Product images without dimensions
- Dynamic content loading after page render
- Font loading causing layout shifts
- Banner/promotional content shifting
- Module-injected content causing shifts

### General Performance Best Practices

**Theme Optimization:**
- Choose lightweight themes
- Minimize custom JavaScript
- Optimize template complexity
- Remove unused template sections
- Regularly update theme

**Module Management:**
- Audit installed modules quarterly
- Remove unused modules completely
- Test module impact before installation
- Check for module conflicts
- Monitor script loading times

**Image Optimization:**
- Compress images before upload
- Use appropriate image dimensions
- Implement lazy loading for below-fold images
- Use WebP format where supported
- Set explicit width and height attributes

**Code Optimization:**
- Minimize JavaScript in Global Footer
- Use async/defer for non-critical scripts
- Minimize CSS file size
- Remove duplicate tracking code
- Consolidate tracking through GTM

## Tracking & Analytics Issues

### [Events Not Firing](doc:shift4shop/troubleshoot/events-not-firing)

Common causes of tracking failures on 3dcart/Shift4Shop:
- JavaScript errors from theme or modules
- Ad blockers preventing pixel loads
- Incorrect GTM container configuration
- Template variables not available on page
- Duplicate implementations causing conflicts
- Incorrect page type detection

**Common scenarios:**
- GA4 events missing on specific pages
- Meta Pixel not tracking AddToCart
- GTM container not loading
- Purchase events firing multiple times
- Template variables showing literal text

### Tracking Best Practices

**Consolidate Tracking:**
- Use GTM as single source for all tags
- Remove redundant direct implementations
- Uninstall conflicting modules
- Document all tracking implementations
- Maintain version control

**Test Thoroughly:**
- Use browser extensions (GTM debugger, GA debugger, Meta Pixel Helper)
- Test in incognito/private browsing
- Test across different browsers
- Test on mobile devices
- Verify in platform analytics (GA4, Meta Events Manager)

**Monitor Continuously:**
- Set up alerts for tracking failures
- Review data quality weekly
- Check for bot traffic in analytics
- Monitor conversion tracking accuracy
- Verify template variable availability

## Common 3dcart/Shift4Shop-Specific Issues

### Template Variables Not Working

**Problem**: Variables showing literal text like `[productid]` instead of actual values.

**Causes**:
- Variable used on wrong page type
- Template variable syntax incorrect
- Page template doesn't support that variable

**Diagnosis**:
1. View page source (right-click → View Source)
2. Search for the variable name
3. Check if it shows literal text or actual value

**Fix**:
- Only use product variables on product pages
- Only use category variables on category pages
- Add page type detection:

```javascript
if (window.location.pathname.indexOf('/product') !== -1) {
  // Safe to use [productid] here
}
```

**Reference**: 3dcart template variables are documented in your store's admin panel (Shift4Shop help articles are no longer available online)

### Global Footer Scripts Not Loading

**Problem**: Scripts added to Global Footer don't execute.

**Causes**:
- JavaScript errors preventing execution
- Incorrect script syntax
- Missing closing tags
- Cache not cleared

**Diagnosis**:
1. Open browser console (F12)
2. Look for JavaScript errors (red text)
3. Check Network tab for failed requests

**Fix**:
1. **Check Console for Errors:**
   ```javascript
   // Look for errors like:
   // Uncaught SyntaxError: Unexpected token
   // Uncaught ReferenceError: X is not defined
   ```

2. **Validate JavaScript:**
   - Copy script code
   - Paste into [JSHint](https://jshint.com/)
   - Fix any syntax errors

3. **Clear Cache:**
   - Clear browser cache
   - Test in incognito mode
   - Clear 3dcart store cache (if available)

4. **Check for Conflicts:**
   - Temporarily remove other scripts
   - Add scripts back one at a time
   - Identify conflicting script

### Module Conflicts

**Problem**: New module breaks site functionality or tracking.

**Symptoms**:
- JavaScript errors in console
- Tracking stops working
- Page features break
- Slow page loading

**Diagnosis**:
1. Note when issue started
2. Check recently installed modules
3. Disable modules one at a time
4. Test after each disable

**Fix**:
- Contact module developer for support
- Use alternative module
- Remove module and implement differently
- Check module compatibility with your theme

### Theme Update Overwrites Customizations

**Problem**: Theme updates reset custom code changes.

**Prevention**:
- Use Global Header/Footer instead of editing theme files
- Document all customizations
- Take backup before updating
- Test updates on staging (if available)

**Recovery**:
1. Check if previous theme version is available
2. Re-implement customizations from documentation
3. Contact 3dcart support for theme backup

### Checkout Issues

**Problem**: Checkout page not loading or tracking not working on checkout.

**Common Issues**:
- SSL certificate problems
- Payment gateway configuration
- JavaScript errors blocking checkout
- Tracking scripts interfering with checkout

**Diagnosis**:
1. Test checkout in incognito mode
2. Check browser console for errors
3. Test with different browser
4. Temporarily disable tracking scripts

**Fix**:
- Fix JavaScript errors
- Verify SSL certificate is valid
- Check payment gateway settings
- Move tracking scripts to fire after checkout loads

### Mobile Performance Issues

**Problem**: Store loads slowly on mobile devices.

**Causes**:
- Large unoptimized images
- Too many scripts
- Unoptimized theme for mobile
- Heavy modules

**Diagnosis**:
- Test with [Google Mobile-Friendly Test](https://search.google.com/test/mobile-friendly)
- Check [PageSpeed Insights](https://pagespeed.web.dev/) mobile scores
- Test on actual mobile devices

**Fix**:
- Optimize images for mobile
- Reduce script count
- Use responsive theme
- Remove non-essential modules
- Implement lazy loading

## Debugging Tools

### Browser Developer Tools

**Chrome DevTools (F12):**
- **Console**: Check for JavaScript errors
- **Network**: Verify analytics requests sent
- **Performance**: Analyze page load performance
- **Application**: Check localStorage, cookies, session data

### 3dcart/Shift4Shop-Specific Tools

**View Page Source:**
- Right-click → View Page Source
- Verify scripts are present
- Check template variables are replaced
- Look for duplicate code

**Template Variable Testing:**
```javascript
// Add to Global Footer temporarily
console.log('Product ID:', '[productid]');
console.log('Category ID:', '[categoryid]');
console.log('Customer ID:', '[customerid]');
```

### Performance Testing Tools

**Page Speed:**
- [Google PageSpeed Insights](https://pagespeed.web.dev/)
- [WebPageTest](https://www.webpagetest.org/)
- [GTmetrix](https://gtmetrix.com/)

**Core Web Vitals:**
- [Chrome User Experience Report](https://developers.google.com/web/tools/chrome-user-experience-report)
- [Web Vitals Extension](https://chrome.google.com/webstore/detail/web-vitals/)

## Getting Help

### 3dcart/Shift4Shop Support Channels

**Shift4Shop Help Center:**
- [support.3dcart.com](https://support.3dcart.com/) (Shift4Shop support now redirects here)
- Comprehensive documentation
- Step-by-step guides
- Video tutorials

**Support Ticket System:**
- Available in admin panel
- Email support
- Technical support for all plans
- Include screenshots and error messages

**Community Forums:**
- Search for similar issues
- Ask questions
- Share solutions

### When to Hire a Developer

Consider hiring a developer when:
- Complex custom functionality needed
- Multiple JavaScript errors you can't resolve
- Template requires significant customization
- Performance issues persist despite optimizations
- Migration from another platform
- Custom integration development

**Finding Developers:**
- 3dcart/Shift4Shop partner directory
- Freelance platforms (Upwork, Fiverr)
- Web development agencies
- Ecommerce specialists

### Information to Provide When Seeking Help

**For Support Tickets:**
1. Store URL
2. Page where issue occurs
3. Steps to reproduce
4. Expected vs actual behavior
5. Screenshots or screen recording
6. Browser and version
7. Console error messages (if any)
8. Recent changes made

**For Tracking Issues:**
1. Which tracking platform (GA4, Meta Pixel, etc.)
2. Which events not working
3. GTM Preview mode screenshots
4. Browser console errors
5. Page type where issue occurs
6. Template variables used

## Next Steps

**Prevention:**
- Document your setup
- Test before deploying
- Monitor regularly
- Keep modules and theme updated
- Backup before major changes

## Additional Resources

- [3dcart/Shift4Shop Support Center](https://support.3dcart.com/)
- 3dcart Template Variables (Shift4Shop help articles are no longer available; see your store's admin panel)
- 3dcart API Documentation (Shift4Shop API docs are no longer available online; check admin panel for current API access)
- [PageSpeed Insights](https://pagespeed.web.dev/)
- [GTM Debug Guide](doc:concepts/tracking)
