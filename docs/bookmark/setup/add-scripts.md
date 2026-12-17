---
title: Add scripts and tags
summary: "Bookmark sites took custom HTML through a Code module placed on a page; the service is gone."
status: imported
sources:
  - https://web.archive.org/web/20210801001605/https://help.bookmark.com/en/articles/2644595-how-to-add-a-code-snippet
  - https://web.archive.org/web/20211016212549/https://help.bookmark.com/en/articles/2648292-using-the-code-embed-module-css-grids-and-tables
order: 1
---

Bookmark no longer exists, so there is nothing left to configure. This page records how it worked.

Custom code went into a **Code** module:

1. You opened the page in the website builder.
2. You chose **Modules** in the left menu.
3. You dragged the **Code** module to the place you wanted it.
4. You pasted the HTML into the box and saved.

```html
<script async src="https://example.com/tag.js"></script>
```

The module sat on one page, at one position. Bookmark's own examples used it for tables and grids built with Bootstrap classes.

Older guides also describe site-wide header and footer fields under Settings, and a plan requirement for using them. No surviving help page was found that confirms either, so treat both as unverified.

If you are rebuilding an old Bookmark site, the Internet Archive may hold copies of its pages. Analytics and advertising accounts belong to their own vendors and were not affected. Only the tags need to be installed again on the new site.
