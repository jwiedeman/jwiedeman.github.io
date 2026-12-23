---
title: "Add scripts and tags"
summary: "osCommerce 4 has modules for Google tags and a JavaScript box in each theme, visible only in Expert mode. Phoenix uses hook files, 2.3 uses header tag modules, and 2.2 needs edits to every page."
status: proven
checked: 2026-12-22
sources:
  - url: https://github.com/osCommerce/osCommerce-V4/blob/main/lib/frontend/themes/basic/layouts/main.tpl
    quotes:
      - "<meta name=\"generator\" content=\"osCommerce 4.0\">"
      - "{Info::themeSetting('javascript', 'javascript')}\n</script>\n{GoogleTagmanger::trigger()}\n{GoogleTagmanger::headTag()}"
      - "Hooks::getList('frontend/layouts-main', 'before-body-close')"
  - url: https://github.com/CE-PhoenixCart/PhoenixCart/blob/master/templates/default/includes/components/template_top.php
    quotes:
      - "<meta name=\"generator\" content=\"Phoenix Cart\">"
      - "$hooks->cat('injectSiteStart'),"
  - url: https://github.com/osCommerce/oscommerce2/blob/v2.3.4.1/catalog/includes/template_top.php
    quotes:
      - "<?php echo $oscTemplate->getBlocks('header_tags'); ?>\n</head>"
  - url: https://github.com/osCommerce/oscommerce2/blob/v2.2rc2a/catalog/product_info.php
    quotes:
      - "<title><?php echo TITLE; ?></title>"
      - "<?php require(DIR_WS_INCLUDES . 'header.php'); ?>"
  - url: https://github.com/osCommerce/osCommerce-V4/blob/main/lib/common/modules/analytic/adwords.php
    quotes:
      - "'name' => 'Google Adwords (Remarketing)'"
      - "'selected' => 'old',"
      - "gtag('event', 'page_view', {"
      - "//www.googleadservices.com/pagead/conversion.js"
  - url: https://github.com/osCommerce/osCommerce-V4/blob/main/admin/includes/default_menu.xml
    quotes:
      - "BOX_HEADING_THEMES"
  - url: https://github.com/osCommerce/osCommerce-V4/blob/main/sql/trueloaded.sql
    quotes:
      - "BOX_HEADING_DESIGN_CONTROLS','admin/main','Design and CMS'"
      - "BOX_HEADING_THEMES','admin/main','Themes'"
      - "EDIT_MODE','admin/design','Edit mode'"
      - "EXPERT_MODE','admin/design','Expert'"
      - "TEXT_CUSTOMIZE','admin/main','Customize'"
  - url: https://github.com/osCommerce/osCommerce-V4/blob/main/lib/backend/themes/basic/design/menu.tpl
    quotes:
      - "{if $designer_mode == 'expert'}"
      - "'theme_name' => $theme_name])}\">js</a>"
  - url: https://github.com/osCommerce/osCommerce-V4/blob/main/lib/backend/controllers/DesignController.php
    quotes:
      - "$this->designerMode = $admin->getAdditionalData('designer_mode');"
      - "where theme_name = '\" . tep_db_input($params['theme_name']) . \"' and setting_group = 'javascript'"
  - url: https://github.com/osCommerce/osCommerce-V4/blob/main/lib/common/extensions/UserGroups/Setup.php
    quotes:
      - "public static function getAdminHooks()"
      - "'page_name' => 'banner_manager/banneredit', 'page_area' => 'platform-table-cell'"
  - url: https://github.com/osCommerce/osCommerce-V4/blob/main/lib/common/helpers/Hooks.php
    quotes:
      - "$baseName = $item['page_name'] . '.' . (empty($item['page_area'])? 'php' : ($item['page_area'] . '.tpl'));"
      - "$record->extension_file = $defPath . str_replace('/', '.', $baseName);"
      - "'extensions' . DIRECTORY_SEPARATOR . $extCode . DIRECTORY_SEPARATOR . 'hooks'"
  - url: https://github.com/osCommerce/osCommerce-V4/blob/main/lib/backend/controllers/Cache_controlController.php
    quotes:
      - "\\common\\helpers\\Hooks::rebuildHooks();"
      - "$message = 'Hooks cache flushed';"
  - url: https://github.com/CE-PhoenixCart/PhoenixCart/blob/master/includes/system/versioned/1.0.8.1/hooks.php
    quotes:
      - "$class = \"hook_{$this->_site}_{$group}_{$pathinfo['filename']}\";"
      - "$result .= call_user_func($callback, $parameters);"
      - "$this->register_pipeline('siteWide');"
  - url: https://github.com/CE-PhoenixCart/PhoenixCart/blob/master/includes/hooks/shop/siteWide/pulseBase.php
    quotes:
      - "class hook_shop_siteWide_pulseBase {"
      - "public function listen_injectBodyEnd() {"
  - url: https://github.com/CE-PhoenixCart/PhoenixCart/blob/master/templates/default/includes/components/template_bottom.php
    quotes:
      - "echo $hooks->cat('injectBodyEnd');"
  - url: https://github.com/osCommerce/oscommerce2/blob/v2.3.4.1/catalog/admin/includes/languages/english.php
    quotes:
      - "define('BOX_HEADING_MODULES', 'Modules');"
  - url: https://github.com/osCommerce/oscommerce2/blob/v2.3.4.1/catalog/admin/includes/languages/english/modules/cfg_modules/cfgm_header_tags.php
    quotes:
      - "define('MODULE_CFG_MODULE_HEADER_TAGS_TITLE', 'Header Tags');"
  - url: https://github.com/osCommerce/oscommerce2/blob/v2.3.4.1/catalog/includes/modules/header_tags/ht_google_analytics.php
    quotes:
      - "$oscTemplate->addBlock($header, $this->group);"
      - "$this->group = 'footer_scripts';"
  - url: https://github.com/osCommerce/osCommerce-V4/blob/main/lib/common/components/google/widgets/GoogleWidget.php
    quotes:
      - "if (Info::isAdmin())\n            return;"
