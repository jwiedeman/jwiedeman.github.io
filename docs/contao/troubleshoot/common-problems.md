---
title: Common problems
summary: 'Missing scripts, changes that do not appear, "No layout specified", redirect loops and other faults that are particular to Contao.'
status: proven
checked: 2026-12-22
sources:
  - url: https://github.com/contao/contao/blob/6.0/core-bundle/contao/templates/analytics_google.html.twig
    quotes:
      - 'not contao.has_backend_user()'
  - url: https://docs.contao.org/5.x/manual/en/site-structure/website-root/
    quotes:
      - 'Contao will show an error saying "No layout specified" in the front end.'
      - 'The assignment automatically applies to all sub pages without a page layout.'
      - 'Otherwise you might get an infinite redirect in the front end'
      - 'The default is default-src ''self'''
  - url: https://github.com/contao/contao/blob/6.0/core-bundle/contao/dca/tl_layout.php
    quotes:
      - '''modern'' => ''{title_legend},name,type;{image_legend:hide},lightboxSize,defaultImageDensities;{modules_legend},template,modules'''
  - url: https://docs.contao.org/5.x/manual/en/article-management/content-elements/text-elements/
    quotes:
      - 'Note that not all HTML tags are allowed by default.'
      - 'The content element "Unfiltered HTML" adds unfiltered HTML to the article.'
  - url: https://github.com/contao/contao/blob/6.0/core-bundle/contao/config/default.php
    quotes:
      - '''<s><samp><section><small><source><span><strong><style><sub><summary><sup>'''
  - url: https://github.com/contao/contao/blob/6.0/UPGRADE.md
    quotes:
      - 'Contao 6 no longer supports .html5 templates.'
  - url: https://docs.contao.org/5.x/dev/framework/insert-tags/
    quotes:
      - 'Insert tags are a Contao specific way to replace specific tokens in your templates and database fields with content.'
  - url: https://github.com/contao/contao/blob/6.0/core-bundle/contao/templates/fe_page.html.twig
    quotes:
      - '{{ head|raw|insert_tag_html }}'
      - '{{ mootools|raw|insert_tag_html }}'
  - url: https://docs.contao.org/5.x/manual/en/performance/http-caching/
    quotes:
      - 'there may still be cases where the automatic invalidation of entries does not work as desired'
      - 'Contao automatically invalidates all cache entries that are related to this element'
  - url: https://github.com/contao/contao/blob/6.0/core-bundle/contao/languages/en/tl_maintenance.xlf
    quotes:
      - 'Removes the cached versions of the front end pages.'
      - 'Purge the script cache'
  - url: https://docs.contao.org/5.x/manual/en/faq/
    quotes:
      - 'vendor/bin/contao-console cache:warmup'
      - 'you must then empty the script cache in "System Maintenance"'
      - 'You can reset your password on the command line'
      - 'you have to empty the application cache once using the Contao Manager or the console'
  - url: https://docs.contao.org/5.x/manual/en/layout/templates/twig/manage/
    quotes:
      - 'the application cache must be rebuilt using the Contao manager or the console'
  - url: https://docs.contao.org/5.x/manual/en/installation/system-requirements/
    quotes:
      - 'otherwise Contao''s deferred image generation will not work'
  - url: https://docs.contao.org/5.x/manual/en/system/debug-mode/
    quotes:
      - 'The page cache is disabled.'
      - 'Template names will be shown in the source as HTML comments.'
      - 'enables the debug mode only for the current user'
      - 'Next to the preview button there will be a Debug Mode button.'
      - 'CSS and JavaScript assets will not be combined.'
      - 'Stack traces of errors will be shown.'
      - 'It would pose a major security risk.'
order: 1
---

## A script is missing

| Symptom | Cause | Fix |
|---|---|---|
| Analytics is missing only for you | The built-in template leaves out signed-in back-end users[^1] | Test in a private window |
| The script is on some pages only | The other pages use another layout. A layout covers the pages below it only until one has its own[^2] | Add the script to every layout |
| The layout has no script fields | It is a Twig layout with slots, which offers only a template and modules[^3] | Put the script in the [layout template](doc:contao/setup/add-scripts#twig-layout-with-slots) |
| A script in an "HTML" content element disappears | That element accepts only listed tags,[^4] and `<script>` is not on the default list[^5] | Use the page layout, or have an administrator use "Unfiltered HTML"[^4] |
| The tag is in the source but the console reports a policy violation | Content-Security-Policy is on, and its default allows only the site's own domain[^2] | [Allow the script](doc:contao/setup/add-scripts#content-security-policy) |
| Everything disappeared after moving to Contao 6 | The script was in an `.html5` template, which Contao 6 does not support[^6] | Move it to the layout |

## Text in double braces disappears from a script

Contao uses `{{…}}` for insert tags, its own placeholders,[^7] and looks for them in both script fields of the page layout.[^8] A script that contains double braces, such as a JavaScript template, can come out changed. Save the code as a `.js` file in Contao and select it under **External JavaScripts**. The page then contains only a link to it.

## A change does not appear

Contao has several caches. Clear the one that fits:

| What you changed | What to clear |
|---|---|
| Content or a layout | Normally nothing, because saving removes the affected pages from the shared cache. It can fail if an extension does not mark its pages correctly.[^9] Then use **System → Maintenance → Purge the shared cache**[^10] |
| A partial SCSS file | **Purge the script cache**, on the same screen[^11] |
| A Twig template[^12] or `config/config.yaml`[^11] | The application cache, in the Contao Manager or on the command line |

```bash
vendor/bin/contao-console cache:clear --no-warmup
vendor/bin/contao-console cache:warmup
```

The two commands rebuild the application cache.[^11]

## "No layout specified"

The page has no layout, and neither has any page above it.[^2] Assign one to the website root so that every page inherits it.

## Endless redirects after switching to HTTPS

The website root still has `http://` as its protocol while the server redirects to `https://`, so each sends the visitor back to the other. Change **Protocol** in the website root.[^2]

## Resized images return 404 on nginx

Contao creates resized images when they are first requested. If nginx has its own rule for image files, the request never reaches Contao. Add `try_files $uri /index.php$is_args$args;` to that rule.[^13]

## Locked out of the back end

Reset the password with `contao:user:password` [on the command line](doc:contao/admin/add-users#use-the-command-line).[^11]

## Find the cause in debug mode

An administrator can switch on **Debug mode** next to the preview button, for their own browser only. It shows full error traces and prints template names as comments in the page source, which tells you which file to edit.[^14] It also turns off the page cache and stops combining CSS and JavaScript,[^14] so do not measure speed in it. Never set `APP_ENV=dev` on a live server, where it would expose this to everyone.[^14]
