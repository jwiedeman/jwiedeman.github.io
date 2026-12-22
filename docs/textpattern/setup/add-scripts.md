---
title: Add scripts and tags
summary: Save the script as a misc form and call it from every page template in the theme.
status: proven
checked: 2026-12-22
sources:
  - url: https://docs.textpattern.com/tags/output_form
    quotes:
      - "You can create a form called head and save it as type misc"
      - "Then in each of your pages, you insert the header using"
      - "it will update all instances of use in your different pages at the same time"
  - url: https://github.com/textpattern/textpattern/blob/4.9.3/textpattern/lang/en.ini
    quotes:
      - 'tab_presentation="Presentation"'
      - 'tab_forms="Forms"'
      - 'tab_pages="Pages"'
      - 'create_form="New form"'
      - 'misc="Miscellaneous"'
  - url: https://github.com/textpattern/textpattern/tree/4.9.3/textpattern/setup/themes/four-point-nine/pages
    quotes:
      - "archive.txp default.txp"
      - "error_default.txp"
  - url: https://docs.textpattern.com/administration/themes-panel
    quotes:
      - "Themes essentially provide the ability to group pages, forms and styles"
  - url: https://github.com/textpattern/textpattern/blob/4.9.3/HISTORY.txt
    quotes:
      - "Fixed: Single <txp:output_form /> tag regression in 4.9.2."
      - "Added: Option to define a Content Security Policy header for the Textpattern"
      - "admin-side via config.php."
  - url: https://docs.textpattern.com/tags/if_individual_article
    quotes:
      - "The tag will execute the contained statements if an individual article is being displayed (i.e. not an article list)"
  - url: https://docs.textpattern.com/tags/if_status
    quotes:
      - "missing pages set Textpattern’s status to ‘404’"
  - url: https://github.com/textpattern/textpattern/blob/4.9.3/textpattern/publish/taghandlers.php
    quotes:
      - "$thing = substr(json_encode($thing, JSON_UNESCAPED_UNICODE), 1, -1);"
      - "return txpspecialchars($sitename);"
  - url: https://github.com/textpattern/textpattern/blob/4.9.3/textpattern/lib/admin_config.php
    quotes:
      - "'form' => '1,2,3, 6',"
      - "'page' => '1,2,3, 6',"
  - url: https://github.com/textpattern/textpattern/blob/4.9.3/textpattern/include/txp_form.php
    quotes:
      - "update_lastmod('form_saved', compact('newname', 'name', 'type', 'Form'));"
order: 1
---

Textpattern keeps reusable pieces of template in **forms**. Put the script in one. You need a role that can edit templates: Publisher, Managing Editor, Copy Editor or Designer.[^9]

1. Go to **Presentation > Forms** and click **New form**. Name it `head_tags`, choose the type **Miscellaneous**,[^2] paste the script and save:

```html
<script async src="https://example.com/tag.js"></script>
```

2. Go to **Presentation > Pages**.[^2] In each page template, add this before `</head>` and save:

```html
<txp:output_form form="head_tags" />
```

From then on you edit the form once and every page follows.[^1]

The theme supplied with 4.9 has three page templates: `default`, `archive` and `error_default`.[^3] Each writes its own `<head>`, so each needs the tag. Pages and forms belong to a theme.[^4] If you switch themes, add them again.

Version 4.9.2 has a fault in the single `<txp:output_form />` tag, fixed in 4.9.3.[^5] If the form prints nothing or prints wrongly on 4.9.2, update first.

## One section or page type

Put a condition around the call:

```html
<txp:if_section name="shop">
  <txp:output_form form="head_tags" />
</txp:if_section>
```

`<txp:if_individual_article>` limits it to article pages.[^6] `<txp:if_status status="404">` limits it to missing pages,[^7] which is useful for finding broken links.

## Printing values into a script

Textpattern tags work inside JavaScript. Add `escape="json"`, which encodes the value with PHP's `json_encode`,[^8] so a quote mark in a title cannot break the script:

```html
<script>
  window.pageInfo = { "site": "<txp:site_name escape="json" />" };
</script>
```

`<txp:site_name />` turns special characters into HTML entities first,[^8] so a site called "Salt & Pepper" arrives in the script as `Salt &amp; Pepper`. `<txp:title escape="json" />` does not do this.

For article fields, see [article details for a data layer](doc:textpattern#article-details-for-a-data-layer).

## Caching and security headers

Saving a form updates the site's last-modified time,[^10] so returning browsers fetch the page again. A cache plugin, host or CDN may still hold the old page. Clear it after a change.

The Content Security Policy that Textpattern can send covers the admin side only.[^5] If a policy blocks a script on the public site, look at the web server or CDN.

## Check that it works

View the source of the home page, an article and a missing address, and look for `tag.js` in each. Do it logged out: [a logged-in designer can be shown a different theme](doc:textpattern/troubleshoot/common-problems#you-see-a-different-page-from-your-visitors).