order: 1
---

First find out which version you have. They share a name and almost no code.

| Version | How to tell |
|---|---|
| osCommerce 4 | The page source has `<meta name="generator" content="osCommerce 4.0">`, whatever the exact 4.x release[^1] |
| CE Phoenix Cart | The page source has `<meta name="generator" content="Phoenix Cart">`[^2] |
| osCommerce 2.3 | `includes/template_top.php` exists on the server and prints the `<head>`[^3] |
| osCommerce 2.2 | Each page file, such as `product_info.php`, prints its own `<head>`[^4] |

## osCommerce 4

For Google tools, start with the built-in modules: [Google Tag Manager](doc:oscommerce/with/google-tag-manager) and [Google Analytics](doc:oscommerce/with/google-analytics). There is also one named **Google Adwords (Remarketing)**. As installed, it loads an old conversion script. Its newer mode sends page views for remarketing and no conversion.[^5] Use Tag Manager for Google Ads conversions.

For anything else, use the theme's JavaScript box:

1. Go to **[[fact:oscommerce#themes_path]]**.[^6][^7]
2. Set **Edit mode** to **Expert**. The page you need is hidden in the other modes.[^8] The mode is saved for your own admin account, so a colleague may see a different menu.[^9]
3. Click **Customize** on the theme your shop uses, then **js**.
4. Paste the code **without** `<script>` tags and save. The layout prints it inside a script block in `<head>` on every page.[^1]

```javascript
(function () {
  var s = document.createElement('script');
  s.async = true;
  s.src = 'https://example.com/tag.js';
  document.head.appendChild(s);
})();
```

The box belongs to one theme.[^9] If you switch themes, or your sales channels use different ones, add the code to each. A syntax error stops everything in the box, so try changes on a copy of the theme.

The box comes before the Tag Manager container in the page.[^1] That makes it the right place for consent defaults or anything else the container has to find ready.

### Add a file through an extension

Developers can print a template just before `</body>` without touching the core layout. Return the hook page `frontend/layouts-main` and area `before-body-close`[^1] from `getAdminHooks()` in the extension's `Setup.php`.[^10] The file then belongs in the extension's `hooks` folder under the name `frontend.layouts-main.before-body-close.tpl`.[^11] After adding a hook to an installed extension, flush **Hooks** in the cache control page, or the shop will not see it.[^12] We read this in the code and have not built such an extension.

## CE Phoenix Cart

Phoenix loads hook files by name, so no core file changes. A file in `includes/hooks/shop/siteWide/` must contain a class called `hook_shop_siteWide_` plus the file name, and its `listen_` methods return what to print.[^13][^14] Save this as `includes/hooks/shop/siteWide/myTag.php`. We have not run it on a live shop:

```php
<?php
class hook_shop_siteWide_myTag {

  public function listen_injectSiteStart() {
    return '<script async src="https://example.com/tag.js"></script>' . PHP_EOL;
  }

}
```

`injectSiteStart` prints near the top of `<head>`[^2] and `injectBodyEnd` prints before `</body>`.[^15] Deleting the file removes the tag.

## osCommerce 2.3

Version 2.3 has header tag modules in `includes/modules/header_tags/`, switched on under **Modules → Header Tags**.[^16][^17] Copy the structure of an existing one, such as `ht_google_analytics.php`. It adds its code to a block that prints in `<head>` or, on request, at the end of the page.[^18] Do not switch that module on as it stands: it is [made for a dead product](doc:oscommerce/troubleshoot/events-not-firing#oscommerce-2-and-phoenix).

## osCommerce 2.2

There are no modules and no shared `<head>`. Every page file has its own,[^4] so a tag for the whole shop goes into `includes/header.php`, which the shop pages print at the top of the body.[^4] Popups and redirect pages do not use it. Keep a list of the files you change, because nothing else will.

## Check that it works

Open the shop in a private window and view the page source. In version 4, do not judge from the theme designer, which leaves the Google modules out.[^19]
