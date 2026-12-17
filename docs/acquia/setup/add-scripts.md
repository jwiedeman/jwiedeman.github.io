---
title: Add scripts and tags
summary: Acquia hosts Drupal, so scripts go in the Drupal site; Varnish caching and campaign parameters need attention.
status: imported
sources:
  - https://docs.acquia.com/acquia-cloud-platform/stripping-query-strings-varnish
  - https://docs.acquia.com/acquia-cloud-platform/varnish-headers
  - https://docs.acquia.com/acquia-cloud-platform/help/92351-nr-1169minjs-being-injected-acquia
  - https://docs.acquia.com/acquia-cloud-platform/help/94371-varnish-header-limits-acquia-cloud
order: 1
---

Acquia Cloud Platform runs your Drupal code. It has no field for site-wide scripts. Add the script in [Drupal](doc:drupal), usually with a small custom module:

```yaml
# example_tag.libraries.yml
tag:
  header: true
  js:
    https://example.com/tag.js: { type: external, attributes: { async: true } }
```

```php
<?php
// example_tag.module
function example_tag_page_attachments(array &$attachments) {
  if (!\Drupal::service('router.admin_context')->isAdminRoute()) {
    $attachments['#attached']['library'][] = 'example_tag/tag';
    $attachments['#cache']['contexts'][] = 'route';
  }
}
```

Deploy the code, then rebuild Drupal's cache with `drush cr`.

## Only in production

Acquia names the environment in the `AH_SITE_ENVIRONMENT` variable. Add this at the start of the function to keep tags off development and staging:

```php
if (getenv('AH_SITE_ENVIRONMENT') !== 'prod') {
  return;
}
```

## Varnish

Pages for anonymous visitors are usually served from Varnish.

- A new script does not appear until cached pages expire or are purged. The `X-Cache` response header shows `HIT` or `MISS`, and `Age` shows how old the copy is.
- Anything PHP prints about the visitor is frozen into the cached page. Read it in the browser instead.

**Campaign parameters never reach Drupal.** Varnish removes common analytics parameters such as `utm_source` and `_ga` before it looks up the page. Tags in the browser still see them, because the address bar is unchanged. PHP code does not. Acquia passes the removed part in the `X-Acquia-Stripped-Query` request header. A redirect made by Drupal also loses the parameters unless you add them back, and that does affect browser tags.

## Content Security Policy

Acquia injects a New Relic script for monitoring, so a policy written only for your own code reports violations from `js-agent.newrelic.com`. Allow it, or turn the injection off. Manage the policy with Drupal's Content-Security-Policy or Security Kit module. Keep it short: Acquia limits the size and number of response headers, and going over returns a 503 error.

## Check that it works

Run `curl -sI` on a live page to see whether it came from cache, then load it signed out and look for `tag.js`. Signed-in users normally bypass Varnish, so a test while signed in proves little.
