---
title: Add scripts and tags
summary: Use a header-and-footer plugin, or a few lines of PHP in a child theme or small plugin. Which to choose, what WordPress.com allows, and what caching does to your script.
status: reviewed
checked: 2026-12-16
sources:
  - https://wordpress.com/support/adding-code-to-headers/
  - https://wordpress.com/support/plugins/install-a-plugin/
  - https://wordpress.com/support/code/
  - https://wordpress.org/plugins/insert-headers-and-footers/
  - https://developer.wordpress.org/reference/functions/wp_enqueue_script/
  - https://developer.wordpress.org/reference/hooks/wp_body_open/
  - https://developer.wordpress.org/advanced-administration/wordpress/edit-files/
  - https://wordpress.org/documentation/article/roles-and-capabilities/
  - https://github.com/WordPress/wordpress-develop/blob/trunk/src/wp-includes/template-canvas.php
  - https://wp-rocket.me/docs/delay-javascript-execution/
order: 1
---

WordPress has no built-in box for site-wide code. Choose one of these:

| Method | Choose it when |
|---|---|
| The vendor's own plugin | One exists and is maintained. It may also send events that a pasted script cannot. |
| A header-and-footer plugin | You do not write PHP, or several people manage the tags. |
| PHP in a child theme or small plugin | You want the code in version control, or need conditions and load order. |

Add each tool **one way only**. Two plugins, or a plugin plus theme code, count everything twice.

## With a plugin

1. Go to **Plugins → Add Plugin** and install **WPCode** (listed as "Insert Headers and Footers").
2. Open **[[fact:wordpress#wpcode_path]]**.
3. Paste the script in the **Header** box.
4. Click **Save Changes**.

```html
<script async src="https://example.com/tag.js"></script>
```

The code is stored outside the theme, so it survives theme updates and theme changes. For one page or one type of page, create a snippet with conditional logic instead of using the global box.

## With PHP

Put this in a child theme's `functions.php` or in a small plugin. Code in a parent theme is lost at the next theme update.

```php
add_action( 'wp_enqueue_scripts', function () {
    wp_enqueue_script(
        'example-tag',
        'https://example.com/tag.js',
        array(),
        null,
        array( 'strategy' => 'async', 'in_footer' => false )
    );
} );
```

`strategy` needs WordPress 6.3 or later. WordPress may load the script in a less delayed way than you asked if another script depends on it.

For inline code, print it from a hook:

| Hook | Position |
|---|---|
| `wp_head` | Inside `<head>`. Lower priority numbers print first; the default is 10. |
| `wp_body_open` | Just after `<body>`. Added in 5.2; an older classic theme may not call it. |
| `wp_footer` | Before `</body>` |

Wrap the code in a condition such as `if ( is_page( 'thank-you' ) )` to limit it to one page.

**Block themes** have no `header.php` to edit. WordPress itself prints the page shell and calls all three hooks, so both methods above work without touching a template.

## WordPress.com

Plugins can be installed on every paid plan: Personal, Premium, Business and Commerce. Free sites cannot install them, and cannot add a `<script>` tag. On a paid plan, scripts work only after hosting features are activated; installing the first plugin does that.

## Permissions

- Installing plugins is an administrator job. On a multisite network it belongs to the network's super admin unless they allow it.
- A `<script>` in a Custom HTML block is kept only if the author has the `unfiltered_html` capability. Administrators and editors have it on a single site. On multisite only super admins do, and for everyone else the tag is removed on save.
- The built-in theme file editor can be switched off in `wp-config.php` with `DISALLOW_FILE_EDIT`. It is a poor place for tracking code in any case.

## Caching and script delays

- **Page cache**: clear it after adding a script, or visitors keep getting the old HTML. The stored page also goes to everyone, so do not print user-specific values into it.
- **Delayed JavaScript**: WP Rocket's *Delay JavaScript execution* holds all scripts until the visitor moves, scrolls, taps or types. Someone who reads and leaves is never counted. Exclude scripts that must run on page load. Other optimization plugins have similar settings.
- **Content-Security-Policy**: WordPress does not send one for the public site by default. If a host or security plugin does, add the script's domain to it.

Standard themes load a full page on each navigation, so the script runs once per page view.

## Check that it works

1. Open the site in a private window, logged out. Many tools skip logged-in administrators, and most caches do too.
2. View the page source and search for the script's domain. It should appear once.
3. In the browser's Network panel, confirm the file loads without you touching the page. If it waits for a click or scroll, something is delaying it.
