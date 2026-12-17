---
title: Add scripts and tags
summary: "Add the script to your site package with page.includeJS or page.headerData in TypoScript, then flush the cache."
status: reviewed
checked: 2026-12-16
sources:
  - https://docs.typo3.org/m/typo3/reference-typoscript/main/en-us/TopLevelObjects/Page/Index.html
  - https://docs.typo3.org/m/typo3/reference-typoscript/main/en-us/Conditions/Index.html
  - https://docs.typo3.org/m/typo3/reference-coreapi/main/en-us/ApiOverview/ContentSecurityPolicy/Index.html
  - https://docs.typo3.org/other/typo3/view-helper-reference/main/en-us/Global/Asset/Script.html
order: 1
---

Put the script in the site package's TypoScript, so it is versioned and deployed with the site.

## A script with an address

```typoscript
page.includeJSFooter.vendorTag = https://example.com/tag.js
page.includeJSFooter.vendorTag.async = 1
```

`includeJS` puts it in the head, `includeJSFooter` before `</body>`. Before version 14, also set `page.includeJSFooter.vendorTag.external = 1`. Version 14 removed that property.

## Inline code or a full snippet

```typoscript
page.headerData.100 = TEXT
page.headerData.100.value = <script async src="https://example.com/tag.js"></script>
```

`page.footerData` does the same at the end of the body. The numbers set the order. If two extensions use the same number, one replaces the other, so pick an unusual one.

## From a Fluid template

```html
<f:asset.script identifier="vendorTag" src="https://example.com/tag.js" async="1" />
```

The identifier stops a script being added twice. Use this to load something only where a certain template or content element appears.

## Some pages only

Wrap the TypoScript in a condition:

```typoscript
[traverse(page, "uid") == 42]
page.headerData.100 = TEXT
page.headerData.100.value = <script async src="https://example.com/tag.js"></script>
[END]
```

## Content-Security-Policy

TYPO3 can send this header for the front end, but only if a feature flag or the site's `csp.yaml` turns it on. If it is on, allow the script's host:

```yaml
# config/sites/<my_site>/csp.yaml
enforce:
  inheritDefault: true
  mutations:
    - mode: "extend"
      directive: "script-src"
      sources:
        - "https://example.com"
```

Inline scripts also need a nonce or a hash. In Fluid, `<f:asset.script csp="1">` handles that; before 14.2 the argument was called `useNonce`. A nonce makes every response unique, which defeats a reverse proxy cache. The `useHash` option in `csp.yaml` avoids that.

## Check that it is live

Flush the caches, then look for the script in the page source in a private window. Violations of the security policy are listed in the back end's Content Security Policy module.
