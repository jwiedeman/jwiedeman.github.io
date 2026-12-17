---
title: Add scripts and tags
summary: Add the script to the portal theme, either in its template or as a theme module; web content components only cover pages that use them.
status: reviewed
checked: 2026-12-16
applies_to: HCL Digital Experience 8.5 to 9.5
sources:
  - https://help.hcl-software.com/mosaic/dx-docs/build_sites/themes_skins/customizing_theme/theme_templates/index.html
  - https://help.hcl-software.com/mosaic/dx-docs/build_sites/themes_skins/customizing_theme/add_jquery_to_theme/index.html
  - https://help.hcl-software.com/digital-experience/8.5/dev-theme/themeopt_simple_modules_head.html
order: 1
---

Web Content Manager supplies content. The portal theme builds the page around it, so site-wide scripts belong in the theme. You need access to the theme's files over WebDAV, usually through a portal administrator.

## In the theme template

1. Connect to the `fs-type1` WebDAV entry point and open `themes/<theme-name>/nls/`.
2. Edit the template for each language, such as `theme_en.html`, and add the tag before `</head>`:

```html
<script async src="https://example.com/tag.js"></script>
```

3. Refresh a page. Changes made through this entry point show at once.

A default installation does **not** render `theme.html` in the theme's root folder. That file only points to the language files in `nls`. Editing it alone does nothing, unless the links to the language files were removed. A site in five languages needs five edits.

Work on a copy of the supplied theme, because updates can replace the original.

## As a theme module

A module keeps the script apart from the template and can be switched on per page.

1. In the theme's `modules` folder, create `example_tag/head/`.
2. Add a small loader file. Save it twice, as `example_tag.js` and `example_tag.min.js`. The portal uses the second by default and the first in debug mode.

```js
(function () {
  var s = document.createElement('script');
  s.async = true;
  s.src = 'https://example.com/tag.js';
  document.head.appendChild(s);
})();
```

3. Copy one of the theme's profile files and add `example_tag` to its module list.
4. If the change does not appear, go to **Administration > Portal Analysis > Theme Analyzer > Utilities > Control Center > Invalidate Cache**.
5. Select the new profile in **Edit Page Properties > Advanced**, or make it the theme's default.

Pages with a different profile do not load the module. The portal can combine module files, so you may not see `example_tag.js` as its own request.

## In web content

An HTML component in a presentation template runs wherever that content appears. Use it for a script tied to a piece of content. It is wrong for site-wide tags: pages without the content are missed, and a page that shows the content twice runs it twice.

## Check that it works

Open a page logged out and look for `tag.js` in the Network panel. Repeat for each language, each virtual portal and one page with its own profile.
