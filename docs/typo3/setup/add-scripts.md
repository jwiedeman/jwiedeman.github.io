---
title: 'Add scripts and tags'
summary: 'Add the script to your site package or site folder with page.includeJS or page.headerData in TypoScript, then flush the caches.'
status: proven
checked: 2026-12-22
sources:
  - url: https://github.com/TYPO3/typo3/blob/v14.3.14/typo3/sysext/core/Documentation/Changelog/13.1/Feature-103439-TypoScriptProviderForSitesAndSets.rst
    quotes:
      - 'will be loaded as TypoScript setup and constants, if available'
  - url: https://docs.typo3.org/m/typo3/reference-typoscript/14.3/en-us/TopLevelObjects/Page/Index.html
    quotes:
      - 'this block gets included at the bottom of the page (just before the closing'
      - 'property contains any number of numeric keys, each representing one cObject'
      - 'page.jsFooterInline { 10 = TEXT'
  - url: https://github.com/TYPO3/typo3/blob/v14.3.14/typo3/sysext/frontend/Classes/Http/RequestHandler.php
    quotes:
      - '(bool)($jsResourceConfig[''async''] ?? false)'
      - '$this->pageRenderer->addJsFile(GeneralUtility::writeJavaScriptContentToTemporaryFile($inlineJS), null);'
      - 'if (($typoScriptConfigArray[''removeDefaultJS''] ?? ''external'') === ''external'') {'
  - url: https://github.com/TYPO3/typo3/blob/v14.3.14/typo3/sysext/core/Documentation/Changelog/14.0/Breaking-107927-ExternalAttributesRemoved.rst
    quotes:
      - 'is now obsolete.'
      - 'simply use absolute URLs starting with'
      - 'leave out the file. No exception is thrown.'
  - url: https://docs.typo3.org/m/typo3/reference-typoscript/14.3/en-us/Syntax/Operators/Index.html
    quotes:
      - 'Opening and closing parenthesis are used to assign multi-line values.'
      - 'If it is not found, the parser considers all following lines until the end of the TypoScript text snipped to be part of the value.'
  - url: https://docs.typo3.org/other/typo3/view-helper-reference/14.3/en-us/Global/Asset/Script.html
    quotes:
      - 'if assets are added multiple times using the same identifier, the asset will only be served once'
      - 'Define whether the JavaScript should be put in the <head> tag above-the-fold or somewhere in the body part.'
      - 'If csp is not set, TYPO3 does this for a file in src, but not for an inline script'
      - 'The useNonce argument has been renamed to csp.'
  - url: https://docs.typo3.org/other/typo3/view-helper-reference/14.3/en-us/Global/Page/HeaderData.html
    quotes:
      - 'New in version 14.0'
      - 'ViewHelper allows injecting arbitrary content into the HTML <head> of a rendered page.'
      - 'The ViewHelper outputs given content as is.'
  - url: https://docs.typo3.org/m/typo3/reference-typoscript/14.3/en-us/Conditions/Index.html
    quotes:
      - '[traverse(page, "uid") == 2]'
  - url: https://docs.typo3.org/m/typo3/reference-coreapi/14.3/en-us/ApiOverview/ContentSecurityPolicy/Index.html
    quotes:
      - 'needs to be enabled, or the site-specific csp.yaml configuration file needs to set the enforce or report disposition'
      - 'This only refers to referenced files'
      - 'As long as the policy contains a nonce, every response is unique and cannot be cached.'
      - 'New in version 14.2 Feature: #100887'
      - 'System > Content Security Policy backend module supports users to keep track of recent violations'
  - url: https://github.com/TYPO3/typo3/blob/v14.3.14/typo3/sysext/frontend/Configuration/ContentSecurityPolicies.php
    quotes:
      - 'new Mutation(MutationMode::Extend, Directive::DefaultSrc, SourceKeyword::self)'
      - 'new Mutation(MutationMode::Extend, Directive::ScriptSrc, SourceKeyword::nonceProxy)'
  - url: https://github.com/TYPO3/typo3/blob/v14.3.14/typo3/sysext/fluid_styled_content/Resources/Private/Templates/Html.fluid.html
    quotes:
      - '<f:format.raw>{data.bodytext}</f:format.raw>'
  - url: https://github.com/TYPO3/typo3/blob/v14.3.14/typo3/sysext/install/Configuration/PermissionPreset/be_groups_advanced_editor.yaml
    quotes:
      - '- div - html - form_formframework'
  - url: https://github.com/TYPO3/typo3/blob/v14.3.14/typo3/sysext/core/Resources/Private/Language/locallang_cache.xlf
    quotes:
      - 'Flush all caches'
  - url: https://github.com/TYPO3/typo3/blob/v14.3.14/typo3/sysext/core/Classes/Command/CacheFlushCommand.php
    quotes:
      - 'Useful after code changes during development or after deployments.'
      - 'parent::__construct(''cache:flush'');'
  - url: https://github.com/TYPO3/typo3/blob/v14.3.14/typo3/sysext/core/Documentation/Changelog/13.4.x/Important-107062-AvoidApplyingContent-Security-PolicyNonceSourcesWhenNotRequired.rst
    quotes:
      - 'Nonce sources are removed from the CSP policy in the following situations, in case the request is supposed to be fully cacheable'
      - 'the nonce is **required** for an inline resource'
