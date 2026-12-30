---
title: 'Add scripts and tags'
summary: 'Use a header-and-footer plugin, or a few lines of PHP in a child theme or small plugin. Which to choose, what WordPress.com allows, and what caching does to your script.'
status: proven
checked: 2026-12-30
sources:
  - url: https://github.com/WordPress/wordpress-develop/blob/7.2.0/src/wp-admin/menu.php
    quotes:
      - '__( ''Add Plugin'' ), ''install_plugins'', ''plugin-install.php'''
  - url: https://plugins.svn.wordpress.org/insert-headers-and-footers/tags/2.4.4/includes/admin/pages/class-wpcode-admin-page-headers-footers.php
    quotes:
      - '$this->page_title = __( ''Header & Footer'', ''insert-headers-and-footers'' );'
      - '$this->textarea_field( ''header'', __( ''Header'', ''insert-headers-and-footers'' ), $header_desc );'
      - 'esc_html_e( ''Save Changes'', ''insert-headers-and-footers'' );'
  - url: https://wordpress.org/plugins/insert-headers-and-footers/
    quotes:
      - 'If you ever update your theme or switch to another theme, then you will lose all custom code functions that you added in your functions.php file.'
      - 'WPCode (formerly known as Insert Headers and Footers by WPBeginner)'
      - 'JavaScript code snippets, CSS code snippets, HTML code snippets, and text snippets with full conditional logic support'
  - url: https://developer.wordpress.org/themes/advanced-topics/child-themes/
    quotes:
      - 'can still receive updates to the parent theme without losing those modifications'
  - url: https://developer.wordpress.org/reference/functions/wp_enqueue_script/
    quotes:
      - 'As of WordPress 6.3, the new $args parameter'
      - 'the scripts dependency tree is taken into consideration and the most eligible loading strategy is applied'
      - 'the intended (delayed) strategy passed by the code author may not be the final one, it will never be a stricter one'
  - url: https://github.com/WordPress/wordpress-develop/blob/7.2.0/src/wp-includes/plugin.php
    quotes:
      - 'Lower numbers correspond with earlier execution,'
      - 'in the order in which they were added to the filter. Default 10.'
  - url: https://developer.wordpress.org/reference/hooks/wp_body_open/
    quotes:
      - 'Triggered after the opening body tag.'
      - '5.2.0 Introduced.'
  - url: https://github.com/WordPress/wordpress-develop/blob/7.2.0/src/wp-includes/template-canvas.php
    quotes:
      - '<?php wp_head(); ?>'
      - '<?php wp_body_open(); ?>'
      - '<?php wp_footer(); ?>'
  - url: https://creatorshelp.automattic.com/documentation/wordpress-com-hosting-plans/
    quotes:
      - 'Users can install plugins and themes on all paid WordPress.com plans'
  - url: https://techhelp.ca/wordpress-hosted-plans-just-opened-up-plugins/
    quotes:
      - 'Free sites can use the built-in tools, but you need a paid plan to install plugins.'
      - 'You can install plugins on the Personal, Premium, Business and Commerce plans.'
      - "If you're prompted to activate your plan's hosting features, follow that prompt."
  - url: https://github.com/WordPress/wordpress-develop/blob/7.2.0/src/wp-includes/capabilities.php
    quotes:
      - 'case ''unfiltered_html'':'
      - '} elseif ( is_multisite() && ! is_super_admin( $user_id ) ) {'
      - 'case ''install_plugins'':'
      - 'if ( defined( ''DISALLOW_FILE_EDIT'' ) && DISALLOW_FILE_EDIT ) {'
  - url: https://github.com/WordPress/wordpress-develop/blob/7.2.0/src/wp-includes/kses.php
    quotes:
      - 'if ( ! current_user_can( ''unfiltered_html'' ) ) { kses_init_filters();'
  - url: https://github.com/WordPress/wordpress-develop/blob/7.2.0/src/wp-admin/includes/schema.php
    quotes:
      - '$role = get_role( ''editor'' ); $role->add_cap( ''moderate_comments'' ); $role->add_cap( ''manage_categories'' ); $role->add_cap( ''manage_links'' ); $role->add_cap( ''upload_files'' ); $role->add_cap( ''unfiltered_html'' );'
  - url: https://wp-rocket.me/docs/delay-javascript-execution/
    quotes:
      - 'delaying the loading of all JavaScript files and inline scripts until there is a user interaction'
      - 'Adding file URLs or keywords in the “Excluded JavaScript Files” text area.'
  - url: https://wordpress.org/documentation/article/query-loop-block/
    quotes:
      - 'This setting reloads the entire page when visitors move between pages of Query Loop results.'
  - url: https://plugins.svn.wordpress.org/insert-headers-and-footers/tags/2.4.4/includes/admin/class-wpcode-admin-page-loader.php
    quotes:
      - '__( ''Code Snippets'', ''insert-headers-and-footers'' ),'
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

