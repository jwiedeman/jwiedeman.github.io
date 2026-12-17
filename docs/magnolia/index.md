---
title: Magnolia
summary: A Java content management system from Magnolia International, with a free Community Edition and a paid edition called DX Core.
status: imported
---

Magnolia manages content for large sites and can render pages itself or feed a separate front end. It is built on Java and runs on your own servers or Magnolia's cloud. It suits organizations with Java developers and several sites or languages. It is heavy for a single small site.

## Author and public instances

Editors work on an **author** instance and publish to one or more **public** instances, which visitors see. Both render the same templates. A tag without a check therefore also runs while editors work, and fills reports with internal visits. [Add scripts and tags](doc:magnolia/setup/add-scripts) shows the check.

## How pages are built

- **Page templates** combine a YAML definition with a FreeMarker script (`.ftl`).
- **Areas** are the parts of a page that hold **components**. An area can sit inside another.
- **Dialogs** are the forms editors fill in. Their fields become properties on `content` in the template.
- **Light modules** hold templates and definitions as plain files, so changes need no Java build.

When Magnolia is used headless, a separate front end reads the content over REST or GraphQL, and tracking belongs there.

## Data layer in a page template

Escape every value with `?js_string`, and give each a default with `!`, because FreeMarker stops with an error on a missing value:

```html
[#if cmsfn.publicInstance]
<script>
window.dataLayer = window.dataLayer || [];
window.dataLayer.push({
  'page_title': '${(content.title!"")?js_string}',
  'page_category': '${(content.pageCategory!"")?js_string}',
  'content_id': '${(content["@id"]!"")?js_string}',
  'language': '${cmsfn.language()}'
});
</script>
[/#if]
```

`pageCategory` is an example. Add such a field to the page dialog first, and give editors a fixed list rather than free text, or reports fill with variations.

Keep visitor data out of this block. Public instances cache pages, so one visitor's values would be shown to others. Personalized pages have the same problem: push the variant from the component that was chosen, in the browser.
