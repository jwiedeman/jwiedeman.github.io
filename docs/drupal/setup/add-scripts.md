---
title: Add scripts and tags
summary: Use the vendor's module if there is one, Asset Injector to paste code, or a small custom module to keep the tag in version control.
status: proven
checked: 2026-12-22
sources:
  - url: https://packages.drupal.org/files/packages/8/p2/drupal/asset_injector.json
    quotes:
      - '"version":"2.25.0"'
      - '"drupal/core":"^11.4 || ^12"'
      - '"version":"2.24.0"'
      - '"drupal/core":"^10.3 || ^11"'
  - url: https://git.drupalcode.org/project/asset_injector/-/raw/8.x-2.25/asset_injector.links.menu.yml
    quotes:
      - 'title: "Asset Injector" route_name: asset_injector.development'
      - 'title: "JS Injector"'
      - 'parent: system.admin_config_development'
  - url: https://git.drupalcode.org/project/asset_injector/-/raw/8.x-2.25/src/Form/AssetInjectorFormBase.php
    quotes:
      - 'There must be no leading or trailing @tag_name tags.'
      - '''#title'' => $this->t(''Require all conditions''),'
      - '$this->t(''Show for the listed pages''),'
  - url: https://git.drupalcode.org/project/asset_injector/-/raw/8.x-2.25/src/Form/AssetInjectorJsForm.php
    quotes:
      - 'Enable to load the script in the header, otherwise it will be loaded in the footer (Drupal default)'
      - '''#title'' => $this->t(''Preprocess JS''),'
  - url: https://git.drupalcode.org/project/asset_injector/-/raw/8.x-2.25/asset_injector.permissions.yml
    quotes:
      - 'title: "Administer JS Assets"'
      - 'restrict access: true'
  - url: https://git.drupalcode.org/project/asset_injector/-/raw/8.x-2.25/README.md
    quotes:
      - 'all configurations are held in the database. This means they are exportable'
  - url: https://github.com/drupal/drupal/blob/11.1.0/core/lib/Drupal/Core/Hook/Attribute/Hook.php
    quotes:
      - 'automatically registered as autowired services'
  - url: https://www.drupal.org/api-d7/node/3645755.json
    quotes:
      - 'file extensions are deprecated and will be removed in Drupal 13'
  - url: https://github.com/drupal/drupal/blob/12.0.1/core/lib/Drupal/Core/Asset/LibraryDiscoveryParser.php
    quotes:
      - 'By default, JavaScript files are included in the footer.'
      - 'script must be included in the header (along with all its dependencies)'
  - url: https://github.com/drupal/drupal/blob/12.0.1/core/lib/Drupal/Core/Routing/AdminContext.php
    quotes:
      - 'Determines whether the active route is an admin one.'
  - url: https://github.com/drupal/drupal/blob/12.0.1/core/lib/Drupal/Core/Render/theme.api.php
    quotes:
      - 'Use this hook when you want to conditionally add attachments to a page. This hook can only be implemented by modules.'
  - url: https://github.com/drupal/drupal/blob/12.0.1/core/core.services.yml
    quotes:
      - 'required_cache_contexts: [''languages:language_interface'', ''theme'', ''user.permissions'']'
  - url: https://github.com/drupal/drupal/blob/12.0.1/core/modules/views/src/Plugin/views/display/DisplayPluginBase.php
    quotes:
      - 'Change whether or not this display will use AJAX.'
  - url: https://github.com/drupal/drupal/blob/12.0.1/core/modules/page_cache/src/StackMiddleware/PageCache.php
    quotes:
      - '$expire = Cache::PERMANENT;'
  - url: https://git.drupalcode.org/project/csp/-/raw/2.3.0/src/LibraryPolicyBuilder.php
    quotes:
      - '$sources[''script-src''][] = $host;'
  - url: https://git.drupalcode.org/project/csp/-/raw/2.3.0/config/install/csp.settings.yml
    quotes:
      - 'enforce: enable: true directives: object-src: base: none script-src: base: any'
  - url: https://git.drupalcode.org/project/asset_injector/-/raw/8.x-2.25/src/Entity/AssetInjectorJs.php
    quotes:
      - '$path = $this->filePathRelativeToDrupalRoot();'
      - 'public ?bool $preprocess = TRUE;'
      - 'public ?bool $header = FALSE;'
  - url: https://git.drupalcode.org/project/asset_injector/-/raw/8.x-2.25/src/AssetInjectorAccessControlHandler.php
    quotes:
      - '$logic = $entity->requiresAllConditions() || empty($conditions) ? ''and'' : ''or'';'
  - url: https://github.com/drupal/drupal/blob/12.0.1/core/themes/default_admin/default_admin.info.yml
    quotes:
      - 'libraries: - core/drupal.message - core/normalize - default_admin/global-styling'
