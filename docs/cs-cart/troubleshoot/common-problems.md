---
title: Common problems
summary: Changes that do not show, scripts that disappear on save, broken thumbnails, and errors after turning on the full-page cache.
status: proven
checked: 2026-12-22
sources:
  - url: https://docs.cs-cart.com/latest/user_guide/files/clear_cache.html
    quotes:
      - "To clear the cache, go to Admin panel, then press Settings → Clear cache"
      - "try restarting the service used for the cache storage backend"
      - "will be removed only if the file parameter is set in this file"
      - "var/cache/templates—template cache."
  - url: https://docs.cs-cart.com/latest/developer_guide/getting_started/cache_clearing.html
    quotes:
      - "ct—delete all the thumbnails that were generated automatically"
      - "ctpl—clear template cache"
      - "cc—clear registry and miscellaneous cache"
      - "Automatic cache rebuilding doesn't add new hooks to the template hook cache."
      - "This tracks the modified files in real time and disables block cache."
  - url: https://docs.cs-cart.com/latest/history/4184.html
    quotes:
      - "\"Clear cache\" button in admin panel didn't clear templates cache. Fixed."
  - url: https://docs.cs-cart.com/latest/user_guide/users/user_groups/index.html
    quotes:
      - "Without permission to use advanced HTML, potentially unsafe elements may be removed from content entered by a staff member."
      - "On a fresh installation of version 4.22.1, this action is forbidden in Default administrator privileges."
      - "If sanitization is forced on or off in the configuration, this privilege does not change that behavior."
  - url: https://forum.cs-cart.com/t/some-html-tags-that-you-have-used-were-cut-off/107624
    quotes:
      - "If you have an absolute confidence in your vendors, you can disable this feature"
      - "'sanitize_user_html' => false,"
  - url: https://docs.cs-cart.com/latest/user_guide/look_and_feel/changing_attributes/add_custom_js_code.html
    quotes:
      - "the code can get broken next time you edit and save the block"
      - "Otherwise the content will depend on the language selected by the customer."
  - url: https://docs.cs-cart.com/latest/user_guide/manage_products/products/incorrect_thumbnails.html
    quotes:
      - "go to Website → Themes and click the Clear thumbnails button"
  - url: https://forum.cs-cart.com/t/redirecting-missing-images-to-index-php-instead-of-page-404/74056
    quotes:
      - "This tweak makes the platform generate thumbnails only when they are requested"
      - "which returns a 404 webpage for missing images instead of redirecting to index.php"
  - url: https://docs.cs-cart.com/latest/user_guide/addons/full_page_cache/technical_info.html
    quotes:
      - "No storefronts defined for this domain."
      - "Set UseCanonicalName and UseCanonicalPhysicalPort to Off in the virtual host settings."
      - "This will end the sessions of the users who have already signed in."
  - url: https://docs.cs-cart.com/latest/history/4221.html
    quotes:
      - "When IP-based redirection was enabled, requests from payment systems and third-party services were also redirected instead of being processed."
      - "paid orders could remain in the \"Open\" status. Fixed."
  - url: https://docs.cs-cart.com/latest/developer_guide/getting_started/configuring_cscart.html
    quotes:
      - "Usually Smarty and PHP errors result in a blank page."
      - "define('DEVELOPMENT', true);"
      - "if ($_SERVER['REMOTE_ADDR'] == '127.0.0.1')"
      - "The settings specified in local_conf.php take priority over config.local.php."
order: 1
---

If analytics or pixel events are missing, start with [events not firing](doc:cs-cart/troubleshoot/events-not-firing).

## A change does not show

CS-Cart keeps several caches, and clearing the wrong one changes nothing. **[[fact:cs-cart#clear_cache_path]]** clears the template, registry and static caches, but not the thumbnails.[^1] You can also add a parameter to any admin address, such as `admin.php?cc`:[^2]

| Parameter | Clears | Use it after |
|---|---|---|
| `ctpl` | Compiled templates | Editing an existing `.tpl` file |
| `cc` | Registry and other cached data | Changing an add-on or its settings |
| `ct` | Generated thumbnails | Changing image sizes |

Three cases where that is not enough:

- **New hook file.** The **Rebuild cache automatically** switch does not find new hooks. Clear the cache by hand,[^2] with both `cc` and `ctpl`.
- **Older versions.** Until a fix in 4.18.4, the **Clear cache** button could leave the template cache in place.[^3] Use `ctpl`.
- **Redis or another cache service.** If clearing in the admin panel does not work, restart the service. Deleting `var/cache` does not empty it.[^1]

If the change shows in one language only, the block was saved without **Apply to all languages**.[^6]

## A script disappears when you save

There are two separate causes:

- **Permission.** CS-Cart strips unsafe HTML, scripts included, from content saved by people who lack the advanced HTML privilege. New stores on 4.22.1 forbid it for everyone except the root administrator.[^4] See [what a new store forbids](doc:cs-cart/admin/access-overview#what-a-new-store-forbids).
- **The visual editor.** It can break code the next time someone opens and saves the block.[^6] Turn it off before editing.

On the forum, CS-Cart's team offers another way: set `sanitize_user_html` to `false` in `config.local.php`, but only if you trust your vendors completely.[^5] That stops the cleaning for everybody.[^4] On 4.22.1 or later, grant the privilege to one group instead.

## Thumbnails are wrong or missing

After you replace a product image, the old thumbnail can remain. Go to **Website → Themes** and click **Clear thumbnails**.[^7]

If every thumbnail vanished after someone turned on `lazy_thumbnails`, the web server is at fault. With that setting, a thumbnail is created when a browser first asks for it. The server has to pass requests for missing images to `index.php`, and some return their own 404 page.[^8] The forum thread has CS-Cart's rules for Apache and nginx.

## A blank page

Smarty and PHP errors usually produce an empty page. Create `local_conf.php` in the store's root folder and switch on development mode for your own IP address only:[^11]

```php
<?php
if ($_SERVER['REMOTE_ADDR'] == '203.0.113.10') {
    define('DEVELOPMENT', true);
    error_reporting(E_ALL);
    ini_set('display_errors', 'on');
}
```

Behind a proxy or CDN, `REMOTE_ADDR` may be the proxy's address. If you enter that one, every visitor sees the errors.

## "No storefronts defined for this domain"

This appears after the [full-page cache](doc:cs-cart/troubleshoot/slow-loading#cache-whole-pages) is set up on Apache. Apache adds a trailing slash to the address and redirects to its internal port, 8080. Set `UseCanonicalName` and `UseCanonicalPhysicalPort` to `Off` in the virtual host.[^9]

Turning that add-on on also signs out everyone who is logged in,[^9] so do it at a quiet hour.

## Paid orders stay "Open"

Stores that redirect visitors by IP address also redirected the messages sent by payment services, so an order could be paid and stay **Open**. Version 4.22.1 fixed this.[^10] Upgrade, or turn off the redirect until you can.
