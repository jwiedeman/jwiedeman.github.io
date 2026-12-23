---
title: Bludit
summary: A small PHP content management system that keeps everything in files. It suits blogs and simple sites on cheap hosting.
status: proven
checked: 2026-12-22
sources:
  - url: https://github.com/bludit/bludit/blob/3.22.0/README.md
    quotes:
      - 'It’s completely free, open-source, and easy to use.'
      - 'Bludit stores content in JSON format, eliminating the need for database installation or configuration.'
      - 'PHP v8.0 or higher version.'
      - 'module for image processing.'
      - 'module for DOM manipulation.'
      - 'visitor statistics will count all traffic as a single visitor'
  - url: https://docs.bludit.com/en/developers/folder-structure
    quotes:
      - 'This folder is very important, as it is where Bludit stores all files, as well as databases and images.'
      - 'This folder contains the core of Bludit.'
      - 'about/index.txt'
  - url: https://github.com/bludit/bludit/blob/3.22.0/bl-kernel/boot/init.php
    quotes:
      - "define('BLUDIT_RELEASE_DATE', '2026-05-10');"
  - url: https://github.com/bludit/bludit/blob/master/bl-kernel/boot/init.php
    quotes:
      - "define('BLUDIT_VERSION', '4.0.0-alpha-1');"
  - url: https://docs.bludit.com/en/content/content-basics
    quotes:
      - 'Pages can be treated as a regular page or a post (blog post).'
      - 'Bludit has five types of content'
      - 'Static pages are set to not appear on the homepage'
  - url: https://docs.bludit.com/en/content/custom-fields
    quotes:
      - 'supported values (string, bool)'
  - url: https://docs.bludit.com/en/plugins/hooks-list
    quotes:
      - 'Here is a list of Hooks supported by Bludit'
      - 'Not all themes support the hooks listed above.'
  - url: https://github.com/bludit/bludit/blob/3.22.0/bl-kernel/url.class.php
    quotes:
      - "$this->setWhereAmI('page'); $this->notFound = true;"
  - url: https://github.com/bludit/bludit/blob/3.22.0/bl-kernel/pages.class.php
    quotes:
      - '$finalValue = Sanitize::html($args[$field]);'
  - url: https://github.com/bludit/bludit/blob/3.22.0/bl-kernel/pagex.class.php
    quotes:
      - 'The tags in array format returns array( tagKey => tagName )'
      - 'Return string with tags separated by comma.'
  - url: https://www.php.net/manual/en/json.constants.php
    quotes:
      - 'All < and > are converted to \u003C and \u003E.'
  - url: https://github.com/bludit/bludit/blob/3.22.0/bl-plugins/visits-stats/plugin.php
    quotes:
      - 'public function siteBodyEnd()'
      - '$hashIP = md5($ip);'
      - 'The amount of visits is the number of lines on the file'
      - 'Delete log files older than 7 days'
      - '$remove = array_slice($logs, 7);'
  - url: https://github.com/bludit/bludit/blob/3.22.0/install.php
    quotes:
      - "$pluginsToInstall = array('tinymce', 'about', 'visits-stats', 'robots', 'canonical', 'alternative');"
  - url: https://github.com/bludit/plugins-repository/blob/master/items/cookies-banner/metadata.json
    quotes:
      - '"release_date": "2020-10-06"'
      - 'displays a banner which allows user to accept or reject cookies from tracking applications'
  - url: https://github.com/bludit/bludit/blob/3.22.0/bl-kernel/boot/rules/99.themes.php
    quotes:
      - '$themePlugin = getPlugin($site->theme()); // Returns plugin object or False'
      - "$database = $database['theme-data'];"
  - url: https://github.com/bludit/bludit/blob/3.22.0/bl-themes/alternative/init.php
    quotes:
      - 'the theme requires the Alternative plugin.'
  - url: https://docs.bludit.com/en/getting-started/upgrade-guide
    quotes:
      - 'Replace existing files with the new files.'
---

Bludit is free, open source and needs no database. It needs a web server with PHP 8.0 or later and PHP's `mbstring`, `gd`, `dom` and `json` modules.[^1] Settings and page details are kept as JSON,[^1] and the text of each page is an `index.txt` file under `bl-content/pages/`.[^2]

It is a good fit for a blog, a documentation site or a small company site run by one or two people. Look elsewhere if you need a store, several content types with their own fields, or finer permissions than [three fixed roles](doc:bludit/admin/roles).

