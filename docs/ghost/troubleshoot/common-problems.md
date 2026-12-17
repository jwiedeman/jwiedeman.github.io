---
title: Common problems
summary: Common Ghost website issues, performance problems, and tracking errors with solutions
status: imported
order: 1
---

Ghost websites may encounter performance issues, tracking failures, and integration problems. This guide provides systematic approaches to diagnose and resolve common Ghost-specific issues.

## Common Issue Categories

### Performance Issues
- **Slow Page Load Times** - Theme optimization, image handling, CDN configuration
- **Large Contentful Paint (LCP)** - Hero images, theme CSS, Ghost Admin assets
- **Cumulative Layout Shift (CLS)** - Dynamic content loading, Portal widget, ads
- **First Input Delay (FID)** - Heavy JavaScript, tracking scripts, theme interactions
- **Time to First Byte (TTFB)** - Server configuration, database queries, caching

### Tracking and Analytics Issues
- **Events Not Firing** - GA4, Meta Pixel, GTM integration problems
- **Duplicate Tracking** - Multiple pixel fires, code injection conflicts
- **Missing Data** - Member context issues, cache problems, ad blockers
- **Incorrect Attribution** - Cross-domain tracking, referrer issues
- **Data Layer Errors** - GTM variable problems, Handlebars issues

### Integration Problems
- **Code Injection Failures** - Syntax errors, Ghost cache, Handlebars limitations
- **Theme Modification Issues** - Upload errors, activation failures, Ghost version conflicts
- **Ghost Portal Conflicts** - Member widget issues, payment failures, styling conflicts
- **API Rate Limits** - Content API throttling, Admin API restrictions
- **Webhook Failures** - Stripe integration issues, server connectivity problems

### Content and Member Issues
- **Member Access Problems** - Login failures, content visibility, tier restrictions
- **Email Delivery Issues** - Newsletter failures, SMTP configuration, bounce handling
- **Search Not Working** - Ghost search configuration, index problems
- **Image Optimization** - Large images, format issues, responsive images
- **SEO Problems** - Meta tags, structured data, sitemap generation

## Systematic Troubleshooting Approach

### Step 1: Identify the Problem

**Collect Information:**
- What is the expected behavior?
- What is the actual behavior?
- When did the problem start?
- Does it affect all users or specific segments?
- Is it reproducible consistently?

**Check Error Messages:**
```bash
# Self-hosted Ghost: Check logs
ghost log

# Or direct log access
tail -f /var/www/ghost/content/logs/*.log

# Browser console errors
# Open DevTools → Console
# Look for red error messages
```

### Step 2: Isolate the Cause

**Test in Different Contexts:**
- Incognito/private browsing (eliminates extensions)
- Different browsers (Chrome, Firefox, Safari)
- Different devices (desktop, mobile, tablet)
- Logged in vs. logged out (member context)
- Different networks (home, office, mobile data)

**Disable Potential Conflicts:**
- Temporarily remove code injection
- Test with default Ghost theme
- Disable browser extensions
- Pause CDN/caching temporarily

### Step 3: Review Recent Changes

**Check Ghost Admin:**
- Recent theme uploads
- Code injection modifications
- Integration additions
- Ghost version updates
- Member tier changes

**Review Analytics Platforms:**
- GTM container changes
- GA4 configuration updates
- Meta Pixel modifications
- Tag changes or deletions

### Step 4: Verify Configuration

**Ghost Settings:**
- **Settings → General** - Site URL, timezone, language
- **Settings → Code Injection** - Syntax errors, script conflicts
- **Settings → Labs** - Feature flags, API access
- **Settings → Integrations** - Active integrations, webhooks

**Theme Configuration:**
- Verify theme version compatibility
- Check `package.json` for Ghost version requirement
- Review `default.hbs`, `post.hbs`, `page.hbs` for errors

### Step 5: Test and Validate

