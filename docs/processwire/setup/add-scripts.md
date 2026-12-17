---
title: Add scripts and tags
summary: Add scripts to your shared template file, usually _main.php, and remember the template cache.
status: reviewed
checked: 2026-12-16
sources:
  - https://processwire.com/docs/front-end/output/markup-regions/
  - https://processwire.com/docs/front-end/output
  - https://processwire.com/api/ref/page-render/
  - https://github.com/processwire/processwire/blob/master/wire/core/Template.php
order: 1
---

ProcessWire has no admin field for site-wide code. Pages are printed by PHP files in `/site/templates/`, so the script goes in the file that contains your `<head>`. In most sites that is `_main.php`:

```html
<script async src="https://example.com/tag.js"></script>
```

You need file access to the server. An editor account is not enough.

Which file it is depends on how the site was built:

- **Markup regions or delayed output:** `_main.php`, named in `$config->appendTemplateFile` in `/site/config.php`.
- **Direct output:** usually an include such as `_head.php`.

A template can opt out of the shared file under **Setup → Templates → [template] → Files**. If the script is missing on one kind of page, look there first.

## Some pages only

Use the page's template name:

```php
<?php if($page->template->name === 'product'): ?>
<script async src="https://example.com/tag.js"></script>
<?php endif; ?>
```

With markup regions on, a template file can add to the head if the `<head>` tag in `_main.php` has an ID, for example `<head id="html-head">`:

```html
<script pw-append="html-head" async src="https://example.com/tag.js"></script>
```

## Let editors change the ID

Put a text field on a settings page and print it, escaped. Store an ID, not raw code: a field that accepts scripts lets any editor run code on the site.

```php
<?php $id = $pages->get('/settings/')->tag_id; ?>
<?php if($id): ?>
<script async src="https://example.com/tag.js?id=<?= urlencode($id) ?>"></script>
<?php endif; ?>
```

## Caching

A template's **Cache** tab can store the finished page for a set time. By default the stored copy is for visitors who are not signed in.

- Editing a template file does not clear the cache. Clear it after adding a script, or wait for it to expire.
- Values printed by PHP are the same for everyone who gets the cached copy.

ProCache, a paid module, does the same with static files and has its own cache to clear.

## Check that it works

Open the site in a private window, because signed-in users skip the cache by default, and search the page source for `tag.js`. Pages load as full documents unless your own theme changes that.