order: 1
---

| You have | Use |
|---|---|
| A tool with its own Drupal module | The module. It handles caching and roles, and often sends events |
| Admin access only | Asset Injector |
| A codebase and deployments | A custom module |

For Google and Meta tags, use the modules described in [Google Tag Manager on Drupal](doc:drupal/with/google-tag-manager), [Google Analytics on Drupal](doc:drupal/with/google-analytics) and [Meta Pixel on Drupal](doc:drupal/with/meta-ads).

## Paste it: Asset Injector

1. Install it with `composer require drupal/asset_injector`, then enable it under **Extend**. Version 2.25 needs Drupal 11.4 or later, and 2.24 runs on 10.3 and 11.[^1]
2. Go to **Configuration > Development > Asset Injector > JS Injector**[^2] and add an injector.
3. Enter JavaScript only. The form refuses code wrapped in `<script>` tags.[^3]
4. Under **Conditions**, limit it to pages, roles or your public theme. With no condition it also runs on administration pages.[^18]
5. If you set more than one condition, tick **Require all conditions**.[^3] Otherwise one match is enough,[^18] and a script meant for one page in the public theme runs on every page of that theme.

```js
(function () {
  var s = document.createElement('script');
  s.src = 'https://example.com/tag.js';
  s.async = true;
  document.head.appendChild(s);
})();
```

The code goes into the footer unless you tick the header option.[^4] You need the **Administer JS Assets** permission.[^5] Give it only to people you trust with the whole site, since it runs any script for every visitor.

Injectors are configuration.[^6] If your deployments import configuration, export the injector, or the next import deletes it.

## Deploy it: a custom module

Create `modules/custom/my_tags/` with three files. We have not run this sample on a live site.

`my_tags.info.yml`:

```yaml
name: My tags
type: module
core_version_requirement: ^11.1 || ^12
```

`my_tags.libraries.yml`:

```yaml
tag:
  header: true
  js:
    https://example.com/tag.js: { type: external, attributes: { async: true } }
```

`src/Hook/MyTagsHooks.php`:

```php
<?php

declare(strict_types=1);

namespace Drupal\my_tags\Hook;

use Drupal\Core\Hook\Attribute\Hook;
use Drupal\Core\Routing\AdminContext;

final class MyTagsHooks {

  public function __construct(private readonly AdminContext $adminContext) {}

  #[Hook('page_attachments')]
  public function pageAttachments(array &$attachments): void {
    if ($this->adminContext->isAdminRoute()) {
      return;
    }
    $attachments['#attached']['library'][] = 'my_tags/tag';
  }

}
```

Enable the module under **Extend**. Drupal registers the class by itself.[^7] Older instructions put this hook in a `my_tags.module` file. That still works in Drupal 12 but is deprecated, and support for those files ends in Drupal 13.[^8]

- Scripts go at the bottom of the page by default. `header: true` moves them to the `<head>`.[^9]
- `isAdminRoute()` keeps the tag off administration pages.[^10]
- Only modules can use this hook.[^11] A theme can list the library under `libraries:` in its `.info.yml` instead,[^19] but the tag then disappears when the theme changes.

**To load a tag for one role only,** also add the `user.roles` cache context to `$attachments['#cache']['contexts']`. By default Drupal keeps separate copies for people with different permissions, not different roles.[^12] Two roles with the same permissions would otherwise share whichever version was stored first.

## Page loads and caching

Links load full pages. Lists made with Views can be set to change by Ajax,[^13] and those changes do not load your tag again. They can still [create extra page views](doc:drupal/troubleshoot/events-not-firing#extra-page-views-from-filtered-lists).

Stored pages have no time limit by default.[^14] They are replaced when Drupal knows that something on them changed, so after a deployment [rebuild the cache](doc:drupal/troubleshoot/common-problems#a-change-does-not-show), then purge any CDN in front of the site. Never print one visitor's data into a page that is cached.

## Content-Security-Policy

If the site uses the Content-Security-Policy module, addresses of scripts declared in a library, as in the custom module above, are allowed automatically.[^15] **An address that appears only inside JavaScript is not,** which includes everything loaded through Asset Injector. Add those by hand, and also whatever the tag goes on to load and every address it sends data to.

The policy the module enforces on installation allows scripts from anywhere.[^16] Tags usually break later, when someone tightens it.

## Check that it is live

Open the site in a private window, so you see what anonymous visitors get, and look for the vendor's address in the Network tab. A script from the custom module is also visible in the page source. Asset Injector code is not. Drupal serves it as a file, by default combined with other scripts[^17] when JavaScript aggregation is on.
