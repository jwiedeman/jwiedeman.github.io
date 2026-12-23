---
title: Add scripts and tags
summary: On Cloud Platform the script goes into Drupal and has to get past Varnish; on Source CMS there is a Tag Manager field and a strict security policy.
status: proven
checked: 2026-12-22
sources:
  - url: https://docs.acquia.com/acquia-cloud-platform/using-environment-variables
    quotes:
      - 'The variable that indicates whether this environment is a production environment.'
      - 'undefined for non-production'
      - 'Site Factory-specific values for each environment, such as 01live or 01test'
  - url: https://docs.acquia.com/acquia-cloud-platform/stripping-query-strings-varnish
    quotes:
      - 'strips the query strings from popular web analytics software packages and then stores a cached version of the page according to the base URL'
      - 'header that contains the query string parameters to the HTTP request'
      - 'https://www.example.com/path/to/page?_ga=1.000001'
      - 'This module allows you to add X-Acquia-Stripped-Query to the Vary header'
  - url: https://docs.acquia.com/acquia-cloud-platform/varnish-headers
    quotes:
      - 'The query strings that have been stripped from the URL, if any.'
      - 'depending on whether or not the item was served from the Varnish cache'
      - 'The amount of time the served item was in the cache, in seconds.'
      - 'curl -sSLIXGET urlname'
  - url: https://docs.acquia.com/acquia-cloud-platform/help/93296-handling-redirects-while-keeping-web-analyticsutm-query-parameters
    quotes:
      - 'if your application requires issuing redirects that need to keep these parameters, then you will need to implement some additional strategies'
      - 'This redirect is a 302 to avoid caching at the Varnish layer.'
      - 'redirects, built using the Redirect module'
      - 'RewriteCond %{HTTP:X-Acquia-Stripped-Query} .+'
      - 'Because this option requires that you turn off Drupal page caching for parts or all of your site'
  - url: https://docs.acquia.com/acquia-cloud-platform/disabling-new-relic-agent-injection
    quotes:
      - 'The New Relic service injects a small JavaScript agent into pages'
      - 'newrelic_disable_autorum();'
  - url: https://docs.acquia.com/acquia-cloud-platform/help/93161-new-relic-browser-monitoring-not-working-under-drupal-102
    quotes:
      - 'automatic injection of the Browser-side tracking Javascript code becomes disabled whenever that header is present'
  - url: https://docs.acquia.com/source-cms/google-tag-manager
    quotes:
      - 'field, enter your GTM Container ID'
      - 'Tags load only on a public website. They do not load while you edit or preview pages.'
      - 'If you load the same container in two places, the analytics data is counted two times.'
      - 'Leave the Paths field empty to load the container on every public page.'
      - 'administer site settings permission to read or change GTM settings'
  - url: https://docs.acquia.com/source-cms/html-snippets
    quotes:
      - 'the system assigns a cryptographic nonce to each script tag'
      - 'Replace the standard GTM snippet in HTML snippets to capture the platform-generated nonce.'
      - 'GTM Custom JavaScript variables do not work on Acquia Source CMS sites.'
      - 'tag types do not receive a nonce. CSP blocks these scripts to maintain site security.'
      - 'Standard market analysis tags and analytics in GTM work without additional configuration.'
      - 'Permission required: Administer HTML snippet'
  - url: https://docs.acquia.com/acquia-cloud-platform/using-varnish
    quotes:
      - 'by caching anonymous user connections and serving them from memory'
  - url: https://docs.acquia.com/acquia-cloud-platform/cookies-and-varnish
    quotes:
      - 'Any response with a session cookie in the Cookie header is not stored in the Varnish cache.'
order: 1
---

