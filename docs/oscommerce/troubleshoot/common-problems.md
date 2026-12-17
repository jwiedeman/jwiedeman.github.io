---
title: Common problems
summary: Diagnose and fix common Oscommerce tracking issues.
status: imported
order: 1
---

Comprehensive troubleshooting guides for resolving common issues with OSCommerce analytics tracking and performance optimization.

## Common Issue Categories

### [Performance Issues](doc:webflow)
Optimize Core Web Vitals and page load speed for better user experience and SEO.

- **[LCP (Largest Contentful Paint)](doc:oscommerce/troubleshoot/slow-loading)** - Fix slow loading times
- **[CLS (Cumulative Layout Shift)](doc:oscommerce/troubleshoot/layout-shift)** - Eliminate layout shifts

### [Tracking Issues](doc:webflow)
Debug and fix analytics tracking problems.

- **[Events Not Firing](doc:oscommerce/troubleshoot/events-not-firing)** - Diagnose tracking failures

## Quick Diagnostics

### Is My Tracking Working?

**1. Check Browser Console**
```
F12 > Console tab
Look for errors (red text)
```

**2. Check Network Requests**
```
F12 > Network tab
Filter by: "collect" (GA4), "facebook" (Meta), "gtm" (GTM)
```

**3. Use Browser Extensions**
- **Meta Pixel Helper** - Verify Meta Pixel
- **Google Analytics Debugger** - Check GA4
- **Tag Assistant** - Validate GTM

### Is My Site Slow?

**Run PageSpeed Insights:**
```
https://pagespeed.web.dev/
Enter your store URL
Check mobile and desktop scores
```

**Key Metrics:**
- **LCP** - Should be < 2.5s
- **CLS** - Should be < 0.1
- **FID/INP** - Should be < 200ms

## OSCommerce-Specific Issues

### Issue 1: Old PHP Version

**Problem:** OSCommerce running on outdated PHP (5.x or older)

**Impact:**
- Security vulnerabilities
- Incompatible with modern tracking scripts
- Slow performance

**Solution:**
```bash
# Check current PHP version
php -v

# Upgrade to PHP 7.4+ or 8.0+
# Contact hosting provider or update server
```

### Issue 2: File Permission Errors

**Problem:** Can't modify header.php or template files

**Solutions:**
```bash
# Set proper file permissions (FTP/SSH)
chmod 644 catalog/includes/header.php
chmod 644 catalog/includes/footer.php

# Or for directories
chmod 755 catalog/includes/
```

### Issue 3: Cache Issues

**Problem:** Changes don't appear on site

**Solutions:**
1. Clear OSCommerce cache (if enabled)
2. Clear browser cache (Ctrl+Shift+Delete)
3. Clear server cache (contact hosting)
4. Hard refresh (Ctrl+F5)

### Issue 4: Database Errors

**Problem:** Tracking queries fail due to database issues

**Solutions:**
```php
// Check database connection
// File: catalog/includes/configure.php
define('DB_SERVER', 'localhost');
define('DB_SERVER_USERNAME', 'username');
define('DB_SERVER_PASSWORD', 'password');
define('DB_DATABASE', 'database_name');

// Test connection
mysqli_connect(DB_SERVER, DB_SERVER_USERNAME, DB_SERVER_PASSWORD, DB_DATABASE)
  or die('Database connection failed');
```

### Issue 5: Session Problems

**Problem:** Cart items lost, customer not staying logged in

**Impact:** Breaks conversion tracking, user experience

**Solutions:**
```php
// File: catalog/includes/configure.php

// Check session configuration
define('STORE_SESSIONS', 'mysql');  // or 'files'

// Ensure proper session path
define('SESSION_WRITE_DIRECTORY', '/tmp');

// Check session lifetime
ini_set('session.gc_maxlifetime', 3600);
```

## Legacy Platform Challenges

OSCommerce is an older platform with unique challenges:

### Limited Modern Support

- Fewer active developers
- Outdated documentation
- Limited extensions/modules
- Security concerns

### Recommendations

1. **Keep Updated** - Use latest stable OSCommerce version
2. **Regular Backups** - Before any modifications
3. **Security Patches** - Apply critical updates
4. **Consider Migration** - To modern platforms (WooCommerce, Shopify)

## Common Error Messages

### "Headers already sent"

