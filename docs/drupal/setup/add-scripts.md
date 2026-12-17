---
title: Add scripts and tags
summary: Use the vendor's module if there is one, Asset Injector to paste code, or a small custom module to keep the tag in version control.
status: reviewed
checked: 2026-12-16
sources:
  - https://www.drupal.org/docs/develop/creating-modules/adding-assets-css-js-to-a-drupal-module-via-librariesyml
  - https://api.drupal.org/api/drupal/core%21lib%21Drupal%21Core%21Render%21theme.api.php/function/hook_page_attachments/11.x
  - https://www.drupal.org/project/asset_injector
  - https://www.drupal.org/project/csp
  - https://www.drupal.org/project/google_tag
order: 1
---

| You have | Use |
|---|---|
| A tool with its own Drupal module | The module. It handles caching, roles and often events |
| Admin access only | Asset Injector |
| A codebase and deployments | A custom module |

Drupal core has no box for pasting header code.

## Paste it: Asset Injector

1. Install it with `composer require drupal/asset_injector`, then enable it.
2. Go to **Configuration → Development → Asset Injector → JS Injector** and add an injector.
3. Enter JavaScript only, with no `<script>` tags, choose the pages or roles, and save.

```js
(function () {
  var s = document.createElement('script');
  s.src = 'https://example.com/tag.js';
  s.async = true;
  document.head.appendChild(s);
})();
```

You need the **Administer JS Assets** permission. Give it only to people you trust with the whole site, since it runs any script for every visitor. Check the project page for the release that matches your core version; the newest one needs Drupal 11.4 or later.

Injectors are configuration. If your deployments import configuration, export the injector, or the next import deletes it.

## Deploy it: a custom module

Create `modules/custom/my_tags/` with three files.

`my_tags.info.yml`:

```yaml
name: My tags
type: module
core_version_requirement: ^10.3 || ^11 || ^12
```

`my_tags.libraries.yml`:

```yaml
tag:
  header: true
  js:
    https://example.com/tag.js: { type: external, attributes: { async: true } }
```

`my_tags.module`:

```php
<?php

/**
 * Implements hook_page_attachments().
 */
function my_tags_page_attachments(array &$attachments): void {
  if (\Drupal::service('router.admin_context')->isAdminRoute()) {
    return;
  }
  $attachments['#attached']['library'][] = 'my_tags/tag';
}
```

Then run `drush en my_tags -y` and `drush cr`.

- Scripts go at the bottom of the page by default. `header: true` moves them to the `<head>`.
- `type: external` keeps Drupal from treating the address as a local file.
- Put settings the tag needs in a local `.js` file in the same library. Drupal's documentation discourages inline JavaScript because it cannot be cached and weakens a Content-Security-Policy.
- To load a tag for one role only, also add the `user.roles` cache context. Otherwise the first visitor's version is cached for everyone.

A theme can do the same by listing the library under `libraries:` in its `.info.yml`. The tag then disappears when the theme changes.

## Page loads and caching

Links load full pages. Some parts of a page, such as Views with Ajax paging, change without a page load, and those changes do not run your tag again.

Anonymous visitors get cached HTML. Rebuild Drupal's cache after a change, then purge any CDN or reverse proxy in front of it. Never print one visitor's data into a cached page.

## Content-Security-Policy

Core sends no policy. If the site uses the Content-Security-Policy module, it adds the addresses of scripts declared in libraries by itself. Whatever `tag.js` goes on to load, and every address it sends data to, must be added to the policy by hand.

## Check that it is live

Open the site in a private window, so you see what anonymous visitors get. Search the page source for the address and look for the request in the Network tab. An Asset Injector script appears as a separate Drupal file, so look in the Network tab for that one.
