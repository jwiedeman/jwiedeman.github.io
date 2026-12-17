---
title: PrestaShop
summary: PrestaShop is open-source shop software in PHP that you host yourself and extend with modules.
status: imported
---

PrestaShop is an open-source online shop that you host yourself. It is most used in Europe. The software is free; many of the modules and themes a shop needs are not. cyber_Folks, a Polish hosting and software group, bought the company behind it from MBE Worldwide, in a deal announced in December 2025.

It suits a merchant who has a developer or agency and wants control over the code. Choose a hosted shop instead if nobody will install security updates.

To add tracking code, see [Add scripts and tags](doc:prestashop/setup/add-scripts). The official modules are covered in [Google Analytics on PrestaShop](doc:prestashop/with/google-analytics) and [Meta Ads on PrestaShop](doc:prestashop/with/meta-ads).

## How it works

PrestaShop has three parts that matter for tracking: hooks, Smarty templates and modules.

**The hook system** is PrestaShop's primary extension mechanism. Hooks are named injection points throughout the request lifecycle and template rendering process. For analytics, the critical hooks are: `displayHeader` (injects into `<head>`), `displayBeforeBodyClosingTag` (injects before `</body>`), `actionCartSave` (fires on cart modifications), `actionValidateOrder` (fires on order confirmation), and `actionOrderStatusPostUpdate` (fires on order status changes). A module registers for hooks, and PrestaShop calls the module's hook method at the appropriate time.

**Smarty templates** control PrestaShop's frontend HTML output. The `header.tpl` and `footer.tpl` files in your theme define the outer page structure. Smarty variables assigned in controllers are available in templates, and you can use `{hook h='displayHeader'}` to render all modules registered to that hook at a specific position. PrestaShop 1.7+ themes use the `classic` theme structure with `_partials/head.tpl` for head content.

**The module system** is the correct way to add analytics. A PrestaShop module is a PHP class that registers for hooks and provides configuration through the admin panel. Modules survive theme changes and PrestaShop upgrades.

**PrestaShop's Smarty cache** compiles templates to PHP and caches the compiled output. When cache is enabled in Back Office > Advanced Parameters > Performance, template changes require a cache clear to take effect. This is template compilation caching, not page-level caching -- dynamic PHP and hook output still execute on every request.

**Override system**: PrestaShop allows overriding core classes, controllers, and modules by placing files in the `/override/` directory. This is useful for modifying ecommerce tracking behavior without editing core module files, but overrides can conflict during upgrades and should be used sparingly.

## Common Errors

| Error | Cause | Fix |
|-------|-------|-----|
| Smarty syntax error on GTM snippet | JavaScript curly braces `{}` conflict with Smarty delimiters | Use `{ldelim}` and `{rdelim}` for every JavaScript `{` and `}` in `.tpl` files, or wrap blocks in `{literal}{/literal}` |
| Add-to-cart event fires twice | PrestaShop calls `actionCartSave` multiple times during a single add-to-cart action (once for validation, once for save) | Check `Tools::getValue('add')` or `Tools::getValue('action')` to confirm it is an actual add action, not a cart recalculation |
| Module hooks not executing after install | The module registered hooks during `install()` but the hook cache is stale | Clear cache in Back Office > Advanced Parameters > Performance, or delete `/var/cache/prod/` and `/var/cache/dev/` directories |
| Ecommerce values show tax-exclusive prices | `getPriceStatic` defaults vary by context; the price may be tax-exclusive | Pass `true` as the second parameter to `Product::getPriceStatic($id, true)` to get tax-inclusive prices |
| Module configuration lost after PrestaShop update | Configuration values stored with `Configuration::updateValue` survive updates, but module files in `/modules/` may be overwritten | Always use `Configuration::get()` for settings; never hardcode values in module PHP files. Back up custom modules before updating. |

## Performance Considerations

- **Minimize hook registrations** to only the hooks your module needs. Every registered hook adds a database query during page rendering. Register `displayHeader` and your ecommerce hooks; do not register `displayProductButtons`, `displayProductAdditionalInfo`, or other display hooks unless you actively render content there.

- **Use PrestaShop's built-in asset management** via `$this->context->controller->registerJavascript()` instead of inline `<script>` tags when possible. Registered scripts benefit from combination and minification when CCC (Combine, Compress, Cache) is enabled in Performance settings.

- **Enable CCC (Combine, Compress, Cache)** in Back Office > Advanced Parameters > Performance. This concatenates JavaScript files, reducing HTTP requests. Note that inline scripts from hooks are not combined -- only registered external files.

- **Avoid loading tracking libraries in `actionCartSave`** or other action hooks. These hooks run during POST requests and redirects; they should only queue data, never render scripts. All script output must happen in display hooks like `displayHeader`.

- **Move secondary pixels to GTM** instead of registering additional modules. Each analytics module adds its own hook calls, Smarty template rendering, and script output. A single GTM container with multiple tags is more efficient than five separate analytics modules.

- **Profile your module's `hookDisplayHeader`** execution time. Use PrestaShop's debug profiler (define `_PS_DEBUG_PROFILING_` in `config/defines.inc.php`) to check that your data layer construction does not add significant latency, especially on category pages where you iterate over product lists.
