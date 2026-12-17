---
title: Common problems
summary: Common issues and solutions for Wix websites including performance, tracking, and platform-specific problems.
status: imported
order: 1
---

This section covers common issues encountered with Wix websites, organized by category. Use these guides to diagnose and resolve problems quickly.

## Common Issue Categories

### Performance Issues

Wix sites can face unique performance challenges due to the platform's architecture.

**Most Common Problems:**
- Slow Largest Contentful Paint (LCP)
- Cumulative Layout Shift (CLS) issues
- Heavy JavaScript execution
- Unoptimized images and media
- Third-party app overhead

**Solutions:**
- [LCP optimization for Wix](doc:wix/troubleshoot/slow-loading)
- [CLS fixes for Wix](doc:wix/troubleshoot/layout-shift)

### Tracking & Analytics Issues

Integration and event tracking problems specific to Wix's platform behavior.

**Most Common Problems:**
- Events not firing
- Duplicate tracking
- SPA navigation not tracked
- Missing ecommerce data
- GTM tags not loading

**Solutions:**
- [Events not firing troubleshooting](doc:wix/troubleshoot/events-not-firing)

## Quick Diagnostic Checklist

Before diving into specific guides, run through this checklist:

### Site Performance

- [ ] Run [PageSpeed Insights](https://pagespeed.web.dev/) on live URL
- [ ] Check Core Web Vitals in Google Search Console
- [ ] Test on mobile device (most Wix visitors are mobile)
- [ ] Verify Wix Turbo is enabled (Premium feature)
- [ ] Check for oversized images in Media Manager

### Tracking & Analytics

- [ ] Verify tracking code is published (not just saved)
- [ ] Test in incognito mode (disable ad blockers)
- [ ] Check browser console for JavaScript errors
- [ ] Use vendor-specific debuggers (GA4 DebugView, Meta Pixel Helper)
- [ ] Confirm only ONE installation method per tool

### Platform-Specific Checks

- [ ] Confirm Wix plan supports needed features (custom code requires Premium)
- [ ] Check if Velo is enabled (for advanced implementations)
- [ ] Verify published version matches editor version
- [ ] Test both Wix Editor and live site behavior
- [ ] Check for Wix platform status issues

## Wix Platform Limitations

Understanding Wix's limitations helps set realistic expectations:

### Architecture Limitations

1. **No staging environment** - All testing must be done carefully in production
2. **Limited DOM access** - Wix's structure is sandboxed
3. **SPA navigation** - AJAX page transitions require special tracking
4. **Custom code restrictions** - Only available on Premium plans
5. **No server-side rendering** - Everything is client-side

### Performance Limitations

1. **Platform JavaScript overhead** - Wix loads ~500KB+ of framework code
2. **Limited control over loading** - Cannot fully optimize critical path
3. **Third-party app impact** - Apps add overhead with limited control
4. **Image optimization constraints** - Some automatic, but not perfect
5. **No CDN configuration** - Wix manages CDN automatically

### Tracking Limitations

1. **No native data layer** - Must build custom with Velo
2. **Delayed code execution** - Custom code may load after Wix framework
3. **Limited Wix Events API** - Not all user actions are exposed
4. **Checkout tracking challenges** - Wix checkout is mostly closed
5. **No server-side tracking** - All tracking is client-side (blockable)

## Tools for Troubleshooting

### Performance Tools

- **[PageSpeed Insights](https://pagespeed.web.dev/)** - Core Web Vitals analysis
- **[WebPageTest](https://www.webpagetest.org/)** - Detailed performance testing
- **Chrome DevTools** - Network, Performance, and Lighthouse tabs
- **[GTmetrix](https://gtmetrix.com/)** - Performance monitoring
- **Wix Site Speed Dashboard** - Built-in performance metrics

### Tracking & Analytics Tools

- **[Google Tag Assistant](https://tagassistant.google.com/)** - GA4 and GTM debugging
- **[Meta Pixel Helper](https://chrome.google.com/webstore)** - Facebook Pixel verification
- **GTM Preview Mode** - Tag debugging before publishing
- **GA4 DebugView** - Real-time event monitoring
- **Browser DevTools Network Tab** - Request verification

### Wix-Specific Tools

- **Wix Editor Developer Tools** - Built-in debugging (Ctrl+Shift+D)
- **Velo Console** - Backend code testing
- **Wix Accessibility Tool** - Built-in accessibility checker
- **Wix SEO Assistant** - SEO issue identification

## Getting Help

### Wix Support Resources

1. **[Wix Support Center](https://support.wix.com/)** - Official documentation
2. **Wix Community Forum** - User discussions
3. **Wix Help Center** - Direct support (Premium plans)
4. **[Wix Velo Documentation](https://www.wix.com/velo/reference/)** - Code reference

### Third-Party Resources

1. **Stack Overflow** - Tag: `wix` or `wix-velo`
2. **Wix Subreddit** - Community discussions
3. **YouTube Wix Tutorials** - Visual guides
4. **Analytics vendor support** - GA4, Meta, GTM docs

## Reporting Issues

When seeking help, include:

1. **Wix plan type** (Free, Premium, Business, etc.)
2. **Editor type** (Wix Editor vs Wix Studio)
3. **Issue description** with screenshots
4. **Steps to reproduce**
5. **Browser and device** information
6. **Relevant code snippets** (if using Velo)
7. **Error messages** from console

### Console Error Collection

```javascript
// Open browser console (F12) and run:
console.log('Wix Site ID:', window.wixContext?.site?.siteId);
console.log('Platform:', navigator.userAgent);
console.log('Last errors:', window.onerror);
```

## Prevention Best Practices

### Performance

1. **Optimize images before upload** - Use WebP format when possible
2. **Limit third-party apps** - Each app adds overhead
3. **Enable Wix Turbo** - If on supported plan
4. **Minimize custom code** - Keep it lightweight
5. **Regular performance audits** - Monthly PageSpeed checks

### Tracking

1. **Test before publishing** - Use preview mode extensively
2. **Document implementations** - Keep tracking plan current
3. **Single source of truth** - One installation method per tool
4. **Monitor regularly** - Check analytics daily for anomalies
5. **Version control** - Document changes in GTM

### General Maintenance

1. **Regular backups** - Export site periodically (if possible)
2. **Update Wix apps** - Keep apps current
3. **Review analytics quarterly** - Ensure data accuracy
4. **Performance monitoring** - Track Core Web Vitals trends
5. **Team training** - Ensure everyone knows best practices

## Issue Priority Matrix

| Issue Type | Impact | Urgency | Action |
|------------|--------|---------|--------|
| Site completely down | Critical | Immediate | Contact Wix support |
| Tracking completely broken | High | Within 24h | See tracking troubleshooting |
| Poor Core Web Vitals | Medium | Within week | See performance guides |
| Minor tracking gaps | Low | Within month | Document and schedule fix |
| Cosmetic issues | Low | As time allows | Add to backlog |

## Next Steps

Based on your issue, proceed to the relevant guide:

### Performance Issues
- [Fix slow LCP on Wix](doc:wix/troubleshoot/slow-loading)
- [Resolve CLS issues](doc:wix/troubleshoot/layout-shift)

### Tracking Issues
- [Troubleshoot events not firing](doc:wix/troubleshoot/events-not-firing)

### Setup Guidance
- [Google Analytics setup](doc:google-analytics/setup/install)
- [GTM configuration](doc:google-tag-manager/setup/install)
- [Meta Pixel implementation](doc:meta-ads/setup/install)

## Emergency Contacts

### Critical Issues (Site Down)

1. **Wix Customer Care** - Via dashboard help center
2. **Wix Status Page** - Check for platform outages
3. **Your Wix account manager** - If on Enterprise plan

### Non-Critical Issues

1. **Wix Support Articles** - Self-service documentation
2. **Community Forums** - Peer assistance
3. **This documentation** - Platform-specific guidance

## Additional Resources

- [Wix Performance Best Practices](https://support.wix.com/en/article/performance-best-practices)
- [Core Web Vitals Documentation](https://web.dev/vitals/)
- [Google Analytics Help Center](https://support.google.com/analytics)
- [Meta Business Help Center](https://www.facebook.com/business/help)
