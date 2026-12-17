---
title: Common problems
summary: Troubleshoot common Jimdo issues including performance problems and tracking failures for both Creator and Dolphin platforms.
status: imported
order: 1
---

Common issues you may encounter with your Jimdo website and how to diagnose and fix them for both Jimdo Creator and Jimdo Dolphin.

## Performance Issues

Jimdo website performance directly impacts conversion rates, user experience, and SEO. Core Web Vitals are critical metrics that affect search rankings.

### [Largest Contentful Paint (LCP)](doc:jimdo/troubleshoot/slow-loading)

LCP measures loading performance. Jimdo-specific LCP issues include:
- Large header images without optimization
- Tracking scripts blocking page render
- Jimdo template JavaScript and CSS loading
- Third-party widgets and embeds
- Unoptimized hero sections
- Heavy fonts loading synchronously

**Common causes on Jimdo:**
- Jimdo templates include default styling that may not be optimized
- Limited control over resource loading order (especially Dolphin)
- Multiple tracking scripts in Head section
- Large images uploaded without compression

### [Cumulative Layout Shift (CLS)](doc:jimdo/troubleshoot/layout-shift)

CLS measures visual stability. Jimdo-specific CLS issues include:
- Images without dimensions in Jimdo layouts
- Dynamic content loading after page render
- Font swapping during load
- Widgets and embeds shifting layouts
- Jimdo navigation menu rendering

**Common causes on Jimdo:**
- Jimdo templates don't always set image dimensions
- Third-party embeds (forms, social media) loading late
- Jimdo blocks shifting during page load
- Announcement bars appearing after initial render

### General Performance Best Practices

**Template Selection:**
- Choose lightweight Jimdo templates
- Avoid templates with heavy animations
- Test template performance before committing
- Dolphin templates generally lighter than Creator

**Image Optimization:**
- Compress images before upload
- Use appropriate image sizes for display
- Avoid uploading full-resolution photos
- Use Jimdo's image optimization features
- Set maximum display width in settings

**Code Management:**
- Minimize tracking scripts in Head section
- Use GTM to consolidate tracking codes
- Remove unused third-party integrations
- Avoid excessive custom CSS/JavaScript (Creator)

**Third-Party Content:**
- Limit number of widgets and embeds
- Use lazy loading for below-fold content
- Minimize social media feeds
- Avoid heavy chat widgets

## Tracking & Analytics Issues

### [Events Not Firing](doc:jimdo/troubleshoot/events-not-firing)

Common causes of tracking failures on Jimdo:
- Code placement issues (Head vs. Body)
- JavaScript errors from custom code
- Ad blockers preventing pixel loads
- Incorrect GTM container configuration
- Missing or incorrect tracking IDs
- Duplicate implementations causing conflicts
- Jimdo platform restrictions (especially Dolphin)

**Common scenarios:**
- GA4 not tracking page views (code not saved/published)
- Meta Pixel events not firing (selector issues)
- GTM container not loading (placement error)
- Purchase events not tracking (missing on confirmation page)

### Tracking Best Practices

**Use GTM for All Tracking:**
- Install GTM once in Head section
- Manage all tags through GTM
- Easier updates without Jimdo code changes
- Better debugging capabilities
- Works on both Creator and Dolphin

**Test Thoroughly:**
- Use browser extensions (GA debugger, Meta Pixel Helper)
- Test in incognito/private browsing
- Clear cache before testing
- Test across different browsers
- Verify in platform analytics (GA4, Meta Events Manager)

**Document Your Setup:**
- Keep track of which tracking codes are installed
- Document where code is placed (global vs. page-specific)
- Note any custom implementations
- Record tracking ID values

## Common Jimdo-Specific Issues

### Code Injection Not Working

**Problem**: Tracking code added to Head/Body sections doesn't appear on site.

