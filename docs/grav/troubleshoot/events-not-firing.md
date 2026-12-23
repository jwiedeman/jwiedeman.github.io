---
title: Events not firing
summary: "Find out why a tag is missing from a Grav page: escaped scripts, a plugin that left it out, hostname settings, the asset pipeline or an old copy of the page."
status: proven
checked: 2026-12-22
sources:
  - url: https://learn.getgrav.org/2/content/markdown
    quotes:
      - 'now shows up as plain text on the page, the GFM tagfilter is why'
      - 'it escaped the tag''s opening < so the browser prints the tag instead of running it'
  - url: https://github.com/escopecz/grav-ganalytics/blob/master/ganalytics.php
    quotes:
      - '/* GA tracking blocked, reason: $reason */'
  - url: https://learn.getgrav.org/2/advanced/environment-config
    quotes:
      - 'where localhost is the hostname of the environment'
      - 'or even in any plugin configuration!'
      - 'user/env/localhost/config/plugins/email.yaml'
  - url: https://learn.getgrav.org/2/advanced/performance-and-caching
    quotes:
      - 'as it will not look for changes in .html.twig files to trigger cache refreshes'
  - url: https://learn.getgrav.org/2/security/configuration
    quotes:
      - 'auto_reload: false # Optimization, disables file modification checks for twig files'
  - url: https://github.com/getgrav/grav/blob/2.2.48/system/config/system.yaml
    quotes:
      - 'auto_reload: true # Refresh cache on changes'
      - 'Anonymous page views then send no session cookie (unless a plugin stores something on every view), so a proxy or CDN can cache them.'
      - 'expires: 604800 # Page expires time in seconds (604800 seconds = 7 days)'
      - 'lazy: false # Start the session only when the request brings a session cookie'
  - url: https://github.com/getgrav/grav/blob/2.2.48/system/src/Grav/Common/Utils.php
    quotes:
      - "return $cookie ? self::privateCacheControl($controls, $expires) : 'max-age=' . $expires;"
  - url: https://learn.getgrav.org/2/forms/forms/reference-form-actions
    quotes:
      - 'After submitting the form, the presentation of the form will update to embed a subpage.'
      - 'Redirects the user to another page.'
  - url: https://learn.getgrav.org/2/forms/forms/how-to-ajax-submission
    quotes:
      - 'process the form in-place and not require an entire page reload'
      - 'The option is xhr_submit.'
  - url: https://learn.getgrav.org/2/themes/asset-manager
    quotes:
      - 'js_pipeline_include_externals: true # Include external URLs in the pipeline by default'
  - url: https://learn.getgrav.org/2/cli-console/grav-cli
    quotes:
      - 'The default option is the standard cache clearing process'
  - url: https://learn.getgrav.org/2/admin-panel
    quotes:
      - 'The environment selector in the topbar switches between Default and any user/env/* configuration target'
  - url: https://learn.getgrav.org/2/themes/customization
    quotes:
      - 'editing the pages: theme: option in your user/config/system.yaml configuration file'
order: 2
---

Open the page in a private window and search its source for the tag. If the tag is not there, the cause is in Grav and is covered here. If it is there and still sends nothing, use the general guide to [events not firing](doc:concepts/tracking/events-not-firing).

## The script shows as text on the page

It was pasted into the page's content. Grav 2 escapes `<script>` in Markdown, so the browser prints it instead of running it.[^1] Content that worked in Grav 1.7 can break this way after a migration. Move the script to a [template or plugin](doc:grav/setup/add-scripts).

## The plugin left it out on purpose

The `ganalytics` plugin skips some visitors and writes the reason into the page. Search the source for `GA tracking blocked`.[^2] The usual cause is a [private address behind a proxy](doc:grav/with/google-analytics#defaults-that-lose-data).

## It works on one hostname and not another

Grav can load different settings for each hostname. A file such as `user/env/www.example.com/config/plugins/ganalytics.yaml` overrides the normal plugin settings on that host only.[^3] Look in `user/env/` for a folder named after the site where the tag is missing. The environment selector in the admin's top bar switches between these sets.[^12]

## The template change does not show

Check these in order:

1. The site uses your child theme. The setting is `pages: theme:` in `user/config/system.yaml`.[^13]
2. The page's own template extends `partials/base.html.twig`. A template that prints its own `<head>` never sees your tag.
3. Grav is watching template files. It does by default,[^6] but Grav's recommended production settings turn `twig: auto_reload` off,[^5] and changes are then not noticed.[^4]

Clear the cache after each deploy to rule out the last one:[^11]

```bash
bin/grav cache
```

## Some visitors get an old page

In a default setup [browsers and CDNs do not store pages](doc:grav/troubleshoot/slow-loading#let-a-cdn-hold-the-pages). That changes if you set `session: lazy: true`, which exists so that a CDN can cache pages for anonymous visitors.[^6] Pages without a session cookie go out with a `max-age` equal to the page's expiry time,[^7] and that is 7 days by default.[^6]

A visitor can then keep a page without your new tag for a week. Lower `pages: expires` before you turn lazy sessions on, and purge the CDN when you change a tag.

## Form submissions are not counted

How a Grav form ends decides what you can measure:

| Form setting | What happens | How to track it |
|---|---|---|
| `redirect: /thank-you` | The browser goes to a new page [^8] | A page view of that address |
| `display: thankyou` | The result page is embedded where the form was [^8] | The address may not change, so put the tag in the result page's template |
| `xhr_submit: true` | The form is sent in the background with no page load [^9] | An event in JavaScript, after success |

A tag that waits for the address `/thank-you` works only with `redirect`.

## The script loads from your own domain

The asset pipeline has merged it into a local file, which it does to external scripts too once it is on.[^10] The copy can be out of date. Add the tag with [`position: 'after'`](doc:grav/setup/add-scripts#every-page).
