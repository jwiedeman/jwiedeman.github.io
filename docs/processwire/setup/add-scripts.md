---
title: Add scripts and tags
summary: Add scripts to the template file that holds your head tag, _main.php in the starter site, and then clear the template cache.
status: proven
checked: 2026-12-22
sources:
  - url: https://processwire.com/docs/front-end/output/markup-regions/
    quotes:
      - 'This _main.php file is where your main document HTML markup will be contained'
      - 'unless you specifically disable it for any templates, which can be done from Setup > Templates > [template] > Files (tab)'
      - "<link rel='stylesheet' href='/custom.css' pw-append='html-head' />"
      - '$config->useMarkupRegions = true;'
  - url: https://github.com/processwire/processwire/blob/d55d6db6dc11be2e65babcc0eabe2818878799c3/site-blank/templates/_main.php
    quotes:
      - '<head id="html-head">'
      - 'is typically used to define and output markup common among most pages.'
  - url: https://processwire.com/docs/start/templates/
    quotes:
      - 'These template files are located in this directory: /site/templates/.'
  - url: https://github.com/processwire/processwire/blob/d55d6db6dc11be2e65babcc0eabe2818878799c3/wire/modules/PageRender.module
    quotes:
      - 'global prepend/append include files apply only to user-defined templates, not system templates'
      - "$pages->addHookAfter('save', $this, 'clearCacheFile');"
      - 'if(!$template->useCacheForUsers) return false;'
      - 'if($page->editable()) return false;'
      - "$this->_('Clear the Page Render Disk Cache?')"
  - url: https://github.com/processwire/processwire/blob/d55d6db6dc11be2e65babcc0eabe2818878799c3/wire/modules/Process/ProcessTemplate/ProcessTemplate.module
    quotes:
      - 'To cache the output of this template, enter the time (in seconds) that the output should be cached.'
      - "$field->addOption(0, $this->_('Guests only'));"
      - 'When a page using this template is saved, what should happen to the cache?'
  - url: https://processwire.com/store/pro-cache/
    quotes:
      - 'ProCache caches ProcessWire pages to static files, enabling them to be delivered by Apache without PHP or MySQL running.'
      - 'Go to Setup > ProCache and configure your ProCache settings.'
      - '$procache->clearAll();'
      - 'ProCache is never running when you are logged-in'
  - url: https://github.com/processwire/processwire/blob/d55d6db6dc11be2e65babcc0eabe2818878799c3/wire/core/install.sql
    quotes:
      - "(1,'FieldtypePageTitle','title',13,'Title','{\\\"required\\\":1,\\\"textformatters\\\":[\\\"TextformatterEntities\\\"]"
  - url: https://github.com/processwire/processwire/blob/d55d6db6dc11be2e65babcc0eabe2818878799c3/wire/core/Page.php
    quotes:
      - 'public function getUnformatted($key) {'
      - 'if($of) $this->of(false);'
order: 1
---

Pages are printed by PHP files in `/site/templates/`,[^3] so the script goes in the file that contains your `<head>`. In the starter site that is `_main.php`:[^2]

```html
<script async src="https://example.com/tag.js"></script>
```

You need file access to the server. An editor account is not enough.

Which file it is depends on how the site was built. Look in `/site/config.php`: if `$config->appendTemplateFile` is set, that file is added to every page.[^1] If it is not set, open a template file and see which file it includes for its header.

A template can opt out of the shared file under **Setup → Templates → [template] → Files**.[^1] If the script is missing on one kind of page, look there first.

A tag in the shared file does not load in the admin, because the file is not added to ProcessWire's own system templates.[^4]

## Some pages only

Use the page's template name:

```php
<?php if($page->template->name === 'product'): ?>
<script async src="https://example.com/tag.js"></script>
<?php endif; ?>
```

With `$config->useMarkupRegions` on, a template file can also add to the head, provided the `<head>` tag has an ID.[^1] In the starter site it is `html-head`.[^2] The vendor shows this with a `<link>` tag. We have not run it with a script:

```html
<script pw-append="html-head" async src="https://example.com/tag.js"></script>
```

## Pass page details to a tag

Print the values as JSON, above the tag that reads them. We have not run this sample.

```php
<script>
window.dataLayer = window.dataLayer || [];
window.dataLayer.push(<?= json_encode([
  'pageId' => $page->id,
  'pageType' => $page->template->name,
  'pageTitle' => (string) $page->getUnformatted('title'),
], JSON_HEX_TAG | JSON_HEX_AMP) ?>);
</script>
```

Use `getUnformatted()` for text. The title field has an HTML entity formatter by default,[^7] so `$page->title` sends `Salt &amp; Pepper` to your reports. `getUnformatted()` turns the formatting off.[^8]

## Let editors change the ID

Put a text field on a settings page and print it, escaped. Store an ID, not raw code: a field that accepts scripts lets any editor run code on the site.

```php
<?php $id = $pages->get('/settings/')->tag_id; ?>
<?php if($id): ?>
<script async src="https://example.com/tag.js?id=<?= urlencode($id) ?>"></script>
<?php endif; ?>
```

## Caching

A template's **Cache** tab can store the finished page for a set number of seconds. The default is to do so for guests only.[^5]

- ProcessWire clears the stored copy when a page is saved or deleted, not when you edit a template file.[^4] After adding a script, open the core **Page Render** module's settings under **Modules** and tick **Clear the Page Render Disk Cache?**[^4]
- Values printed by PHP are the same for everyone who gets the stored copy. Read a visitor's login or cart in the browser instead.

ProCache, a paid module, stores pages as static files that Apache sends without running PHP. Clear it under **Setup → ProCache**, or call `$procache->clearAll()`.[^6]

## Check that it works

Open the site in a private window and search the page source for `tag.js`. Do not test while signed in: ProCache never runs then,[^6] and the template cache is always skipped for pages you can edit.[^4]
