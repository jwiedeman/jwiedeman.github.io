---
title: Common problems
summary: Comprehensive troubleshooting guide for Magento 2 performance issues, tracking problems, and common configuration challenges.
status: imported
order: 1
---

This guide covers common Magento 2 and Adobe Commerce issues, from Core Web Vitals optimization to analytics tracking problems. Find solutions for performance bottlenecks, configuration errors, and implementation challenges.

## **Common Issue Categories**

### **Performance Issues**

**Core Web Vitals:**
- **[Largest Contentful Paint (LCP)](doc:magento/troubleshoot/slow-loading)** - Slow page loading, image optimization, caching
- **[Cumulative Layout Shift (CLS)](doc:magento/troubleshoot/layout-shift)** - Layout instability, image dimensions, font loading

**General Performance:**
- Slow page load times
- High server response time (TTFB)
- JavaScript blocking issues
- CSS render blocking

### **Tracking & Analytics Issues**

- **[Events Not Firing](doc:magento/troubleshoot/events-not-firing)** - GA4, GTM, Meta Pixel tracking problems
- Data layer not populating
- Conversion tracking failures
- Duplicate event tracking

### **Configuration Issues**

- Cache problems (FPC, Varnish, Redis)
- Module conflicts
- RequireJS errors
- KnockoutJS binding issues

## **Quick Diagnostics**

### **Performance Diagnostics**

#### **1. Check Magento Mode**
```bash
php bin/magento deploy:mode:show
```
**Expected:** Production mode for live sites
**Fix:**
```bash
php bin/magento deploy:mode:set production
```

#### **2. Verify Caching Status**
```bash
php bin/magento cache:status
```
**Expected:** All caches enabled
**Fix:**
```bash
php bin/magento cache:enable
php bin/magento cache:flush
```

#### **3. Check Indexers**
```bash
php bin/magento indexer:status
```
**Expected:** All indexes up-to-date
**Fix:**
```bash
php bin/magento indexer:reindex
```

#### **4. Test Full Page Cache**
```bash
curl -I https://your-store.com/
```
**Look for:** `X-Magento-Cache-Control: max-age=86400, public, s-maxage=86400`

### **Tracking Diagnostics**

#### **1. Check JavaScript Console**
Open browser DevTools > Console tab
**Look for:** JavaScript errors, failed network requests

#### **2. Verify Network Requests**
DevTools > Network tab
**Look for:** Analytics requests to:
- `google-analytics.com/collect`
- `googletagmanager.com/gtm.js`
- `facebook.com/tr`

#### **3. Test Data Layer**
Console:
```javascript
console.log(window.dataLayer);
```
**Expected:** Array with event objects

#### **4. Validate GTM Preview**
- Enable GTM Preview mode
- Visit store
- Check Tags Fired tab

## **Common Error Messages**

### **1. "There has been an error processing your request"**

**Causes:**
- Exception in code
- Database connection issues
- File permissions

**Diagnosis:**
```bash
tail -f var/log/system.log
tail -f var/log/exception.log
```

**Solutions:**
- Check error logs for specific error
- Verify database credentials in `app/etc/env.php`
- Fix file permissions:
  ```bash
  find var generated pub/static pub/media app/etc -type f -exec chmod 664 {} \;
  find var generated pub/static pub/media app/etc -type d -exec chmod 775 {} \;
  ```

### **2. "The page isn't redirecting properly"**

**Causes:**
- Redirect loop in configuration
- SSL/HTTPS misconfiguration
- Web server rewrite issues

**Solutions:**
- Check base URLs:
  ```bash
  php bin/magento config:show web/unsecure/base_url
  php bin/magento config:show web/secure/base_url
  ```
- Verify SSL settings in Admin:
  ```
  Stores > Configuration > General > Web > Secure
  ```
- Check `.htaccess` rewrite rules

### **3. "404 Error" on Admin Panel**

**Causes:**
- Custom admin URL not configured
- Web server rewrite issues
- Static content deployment missing

