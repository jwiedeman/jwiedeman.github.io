---
title: Slow loading (LCP)
summary: "Joomla ships with caching off and lazy-loads the main article image. Fix those two first, and know which visitors the page cache never helps."
status: proven
checked: 2026-12-22
sources:
  - url: https://github.com/joomla/joomla-cms/blob/6.2.2/installation/src/Model/ConfigurationModel.php
    quotes:
      - '$registry->set(''caching'', 0);'
      - '$registry->set(''cachetime'', 15);'
      - '$registry->set(''gzip'', false);'
  - url: https://github.com/joomla/joomla-cms/blob/6.2.2/installation/sql/mysql/base.sql
    quotes:
      - '''plg_system_cache'', ''plugin'', ''cache'', ''system'', 0, 0, 1'
  - url: https://github.com/joomla/joomla-cms/blob/6.2.2/plugins/system/cache/src/Extension/Cache.php
    quotes:
      - '''caching''      => false,'
      - 'There is no currently logged in user (pages might have user–specific content).'
      - 'The message queue is empty.'
      - '$parts[] = Uri::getInstance()->toString();'
      - 'Returns a cached page if the current URL exists in the cache.'
      - 'Closes the application.'
  - url: https://github.com/joomla/joomla-cms/blob/6.2.2/libraries/src/Helper/ModuleHelper.php
    quotes:
      - 'Turn cache off for internal callers if parameters are set to off and for all logged in users'
  - url: https://github.com/joomla/joomla-cms/blob/6.2.2/libraries/src/MVC/Controller/BaseController.php
    quotes:
      - 'if ($cachable && $viewType !== ''feed'' && $this->app->get(''caching'') >= 1)'
  - url: https://github.com/joomla/joomla-cms/blob/6.2.2/libraries/src/Cache/Cache.php
    quotes:
      - '''lifetime''     => (int) $app->get(''cachetime'')'
  - url: https://github.com/joomla/joomla-cms/blob/6.2.2/administrator/components/com_config/forms/application.xml
    quotes:
      - 'name="cachetime" type="number" min="1" default="15"'
      - 'showon="caching:1,2"'
  - url: https://github.com/joomla/joomla-cms/blob/6.2.2/administrator/language/en-GB/com_config.ini
    quotes:
      - 'COM_CONFIG_FIELD_CACHE_LABEL="System Cache"'
      - 'COM_CONFIG_FIELD_VALUE_CACHE_CONSERVATIVE="ON - Conservative caching"'
      - 'COM_CONFIG_FIELD_GZIP_COMPRESSION_LABEL="Gzip Page Compression"'
      - 'Disable it if your server is already doing that for you'
      - 'COM_CONFIG_FIELD_CACHE_TIME_LABEL="Cache Time (minutes)"'
  - url: https://github.com/joomla/joomla-cms/blob/6.2.2/administrator/language/en-GB/plg_system_cache.ini
    quotes:
      - 'This is only suitable for sites that have static content or content that does not change frequently.'
      - 'PLG_SYSTEM_CACHE="System - Page Cache"'
      - 'PLG_CACHE_FIELD_EXCLUDE_LABEL="Exclude URLs"'
      - 'PLG_CACHE_FIELD_EXCLUDE_MENU_ITEMS_LABEL="Exclude Menu Items"'
  - url: https://github.com/joomla/joomla-cms/blob/6.2.2/administrator/components/com_content/src/Model/ArticleModel.php
    quotes:
      - 'parent::cleanCache(''com_content'');'
      - 'parent::cleanCache(''mod_articles_news'');'
  - url: https://github.com/joomla/joomla-cms/blob/6.2.2/administrator/language/en-GB/mod_menu.ini
    quotes:
      - 'MOD_MENU_CLEAR_CACHE="Clear Cache"'
      - 'MOD_MENU_SYSTEM="System"'
  - url: https://github.com/joomla/joomla-cms/blob/6.2.2/libraries/src/Console/CleanCacheCommand.php
    quotes:
      - 'protected static $defaultName = ''cache:clean'';'
      - 'will clear entries from the system cache'
  - url: https://github.com/joomla/joomla-cms/blob/6.2.2/layouts/joomla/html/image.php
    quotes:
      - 'if (empty($displayData[''loading''])) { $displayData[''loading''] = ''lazy''; }'
  - url: https://github.com/joomla/joomla-cms/issues/48049
    quotes:
      - 'There is no option to set the intro or full image to be lazy loaded'
      - 'In a standard joomla installation the full image will only be displayed on a page where it is the Largest Content Paint (LCP) you should not be setting it to be lazy loaded.'
  - url: https://web.dev/articles/optimize-lcp?hl=en
    quotes:
      - 'Never lazy-load your LCP image, as that will always lead to unnecessary resource load delay'
  - url: https://github.com/joomla/joomla-cms/blob/6.2.2/libraries/src/Layout/FileLayout.php
    quotes:
      - '$paths[] = JPATH_THEMES . ''/'' . $template->template . ''/html/layouts'';'
  - url: https://github.com/joomla/joomla-cms/blob/6.2.2/layouts/joomla/content/full_image.php
    quotes:
      - '$layoutAttr = [ ''src''      => $images->image_fulltext,'
      - 'LayoutHelper::render(''joomla.html.image'', $layoutAttr)'
  - url: https://github.com/joomla/joomla-cms/blob/6.2.2/htaccess.txt
    quotes:
      - 'This section will check if a .gz file exists and if so will stream it'
      - 'Serve gzip compressed CSS files if they exist'
order: 3
---

A new Joomla site builds every page from scratch for every visitor: the system cache is off,[^1] and so is the page cache plugin.[^2] It also tells the browser to delay the main image of each article. Start with those two. For what the metric means and how to measure it, see [Largest Contentful Paint](doc:concepts/web-performance/lcp). Everything here was read from Joomla 6.2.2.

## Turn on the right cache

Joomla has two caches that work separately.

| | System Cache | System - Page Cache |
|---|---|---|
| Where | **System > Global Configuration > System** [^8] | **System > Plugins** [^9] |
| Stores | Parts: article views [^5] and modules [^4] | The whole finished page |
| On a hit | Joomla still builds the page around them | Sends the stored page and stops [^3] |
| Skipped for | Logged-in users [^4] | Logged-in users, form posts, and anyone with a waiting message [^3] |

If most visitors are logged out, the page cache does far more for the first response. Joomla describes it as fit only for content that does not change often.[^9] List carts, search and anything personal under **Exclude Menu Items** or **Exclude URLs** in the plugin.[^9]

The page cache works with System Cache off, because it switches caching on for itself,[^3] but it takes its lifetime from the global **Cache Time**.[^6] That is 15 minutes, and the field is hidden while System Cache is off.[^7] To change it, set System Cache to **ON - Conservative caching**[^8] first.

## Why ad clicks still get slow pages

The page cache stores a copy per full address, query string included.[^3] A link with `utm_` tags gets its own copy. A `gclid` or `fbclid` is different on every click, so **paid visits almost never hit the cache**, and each one leaves another stored copy behind.

So test speed with a made-up `?gclid=test123` as well as the clean address, because that is what paid visitors get. The remedy is a cache in front of Joomla, at the host or CDN, that ignores those parameters, or a faster uncached page.

## Clear it after a change

Saving an article clears the stored article views and article modules.[^10] It does not clear stored pages, so visitors can see the old version until the time runs out. Use **System > Clear Cache**[^11] or run `php cli/joomla.php cache:clean`[^12] after changing content, templates or tags.

## Stop lazy-loading the main article image

Joomla adds `loading="lazy"` to an article's intro and full images whenever it knows their size.[^13] That is right for a list of articles and wrong for the large image at the top of one. A [known issue](https://github.com/joomla/joomla-cms/issues/48049), still open, says the same,[^14] and there is no setting for it. Google's advice is never to lazy-load the LCP image.[^15]

Override the layout. Joomla looks in the template's `html/layouts` folder before its own:[^16]

1. Copy `layouts/joomla/content/full_image.php` to `templates/<your child template>/html/layouts/joomla/content/full_image.php`.
2. Add two lines to the `$layoutAttr` array:[^17]

```php
$layoutAttr = [
    'loading'       => 'eager',
    'fetchpriority' => 'high',
    'src'           => $images->image_fulltext,
    // keep the other lines as they are
];
```

We have not run this override on a live site. Check the page source for `loading="eager"` after you clear the cache. Leave `intro_image.php` alone, since it also draws every image in blog lists.

Images placed inside the article text are separate. The media dialog has its own lazy-loading checkbox, with [a side effect on layout](doc:joomla/troubleshoot/layout-shift#images-without-a-size).

The same layout prints one address per image, with no smaller versions for phones.[^17] Resize the file before uploading, or use an extension or CDN that makes [responsive images](doc:concepts/mobile/responsive-images).

## Compression

**Gzip Page Compression** is off on a new site.[^1] Turn it on only if the server does not already compress pages.[^8] It covers the HTML. For Joomla's own CSS and JavaScript, the supplied `htaccess.txt` serves ready-made `.gz` files,[^18] but only after you [rename it](doc:joomla/troubleshoot/common-problems#inner-pages-return-404).
