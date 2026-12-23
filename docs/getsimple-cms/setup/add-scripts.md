---
title: Add scripts and tags
summary: Edit the theme's header file in the admin, or use a small plugin that survives theme changes and updates.
status: proven
checked: 2026-12-22
sources:
  - url: https://github.com/GetSimpleCMS/GetSimpleCMS/blob/v3.3.16/admin/template/sidebar-theme.php
    quotes:
      - "i18n('SIDE_EDIT_THEME');"
      - "i18n('SIDE_COMPONENTS');"
  - url: https://github.com/GetSimpleCMS/GetSimpleCMS/blob/v3.3.16/theme/Innovation/header.inc.php
    quotes:
      - '<?php get_header(); ?> </head>'
  - url: https://github.com/GetSimpleCMS-CE/GetSimpleCMS-CE/blob/v3.3.23.1/theme/ResponsiveCE/header.inc.php
    quotes:
      - '<?php get_header(); ?> </head>'
  - url: https://github.com/GetSimpleCMS-CE/GetSimpleCMS-CE/blob/v3.3.23.1/plugins/UpdateCE/lang/en_US.php
    quotes:
      - 'Themes <u>ResponsiveCE</u> & <u>W3-Startup</u> will be overwritten.'
  - url: https://github.com/GetSimpleCMS/GetSimpleCMS/blob/v3.3.16/admin/inc/theme_functions.php
    quotes:
      - 'Components are parsed for PHP within them.'
      - "exec_action('theme-header');"
      - "exec_action('theme-footer');"
  - url: https://github.com/GetSimpleCMS-CE/GetSimpleCMS-CE/blob/v3.3.23.1/admin/components.php
    quotes:
      - 'die("Security violation: Dangerous PHP content detected");'
  - url: https://github.com/GetSimpleCMS-CE/GetSimpleCMS-CE/blob/v3.3.23.1/admin/inc/security_functions.php
    quotes:
      - "'exec', 'passthru', 'shell_exec', 'system', 'popen', 'proc_open',"
      - "if (preg_match('/`[^`]+`/', $content)) {"
  - url: https://raw.githubusercontent.com/wiki/GetSimpleCMS-CE/GetSimpleCMS-CE/Plugin-Installation.md
    quotes:
      - "A newly installed plugin needs to be 'Activated' under the Plugins Tab."
  - url: https://github.com/GetSimpleCMS/GetSimpleCMS/blob/v3.3.16/index.php
    quotes:
      - '$url = $data_index->url;'
  - url: https://cveawg.mitre.org/api/cve/CVE-2022-41544
    quotes:
      - 'GetSimple CMS v3.3.16 was discovered to contain a remote code execution (RCE) vulnerability via the edited_file parameter in admin/theme-edit.php.'
  - url: https://github.com/GetSimpleCMS-CE/GetSimpleCMS-CE/blob/v3.3.23.1/admin/inc/theme_functions.php
    quotes:
      - 'if (containsDangerousPHP($component_value)) {'
      - 'Component execution blocked due to security policy'
  - url: https://github.com/GetSimpleCMS-CE/GetSimpleCMS-CE/blob/v3.3.23.1/temp.gsconfig.php
    quotes:
      - 'define(''GSCOMPONENTSECURITY'', TRUE);'
order: 1
---

Every method goes through the theme or a plugin. The code below was run on version 3.3.16 and on Community Edition (CE) 3.3.23.1.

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

A new plugin is off until you activate it on the **Plugins** tab.[^8] `theme-header` runs inside `get_header()`. For the end of the body, use `theme-footer`, which runs inside `get_footer()`.[^5] A theme that leaves out either call prints nothing from plugins there.

## In the theme

1. In the admin, open **Theme → Edit Theme**.[^1]
2. Choose the file that contains `</head>`. In Innovation, which comes with 3.3.16,[^2] and in ResponsiveCE, which comes with CE,[^3] that is `header.inc.php`, not `template.php`.
3. Paste the script just above `<?php get_header(); ?>` and save.

```html
<script async src="https://example.com/tag.js"></script>
```

**On CE, an update overwrites both bundled themes**, ResponsiveCE and W3-Startup,[^4] and your script goes with them. Copy the theme folder under a new name and use the copy, or use the plugin above.

Themes can have several templates. If they do not share a header file, add the script to each one.

## In a component

A component is a named block of code that you edit at **Theme → Edit Components**.[^1] Use one if the script will change often.

1. Create a component called `site-scripts` and paste the script into it.
2. Put this line in the theme, above `get_header()`, once:

```php
<?php get_component('site-scripts'); ?>
```

Components run PHP as well as HTML.[^5] Anyone who can edit them can run code on the server.

CE refuses some components with "Security violation: Dangerous PHP content detected".[^6] It looks for risky PHP function names followed by a bracket, and for text between backticks,[^7] and it does not tell JavaScript from PHP. In our test, a script with `.exec(` or a backtick template string was refused. Put such a script in a `.js` file and load it by address.

If `GSCOMPONENTSECURITY` is on in `gsconfig.php`, as it is on a new CE site,[^12] CE repeats the check when it shows a component. A component from an older site can then vanish from the page, leaving only the comment "Component execution blocked due to security policy" in the source.[^11]

## One page only

Test the page's address name in the template:

```php
<?php if ((string) get_page_slug(FALSE) === 'contact') { ?>
<script async src="https://example.com/tag.js"></script>
<?php } ?>
```

`FALSE` makes the function return the name instead of printing it. Without `(string)` the test never matches, because the function returns an XML object.[^9]

## If scripts appear that you did not add

Version 3.3.16 has a published flaw in this same theme editor that allows code to be run on the server.[^10] Treat the site as compromised rather than deleting the lines. See [the state of the project](doc:getsimple-cms#state-of-the-project).

## Check that it is live

View the public page's source in a private window and search for the address.
