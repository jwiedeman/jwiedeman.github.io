---
title: Slow loading (LCP)
summary: "Find the slow template tags, trim what they fetch, then cache. Also check the page cache limit, which does not work the way the setting suggests."
status: proven
checked: 2026-12-22
sources:
  - url: https://docs.expressionengine.com/latest/optimization/caching.html
    quotes:
      - "Refresh indicates the time, in minutes, between cache refreshes."
      - "By default, the caches are created separately for each URI."
      - "Dynamic Page Caching will supersede Tag Caching."
      - "By default, ExpressionEngine uses a file-based caching driver"
      - "ExpressionEngine also supports database, Memcached, and Redis caching drivers."
      - "Updating a Template (clears all caches)"
      - "Because ExpressionEngine requires some scripting and a few database queries in order to manage core resources, we can’t achieve 100% static pages"
  - url: https://docs.expressionengine.com/latest/control-panel/settings/debug-output.html
    quotes:
      - "Super Admins will see benchmark results, SQL queries, and submitted form data displayed at the bottom of the browser window."
      - "Settings > Debugging & Output"
      - "There is an internal limit of 1000 regardless of your preference."
      - "Cacheable URIs"
  - url: https://docs.expressionengine.com/latest/channels/entries.html
    quotes:
      - "The limit will default to 100 entries if a value is not specified."
      - "The channel tag is designed to fetch a lot of information by default: Categories, channel fields, member data, etc."
      - 'disable="categories|custom_fields|member_data|pagination"'
      - "If you disable custom_fields, that includes relationships."
  - url: https://docs.expressionengine.com/latest/templates/partials.html
    quotes:
      - "using a separate set of queries and using full page-parsing resources for each embedded template"
  - url: https://docs.expressionengine.com/latest/control-panel/template-manager.html
    quotes:
      - "this specifies how long (in minutes) the Template cache should active"
      - "This determines whether or not Template Caching is enabled for the Template."
  - url: https://github.com/ExpressionEngine/ExpressionEngine/blob/7.6.0/system/ee/legacy/libraries/Template.php
    quotes:
      - "// Run garbage collection about 10% of the time"
      - "// Default max $max = 1000;"
      - "ee()->config->item('max_caches') > 1000 ) { $max = ee()->config->item('max_caches'); }"
      - "// Clear page cache if we have too many"
      - "ee()->cache->get_adapter() == 'file'"
  - url: https://docs.expressionengine.com/latest/optimization/handling-extreme-traffic.html
    quotes:
      - "There are a few optional tracking features of ExpressionEngine that will update tables on every page load."
      - "These trackers are not enabled by default"
      - "it is recommended that you use either the Memcached or Redis caching driver instead of the file driver, especially on high-traffic sites"
  - url: https://docs.expressionengine.com/latest/control-panel/settings/hit-tracking.html
    quotes:
      - "Settings > Tracking"
      - "hits to your templates will be tracked in your database on each page load"
  - url: https://docs.expressionengine.com/latest/fieldtypes/file.html
    quotes:
      - "Convert the image to WEBP format."
      - "Certain image manipulations can be processing-intensive and even cause timeouts."
      - "Convert the image to AVIF format."
  - url: https://docs.expressionengine.com/latest/add-ons/http-header.html
    quotes:
      - "The plugin can only be used in templates that are not being cached."
  - url: https://github.com/ExpressionEngine/ExpressionEngine/blob/7.6.0/system/ee/ExpressionEngine/Addons/file/ft.file.php
    quotes:
      - "$destination_exists = $data['filesystem']->exists($destination_path);"
      - "if (!$destination_exists) {"
  - url: https://github.com/ExpressionEngine/ExpressionEngine/blob/7.6.0/system/ee/legacy/libraries/Image_lib.php
    quotes:
      - "if (! function_exists('imageavif')) {"
order: 3
---

