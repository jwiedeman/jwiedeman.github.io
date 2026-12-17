---
title: Add scripts and tags
summary: The place depends on the storefront, an SFRA cartridge, PWA Kit or Storefront Next; all three need a developer and a deploy.
status: imported
sources:
  - https://developer.salesforce.com/docs/commerce/sfra/guide/b2c-customizing-sfra.html
  - https://developer.salesforce.com/docs/commerce/sfra/guide/b2c-isactivedatahead.html
  - https://developer.salesforce.com/docs/commerce/sfra/guide/b2c-sfra-hooks.html
  - https://developer.salesforce.com/docs/commerce/sfra/guide/cdn-pci-4-compliance.html
  - https://developer.salesforce.com/docs/commerce/sfnext/guide/sfnext-security-headers.html
  - https://developer.salesforce.com/docs/commerce/sfnext/guide/sfnext-analytics.html
  - https://github.com/SalesforceCommerceCloud/pwa-kit/blob/develop/packages/pwa-kit-runtime/src/utils/middleware/security.js
order: 1
---

Find out which storefront you have first. We found no field in Business Manager for site-wide scripts. Many teams deploy a tag manager once, so later changes need no release.

## SFRA

Put the tag in your own cartridge, never in `app_storefront_base`, so that upgrades stay possible. Your cartridge must sit to the left of the base cartridge in the cartridge path.

SFRA's head template calls a hook named `app.template.htmlHead`, and its page template calls `app.template.afterFooter`. Using them avoids copying whole templates. In the cartridge's `package.json`:

```json
{ "hooks": "./hooks.json" }
```

`hooks.json`:

```json
{
  "hooks": [
    { "name": "app.template.htmlHead", "script": "./cartridge/scripts/hooks/htmlHead.js" }
  ]
}
```

`cartridge/scripts/hooks/htmlHead.js`:

```js
'use strict';

function htmlHead() {
    return '<script async src="https://example.com/tag.js"></script>';
}

exports.htmlHead = htmlHead;
```

Salesforce shares SFRA's source only with customers, and its public guide does not list these two hooks. We took the names from a copy of the base cartridge. If your `common/htmlHead.isml` has no such call, override that template in your cartridge instead.

- **Checkout uses its own layout**, `checkout.isml`. It calls the same hooks. If you override `page.isml` instead, checkout does not get the tag.
- **Pages are cached.** The hook's output is stored with the page. Never print customer or basket data there. Load it from an uncached controller.
- **Keep `<isactivedatahead/>` after external scripts.** Salesforce warns that a library loaded after it can conflict with its own data collection.
- **Consent is separate.** SFRA's consent window controls Salesforce tracking on the session. Your tag has to check consent itself.

To let merchandisers change an ID without a release, store it as a custom site preference and read it in the hook.

## Composable Storefront (PWA Kit)

Add the script to the React app, for example in `app/components/_app/index.jsx`:

```jsx
<Helmet>
    <script async src="https://example.com/tag.js"></script>
</Helmet>
```

Then allow its host in the `contentSecurityPolicy` settings in `app/ssr.js`, under `script-src` and `connect-src`. PWA Kit sends a policy by default, so the browser blocks a script that is not listed.

Moving between pages does not reload the document. The script loads once and must watch for route changes.

## Storefront Next

The default policy allows only the store's own scripts and one Cloudflare host. Add yours in `config.server.ts` and keep the defaults:

```ts
csp: {
  directives: {
    ...defaultCspDirectives,
    "script-src": [...defaultCspDirectives["script-src"]!, "https://example.com"],
    "connect-src": [...defaultCspDirectives["connect-src"]!, "https://example.com"],
  },
},
```

Each directive you set replaces the default one, so leaving the defaults out blocks parts of the store. For analytics, write an engagement adapter. It receives the storefront's events and waits for the shopper's consent. A script added by hand does neither.

## Payment pages

The eCDN's Page Shield can list the scripts on payment pages and block those that are not approved. If a tag works everywhere except checkout, ask whoever manages the CDN.

## Check that it works

On a test instance, look for `tag.js` in the Network panel and for policy errors in the Console, then go through checkout. After a release, clear the page cache if some pages still lack the tag.
