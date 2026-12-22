---
title: Textpattern
summary: A free, lightweight PHP content management system for article-based sites, with its own HTML-like template tags.
status: proven
checked: 2026-12-22
sources:
  - url: https://textpattern.com/weblog/textpattern-turns-twenty
    quotes:
      - "Dean Allen’s newly created CMS"
      - "until its naming in 2003 and public release in 2004"
      - "on the 24th February 2004, the first public gamma of Textpattern was released"
  - url: https://textpattern.com/about
    quotes:
      - "Textpattern is run as a voluntary project by a small, dedicated team of enthusiasts"
      - "Textpattern uses built-in language tags as placeholders to determine how dynamic content should be retrieved and displayed"
  - url: https://github.com/textpattern/textpattern/blob/4.9.3/HISTORY.txt
    quotes:
      - "Changes in 4.9.3 (30 Nov 2026)"
      - "Maintenance release with support for PHP 8.6"
      - "Security: Resolved 2x cross-site scripting (XSS) vulnerabilities in Sections"
      - "Security: Resolved skipping of authentication for concurrent logins via"
  - url: https://textpattern.com/about/system-requirements
    quotes:
      - "Textpattern works on a web server running Apache or Nginx, PHP and MySQL"
      - "a variety of other web servers, though they are unsupported"
      - "PHP 5.6.0+ (version 8.4 or 8.5 recommended)"
      - "MySQL 5.5+ (version 8.4 recommended)"
  - url: https://plugins.textpattern.com/
    quotes:
      - "Or browse all available plugins (45 in total), listed alphabetically"
      - "E-commerce (0)"
  - url: https://docs.textpattern.com/administration/users-panel
    quotes:
      - "Various plugins can help with the initial setup of this front-side access"
  - url: https://docs.textpattern.com/administration/sections-panel
    quotes:
      - "each section has its own unique URL if the site is configured to use clean URLs"
      - "you’re able to define what Pages and Styles will be used for the Articles published in a given section"
  - url: https://docs.textpattern.com/administration/
    quotes:
      - "A list of HTML page templates and functionality to create and manage them"
      - "A list of forms by type (Textpattern forms, not web forms for submitting data)"
  - url: https://docs.textpattern.com/administration/themes-panel
    quotes:
      - "Themes essentially provide the ability to group pages, forms and styles"
  - url: https://docs.textpattern.com/tags/if_individual_article
    quotes:
      - "The tag will execute the contained statements if an individual article is being displayed (i.e. not an article list)"
  - url: https://docs.textpattern.com/administration/pages-panel
    quotes:
      - "the Page templates are stored in the database - there is no physical file on the server that contains this Page template"
  - url: https://github.com/textpattern/textpattern/blob/4.9.3/textpattern/setup/themes/four-point-nine/pages/archive.txp
    quotes:
      - "\"headline\": \"<txp:title escape=\"json\" />\","
  - url: https://github.com/textpattern/textpattern/blob/4.9.3/textpattern/publish/taghandlers.php
    quotes:
      - "$thing = substr(json_encode($thing, JSON_UNESCAPED_UNICODE), 1, -1);"
  - url: https://docs.textpattern.com/administration/preferences-panel
    quotes:
      - "is cognisant of section and both article categories"
      - "This region is where custom fields can be defined"
---

Dean Allen created Textpattern. It got its name in 2003 and its first public release on 24 February 2004.[^1] A small volunteer team develops it now.[^2] It suits blogs and small publications run by someone comfortable with HTML.

It needs PHP, MySQL and a web server; only Apache and Nginx are supported. Version 4.9 runs on PHP 5.6 and MySQL 5.5 or later, but PHP 8.4 or 8.5 and MySQL 8.4 are recommended.[^4]

Choose something else for a shop or a membership site. Accounts for visitors need plugins,[^6] and the official plugin directory lists 45 plugins, none of them under e-commerce.[^5]

Version 4.9.3, of 30 November 2026, is current. It fixed two cross-site scripting holes, and 4.9.2 fixed a way to skip the login check.[^3] Update any older 4.9 site.

## How pages are built

- **Sections** divide the site. With clean URLs each has its own address, and each is assigned a page template and a stylesheet.[^7]
- **Pages** are HTML templates. **Forms** are reusable pieces of template, not web forms.[^8]
- **Themes** group pages, forms and styles.[^9]
- **Tags**, such as `<txp:title />`, are placeholders that Textpattern replaces with content.[^2]

Pages and forms are stored in the database, not in files,[^11] so a file backup alone does not save your templates.

One page template often serves both article lists and single articles. `<txp:if_individual_article>` runs its contents only on a single article.[^10]

## Article details for a data layer

Create a form named `article_data` with the type **misc**. We have not run this sample on a live site.

```html
<script>
window.dataLayer = window.dataLayer || [];
window.dataLayer.push({
  "page_type": "article",
  "article_id": "<txp:article_id />",
  "article_title": "<txp:title escape="json" />",
  "section": "<txp:section escape="json" />",
  "category": "<txp:category1 escape="json" />",
  "published": "<txp:posted format="%Y-%m-%d" />"
});
</script>
```

Call it in the `<head>` of each page template that shows single articles, above your tag manager:

```html
<txp:if_individual_article>
  <txp:output_form form="article_data" />
</txp:if_individual_article>
```

Article tags work in the `<head>` of a single article page. The supplied theme uses `<txp:title escape="json" />` there for its own structured data.[^12] `escape="json"` runs the value through PHP's `json_encode`,[^13] so a quote mark in a title cannot break the script.

An article has two categories. For more ways to group reports, define custom fields in **Preferences**.[^14]

To load the tag itself, see [add scripts and tags](doc:textpattern/setup/add-scripts).