**Solutions:**
- Check admin path:
  ```bash
  php bin/magento info:adminuri
  ```
- Enable rewrites in `.htaccess`
- Deploy static content:
  ```bash
  php bin/magento setup:static-content:deploy
  ```

## **Performance Troubleshooting Tools**

### **1. Magento Profiler**

Enable built-in profiler:

**File:** `index.php` or `pub/index.php`
```php
\Magento\Framework\Profiler::applyConfig([
    'drivers' => [
        [
            'type' => 'html',
            'output' => ''
        ]
    ]
], BP, false);
```

### **2. New Relic APM**

Monitor application performance:
- Install New Relic PHP agent
- Configure in Magento:
  ```bash
  php bin/magento config:set newrelicreporting/general/enable 1
  ```

### **3. Blackfire.io**

Profile PHP performance:
```bash
blackfire curl https://your-store.com/
```

### **4. Chrome DevTools**

**Performance Tab:**
- Record page load
- Analyze waterfall
- Identify bottlenecks

**Lighthouse:**
- Run audit (Performance, Accessibility, Best Practices, SEO)
- Review recommendations

## **Caching Issues**

### **Full Page Cache (FPC) Not Working**

**Symptoms:**
- Pages always dynamic
- No performance improvement
- X-Magento-Cache-Control header missing

1. **Enable FPC:**
   ```bash
   php bin/magento config:set system/full_page_cache/caching_application 1
   php bin/magento cache:enable full_page
   ```

2. **Check cache type:**
   ```
   Stores > Configuration > Advanced > System > Full Page Cache
   ```
   - Set to "Built-in" or "Varnish"

3. **Verify cache hits:**
   ```bash
   curl -I https://your-store.com/
   ```
   Look for: `X-Magento-Cache-Debug: HIT`

### **Varnish Not Caching**

**Diagnosis:**
```bash
varnishstat -1 | grep MAIN.cache_hit
```

1. **Export Varnish VCL:**
   ```bash
   php bin/magento varnish:vcl:generate --export-version=6 > varnish.vcl
   ```

2. **Reload Varnish:**
   ```bash
   systemctl reload varnish
   ```

3. **Check Varnish config:**
   ```
   Stores > Configuration > Advanced > System > Full Page Cache
   ```
   - Caching Application: Varnish
   - Backend Host: localhost
   - Backend Port: 8080

### **Redis Issues**

**Test connection:**
```bash
redis-cli ping
```
**Expected:** `PONG`

**Check Redis stats:**
```bash
redis-cli info stats
```

**Clear Redis cache:**
```bash
redis-cli flushall
```

## **JavaScript & RequireJS Issues**

### **RequireJS Errors**

**Common errors:**
- "Mismatched anonymous define() module"
- "Script error for..."
- Module load timeout

1. **Clear RequireJS cache:**
   ```bash
   rm -rf pub/static/frontend/
   rm -rf var/view_preprocessed/
   php bin/magento setup:static-content:deploy
   ```

2. **Disable JS bundling:**
   ```bash
   php bin/magento config:set dev/js/enable_js_bundling 0
   ```

3. **Check requirejs-config.js:**
   - Verify paths are correct
   - Check for circular dependencies
   - Ensure shim configurations are valid

### **KnockoutJS Binding Errors**

**Error:** "Unable to process binding"

1. **Check template syntax:**
   ```html
   <!-- Correct -->
   <!-- ko if: isVisible -->
   <div data-bind="text: message"></div>
   <!-- /ko -->
   ```

2. **Verify data structure:**
   - Ensure observables are properly initialized
   - Check for undefined variables

3. **Clear generated code:**
   ```bash
   rm -rf generated/code/
   php bin/magento setup:di:compile
   ```

## **Database Issues**

### **Slow Queries**

**Enable query logging:**

**File:** `app/etc/env.php`
```php
'db' => [
    'connection' => [
        'default' => [
            'profiler' => [
                'enabled' => 1,
                'class' => '\Magento\Framework\DB\Profiler'
            ]
        ]
    ]
]
```

