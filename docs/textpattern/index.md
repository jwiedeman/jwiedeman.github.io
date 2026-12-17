---
title: Textpattern
summary: A free, lightweight PHP content management system for article-based sites, with its own HTML-like template tags.
status: imported
---

Textpattern was written by Dean Allen, first released in 2003, and is now developed by volunteers. It suits blogs and small publications run by someone comfortable with HTML. It is quick and stable, and has a small choice of themes and plugins. It has no store and no public user accounts without a plugin.

Version 4.9.3, from November 2026, is current. The 4.9 releases fixed several security problems, so older 4.9 sites should update.

## How pages are built

- **Sections** are the main parts of the site and usually the first part of the address, such as `/blog/`. Each is assigned a page template.
- **Pages** are full HTML templates.
- **Forms** are reusable pieces that pages call. They are not web forms.
- **Themes** bundle pages, forms and styles.
- **Tags**, such as `<txp:title />`, print content. Conditional tags, such as `<txp:if_individual_article>`, choose between two outputs.

The same page template often serves both article lists and single articles. See [add scripts and tags](doc:textpattern/setup/add-scripts).

## Article details for a data layer

Create a form named `article_data` with the type **article**:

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

Call it in the page template where article tags are available:

```html
<txp:if_individual_article>
  <txp:article form="article_data" />
</txp:if_individual_article>
```

`escape="json"` keeps quote marks in titles from breaking the script.

An article has at most two categories. If you need more ways to group reports, use custom fields.
