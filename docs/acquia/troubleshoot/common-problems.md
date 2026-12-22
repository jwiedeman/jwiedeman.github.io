---
title: Common problems
summary: Changes that do not show, generic 503 errors, redirects that stick, missing logs, slow or failed deployments, and traffic counts that do not match analytics.
status: proven
checked: 2026-12-22
sources:
  - url: https://docs.acquia.com/acquia-cloud-platform/help/92696-avoiding-varnish-cached-pages
    quotes:
      - 'either clearing the cache on your web server from the website UI or using Drush'
      - 'so you must add a different phrase to the end of each URL'
  - url: https://docs.acquia.com/acquia-cloud-platform/using-varnish
    quotes:
      - 'click Actions and select Clear Caches'
      - 'select the domains for which you want to clear the caches'
      - 'Cloud Platform Varnish enforces a minimum caching policy of 15 minutes on HTTP 404 and 301 responses'
      - 'You cannot download Varnish logs through the Cloud Platform user interface.'
  - url: https://docs.acquia.com/acquia-cloud-platform/cloud-platform-cdn
    quotes:
      - 'The system clears both Acquia Varnish and Platform CDN caches.'
  - url: https://docs.acquia.com/acquia-cloud-platform/add-ons/edge-standard/cache-management
    quotes:
      - 'you can manually clear the CDN cache with the Purge Cache tool'
  - url: https://docs.acquia.com/acquia-cloud-platform/http-5xx-status-codes-cloud-platform
    quotes:
      - 'served to visitors of your production environments with a generic 503 Service Unavailable response'
      - 'pass all HTTP 5xx status codes through the load balancers'
      - 'Access logs display the real HTTP status code at the back end.'
      - 'which matches all logged items for the same request'
  - url: https://docs.acquia.com/acquia-cloud-platform/help/94371-varnish-header-limits-acquia-cloud
    quotes:
      - 'the soft limit is 60 individual headers and/or a combined total of 23kb of header data'
      - 'but trigger a 503 sent back to the browser/client'
      - 'ensure the module settings are not putting too much data into your headers'
      - 'can cause too many Cache Tags to be output in a header'
      - 'adding many "Link" headers on a response'
      - 'In general we do not recommend enabling this option on Acquia Cloud'
  - url: https://docs.acquia.com/acquia-cloud-platform/varnish-headers
    quotes:
      - 'X-Acquia-No-301-404-Caching-Enforcement: 1'
      - 'If the application max-age is less than 15 minutes, Varnish overrides it to 15 minutes (900 seconds).'
  - url: https://docs.acquia.com/acquia-cloud-platform/about-cloud-platform-logging
    quotes:
      - 'Contains a list of requests for your application that have bypassed Varnish'
      - 'The watchdog log is recorded on your infrastructure if you have enabled the syslog module.'
      - 'You can select any time duration for up to 24 hours. Acquia stores logs for 30 days.'
  - url: https://docs.acquia.com/acquia-cloud-platform/known-issues-cloud-platform
    quotes:
      - 'may intermittently experience code deployment times taking more than 5 minutes'
      - 'Ensure that you close your SSH session before starting your code deployment.'
      - 'code deployment tasks might fail without displaying any public logs'
      - 'Git repositories in Cloud Platform must not exceed 2 GB.'
      - 'maximum memory limit of 2000 MB'
      - 'Code deployment in Cloud Platform can take a maximum of 1 hour.'
      - 'The system does not capture watchdog logs for tasks executed through SSH.'
      - 'Exit status 137'
  - url: https://docs.acquia.com/acquia-cloud-platform/automating-cloud-hooks
    quotes:
      - 'Cloud Hooks time out after 3 hours.'
      - 'A failed hook script can fail hosting tasks for your entire environment.'
      - 'not inside of docroot'
      - 'Cloud Platform executes on your behalf when a triggering action occurs'
  - url: https://docs.acquia.com/acquia-cloud-platform/using-production-mode-protect-your-live-application
    quotes:
      - 'In the Production mode, you cannot copy your files or database to the Production environment.'
      - 'Enable Production Mode'
      - 'available on Site Factory. For information about Site Factory deployments'
  - url: https://docs.acquia.com/acquia-cloud-platform/help/101936-why-do-acquias-numbers-views-and-visits-differ-my-web-analytics-tools
    quotes:
      - 'Views and Unique Visits counts include activity that hits any dev, staging, or other non-prod environments as well.'
      - 'Client-side tracking does not capture activity from users who have implemented ad-blockers.'
      - 'Views and Unique Visits include API calls'
      - 'Using a CDN other than the Platform CDN decreases Acquia’s collection of Views and Unique Visits'
      - 'billing will always be based on the total number of Views and Visits'
  - url: https://docs.acquia.com/acquia-cloud-platform/help/101946-how-can-i-reduce-unnecessary-views-generated-drupal-modules
    quotes:
      - 'modules can substantially increase usage if their configuration causes frequent requests'