**Causes:**
1. **Changes not saved** - Verify you clicked Save
2. **Site not published** - Publish changes after saving
3. **Code syntax errors** - JavaScript errors prevent execution
4. **Wrong section** - Code in wrong location (Body instead of Head)
5. **Platform restrictions** - Dolphin has limited code access

**Diagnosis:**
1. **View page source** (right-click → View Source)
2. **Search for your code** (Ctrl/Cmd + F)
3. **Check if code appears** in HTML
4. **Look for JavaScript errors** in browser console (F12)

**Fix:**
- Verify code is saved and published
- Check for JavaScript syntax errors
- Ensure code is in correct section (usually Head)
- For Dolphin, use supported analytics integrations
- Test in incognito mode (clear cache)

### Jimdo Creator vs. Dolphin Limitations

#### Jimdo Creator

**Advantages:**
- Full Head and Body code access
- Page-specific code sections
- More HTML/CSS/JavaScript control
- Can edit template files (advanced users)
- Better for complex tracking implementations

**Common issues:**
- Code conflicts from multiple customizations
- Theme updates overwriting custom code
- JavaScript errors from custom code

#### Jimdo Dolphin

**Limitations:**
- Limited code injection access
- No page-specific code
- Cannot edit template structure
- Restricted customization options
- Analytics code only in global settings

**Common issues:**
- Cannot implement page-specific tracking
- Limited event tracking options
- Must use GTM for advanced tracking
- Cannot customize certain elements

**Workarounds:**
- Use GTM for all tracking needs
- Implement events via GTM custom HTML tags
- Use GTM variables for dynamic content
- Leverage GTM triggers for page-specific actions

### Template and Layout Issues

**Problem**: Content not displaying correctly or shifting during load.

**Causes:**
- Jimdo template conflicts
- Custom CSS interfering with template
- Browser compatibility issues
- Mobile vs. desktop rendering differences

**Diagnosis:**
- Test on different browsers
- Test on mobile devices
- Disable custom CSS temporarily
- Check browser console for errors

**Fix:**
- Use Jimdo's built-in layout tools
- Minimize custom CSS
- Test thoroughly before publishing
- Use responsive design principles

### Multi-Language Site Tracking

**Problem**: Tracking code not working on all language versions.

**Cause**: Code only added to one language version.

**Fix (Creator):**
- Add tracking code globally (Settings → Edit Head)
- Code in global Head section applies to all languages
- Don't add to individual pages unless language-specific tracking needed

**Fix (Dolphin):**
- Analytics settings apply globally
- All languages tracked with same code
- Cannot have different tracking per language without GTM

### Form Tracking Issues

**Problem**: Contact form submissions not tracking.

**Causes:**
- Jimdo forms use JavaScript for submission
- Form events not properly captured
- No form submission listener implemented

**Fix:**
- Use GTM Form Submission trigger
- Implement form submit event listener
- Verify form selector is correct
- Test submission tracking

**Example (Creator):**
```javascript
document.querySelector('.cc-form').addEventListener('submit', function() {
  // Track form submission
  gtag('event', 'form_submission', {'form_name': 'contact'});
});
```

**GTM approach:**
- Create Form Submission trigger
- Apply to all forms or specific form ID
- Test in GTM Preview mode

### E-commerce Tracking Challenges

**Problem**: Jimdo Online Store events not tracking.

**Cause**: Jimdo doesn't provide native e-commerce tracking or data layer.

**Solution:**
- Manually implement e-commerce events
- Use GTM for easier management
- Track key events:
  - Product views
  - Add to cart
  - Purchases (on confirmation page)

**Implementation:**
- Identify page types (product, cart, confirmation)
- Add event tracking code to each page type
- Use CSS selectors to capture product data
- Test thoroughly across store flow

**Challenges:**
- No native product data available
- Must extract from page elements
- Confirmation page may have limited access
- Requires JavaScript knowledge

## Debugging Tools

### Browser Developer Tools

