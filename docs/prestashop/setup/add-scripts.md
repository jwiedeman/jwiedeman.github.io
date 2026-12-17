---
title: Add scripts and tags
summary: PrestaShop has no built-in field for scripts. Use a small module on the displayHeader hook, or edit a child theme, and mind what Smarty does to curly braces.
status: reviewed
checked: 2026-12-16
sources:
  - https://devdocs.prestashop-project.org/9/modules/concepts/hooks/list-of-hooks/displayheader/
  - https://devdocs.prestashop-project.org/9/modules/concepts/hooks/list-of-hooks/displayafterbodyopeningtag/
  - https://devdocs.prestashop-project.org/9/themes/concepts/asset-management/
  - https://devdocs.prestashop-project.org/9/themes/create-a-theme/child-theme/
  - https://github.com/PrestaShop/hummingbird
  - https://github.com/PrestaShop/classic-theme
order: 1
---

The back office has no box for custom code. Choose one of these:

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

Zip the folder, upload it in the back office module manager, and install it.

| Hook | Position |
|---|---|
| `displayHeader` | Near the end of `<head>` |
| `displayAfterBodyOpeningTag` | Just after `<body>` |
| `displayBeforeBodyClosingTag` | Before `</body>` |

The two body hooks are printed by the theme, not by the core. The official Classic and Hummingbird themes have them. A bought theme may not.

For a plain external file you can register it as an asset instead, from the `actionFrontControllerSetMedia` hook:

```php
$this->context->controller->registerJavascript(
    'exampletag-js',
    'https://example.com/tag.js',
    ['server' => 'remote', 'position' => 'head', 'attributes' => 'async']
);
```

Without `'server' => 'remote'`, PrestaShop looks for a local file. The default position is the bottom of the page.

To limit the script to one page, compare `$this->context->controller->php_self` with the page name, such as `product` or `order-confirmation`.

## With a child theme

Copy `templates/_partials/head.tpl` from the parent into the same path in your child theme, and add the script there. Editing the parent directly means losing the change when the theme is updated.

Smarty reads `{` followed by a letter as its own code. Wrap inline JavaScript:

```smarty
{literal}
<script>
  window.exampleSettings = {site: 'SITE-ID'};
</script>
{/literal}
<script async src="https://example.com/tag.js"></script>
```

Without `{literal}`, a line like this one can break the whole page.

## Checkout

Checkout pages are rendered by your own shop and theme, so the same hooks run there. A payment provider's hosted page is outside your reach. Track the sale on the order confirmation page, using the `displayOrderConfirmation` hook.

## If the script does not appear

1. Clear the cache in **Advanced Parameters → Performance**. Compiled templates keep the old version.
2. In a multistore setup, check that the module is enabled for that shop.
3. Check the hook is in the theme, especially for the two body hooks.
4. View the page source and look for the script's domain once. If it is there twice, a module and the theme are both adding it.

The official themes reload the page on navigation between pages. Category filters, quick view and the cart update in place, so a script that only runs on page load does not see those actions.