```
Warning: Cannot modify header information - headers already sent
```

**Cause:** Output before header() call or PHP tags

**Solution:**
```php
// Remove any whitespace before <?php
// Check for echo/print before headers
// Ensure no BOM in files
```

### "Call to undefined function"

```
Fatal error: Call to undefined function tep_db_query()
```

**Cause:** Missing includes or database connection

**Solution:**
```php
// Ensure application_top.php is included
require('includes/application_top.php');
```

### "Parse error"

```
Parse error: syntax error, unexpected '}'
```

**Cause:** Missing brackets, quotes, or semicolons

**Solution:**
- Check PHP syntax carefully
- Use code editor with syntax highlighting
- Validate PHP code before saving

## Debugging Tools

### PHP Error Logging

Enable error logging to diagnose issues:

**File:** `catalog/includes/configure.php`

```php
// Enable error reporting
error_reporting(E_ALL);
ini_set('display_errors', 1);

// Log errors to file
ini_set('log_errors', 1);
ini_set('error_log', '/path/to/error.log');
```

### JavaScript Console Logging

Add debug output to track JavaScript issues:

```javascript
<script>
console.log('Tracking initialized');
console.log('Product ID:', productId);
console.log('dataLayer:', dataLayer);
</script>
```

### MySQL Query Debugging

Log database queries to find issues:

```php
// Temporary debugging
$query = "SELECT * FROM " . TABLE_PRODUCTS . " WHERE products_id = '" . (int)$id . "'";
error_log('Query: ' . $query);
$result = tep_db_query($query);
```

## Performance Testing Tools

### PageSpeed Insights
```
https://pagespeed.web.dev/
```

### GTmetrix
```
https://gtmetrix.com/
```

### WebPageTest
```
https://www.webpagetest.org/
```

### Chrome DevTools
```
F12 > Lighthouse tab > Generate report
```

## When to Seek Help

Consider professional help when:

1. **Security breach** - Immediate action required
2. **Site completely down** - Critical issue
3. **Complex modifications** - Beyond your expertise
4. **Migration needed** - Moving to new platform
5. **Performance optimization** - Requires server expertise

## Support Resources

### Official Resources

- **OSCommerce Forums** - [forums.oscommerce.com](https://forums.oscommerce.com/)
- **OSCommerce Docs** - [docs.oscommerce.com](http://docs.oscommerce.com/)
- **GitHub Repository** - [github.com/osCommerce](https://github.com/osCommerce)

### Community Resources

- **Stack Overflow** - Tag: [oscommerce]
- **Reddit** - r/ecommerce
- **Facebook Groups** - OSCommerce Community

### Professional Services

- OSCommerce developers for hire
- Migration specialists
- Security experts
- Performance optimization services

## Troubleshooting Checklist

Before requesting help, complete this checklist:

- [ ] Checked browser console for errors
- [ ] Verified code syntax is correct
- [ ] Cleared all caches (browser, server, OSCommerce)
- [ ] Tested on different browser
- [ ] Checked file permissions
- [ ] Reviewed recent changes
- [ ] Backed up site
- [ ] Documented error messages
- [ ] Checked PHP error logs
- [ ] Tested with tracking disabled

## Emergency Procedures

### Site Is Down

1. **Don't panic** - Check if it's just you (downforeveryoneorjustme.com)
2. **Check hosting** - Server might be down
3. **Review recent changes** - Restore from backup if needed
4. **Check error logs** - Look for fatal errors
5. **Contact support** - Hosting provider or developer

### Data Not Tracking

1. **Test immediately** - Use DebugView/Test Events
2. **Check recent changes** - What was modified?
3. **Verify tracking codes** - Still in header?
4. **Test on different page** - Isolated issue?
5. **Roll back if needed** - Restore from backup

## Prevention Best Practices

1. **Always backup** before changes
2. **Test on staging** before production
3. **Use version control** (Git)
4. **Document changes** for future reference
5. **Regular maintenance** and updates
6. **Monitor performance** with tools
7. **Review logs** regularly
8. **Keep contact info** for support

## Next Steps

- [Fix LCP Issues](doc:oscommerce/troubleshoot/slow-loading)
- [Fix CLS Issues](doc:oscommerce/troubleshoot/layout-shift)
- [Debug Tracking Problems](doc:oscommerce/troubleshoot/events-not-firing)