Cloud Platform hosts your Drupal site, so the script goes into Drupal. Add it [in Drupal](doc:drupal/setup/add-scripts), or put [Google Tag Manager in Drupal](doc:drupal/with/google-tag-manager) once and add tags there. This page covers what Acquia changes about that. If the site is on Source CMS, go to [Source CMS](#source-cms).

## Load it in production only

Development and staging are copies of the site, so a tag placed in code sends test traffic to your real reports. Acquia sets `AH_PRODUCTION` to `1` on production and leaves it undefined elsewhere.[^1] In a module's `hook_page_attachments()`:

```php
if (getenv('AH_PRODUCTION') !== '1') {
  return;
}
```

We have not run this sample. Prefer this variable to comparing `AH_SITE_ENVIRONMENT` with `prod`, because that name is different on Site Factory, where production is called something like `01live`.[^1]

A tag added in Drupal's interface is stored in the database. Copying the production database to staging brings the tag along, so exclude the staging hostnames in the tag manager as well.

## See it on the live site

Visitors who are not signed in usually get a stored page from Varnish.[^9] After deploying, rebuild Drupal's cache and then [clear Varnish](doc:acquia/troubleshoot/common-problems#a-change-does-not-show). Check with:

```bash
curl -sSLIXGET https://www.example.com/
```

`X-Cache` says `HIT` or `MISS`, and `Age` is how many seconds the copy has been stored.[^3] Test signed out. A signed-in editor bypasses Varnish and can see a newer page than visitors do.[^10]

## Campaign parameters never reach Drupal

Varnish removes well-known analytics parameters, such as `utm_source`, `utm_medium` and `_ga`, before it looks up the page. All campaign links then share one stored copy.[^2]

- **Browser tags are not affected.** The address bar still shows the full URL, and that is what they read.
- **PHP code is.** The parameters arrive in a request header, `X-Acquia-Stripped-Query`, instead of the URL.[^2] A form that saves `utm_source` on the server stays empty. Read the value in the browser and put it in a hidden field.
- **Redirects lose them.** If Drupal or `.htaccess` redirects the visitor, the new address no longer has the parameters unless you add them back.[^4] The browser tag then sees a visit with no campaign.

Acquia's page gives examples, not the full list. To test a parameter, request a page with it and look for `X-Acquia-Stripped-Query` among the response headers, where Acquia says the removed part is shown.[^3]

### Keep parameters through a redirect

The best fix is to link to the final `https://` address in ads and emails, so there is no redirect. For an HTTP to HTTPS redirect in `.htaccess`, Acquia gives this example and says to adapt it:[^4]

```apache
RewriteCond %{HTTPS} off
RewriteCond %{HTTP:X-Forwarded-Proto} !https
RewriteCond %{HTTP:X-Acquia-Stripped-Query} .+
RewriteRule ^(.*)$ https://%{HTTP_HOST}%{REQUEST_URI}?%{HTTP:X-Acquia-Stripped-Query} [L,R=302]
```

It uses a 302 on purpose, because Varnish would store a 301 with one visitor's parameters in it. For redirects made with Drupal's Redirect module, Acquia points to the Acquia Analytics Redirects module. It needs Drupal's page caching turned off for part or all of the site.[^4]

## A script you did not add

Code that starts with `window.NREUM` or loads from New Relic can come from Acquia's monitoring, which adds a small script to pages.[^5] It does this automatically only when the response has no `Content-Length` header. Drupal has sent that header since 10.2, so on current sites the script is usually absent unless someone put it there.[^6]

If it conflicts with something, Acquia's documentation shows how to call `newrelic_disable_autorum()` in `settings.php` for chosen paths.[^5]

## Source CMS

Source CMS has fields for this, and no code access.

**Google Tag Manager.** Open the site with **Edit Site**, then **Configuration → Search and metadata → Google Analytics**. Enter the ID in **Google Tag Manager Container ID** and click **Connect**. Leave the paths empty to load it on every public page. It does not load while you edit or preview. You need the `administer site settings` permission.[^7]

**Other scripts.** Use **Configuration → Search and metadata → HTML Snippet**, which needs the Administer HTML snippet permission.[^8] Do not paste the Tag Manager snippet here as well, or everything is counted twice.[^7]

Source CMS blocks scripts it does not recognize. That changes what works inside Tag Manager:[^8]

| In Tag Manager | On Source CMS |
|---|---|
| Built-in analytics and marketing tags | Work |
| Custom HTML tags | Blocked, unless you pass the page's security nonce to each tag. For that the container must load from HTML Snippets, with Acquia's modified snippet, instead of from the container ID field |
| Custom JavaScript variables | Do not work. Use a variable template |

If you have only one or two Custom HTML tags, move them to HTML Snippets, where Acquia adds the nonce for you.[^8]