order: 1
---

Put the script in TypoScript that is versioned and deployed with the site: in the site package's set, or in `config/sites/<my_site>/setup.typoscript`, next to the site's `config.yaml`. TYPO3 has loaded both by itself since version 13.1.[^1] The samples here follow the documentation but were not run on a live site.

## A script with an address

```typoscript
page.includeJSFooter.vendorTag = https://example.com/tag.js
page.includeJSFooter.vendorTag.async = 1
```

`includeJS` puts it in the head, `includeJSFooter` at the end of the body. Both take `async` and `defer`.[^3] Before version 14, also set `page.includeJSFooter.vendorTag.external = 1`. Version 14 ignores that property, because a full address no longer needs it. An address TYPO3 cannot resolve, such as `/scripts/tag.js` with no file behind it, is dropped without an error. Write `URI:/scripts/tag.js` to keep it as it is.[^4]

## Inline code or a full snippet

```typoscript
page.headerData.8431 = TEXT
page.headerData.8431.value (
<script>
  window.dataLayer = window.dataLayer || [];
</script>
<script async src="https://example.com/tag.js"></script>
)
```

Use parentheses for anything longer than one line. With `=`, the value is a single line. If the closing `)` is missing, everything after it in the file becomes part of the value.[^5]

`page.footerData` does the same at the end of the body.[^2] The numbers set the order. If two extensions use the same number, the later one overwrites the earlier, so pick an unusual one.

## From a Fluid template

```html
<f:asset.script identifier="vendorTag" src="https://example.com/tag.js" async="1" priority="1" />
```

The identifier stops a script being added twice. `priority` decides between the head and the body, and the body is the default.[^6] Use this to load something only where a certain template or content element appears.

For a complete snippet, version 14 adds `<f:page.headerData>` and `<f:page.footerData>`. They print their content as is,[^7] so never pass visitor input through them.

## Some pages only

Wrap the TypoScript in a condition:[^8]

```typoscript
[traverse(page, "uid") == 42]
page.headerData.8431 = TEXT
page.headerData.8431.value = <script async src="https://example.com/tag.js"></script>
[END]
```

## Without a developer

The Plain HTML content element prints its content unfiltered,[^11] so it can hold a script for one page. Editors see it only if their group allows it. Of TYPO3's two preset groups, [Advanced Editor allows it](doc:typo3/admin/roles#the-two-preset-groups).[^12] That right lets a person run any code in your visitors' browsers, so give it to few.

## Content-Security-Policy

TYPO3 can send this header for the front end, but only if a feature flag or the site's `csp.yaml` turns it on.[^9] The default policy then allows files from your own site and scripts that carry a one-time code, called a nonce.[^10] Allow the vendor's hosts, both for the script and for the data it sends:

```yaml
# config/sites/<my_site>/csp.yaml
enforce:
  inheritDefault: true
  mutations:
    - mode: "extend"
      directive: "script-src"
      sources:
        - "https://example.com"
    - mode: "extend"
      directive: "connect-src"
      sources:
        - "https://example.com"
```

Inline code in `headerData` gets no nonce,[^9] so the browser blocks it. Two ways around that:

- In Fluid, use `<f:asset.script identifier="vendorInit" csp="1">`. Inline scripts have to ask for it. Before 14.2 the argument was called `useNonce`.[^6]
- In TypoScript, use `page.jsInline` or `page.jsFooterInline` with the code only, without `<script>` tags.[^2] By default TYPO3 writes it to a file on your own site,[^3] which the default policy accepts.

An inline script with a nonce makes every response unique, which defeats a reverse proxy cache. On a page without one, TYPO3 leaves the nonce out if the page can be cached completely.[^15] From 14.2, `useHash: true` with `useNonce: false` under `behavior` in `csp.yaml` avoids that.[^9]

## Check that it is live

Flush the caches with `vendor/bin/typo3 cache:flush`[^14] or **Flush all caches** in the back end's toolbar,[^13] then look for the script in the page source in a private window. System maintainers find blocked scripts under **System > Content Security Policy**.[^9] If the tag is there but nothing arrives, see [events not firing](doc:typo3/troubleshoot/events-not-firing).