**Performance Testing:**
- [Google PageSpeed Insights](https://pagespeed.web.dev/)
- [WebPageTest](https://www.webpagetest.org/)
- [GTmetrix](https://gtmetrix.com/)
- Chrome DevTools → Lighthouse

**Tracking Validation:**
- Google Tag Assistant
- Meta Pixel Helper
- GA4 DebugView
- GTM Preview Mode

## Quick Diagnostic Checklist

### Ghost Site Not Loading
- [ ] Check Ghost service status (`ghost status` for self-hosted)
- [ ] Verify DNS settings and domain configuration
- [ ] Check SSL certificate validity
- [ ] Review server resources (CPU, memory, disk space)
- [ ] Check database connection
- [ ] Review Ghost logs for errors

### Tracking Not Working
- [ ] Verify tracking code present in page source (View Source)
- [ ] Check browser console for JavaScript errors
- [ ] Test with ad blockers disabled
- [ ] Verify measurement IDs/pixel IDs correct
- [ ] Check GTM container published (if using GTM)
- [ ] Test in incognito mode
- [ ] Verify data layer populates (for GTM)

### Performance Issues
- [ ] Run Lighthouse audit
- [ ] Check image sizes and formats
- [ ] Review number of HTTP requests
- [ ] Test with caching disabled
- [ ] Verify CDN configuration
- [ ] Check for render-blocking resources
- [ ] Review JavaScript bundle size

### Member/Portal Issues
- [ ] Verify Ghost Members enabled (Settings → Membership)
- [ ] Check Stripe integration configured
- [ ] Test Portal in different browsers
- [ ] Review browser console for errors
- [ ] Verify email configuration
- [ ] Check member tier settings
- [ ] Test with different member states

## Common Ghost-Specific Issues

### Issue: Ghost Cache Not Clearing

**Symptoms:**
- Old content still showing after updates
- Code injection changes not appearing
- Theme modifications not visible

**For Ghost(Pro):**
```bash
# Ghost(Pro) automatically handles caching
# Wait 5-10 minutes for CDN refresh
# Or contact Ghost support to force cache clear
```

**For Self-Hosted:**
```bash
# Restart Ghost
ghost restart

# Clear Redis cache (if using Redis)
redis-cli FLUSHALL

# Clear Varnish cache (if using Varnish)
varnishadm ban req.url "~" "."

# Clear Nginx cache
rm -rf /var/cache/nginx/*
nginx -s reload
```

### Issue: Handlebars Helpers Not Working

**Symptoms:**
- `\{\{@member\}\}` not populating
- `\{\{#post\}\}` context missing
- Custom helpers undefined

**Solutions:**
- Verify helpers used in correct context (post.hbs vs. default.hbs)
- Check Ghost version supports the helper
- Review [Ghost Handlebars documentation](https://ghost.org/docs/themes/helpers/)
- Test in theme partials vs. code injection (limited support in code injection)

### Issue: Ghost Portal Not Appearing

**Symptoms:**
- Member signup widget missing
- Portal button doesn't open
- Portal styling broken

1. **Verify Members Enabled:**
   - Navigate to **Settings → Membership**
   - Ensure "Members" toggle is ON

2. **Check Portal Configuration:**
```javascript
// In browser console, check Portal settings
console.log(window.ghost);
// Should show Portal configuration
```

3. **Verify Portal Script Loads:**
```javascript
// Check for Portal script
console.log(document.querySelector('script[src*="portal"]'));
// Should return script element
```

4. **Fix Portal Styling Conflicts:**
```css
/* In theme CSS, ensure no conflicts */
.ghost-portal-frame {
  z-index: 9999 !important;
}
```

### Issue: Ghost Admin API Rate Limiting

**Symptoms:**
- 429 Too Many Requests errors
- API calls failing intermittently
- Webhook failures

**Rate Limits:**
- Content API: 10,000 requests per hour
- Admin API: 1,000 requests per hour

**Implement Rate Limiting:**
```javascript
const rateLimit = require('express-rate-limit');

const apiLimiter = rateLimit({
  windowMs: 60 * 60 * 1000, // 1 hour
  max: 900, // Stay under 1000/hour limit
  message: 'Too many requests, please try again later.'
});

app.use('/api/', apiLimiter);
```

**Cache API Responses:**
```javascript
const NodeCache = require('node-cache');
const cache = new NodeCache({ stdTTL: 600 }); // 10 minute cache

async function getCachedPosts() {
  const cached = cache.get('posts');
  if (cached) return cached;

  const posts = await api.posts.browse();
  cache.set('posts', posts);
  return posts;
}
```

## Ghost Version-Specific Issues

### Ghost 5.x Issues

**Theme Compatibility:**
- Ensure theme supports Ghost 5.x in `package.json`
- Update Handlebars syntax for new helpers
- Review breaking changes in [Ghost 5.0 migration guide](https://ghost.org/docs/migration/v5/)

**Member Tiers:**
- Ghost 5.x introduced multiple tiers
- Update tracking code for `@member.subscriptions` (array, not single object)
- Review tier-based content access

### Ghost 4.x to 5.x Migration

**Common Problems:**
```handlebars
{{!-- Ghost 4.x (deprecated) --}}
{{@member.subscription}}

{{!-- Ghost 5.x (correct) --}}
{{@member.subscriptions.[0]}}
```

## Debugging Tools and Resources

### Browser DevTools

**Console:**
```javascript
// Check for errors
// Open DevTools → Console → Look for red errors

// Verify tracking functions exist
console.log(typeof gtag); // "function"
console.log(typeof fbq);  // "function"
console.log(typeof dataLayer); // "object"
```

**Network Tab:**
```
// Monitor tracking requests
// DevTools → Network → Filter by "google-analytics" or "facebook"
// Verify requests send successfully (200 status)
```

**Application Tab:**
```
// Check cookies and localStorage
// DevTools → Application → Cookies
// Verify _ga, _fbp, ghost-members-ssr cookies
```

### Ghost CLI Diagnostics

```bash
# Check Ghost status
ghost status

# View Ghost logs
ghost log

# Run Ghost doctor (checks configuration)
ghost doctor

# Check Ghost version
ghost version

# Test database connection
ghost setup

# Update Ghost
ghost update
```

### Performance Monitoring

**Core Web Vitals:**
- LCP (Largest Contentful Paint): < 2.5s
- FID (First Input Delay): < 100ms
- CLS (Cumulative Layout Shift): < 0.1

**Monitoring Tools:**
- Google Search Console → Core Web Vitals report
- Chrome User Experience Report (CrUX)
- Real User Monitoring (RUM) tools

## Getting Additional Help

### Ghost Support Resources

**Official Documentation:**
- [Ghost Documentation](https://ghost.org/docs/)
- [Ghost Theme Documentation](https://ghost.org/docs/themes/)
- [Ghost API Documentation](https://ghost.org/docs/api/)

**Community Support:**
- [Ghost Forum](https://forum.ghost.org/)
- [Ghost GitHub Issues](https://github.com/TryGhost/Ghost/issues)
- [Ghost Twitter](https://twitter.com/ghost)

**Ghost(Pro) Support:**
- Email: support@ghost.org
- Available 24/7 for Ghost(Pro) customers
- Response time: Usually within 24 hours

### Analytics Platform Support

**Google Analytics:**
- [GA4 Help Center](https://support.google.com/analytics)
- [GA4 Community](https://www.en.advertisercommunity.com/t5/Google-Analytics-4/ct-p/google-analytics-4)

**Google Tag Manager:**
- [GTM Help Center](https://support.google.com/tagmanager)
- [GTM Community](https://www.en.advertisercommunity.com/t5/Google-Tag-Manager/ct-p/Google-Tag-Manager)

**Meta:**
- [Meta Business Help Center](https://www.facebook.com/business/help)
- [Meta for Developers](https://developers.facebook.com/)

## Specific Troubleshooting Guides

For detailed solutions to specific problems:

- [Performance - LCP Issues](doc:ghost/troubleshoot/slow-loading) - Ghost-specific LCP optimization
- [Performance - CLS Issues](doc:ghost/troubleshoot/layout-shift) - Fix layout shifts in Ghost
- [Tracking - Events Not Firing](doc:ghost/troubleshoot/events-not-firing) - Debug tracking issues

## Preventive Maintenance

### Regular Health Checks

**Weekly:**
- Review Ghost logs for errors
- Check uptime monitoring reports
- Verify backup completion
- Test critical user flows (signup, login, purchase)

**Monthly:**
- Run Lighthouse performance audit
- Review tracking accuracy in analytics platforms
- Test all integrations (Stripe, email, webhooks)
- Update Ghost and themes to latest versions
- Review and optimize database

**Quarterly:**
- Comprehensive security audit
- Review and update SSL certificates
- Performance optimization review
- User experience testing
- Disaster recovery testing

### Monitoring Setup

**Uptime Monitoring:**
- [UptimeRobot](https://uptimerobot.com/)
- [Pingdom](https://www.pingdom.com/)
- [StatusCake](https://www.statuscake.com/)

**Error Tracking:**
- [Sentry](https://sentry.io/)
- [Rollbar](https://rollbar.com/)
- [Bugsnag](https://www.bugsnag.com/)

**Performance Monitoring:**
- [New Relic](https://newrelic.com/)
- [Datadog](https://www.datadoghq.com/)
- Google Search Console

## Related Resources

- [Global Troubleshooting Guide](doc:concepts/tracking) - Universal troubleshooting concepts
- [Ghost Documentation](https://ghost.org/docs/) - Official Ghost documentation
- [Ghost Forum](https://forum.ghost.org/) - Community support
