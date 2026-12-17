---
title: Add scripts and tags
summary: Paste site-wide scripts under Tracking Codes in the dashboard, and single-page scripts in a page attribute. Editors are counted too unless you exclude them.
status: reviewed
checked: 2026-12-16
sources:
  - https://documentation.concretecms.org/user-guide/editors-reference/dashboard/system-and-maintenance/seo-and-statistics/tracking-codes
  - https://github.com/concretecms/concretecms/blob/develop/concrete/single_pages/dashboard/system/seo/codes.php
  - https://github.com/concretecms/concretecms/blob/develop/concrete/controllers/single_page/dashboard/system/seo/codes.php
  - https://github.com/concretecms/concretecms/blob/develop/concrete/elements/header_required.php
  - https://github.com/concretecms/concretecms/blob/develop/concrete/elements/footer_required.php
  - https://github.com/concretecms/concretecms/blob/develop/concrete/src/Cache/Page/PageCache.php
order: 1
---

## Every page

1. Go to **[[fact:concrete-cms#tracking_codes_path]]**.
2. Paste the script in **Header Tracking Codes**, or in **Footer Tracking Codes** to load it late.
3. Save. This also clears the full-page cache.

```html
<script async src="https://example.com/tag.js"></script>
```

The code is stored per site, outside the theme, so it survives theme changes. In a multisite installation each site has its own.

There is no field for code just after `<body>`. That position needs a theme edit.

The header code is printed where the theme loads Concrete's required header, near the end of `<head>`. A theme that leaves out `header_required` or `footer_required` prints nothing; most other features break as well, so this is rare.

## One page

Use the page attribute **Header Extra Content**. Open the page, go to its attributes, add the attribute and paste the script. It is printed after the site-wide header code on that page only.

## In the theme

Add the script to the theme's header element if it must come before everything else. Check edit mode yourself:

```php
<?php $c = Page::getCurrentPage(); ?>
<?php if ($c && !$c->isEditMode()) { ?>
  <script async src="https://example.com/tag.js"></script>
<?php } ?>
```

Copy a marketplace theme before you edit it. An update replaces the original files.

## Editors are counted

Tracking codes are left out of the dashboard, but they **do run on public pages while someone is logged in or editing**. On a small site that can be a large share of the traffic. Either filter staff in the tool, or place the script in the theme with a check:

```php
<?php if (!(new \Concrete\Core\User\User())->isRegistered()) { ?>
  <script async src="https://example.com/tag.js"></script>
<?php } ?>
```

This also leaves out members who log in to a public site.

## Caching

Full-page caching stores pages as anonymous visitors see them, and never for logged-in users. Do not print user-specific values into a script on a cached page. After a theme edit, clear the cache in the dashboard.

Concrete can send a Content-Security-Policy, but it is off by default. If your configuration or host sets one, add the script's domain.

Pages reload fully on navigation.

## Check that it works

Open the site in a private window and search the page source for the script's domain. It should appear once. Twice usually means it is in both Tracking Codes and the theme.
