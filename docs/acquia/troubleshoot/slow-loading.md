---
title: Slow loading (LCP)
summary: On Acquia the first question is whether visitors get the page from Varnish. Find what keeps it out, store pages longer, and purge them when content changes.
status: proven
checked: 2026-12-22
sources:
  - url: https://docs.acquia.com/acquia-cloud-platform/varnish-headers
    quotes:
      - 'depending on whether or not the item was served from the Varnish cache'
      - 'If the age is zero, the item was not served from the Varnish cache.'
      - 'curl -sSLIXGET urlname'
  - url: https://docs.acquia.com/acquia-cloud-platform/help/92591-varnish-cache-hits-and-drupal-cache-miss
    quotes:
      - 'header is not necessarily providing up-to-date information'
  - url: https://docs.acquia.com/acquia-cloud-platform/help/94636-varnish-not-caching-my-site
    quotes:
      - 'value has been set to 0, under the Performance section'
      - 'Having a basic authentication/shield in place will prevent varnish from caching the site.'
      - 'This can be unintentionally set via an uncached View, for example.'
  - url: https://docs.acquia.com/acquia-cloud-platform/cookies-and-varnish
    quotes:
      - 'Any response with a session cookie in the Cookie header is not stored in the Varnish cache.'
      - 'Acquia recommends that you avoid more than ten variations of each response.'
  - url: https://docs.acquia.com/acquia-cloud-platform/modules-and-applications-incompatible-cloud-platform
    quotes:
      - 'for anonymous visitors using pages that contain H5P elements. This bypasses Varnish caching in all future requests for those anonymous users.'
  - url: https://docs.acquia.com/acquia-cloud-platform/modules-use-caution-cloud-platform
    quotes:
      - 'This has a time-based session variable that can make pages uncacheable by Drupal or Varnish caches.'
      - 'reCAPTCHA Require session cookies to be set, preventing Varnish from caching pages.'
      - 'Disabling this module reduces complexity and makes it easier to troubleshoot caching-related issues.'
  - url: https://docs.acquia.com/acquia-cloud-platform/configuring-drupal-cache-settings-varnish
    quotes:
      - 'the only setting that affects the Varnish cache is the Browser and Proxy cache maximum age field'
      - 'A reasonable value is 6 hours to 12 hours.'
  - url: https://docs.acquia.com/acquia-cloud-platform/help/92966-using-acquia-purge-cache-tags-invalidation-current-drupal-version
    quotes:
      - 'We recommend that you increase your TTL/max-age to 1 month at a minimum.'
      - 'You should always use the latest (non-dev) available release.'
      - 'drush purge-diagnostics'
  - url: https://docs.acquia.com/acquia-cloud-platform/help/94686-purge-module-invalidating-varnish-too-frequently
    quotes:
      - 'Most commonly the tags which are causing this problem are node_list and views_data.'
      - 'This should stop those specific tags from invalidating your site'
  - url: https://docs.acquia.com/acquia-cloud-platform/cloud-platform-cdn
    quotes:
      - 'Platform CDN is available only for eligible Acquia Cloud Enterprise accounts.'
      - 'Session objects, such as objects with session cookies, are not stored in cache.'
      - 'does not support the use of multiple different WAFs, CDNs, or both in a layered approach'
  - url: https://docs.acquia.com/acquia-cloud-platform/bigpipe-and-cloud-platform
    quotes:
      - 'Websites already cached in Varnish will not see performance improvements from the BigPipe technique'
      - 'Acquia recommends Cloud Platform subscribers also use the'
  - url: https://packages.drupal.org/files/packages/8/p2/drupal/big_pipe_sessionless.json
    quotes:
      - '"drupal/core":"^9 || ^10"'
  - url: https://docs.acquia.com/source-cms/platform-cdn-management
    quotes:
      - 'Platform CDN is active by default for all Source CMS sites.'
      - 'Visitors geographically distant from the Acquia data center can experience higher latency.'
order: 3
---

A page from Varnish skips Drupal completely, so the server answers fast. If your pages are slow to start, first find out how many visitors get that copy. If the server already answers fast and the main image is late, the cause is in the theme, and the [Drupal page on slow loading](doc:drupal/troubleshoot/slow-loading) is the place to look.

## Check a page

Run this twice, on a page where visitors land:

```bash
curl -sSLIXGET https://www.example.com/landing-page
```

| Header | Meaning |
|---|---|
| `X-Cache: HIT` | Served from Varnish |
| `X-Cache: MISS` both times | Something keeps it out of Varnish |
| `Age: 0` | Not from Varnish. A higher number is its age in seconds[^1] |
| `X-Drupal-Cache: MISS` together with `X-Cache: HIT` | Normal. The Drupal header was stored with the page and is out of date[^2] |

## What keeps pages out of Varnish

- **The maximum age is zero** on Drupal's Performance page.[^3]
- **A password in front of the site**, such as the Shield module.[^3] That is right on staging, and it means speed tests on staging tell you little about production.
- **One uncached part.** A single View with caching turned off can mark the whole page as not to be stored.[^3]
- **A session cookie.** Any visitor who has one gets every page from Drupal.[^4] Some modules set it for people who never signed in.

Modules to check for that last one:

| Module | Effect |
|---|---|
| H5P | After one page with H5P content, that visitor bypasses Varnish on every later page[^5] |
| reCAPTCHA | Needs a session cookie, so the page is not stored[^6] |
| Honeypot | The time limit makes pages uncacheable. Without that option there is no effect[^6] |

A form with reCAPTCHA or a Honeypot time limit in the footer or a site-wide popup keeps every page that shows it out of Varnish. Keep such forms on their own page.

## Store pages longer and purge them

The one Drupal setting that Varnish follows is **Browser and proxy cache maximum age**, at `/admin/config/development/performance`.[^7]

- **Without automatic purging**, Acquia suggests 6 to 12 hours.[^7] Changes take up to that long to reach visitors.
- **With the Purge and Acquia Purge modules**, Drupal tells Varnish which pages changed, and Acquia recommends at least one month.[^8] A longer time matters most for pages that few people visit, because with a short one their copy has usually expired.

After installing them, run `drush purge-diagnostics` to see whether the setup is complete.[^8]

If pages still fall out of Varnish too soon, the purging may be too broad. Two tags, `node_list` and `views_data`, are the usual cause. You can exclude them in the settings of the **Core tags queuer**.[^9] The cost is that listing pages update only when they expire.

Acquia also suggests turning off Drupal's own Internal Page Cache, since Varnish does the same job and one layer less is easier to debug.[^6]

## CDN

Varnish runs in the region where the site is hosted, so distant visitors still wait for the trip. A CDN fixes that part.[^13] Platform CDN is only for eligible Enterprise accounts. Acquia does not support putting a second CDN or firewall service in front of it.[^10] On Source CMS it is on by default.[^13]

A CDN does not help pages that cannot be stored. Platform CDN skips pages with a session cookie just as Varnish does,[^10] so fix those first.

## Advice that no longer fits

Acquia's documentation recommends the Sessionless BigPipe module to speed up the first request for a page.[^11] Its current release only supports Drupal 9 and 10.[^12] On Drupal 11 or later, leave it out. BigPipe itself does nothing for pages that come from Varnish.[^11]