If the server takes long to answer, the cause is usually a template that asks the database for too much. If it answers quickly and the main image is late, go to [images](#send-smaller-images). [Largest Contentful Paint](doc:concepts/web-performance/lcp) shows how to tell the two apart.

## Find the slow part

Turn on **Enable debugging?** under **Settings → Debugging & Output**. Super Admins then see timings and every SQL query at the bottom of the page.[^2] Super Admins usually [skip the cache](doc:expressionengine/troubleshoot/common-problems#you-see-the-change-and-visitors-do-not), so this shows the uncached cost. Turn it off afterwards.

## Fetch less

The channel entries tag loads categories, custom fields and member data whether you print them or not. It returns up to 100 entries if you set no limit. Set both:[^3]

```html
{exp:channel:entries channel="news" limit="10" disable="categories|custom_fields|member_data|pagination"}
  <a href="{title_permalink='news/article'}">{title}</a>
{/exp:channel:entries}
```

Take `custom_fields` out of the list if you print any custom field. That brings relationships back too, so add `relationships` if you do not need them.[^3]

Embedded templates cost more than partials, because each one is parsed separately with its own queries.[^4] An embed inside an entries loop repeats that for every entry.

## Cache a whole template

Open the template's **Settings** tab, turn on **Enable Caching?** and set a **Refresh Interval** in minutes.[^5] Each address gets its own copy. ExpressionEngine still runs some code and a few queries for each request, so this is not the same as a static page.[^1]

Do this only where everyone may see the same page. [Member details can leak](doc:expressionengine/troubleshoot/common-problems#a-page-shows-another-members-name) from a cached template.

## Cache one tag

When part of the page has to stay fresh, cache the slow tag and leave the template uncached:

```html
{exp:channel:entries channel="news" limit="10" cache="yes" refresh="30" cache_prefix="global"}
```

`refresh` is in minutes, not seconds. Without `cache_prefix`, a list in the footer is saved again for each address. With it, all pages share one copy, so use it only for a tag whose output does not depend on the page. When the template itself is cached, tag caching adds nothing.[^1]

## The page cache limit

**Cacheable URIs** under **Settings → Debugging & Output** is meant to limit the number of saved pages, and the documentation gives 1,000 as the maximum.[^2] The 7.6.0 code does something else:

- A number up to 1,000 is ignored, and the limit is 1,000.
- A higher number is used as entered.
- An empty field or 0 makes the limit zero, so the cache is thrown away again and again.

The check runs on about one request in ten. When there are too many files, it deletes the whole page cache, not only the oldest part.[^6] A site with several thousand addresses can lose its cache all day, especially when crawlers visit. Enter a number above your page count. This applies only to the file driver. We found it by reading the code and did not test it on a live site.

## Change where the cache is kept

The default driver writes files. The same settings page offers database, Memcached and Redis.[^1] The vendor recommends Memcached or Redis for busy sites.[^7]

Saving a template in the control panel clears all caches.[^1] The next visitors wait while pages are built again, so avoid template edits at peak hours.

## Turn off counters you do not use

Template hits, entry views and online users can each write to the database on every page load. They are off by default.[^7] Look under **Settings → Tracking**,[^8] and turn off any whose numbers no template prints.

## Send smaller images

A plain file field prints the original upload. Add a modifier to get a smaller file in a modern format:

```html
{hero_image:webp width="1600"}
  <img src="{url}" width="{width}" height="{height}" alt="" fetchpriority="high">
{/hero_image:webp}
```

`:avif` works the same way if the server's image library supports that format.[^9][^12] The first visitor waits while the image is made, and later requests reuse the file.[^11] The vendor warns that this work can cause timeouts, so for a gallery let the upload directory create the sizes at upload.[^9]

## Browser cache headers

The HTTP Header plugin can set `Cache-Control` from a template, but it does not work in a template that is cached.[^10] Set the header on the web server or CDN instead.