**Analyze slow queries:**
```bash
tail -f var/log/db.log
```

**Solutions:**
- Add indexes to frequently queried columns
- Optimize queries
- Enable MySQL query cache
- Upgrade to Elasticsearch for catalog search

### **Database Connection Errors**

**Error:** "SQLSTATE[HY000] [2002] Connection refused"

1. **Check MySQL is running:**
   ```bash
   systemctl status mysql
   ```

2. **Verify credentials:**
   **File:** `app/etc/env.php`
   ```php
   'db' => [
       'connection' => [
           'default' => [
               'host' => 'localhost',
               'dbname' => 'magento',
               'username' => 'magento_user',
               'password' => 'password',
               'active' => '1'
           ]
       ]
   ]
   ```

3. **Test connection:**
   ```bash
   mysql -u magento_user -p -h localhost magento
   ```

## **Elasticsearch Issues**

### **Catalog Search Not Working**

**Verify Elasticsearch:**
```bash
curl http://localhost:9200/_cluster/health?pretty
```

**Check Magento configuration:**
```
Stores > Configuration > Catalog > Catalog > Catalog Search
```
- Search Engine: Elasticsearch 7

**Reindex catalog:**
```bash
php bin/magento indexer:reindex catalogsearch_fulltext
```

## **Module Conflicts**

### **Identifying Conflicts**

**Check for duplicate modules:**
```bash
php bin/magento module:status
```

**Disable problematic module:**
```bash
php bin/magento module:disable Vendor_Module
php bin/magento setup:upgrade
```

**Check for di.xml conflicts:**
- Review preference overrides
- Check plugin order
- Verify class rewrites

## **Common CLI Commands**

### **Maintenance Mode**
```bash
# Enable
php bin/magento maintenance:enable

# Disable
php bin/magento maintenance:disable

# Check status
php bin/magento maintenance:status
```

### **Cache Management**
```bash
# Flush cache
php bin/magento cache:flush

# Clean cache
php bin/magento cache:clean

# Disable all caches (for debugging)
php bin/magento cache:disable
```

### **Deployment**
```bash
# Full deployment
php bin/magento setup:upgrade
php bin/magento setup:di:compile
php bin/magento setup:static-content:deploy -f
php bin/magento cache:flush
```

## **Getting Help**

### **Magento Logs**

Check these log files:
```bash
var/log/system.log      # General system logs
var/log/exception.log   # Exception traces
var/log/debug.log       # Debug information
var/report/            # Error reports
```

### **Enable Developer Mode**

For detailed error messages:
```bash
php bin/magento deploy:mode:set developer
```

**Note:** Never use developer mode in production!

### **Community Resources**

- **[Magento Stack Exchange](https://magento.stackexchange.com/)** - Q&A community
- **[Magento DevDocs](https://devdocs.magento.com/)** - Official documentation
- **[Magento Forums](https://community.magento.com/)** - Community forums
- **[GitHub Issues](https://github.com/magento/magento2/issues)** - Bug tracking

## **Next Steps**

- **[LCP Optimization](doc:magento/troubleshoot/slow-loading)** - Fix slow loading times
- **[CLS Fixes](doc:magento/troubleshoot/layout-shift)** - Resolve layout shifts
- **[Tracking Issues](doc:magento/troubleshoot/events-not-firing)** - Debug analytics problems

## **Prevention Best Practices**

### **Regular Maintenance**

1. **Keep Magento Updated:**
   ```bash
   composer update
   php bin/magento setup:upgrade
   ```

2. **Monitor Logs:**
   ```bash
   tail -f var/log/*.log
   ```

3. **Regular Backups:**
   - Database backups
   - Code backups
   - Media file backups

4. **Performance Monitoring:**
   - Use APM tools (New Relic, Datadog)
   - Monitor server resources
   - Track Core Web Vitals

### **Development Best Practices**

- Use version control (Git)
- Test in staging before production
- Follow Magento coding standards
- Use proper dependency injection
- Implement comprehensive logging
- Write unit and integration tests