1. Go to **Plugins → Add Plugin** [^1] and install **WPCode**, formerly called "Insert Headers and Footers".[^3]
2. Open **[[fact:wordpress#wpcode_path]]**.[^2][^16]
3. Paste the script in the **Header** box.[^2]
4. Click **Save Changes**.[^2]

```html
<script async src="https://example.com/tag.js"></script>
```

The code is stored outside the theme, so a theme update or a new theme does not remove it. For one page or one type of page, create a snippet with conditional logic instead of using the global box.[^3]

## With PHP

Put this in a child theme's `functions.php` or in a small plugin. A child theme survives updates of its parent. Changes made in the parent itself do not.[^4]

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

`strategy` needs WordPress 6.3 or later. WordPress may load the script in a less delayed way than you asked if another script depends on it.[^5]

For inline code, print it from a hook:

| Hook | Position |
|---|---|
| `wp_head` | Inside `<head>`. Lower priority numbers print first, and the default is 10.[^6] |
| `wp_body_open` | Just after `<body>`. Added in 5.2,[^7] so an older classic theme may not call it. |
| `wp_footer` | Before `</body>` |

Wrap the code in a condition such as `if ( is_page( 'thank-you' ) )` to limit it to one page.

**Block themes** have no `header.php` to edit. WordPress itself prints the page shell and calls all three hooks,[^8] so both methods above work without touching a template.

## WordPress.com

Plugins can be installed on every paid plan,[^9] which a third-party guide lists as Personal, Premium, Business and Commerce. Free sites cannot install them. If the dashboard asks you to activate the plan's hosting features, do that first.[^10] Then follow the plugin steps above.

## Permissions

- On a multisite network only a super admin can install plugins.[^11] A site's own administrator has to ask for one.
- A `<script>` in a Custom HTML block survives only if the person saving has the `unfiltered_html` capability. For anyone else WordPress filters the content.[^12] On a single site that means administrators and editors.[^13] On multisite it means super admins only.[^11]
- The built-in theme and plugin file editors can be switched off in `wp-config.php` with `DISALLOW_FILE_EDIT`.[^11] They are a poor place for tracking code in any case.

## Caching and script delays

- **Page cache**: clear it after adding a script, or visitors keep getting the old HTML. The stored page goes to everyone, so do not print user-specific values into it.
- **Delayed JavaScript**: WP Rocket's *Delay JavaScript execution* holds all scripts until the visitor moves the mouse, scrolls, taps or types. Someone who reads and leaves is never counted. List scripts that must run on page load under **Excluded JavaScript Files**.[^14]
- **Content-Security-Policy**: if your host or a security plugin sends one, add the script's domain to it.

An ordinary link loads a full page, so the script runs once per page view. The exception is a Query Loop block with **Reload Full Page** turned off,[^15] covered in [Events not firing](doc:wordpress/troubleshoot/events-not-firing#lists-that-change-page-without-a-page-load).

## Check that it works

1. Open the site in a private window, logged out. Some plugins [leave out logged-in users](doc:wordpress/with/google-analytics).
2. View the page source and search for the script's domain. It should appear once.
3. In the browser's Network panel, confirm the file loads without you touching the page. If it waits for a click or scroll, something is delaying it.
