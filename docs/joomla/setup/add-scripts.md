---
title: Add scripts and tags
summary: Joomla's default template has no head-code field; load scripts from a child template, a user.js file or a Custom module.
status: reviewed
checked: 2026-12-16
sources:
  - https://manual.joomla.org/docs/general-concepts/web-asset-manager/
  - https://manual.joomla.org/docs/building-extensions/plugins/plugin-events/application/
  - https://github.com/joomla/joomla-cms/blob/HEAD/templates/cassiopeia/index.php
  - https://github.com/joomla/joomla-cms/blob/HEAD/templates/cassiopeia/joomla.asset.json
  - https://github.com/joomla/joomla-cms/blob/HEAD/plugins/system/cache/src/Extension/Cache.php
  - https://github.com/joomla/joomla-cms/blob/HEAD/plugins/system/httpheaders/httpheaders.xml
order: 1
---

These steps cover Joomla 4 and later with Cassiopeia, the default template. Many commercial templates add their own head and body code fields. If yours has them, use those.

| Method | Good for | Needs |
|---|---|---|
| Child template | Tags that must be in the head | Super User, some PHP |
| `user.js` | One script everywhere, no PHP | Access to template files |
| Custom module | Chosen pages only | Unfiltered HTML permission |
| Head-code extension | Non-developers | Support for your Joomla version |

## Child template

Do not edit Cassiopeia itself. A Joomla update overwrites it.

1. Go to **System > Site Templates**, open Cassiopeia and click **Create Child Template**.
2. Copy Cassiopeia's `index.php` into the child template.
3. Below the line that defines `$wa`, add:

```php
$wa->registerAndUseScript('example.tag', 'https://example.com/tag.js', [], ['async' => true]);
```

4. Make the child the default under **System > Site Template Styles**.

You now own a copy of `index.php`. Compare it with Cassiopeia's after major updates.

A system plugin can make the same call in its `onBeforeCompileHead` handler. That survives a change of template.

## user.js

Cassiopeia loads a file named `user.js` if it exists in its media folder, `media/templates/site/cassiopeia/js/`. Create it with:

```js
(function () {
  var s = document.createElement('script');
  s.async = true;
  s.src = 'https://example.com/tag.js';
  document.head.appendChild(s);
})();
```

## Custom module

1. Go to **Content > Site Modules > New > Custom**.
2. Switch the editor to code view, or turn the editor off in your profile, and paste the script. Visual editors often remove it.
3. Choose the `debug` position, which Cassiopeia prints at the end of the body, and hide the title.
4. Use **Menu Assignment** to pick the pages.

If the script vanishes on save, your user group is filtered. Change it under **System > Global Configuration > Text Filters**. Unfiltered HTML lets that group run code on the site, so give it to few people.

## Caching and security headers

- **System - Page Cache** stores whole pages for visitors who are not logged in. Clear the cache after a change, and never print visitor data into a script.
- **System - HTTP Headers** can send a Content Security Policy. It is off by default and starts in report-only mode. Once it is enforced, add your tag's host to `script-src` and `connect-src`. Its nonce option covers only scripts added through Joomla's own functions, not ones pasted into a template or module.

Joomla loads a full page on every click, so the script runs on each one.

## Check that it works

View the source while logged out and look for `tag.js`. With `user.js`, look in the Network panel instead, because the source shows only `user.js`.
