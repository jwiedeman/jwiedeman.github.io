---
title: Add scripts and tags
summary: "Put a script in a small module on the displayHeader hook, or in a child theme, and mind what Smarty does to curly braces."
status: proven
checked: 2026-12-22
sources:
  - url: https://devdocs.prestashop-project.org/9/modules/concepts/hooks/list-of-hooks/displayheader/
    quotes:
      - 'This hook adds additional elements in the head section of your pages'
  - url: https://github.com/PrestaShop/hummingbird/blob/v2.1.3/templates/_partials/head.tpl
    quotes:
      - '{hook h=''displayAfterTitleTag''}'
      - '{$HOOK_HEADER nofilter}'
  - url: https://github.com/PrestaShop/classic-theme/blob/3.1.2/templates/_partials/head.tpl
    quotes:
      - '{hook h=''displayAfterTitleTag''}'
      - '{$HOOK_HEADER nofilter}'
  - url: https://github.com/PrestaShop/hummingbird/blob/v2.1.3/templates/layouts/layout-both-columns.tpl
    quotes:
      - '{hook h=''displayAfterBodyOpeningTag''}'
      - '{hook h=''displayBeforeBodyClosingTag''}'
  - url: https://github.com/PrestaShop/classic-theme/blob/3.1.2/templates/layouts/layout-both-columns.tpl
    quotes:
      - '{hook h=''displayAfterBodyOpeningTag''}'
      - '{hook h=''displayBeforeBodyClosingTag''}'
  - url: https://devdocs.prestashop-project.org/9/themes/concepts/asset-management/
    quotes:
      - 'Page identifiers match the php_self property of each controller.'
      - 'Local path or remote URL'
      - 'Load in <head> or before </body>'
      - 'Modules without a front controller register assets via the actionFrontControllerSetMedia hook'
      - 'custom.css and custom.js are loaded last (priority 1000).'
  - url: https://devdocs.prestashop-project.org/9/themes/create-a-theme/child-theme/
    quotes:
      - 'You only override what you need to change, keeping the ability to update the parent independently.'
      - 'To override a template, create it at the same path in your child theme'
      - 'The parent theme must be present in your PrestaShop /themes/ directory'
  - url: https://smarty-php.github.io/smarty/4.x/designers/language-basic-syntax/language-escaping/
    quotes:
      - 'the { and } braces will be ignored so long as they are surrounded by white space.'
  - url: https://devdocs.prestashop-project.org/9/modules/concepts/hooks/list-of-hooks/displayorderconfirmation/
    quotes:
      - 'This hook is called within an order''s confirmation page'
  - url: https://devdocs.prestashop-project.org/9/development/architecture/cache/
    quotes:
      - 'try emptying the following folders'
      - '/var/cache/<ENV>/smarty/compile'
  - url: https://devdocs.prestashop-project.org/9/themes/reference/javascript-events/
    quotes:
      - 'After a product listing page is updated via AJAX (filter, sort, paginate)'
      - 'When a quick-view link is clicked on a product listing card'
      - 'triggers an AJAX update'
  - url: https://github.com/PrestaShop/PrestaShop/blob/9.2.2/install-dev/data/xml/tab.xml
    quotes:
      - '<wording>Module Manager</wording>'
      - '<wording>Performance</wording>'
order: 1
---

A script goes in through a module or the theme. Choose one of these:

| Method | Choose it when |
|---|---|
| The vendor's module | One exists. It can also send order data that a pasted script cannot. |
| Your own small module | You want the script to survive theme changes. Best default. |
| Child theme | You already maintain one and the script belongs to that design. |

Third-party "custom code" modules do the same job as your own module. Check that one supports your PrestaShop version before you buy it.

## With a module

Create `modules/exampletag/exampletag.php`:

```php
<?php

if (!defined('_PS_VERSION_')) {
    exit;
}

class ExampleTag extends Module
{
    public function __construct()
    {
        $this->name = 'exampletag';
        $this->tab = 'front_office_features';
        $this->version = '1.0.0';
        $this->author = 'Your company';
        $this->need_instance = 0;

        parent::__construct();

        $this->displayName = 'Example tag';
        $this->description = 'Loads the example.com script on every page.';
    }

    public function install()
    {
        return parent::install() && $this->registerHook('displayHeader');
    }

    public function hookDisplayHeader()
    {
        return '<script async src="https://example.com/tag.js"></script>';
    }
}
```

Zip the folder, upload it in **Modules > Module Manager**,[^12] and install it. This sample follows the documented module structure but was not run on a live shop, so try it on a test copy first.

These hooks print into the page:

| Hook | Position |
|---|---|
| `displayAfterTitleTag` | Early in `<head>`, right after the title [^2][^3] |
| `displayHeader` | Near the end of `<head>` [^1][^2] |
| `displayAfterBodyOpeningTag` | Just after `<body>` [^4][^5] |
| `displayBeforeBodyClosingTag` | Before `</body>` [^4][^5] |

Use `displayAfterTitleTag` for code that has to run before everything else, such as consent defaults. All of these except `displayHeader` are called by the theme's own templates. The official Hummingbird and Classic themes have them. A bought theme may not.

For a plain external file, you can register it as an asset from the `actionFrontControllerSetMedia` hook instead:[^6]

```php
$this->context->controller->registerJavascript(
    'exampletag-js',
    'https://example.com/tag.js',
    ['server' => 'remote', 'position' => 'head', 'attributes' => 'async']
);
```

Without `'server' => 'remote'`, PrestaShop looks for a local file. The default position is the bottom of the page.[^6]

To limit the script to one page, compare `$this->context->controller->php_self` with the page name,[^6] such as `product` or `order-confirmation`.

## With a child theme

Copy `templates/_partials/head.tpl` from the parent into the same path in your child theme, and add the script there.[^7] The parent theme has to stay installed. If you edit the parent directly, the next theme update removes your change.

Smarty, the template language, treats curly braces as its own code unless there is white space around them.[^8] Wrap inline JavaScript:

```smarty
{literal}
<script>
  window.exampleSettings = {site: 'SITE-ID'};
</script>
{/literal}
<script async src="https://example.com/tag.js"></script>
```

Without `{literal}`, the brace before `site` can break the whole page.

Themes also load an empty `assets/js/custom.js` last, for your own additions.[^6] That suits small behavior changes, but it runs too late for a tag that belongs in the head.

## Checkout

Checkout pages are rendered by your own shop and theme, so the same hooks run there. A payment provider's hosted page is outside your reach. Track the sale on the order confirmation page, with the `displayOrderConfirmation` hook.[^9]

## If the script does not appear

1. Clear the cache in **Advanced Parameters > Performance**.[^12] Smarty keeps compiled copies of templates.[^10]
2. Check that the hook is in the theme, unless you use `displayHeader`.
3. View the page source and look for the script's domain. If it is there twice, a module and the theme are both adding it.
4. Go through the [settings that switch a module off for some visitors](doc:prestashop/troubleshoot/events-not-firing).

Category filters, quick view and the cart update the page without reloading it.[^11] A script that only runs on page load does not see those actions.
