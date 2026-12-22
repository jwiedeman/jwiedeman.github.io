---
title: Add scripts and tags
summary: Paste site-wide scripts under Tracking Codes in the dashboard, and single-page scripts in a page attribute. Editors are counted too unless you exclude them.
status: proven
checked: 2026-12-22
sources:
  - url: https://github.com/concretecms/concretecms/blob/9.5.8/concrete/single_pages/dashboard/system/seo/codes.php
    quotes:
      - 'Any HTML you paste here will be inserted at either the bottom or top of every page in your website automatically.'
      - 't(''Header Tracking Codes'')'
      - 't(''Footer Tracking Codes'')'
  - url: https://github.com/concretecms/concretecms/blob/9.5.8/concrete/controllers/single_page/dashboard/system/seo/codes.php
    quotes:
      - '$config = $this->getSite()->getConfigRepository();'
      - 'PageCache::getLibrary()->flush();'
      - '$config->save(''seo.tracking.code.header'''
  - url: https://github.com/concretecms/concretecms/blob/9.5.8/concrete/elements/header_required.php
    quotes:
      - 'if (empty($disableTrackingCode)) { echo $config->get(''seo.tracking.code.header''); }'
      - 'echo $c->getAttribute(''header_extra_content'');'
      - 'var CCM_USER_REGISTERED = <?= $app->make(User::class)->isRegistered()'
      - 'var CCM_EDIT_MODE = <?= $isEditMode'
  - url: https://github.com/concretecms/concretecms/blob/9.5.8/concrete/elements/footer_required.php
    quotes:
      - 'echo $config->get(''seo.tracking.code.footer'');'
  - url: https://github.com/concretecms/concretecms/blob/9.5.8/concrete/config/install/base/attributes.xml
    quotes:
      - 'handle="header_extra_content" name="Header Extra Content"'
  - url: https://github.com/concretecms/concretecms/blob/9.5.8/concrete/themes/dashboard/elements/header.php
    quotes:
      - 'View::element(''header_required'', [''disableTrackingCode'' => true'
  - url: https://github.com/concretecms/concretecms/blob/9.5.8/concrete/src/Cache/Page/PageCache.php
    quotes:
      - 'if ($u->isRegistered()) { return false; }'
      - 'if ($cookie->has($loginCookie) && $cookie->get($loginCookie)) { return false; }'
      - '''Cache-Control'' => ''max-age='' . $lifetime . '',s-maxage='' . $lifetime'
  - url: https://github.com/concretecms/concretecms/blob/9.5.8/concrete/config/concrete.php
    quotes:
      - '''content_security_policy'' => false,'
  - url: https://github.com/concretecms/concretecms/blob/9.5.8/concrete/src/Marketplace/PackageRepository.php
    quotes:
      - 'if (!$this->rename($packageDir, $packageDir . ''.old''))'
      - '$this->rimraf($package->handle . ''.old'');'
  - url: https://github.com/concretecms/concretecms/blob/9.5.8/concrete/src/Page/Page.php
    quotes:
      - 'public function getPageTypeHandle()'
      - 'public function getCollectionName()'
  - url: https://github.com/concretecms/concretecms/blob/9.5.8/concrete/config/install/base/single_pages/dashboard.xml
    quotes:
      - 'name="Tracking Codes" path="/dashboard/system/seo/codes"'
      - 'name="Security Policy" path="/dashboard/system/environment/security"'
order: 1
---

## Every page

1. Go to **[[fact:concrete-cms#tracking_codes_path]]**.[^11]
2. Paste the script in **Header Tracking Codes**, or in **Footer Tracking Codes** to load it late.[^1]
3. Save. This also clears the full-page cache on the server.[^2]

```html
<script async src="https://example.com/tag.js"></script>
```

The code is stored in the site's configuration, outside the theme, so it survives theme changes. In a multisite installation each site has its own.[^2]

There is no field for code just after `<body>`.[^1] That position needs a theme edit.

The header code is printed where the theme loads Concrete's `header_required` element,[^3] and the footer code where it loads `footer_required`.[^4] A theme that leaves one out prints nothing there.

## One page

Use the page attribute **Header Extra Content**.[^5] Open the page's attributes, add it and paste the script. It is printed after the site-wide header code, on that page only.[^3]

## Leave editors out

Tracking codes are switched off in the dashboard,[^6] but they **do run on public pages while someone is logged in or editing**.[^3] On a small site that can be a large share of the traffic.

Concrete prints two JavaScript variables before the header code: `CCM_USER_REGISTERED` and `CCM_EDIT_MODE`.[^3] Test one in Tracking Codes, with no theme edit:

```html
<script>
if (!CCM_USER_REGISTERED) {
  var s = document.createElement('script');
  s.async = true;
  s.src = 'https://example.com/tag.js';
  document.head.appendChild(s);
}
</script>
```

In a tag manager, read the same variable and use it in a trigger. It is true for every logged-in account, so on a site with public registration it also leaves out your members. There, use `CCM_EDIT_MODE`, which only skips pages open for editing.

## In the theme

Put the script in the theme's header file if it must come before everything else, or to print page data for a [data layer](doc:concepts/tracking/data-layers). Place this above the `header_required` line. The sample was written from the source code[^10] and not run on a live site.

```php
<?php $c = \Concrete\Core\Page\Page::getCurrentPage(); ?>
<?php if ($c && !$c->isError() && !$c->isEditMode()) { ?>
<script>
window.dataLayer = window.dataLayer || [];
window.dataLayer.push(<?= json_encode([
    'pageType' => $c->getPageTypeHandle(),
    'pageName' => $c->getCollectionName(),
], JSON_HEX_TAG) ?>);
</script>
<?php } ?>
```

Edit a copy of a marketplace theme, not the original. An update installs a new folder and deletes the old one.[^9]

## Caching

Full-page caching stores only what anonymous visitors see, and logged-in users never get a stored page.[^7] Do not print anything about one visitor into a script on a cached page.

A stored page is sent with a `Cache-Control` lifetime for browsers and CDNs.[^7] Saving a tracking code does not reach those copies; see [why a new tag does not appear](doc:concrete-cms/troubleshoot/events-not-firing#the-tag-is-not-in-the-page).

Concrete can send a Content-Security-Policy, but it is off by default.[^8] If one is set under **Dashboard → System & Settings → Environment → Security Policy**,[^11] add the script's domain.

## Check that it works

Open the site in a private window and search the page source for the script's domain. It should appear once. Twice usually means it is in both Tracking Codes and the theme.