order: 1
---

These come from Acquia's hosting. If the problem also happens on a local copy of the site, look at [Drupal's common problems](doc:drupal/troubleshoot/common-problems) instead.

## A change does not show

You see it signed in and visitors do not. They are getting a stored copy from Varnish. Clearing Drupal's cache, in the interface or with Drush, does not clear Varnish by itself.[^1]

Clear the layers from the inside out. If you clear Varnish first, it stores the old page from Drupal again.

1. Drupal: `drush cr`.
2. Varnish: in Cloud Platform, open the environment's **Overview**, click **Actions → Clear Caches**, choose the domains, then **Clear**.[^2]
3. The CDN, if you have one. For Platform CDN, **Clear all caches** on the **Domains** tab clears it together with Varnish.[^3] Acquia Edge Standard has its own **Purge Cache** tool in the Edge console.[^4]

To check whether Varnish is the cause without clearing anything, add a made-up parameter such as `?x=1` to the address. Use a new value each time, because Varnish stores that version too.[^1] Do not use a `utm_` parameter for this. [Varnish removes those](doc:acquia/setup/add-scripts#campaign-parameters-never-reach-drupal).

If editors have to do this often, set up [automatic purging](doc:acquia/troubleshoot/slow-loading#store-pages-longer-and-purge-them).

## Visitors get a 503 and you cannot see why

On production, Acquia replaces every 500, 501, 502, 503 and 504 with the same generic 503 page. Non-production environments show the real code.[^5] So a 503 on the live site does not mean the server is overloaded. It is often a plain PHP error.

1. Copy the `X-Request-ID` header from the failed response.
2. Open **Logs** for the production environment and find the request in the access log, which has the real status code.
3. Search the PHP error log for the same ID. It matches all entries for that request.[^5]

If it started with a deployment, go back to the previous tag first and investigate afterward.

### 503 for the visitor, 200 in the access log

The page worked, but its response headers were too big for Varnish. The limit is about 60 headers or 23 KB in total.[^6] Look for:[^6]

- a long content security policy from the Security Kit module
- cache tag debugging left on (`http.response.debug_cacheability_headers`)
- a page with very many items, which makes Acquia Purge send a long list of tags
- a site with many languages, where Content Translation adds a `Link` header for each one

## A redirect or 404 will not go away

Varnish keeps 301 and 404 responses for at least 15 minutes, even if Drupal asks for less.[^2] Publish a page at an address that someone has just visited, and it can stay "not found" for a quarter of an hour. Clear Varnish for that domain.

To turn the minimum off, send this response header from PHP, for example in `settings.php`:[^7]

```php
header('X-Acquia-No-301-404-Caching-Enforcement: 1');
```

A browser also remembers a 301. Test in a private window.

## The log has no trace of the visit

- The access log lists only requests that got past Varnish.[^8] A page served from Varnish is not in it, so it is no use for counting visitors.
- Drupal's own messages are in the `drupal-watchdog` log only if the **Syslog** module is on.[^8] Messages from commands you run over SSH are not recorded there.[^9]
- Logs are kept 30 days and downloaded at most 24 hours at a time.[^8] Save what you need while investigating.
- Varnish's logs cannot be downloaded in the interface.[^2]

## A deployment is slow or fails

| What you see | Likely reason |
|---|---|
| It takes more than five minutes | This happens now and then on Cloud Platform. The limit is one hour[^9] |
| It fails while you are connected by SSH | Close SSH sessions before deploying[^9] |
| It fails with no message | The files in the branch or tag add up to more than 2 GB[^9] |
| `Killed` or `Exit status 137` in a hook's log | The hook used more than 2,000 MB of memory[^9] |
| The task log shows an error from a hook | A failed Cloud Hook can fail the whole task. Hooks also stop after three hours[^10] |

Cloud Hooks are scripts in your repository that run after an event such as a deployment, for example to update the database. They belong in a `hooks` folder next to `docroot`, not inside it.[^10]

## Someone overwrote the live database

Files and databases can be copied up to production until **Production Mode** is on. Turn it on when you launch: open the production environment, then **Actions → Enable Production Mode**.[^11] Afterward they can only be copied down from production. Site Factory does not have this mode.[^11]

## Views do not match analytics

Acquia's **Views** are usually higher than page views in your analytics, and the difference is not a tracking fault. Views are counted on the server. They include development and staging traffic, API calls, and visitors who block scripts, none of which analytics normally records.[^12] The opposite happens if another company's CDN sits in front of the site, because pages it serves never reach Acquia's counter.[^12] The bill always follows Acquia's number.[^12]

If Views rise with no matching rise in visitors, look for modules that call the server in the background. Acquia names Sitewide Alert and Site Alert.[^13] [Sitewide Alert](doc:acquia/troubleshoot/layout-shift#sitewide-alert) checks for new alerts every 15 seconds in its default settings.