**Chrome DevTools (F12):**
- **Console**: Check for JavaScript errors
- **Network**: Verify tracking requests sent
- **Elements**: Inspect page structure and find selectors
- **Application**: Check cookies and storage

### Jimdo-Specific Tools

**Preview Mode:**
- Test changes before publishing
- View how site looks with new code
- Verify tracking code presence

**View Page Source:**
- Right-click → View Page Source
- Search for tracking codes
- Verify code placement
- Check for duplicates

### Analytics Debugging Tools

**Platform Tools:**
- GA4 DebugView (Admin → DebugView)
- Meta Events Manager Test Events
- GTM Preview Mode

**Network Tab:**
- Monitor tracking requests
- Verify data being sent
- Check for failed requests
- Identify blocked resources

### Performance Testing Tools

- [Google PageSpeed Insights](https://pagespeed.web.dev/)
- [WebPageTest](https://www.webpagetest.org/)
- [GTmetrix](https://gtmetrix.com/)
- Chrome Lighthouse (DevTools → Lighthouse)

## Common Error Messages

### "Script Error" or "Uncaught ReferenceError"

**Cause**: JavaScript syntax error or undefined variable.

**Fix:**
- Check JavaScript syntax
- Ensure variables are defined before use
- Verify function names are correct
- Remove problematic code and test

### "Blocked by CORS policy"

**Cause**: Cross-origin resource sharing restriction.

**Fix:**
- Use proper CDN URLs
- Ensure external scripts allow your domain
- Use GTM for third-party scripts

### "Failed to load resource"

**Cause**: Script or resource URL incorrect or blocked.

**Fix:**
- Verify URL is correct and accessible
- Check if resource is blocked by ad blocker
- Ensure HTTPS URLs (not HTTP)

### "gtag is not defined" or "fbq is not defined"

**Cause**: Tracking script not loaded before attempting to use.

**Fix:**
- Ensure tracking code is in Head section
- Place initialization before event calls
- Check script loaded (console.log(window.gtag))
- Disable ad blocker for testing

## Getting Help

### Jimdo Support

**Jimdo Help Center:**
- [support.jimdo.com](https://support.jimdo.com)
- Comprehensive documentation
- Platform-specific guides

**Jimdo Community:**
- Community forums
- Ask questions
- Share solutions

**Jimdo Support:**
- Email support for paying customers
- Help with platform issues
- Cannot help with custom code

### When to Hire a Developer

Consider hiring a web developer when:
- Complex custom tracking needed
- Multiple JavaScript errors
- Custom theme modifications required
- E-commerce tracking implementation
- Advanced GTM setup needed
- Integration with external systems

**Where to find help:**
- Freelance platforms (Upwork, Fiverr)
- Web development agencies
- GTM specialists
- Jimdo Experts marketplace (if available)

## Prevention Best Practices

### Before Making Changes

1. **Backup current code** - Copy before editing
2. **Test in preview mode** - Don't publish immediately
3. **Test one change at a time** - Easier to identify issues
4. **Document changes** - Know what was changed when

### After Making Changes

1. **Clear cache and test** - Verify changes work
2. **Test in incognito mode** - No cached data
3. **Test on mobile** - Mobile may render differently
4. **Check analytics** - Verify tracking still works
5. **Monitor for 24-48 hours** - Catch issues early

### Regular Maintenance

1. **Review analytics monthly** - Check data quality
2. **Update tracking codes** - When platforms update
3. **Remove unused code** - Clean up old implementations
4. **Test critical paths** - Forms, checkout, conversions
5. **Monitor performance** - Use PageSpeed Insights regularly

## Next Steps

**Integration Guides:**
- [GA4 Setup](doc:google-analytics/setup/install)
- [GTM Setup](doc:google-tag-manager/setup/install)
- [Meta Pixel Setup](doc:meta-ads/setup/install)

**Prevention:**
- Document your setup thoroughly
- Test before publishing changes
- Monitor analytics regularly
- Keep tracking codes updated
