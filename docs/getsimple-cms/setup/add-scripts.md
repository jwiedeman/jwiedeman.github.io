---
title: Add scripts and tags
summary: Edit the theme's template in the admin, or keep the script in a component so editors can change it without touching the template.
status: reviewed
checked: 2026-12-16
sources:
  - https://github.com/GetSimpleCMS/GetSimpleCMS/blob/v3.3.16/admin/inc/theme_functions.php
  - https://github.com/GetSimpleCMS/GetSimpleCMS/blob/v3.3.16/admin/inc/plugin_functions.php
  - https://github.com/GetSimpleCMS/GetSimpleCMS/tree/v3.3.16/theme/Innovation
  - https://nvd.nist.gov/vuln/detail/CVE-2022-41544
order: 1
---

GetSimple has no box for header code. Every method goes through the theme or a plugin. The steps below were checked against version 3.3.16; the community edition is built on the same code.

## In the theme

1. In the admin, open **Theme → Edit Theme**.
2. Choose the file that contains `</head>`. In the bundled Innovation theme that is `header.inc.php`, not `template.php`.
3. Paste the script just above `<?php get_header(); ?>` and save.

```html
<script async src="https://example.com/tag.js"></script>
```

Themes can have several templates, and editors choose one for each page. If they do not share a header file, add the script to each one. Keep a copy, because replacing the theme removes it.

## In a component

A component is a named block of code that you edit at **Theme → Edit Components**. Use one if the script will change often.

1. Create a component called `site-scripts` and paste the script into it.
2. Put this line in the theme, above `get_header()`, once:

```php
<?php get_component('site-scripts'); ?>
```

Components run **PHP** as well as HTML. Anyone who can edit them can run code on the server, so give access only to people you would trust with that.

## As a plugin

This survives theme changes. Create `plugins/site_scripts.php`:

```php
<?php
$thisfile = basename(__FILE__, '.php');

register_plugin(
    $thisfile,
    'Site scripts',
    '1.0',
    'You',
    'https://example.com',
    'Adds scripts to every page'
);

add_action('theme-header', 'site_scripts_head');

function site_scripts_head() {
    echo '<script async src="https://example.com/tag.js"></script>' . "\n";
}
```

Enable it on the **Plugins** page. `theme-header` runs inside `get_header()`. For the end of the body, use `theme-footer`, which runs inside `get_footer()`. A theme that leaves out either call prints nothing from plugins there.

## One page only

Test the page's address name in the template:

```php
<?php if (get_page_slug(FALSE) === 'contact') { ?>
<script async src="https://example.com/tag.js"></script>
<?php } ?>
```

Without `FALSE`, the function prints the name instead of returning it.

## Page loads, caching and policies

Every click loads a full page, and GetSimple does not cache finished pages. It sends no Content-Security-Policy. The admin does not use the theme, so your scripts do not run there.

## Security comes first

Version 3.3.16 has a published flaw in this same theme editor that allows code to be run on the server (CVE-2022-41544), and no later stable release of the original fixes it. If unknown scripts appear in your template, treat the site as compromised rather than deleting the lines. See [the state of the project](doc:getsimple-cms).

## Check that it is live

View the public page's source in a private window and search for the address.
