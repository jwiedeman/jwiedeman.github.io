---
title: 'Slow loading and layout shift'
summary: 'For slow pages (LCP), check whether visitors get them from Varnish, store them longer and purge on change. For layout shift (CLS), check Sitewide Alert and the Wingify script.'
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
  - url: https://docs.acquia.com/source-cms/platform-cdn-management
    quotes:
      - 'Platform CDN is active by default for all Source CMS sites.'
      - 'Visitors geographically distant from the Acquia data center can experience higher latency.'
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
  - url: https://git.drupalcode.org/project/sitewide_alert/-/raw/3.1.2/README.md
    quotes:
      - 'By default, alerts load via JavaScript after the page loads.'
      - 'You want to eliminate Cumulative Layout Shift (CLS) when alerts appear'
      - 'appear until the external cache expires.'
  - url: https://git.drupalcode.org/project/sitewide_alert/-/raw/3.1.2/src/Form/SitewideAlertConfigForm.php
    quotes:
      - 'Render alerts server-side (reduces layout shift) - Experimental'
      - 'Automatically Update (Refresh) Alerts'
      - 'the browser will periodically check and display any added, removed, or updated alerts'
      - 'Adding, editing, or removing an alert will invalidate cached pages site-wide.'
  - url: https://git.drupalcode.org/project/sitewide_alert/-/raw/3.1.2/config/install/sitewide_alert.settings.yml
    quotes:
      - 'refresh_interval: 15'
      - 'automatic_refresh: true'
      - 'server_side_render: false'
  - url: https://git.drupalcode.org/project/acquia_vwo/-/raw/1.1.1/src/Service/Context/PageContext.php
    quotes:
      - "hide_element='body'"
      - 'opacity:0 !important'
  - url: https://git.drupalcode.org/project/acquia_vwo/-/raw/1.1.1/src/Form/SettingsForm.php
    quotes:
      - 'A/B Test Download Timeout'
      - 'If no settings arrive within this period, your original page will be displayed without tests. Default: 2000 ms.'
  - url: https://help.wingify.com/hc/en-us/articles/59219044586265-Why-Do-I-Notice-a-Page-Flicker-When-the-Wingify-Test-Page-is-Loading
    quotes:
      - 'When the tag manager is set to Asynchronous code, your visitors might see a flicker in the variations loaded.'
      - 'Ensure that the Wingify code snippet is added to the header of the web page.'
      - 'If you add large-sized images to the variation, the images may take some time to download on the page.'
      - 'JS code changes causing the page to flicker'
  - url: https://www.drupal.org/api-d7/node.json?field_project_machine_name=acquia_lift
    quotes:
      - 'Acquia Lift has reached End of Life'
      - 'After Jan 31st 2026, Personalization will no longer be available.'
  - url: https://docs.acquia.com/service-offerings/acquia-products-and-supporting-software-end-life-schedule
    quotes:
      - 'All existing Acquia Personalization customers are advised to begin planning their migration to Conversion Optimization powered by Wingify'
order: 3
---

A page from Varnish skips Drupal completely, so the server answers fast. If your pages are slow to start, first find out how many visitors get that copy. If the server already answers fast and the main image is late, the cause is in the theme, and the [Drupal page on slow loading](doc:drupal/troubleshoot/slow-loading) is the place to look. If the page jumps while it loads, go to [layout shift](#layout-shift).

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

Varnish runs in the region where the site is hosted, so distant visitors still wait for the trip. A CDN fixes that part.[^10] Platform CDN is only for eligible Enterprise accounts. Acquia does not support putting a second CDN or firewall service in front of it.[^11] On Source CMS it is on by default.[^10]

A CDN does not help pages that cannot be stored. Platform CDN skips pages with a session cookie just as Varnish does,[^11] so fix those first.

## Sessionless BigPipe no longer fits

Acquia's documentation recommends the Sessionless BigPipe module to speed up the first request for a page.[^12] Its current release only supports Drupal 9 and 10.[^13] On Drupal 11 or later, leave it out. BigPipe itself does nothing for pages that come from Varnish.[^12]

## Layout shift

Acquia's hosting does not move anything on the page. Images without dimensions, late fonts and content that BigPipe fills in are the usual reasons, and the [Drupal page on layout shift](doc:drupal/troubleshoot/layout-shift) covers them. Check the two add-ons below too.

Measure signed out, because the Drupal toolbar shifts the page for editors only. If you have just fixed a template, [clear Varnish](doc:acquia/troubleshoot/common-problems#a-change-does-not-show) first, or you will measure the old page.

### Sitewide Alert

This Drupal module shows announcement banners across the site. It fetches them with JavaScript after the page has loaded,[^14] so a banner at the top pushes everything below it down. The simple fix is to reserve the banner's height in CSS on pages where an alert is running.

You can also turn on **Render alerts server-side (reduces layout shift) - Experimental**[^15] at `/admin/config/sitewide_alerts`. The banner is then part of the page. The price is that Varnish stores it with the page, so a new alert may not appear until the stored copies expire or are purged.[^14] Every change to an alert also clears Drupal's stored pages for the whole site.[^15] Do this only if [automatic purging](#store-pages-longer-and-purge-them) works, and not if the banner is for emergencies.

While you are there, look at **Automatically Update (Refresh) Alerts**. It is on by default and makes every open page ask the server again every 15 seconds.[^16] Acquia [counts such requests as traffic](doc:acquia/troubleshoot/common-problems#views-do-not-match-analytics).

### Conversion Optimization (Wingify)

Acquia's testing tool changes the page in the visitor's browser. If the change comes after the page is visible, the visitor sees the original first and then a jump.

The Acquia-Wingify Connect module prevents this by making the whole page invisible until the test is ready.[^17] It waits at most two seconds by default, then shows the original page. The setting is **A/B Test Download Timeout**.[^18] A longer wait means fewer jumps but a longer blank page on slow connections, so the default is a reasonable place to stay.

If you see jumps anyway, check how the script is loaded. Wingify's list of causes starts with loading it asynchronously through a tag manager and placing it at the end of the page instead of in the header. Test variations that use custom JavaScript or large images can jump too.[^19]

Acquia Personalization, earlier called Lift, has been retired,[^20] and Acquia sends its customers to Conversion Optimization.[^21] If your theme still has empty slots or styles for it, remove them. They reserve space for content that will not come.
