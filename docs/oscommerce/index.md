---
title: osCommerce
summary: osCommerce is one of the oldest open-source online shops. Version 4 is a full rewrite and has little in common with version 2.
status: imported
---

osCommerce is open-source shop software in PHP that you host yourself. It has been around since 2000. Two very different products share the name:

| | osCommerce 4 | osCommerce 2.x and forks |
|---|---|---|
| Code | Rewritten, with themes, several shop fronts and an app shop | Plain PHP files from the 2000s |
| Updates | Active | The original is no longer developed. CE Phoenix is a fork by the community. |
| Google tags | Built in | By editing files or adding modules |

Most guides on the web, and most old shops, are about version 2. Its add-ons do not work in version 4.

Do not start a new shop on version 2. If you run one, plan a move: it depends on old PHP versions that no longer get security fixes. Even version 4 has a small community. Compare it with larger open-source shops before you choose it.

To add tracking code, see [Add scripts and tags](doc:oscommerce/setup/add-scripts).

## How version 2 works

Everything from here on is about version 2.x. Its pages are PHP files that include shared parts. The important files are:

- **`includes/header.php`** -- loaded on every storefront page, output before main content
- **`includes/footer.php`** -- loaded on every storefront page, output before `</body>`
- **`includes/application_top.php`** -- the PHP bootstrap file that initializes sessions, database connections, and globals; runs before any output
- **Template files (`.tpl` in some forks)** -- individual page layouts in `includes/templates/` or `includes/modules/`
- **`checkout_success.php`** -- the order confirmation page where purchase tracking fires

osCommerce does not have a built-in plugin/hook system for analytics in its original release. Most tracking implementations involve directly editing PHP template files. Some community forks (e.g., osCommerce Phoenix) introduced a header_tags module system for cleaner script injection.

## Common Issues

**`application_top.php` output buffering** -- If `application_top.php` sends headers or starts output buffering, scripts injected too early may not render. Place analytics JavaScript in the HTML output portion of templates, not in the PHP bootstrap.

**Session-based cart data** -- osCommerce stores cart contents in `$_SESSION['cart']`. This data is not directly accessible from JavaScript. To expose cart state to the data layer, echo it from PHP into a `<script>` block.

**Order total discrepancies** -- The order total, shipping, tax and discounts are rows in the `orders_total` table, not columns in `orders`. Read them from there to build an accurate purchase event with itemized totals.

**Mixed PHP versions** -- Older osCommerce installations may run on PHP 5.x. Functions like `json_encode` are available from PHP 5.2+. If on an extremely old version, you may need to build JSON strings manually.

## Platform-Specific Considerations

**No native hook system** -- Version 2.2 has no hooks. Every tracking integration requires direct file edits. Track which files you have modified to simplify upgrades.

**Database-driven pages** -- Category and product pages are generated dynamically from the database. There are no static HTML files to edit. All tracking code must be embedded in the PHP template that renders the page.