Version 3.22.0 is dated 10 May 2026.[^3] The development branch is already marked 4.0.0-alpha-1,[^4] so check that a plugin or theme supports the version you run.

## How it is put together

| Folder | Holds |
|---|---|
| `bl-content/` | Your pages, uploads, settings and users. Back this one up |
| `bl-themes/` | Themes |
| `bl-plugins/` | Plugins, each in its own folder |
| `bl-kernel/` | Bludit itself |

That is the vendor's own layout.[^2] An upgrade replaces Bludit's files with new ones,[^17] so edits in `bl-kernel/` or in a bundled theme are lost.

A page and a blog post are the same thing. What differs is the type: published, static (left off the home page), sticky, draft or scheduled.[^5] You can add custom fields, but only as text or a yes/no value, and every page gets the same set.[^6]

Plugins add output by naming a method after a place in the page, such as `siteHead`, `siteBodyEnd` or `pageEnd`. The theme has to call each place, and not all themes do,[^7] so a theme that leaves one out silences every plugin that uses it.

To add a script, use the bundled [HTML Code plugin](doc:bludit/setup/add-scripts).

## Copy a theme before you edit it

For Blog X and Flavor, copy the folder in `bl-themes/` under a new name, and activate the copy under **Themes**. The list shows the name from the theme's `languages/en.json`,[^15] so change it there, or you will see two entries called the same.

Alternative and Popeye need more. Bludit looks for a companion plugin with the same name as the theme's folder,[^15] and without it the site shows only a message that the plugin is required.[^16] To make a copy of Alternative called `mytheme` (for Popeye, put `popeye` wherever these steps say `alternative`):

1. Copy `bl-themes/alternative/` to `bl-themes/mytheme/`. In its `metadata.json`, change `"plugin": "alternative"` to `"plugin": "mytheme"`.
2. Copy `bl-plugins/alternative/` to `bl-plugins/mytheme/`. In its `plugin.php`, change `class alternative` to `class mytheme`.
3. Activate the copy under **Themes**, which activates its plugin too.

We ran these steps on 3.22.0. Use lowercase letters only and spell the name the same way everywhere, because it is also the name of a PHP class.

## Page details for a data layer

Put this above the `siteHead` line of the theme. In Alternative and Popeye that line is in `index.php`, in Blog X and Flavor it is in `php/head.php`.

```php
<?php if ($WHERE_AM_I === 'page' && !$url->notFound()): ?>
<script>
window.dataLayer = window.dataLayer || [];
window.dataLayer.push(<?php
$plain = function ($text) {
    return html_entity_decode((string) $text, ENT_QUOTES | ENT_HTML5, 'UTF-8');
};
echo json_encode(array(
    'pageTitle'    => $plain($page->title()),
    'pageSlug'     => $page->slug(),
    'pageCategory' => $plain($page->category()),
    'pageTags'     => array_map($plain, array_values($page->tags(true))),
    'pageAuthor'   => $page->username(),
    'pageDate'     => $page->dateRaw()
), JSON_HEX_TAG | JSON_HEX_AMP); ?>);
</script>
<?php endif; ?>
```

We ran this on 3.22.0. Three parts of it are there for a reason:

- **`notFound()`**: Bludit reports a missing address as a `page`,[^8] so without this check every 404 is recorded as an article called "Page not found".
- **`$plain`**: titles are stored with HTML entities,[^9] so "Cats & Dogs" would arrive as "Cats &amp;amp; Dogs".
- **`array_values`**: `tags(true)` returns keys and names together,[^10] which JavaScript would see as an object, not a list. `tags()` returns one comma-separated string.[^10]

`JSON_HEX_TAG` escapes angle brackets,[^11] so a title that contains `</script>` cannot break the page.

## Measurement

The bundled **Visits Stats** plugin is switched on by the installer.[^13] It adds one line to a log file each time the server builds a page, identifies visitors by a hash of the IP address, and keeps seven daily logs.[^12] That makes it a rough traffic light, not analytics:

- It has no bot filter, and it counts error pages.
- Pages that a CDN or cache serves never reach it.
- Behind a reverse proxy, everybody is one visitor until the web server passes on the real address.[^1]

Bludit has no built-in consent tool, so a script added through a plugin loads for everyone. The plugin directory has a Cookies Banner plugin, last released in 2020.[^14] Test it on your version, or use a [consent banner](doc:concepts/consent-and-privacy/cookie-consent) from an outside service.
