---
title: Add scripts and tags
summary: The place depends on the storefront, an SFRA cartridge, PWA Kit or Storefront Next. All three need a developer and a release.
status: proven
checked: 2026-12-30
sources:
  - url: https://developer.salesforce.com/docs/commerce/sfra/guide/b2c-customizing-sfra.html
    quotes:
      - 'Customize SFRA without editing the app_storefront_base cartridge'
      - 'placing your cartridge to the left of the original cartridge'
      - 'checkout.isml: Doesn''t contain navigation information.'
  - url: https://github.com/algolia/algoliasearch-sfcc-b2c/blob/develop/cartridges/int_algolia_sfra/cartridge/templates/default/common/htmlHead.isml
    quotes:
      - 'hook for Marketing Cloud connector & other integration which need to inject'
      - '${dw.system.HookMgr.callHook(''app.template.htmlHead'', ''htmlHead'', pdict) || ''''}'
      - 'do not include shopper specific information.'
  - url: https://github.com/taurgis/link_sentry/blob/develop/cartridges/plugin_sentry/cartridge/scripts/hooks/sentry/htmlHead.js
    quotes:
      - 'renderTemplate(''sentry/tag'', {'
  - url: https://developer.salesforce.com/docs/commerce/sfra/guide/b2c-sfra-hooks.html
    quotes:
      - 'The package.json file points to the hook file for a cartridge, using the hooks keyword.'
      - 'At run time, B2C Commerce runs all hooks registered for an extension point in all cartridges in your cartridge path.'
  - url: https://developer.salesforce.com/docs/commerce/b2c-commerce/guide/b2c-isprint.html
    quotes:
      - 'Expression output is automatically encoded if the expression is embedded directly in the template'
  - url: https://developer.salesforce.com/docs/commerce/b2c-commerce/guide/b2c-isactivedatahead.html
    quotes:
      - 'After all references to external JavaScript libraries.'
      - 'those external JavaScript libraries might become incompatible'
  - url: https://salesforcecommercecloud.github.io/b2c-dev-doc/docs/current/scriptapi/html/api/class_dw_system_Site.html
    quotes:
      - 'Returns a custom preference value. If the preference does not exist the method returns null.'
  - url: https://github.com/SalesforceCommerceCloud/pwa-kit/blob/develop/packages/pwa-kit-runtime/src/utils/middleware/security.js
    quotes:
      - 'This express middleware sets the Content-Security-Policy and Strict-Transport-Security headers to'
      - '''script-src'': ["''self''", "''unsafe-eval''", ...runtimeAdminOrigins, siteDotCom]'
  - url: https://github.com/SalesforceCommerceCloud/pwa-kit/blob/develop/packages/template-retail-react-app/app/ssr.js
    quotes:
      - 'contentSecurityPolicy: {'
      - '// Set custom HTTP security headers'
  - url: https://github.com/SalesforceCommerceCloud/pwa-kit/blob/develop/packages/template-retail-react-app/app/components/seo/index.jsx
    quotes:
      - 'import Helmet from ''react-helmet'''
  - url: https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/hybrid-auth.html
    quotes:
      - 'By default, PWA Kit uses the History API for navigation.'
  - url: https://developer.salesforce.com/docs/commerce/sfnext/guide/sfnext-security-headers.html
    quotes:
      - 'Each directive that you set replaces the default for that directive.'
      - 'Permits scripts from your own origin and the Turnstile widget.'
      - 'A per-request nonce authorizes the storefront''s inline configuration script.'
      - 'deploy with csp: { reportOnly: true } in a test environment'
      - 'Don''t use report-only mode for a production deployment.'
  - url: https://developer.salesforce.com/docs/commerce/sfnext/guide/sfnext-analytics.html
    quotes:
      - 'No analytics events are sent until a shopper grants consent'
      - 'modify the src/adapters.index.ts file and invoke the addAdapter method'
      - 'This track function sends the AnalyticsEvent to the registered EngagementAdapters'
  - url: https://developer.salesforce.com/docs/commerce/commerce-api/guide/cdn-pci-4-compliance.html
    quotes:
      - 'Page Shield blocks any resources not explicitly allowed by the policy.'
      - 'The eCDN PCI tools leverage Cloudflare Page Shield to help you meet the latest PCI 4.0 requirements.'
  - url: https://developer.salesforce.com/docs/commerce/b2c-commerce/guide/b2c-code-deployment.html
    quotes:
      - 'Direct code uploads are allowed only on Staging and Sandbox instances.'
      - 'Production and Development instances block all writing operations on source code folders'
  - url: https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/template-extensibility.html
    quotes:
      - 'new projects generated after June 15, 2023 are automatically configured to use template extensibility'
      - 'you must recreate that same file in the directory declared via ccExtensibility.overridesDir in package.json'
      - 'When you need to override the app/components/_app/index.jsx component, there are many global components'
  - url: https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/tracking-consent.html
    quotes:
      - 'app/components/_app/index.jsx, so you can display it on any page on your site'
order: 1
---

Find out which [storefront type](doc:salesforce-commerce-cloud#storefront-types) you have first. We found no field in Business Manager for site-wide scripts, so each new tag is a code change. Most teams should deploy a tag manager once and add later tags there.

## SFRA

Put the tag in your own cartridge, never in `app_storefront_base`, so that you can still take Salesforce's updates. Your cartridge must sit to the left of the base cartridge in the cartridge path.[^1]

SFRA's head template calls a hook named `app.template.htmlHead`, meant for integrations that add markup to the page head.[^2] Salesforce's public guide does not mention it. We took it from Algolia's public cartridge, which carries a modified copy of that template. If your `common/htmlHead.isml` has no such call, override the template instead.

The cartridge's `package.json` points to a hooks file:[^4]

```json
{ "hooks": "./cartridge/scripts/hooks.json" }
```

`cartridge/scripts/hooks.json`:

```json
{
  "hooks": [
    { "name": "app.template.htmlHead", "script": "./hooks/htmlHead.js" }
  ]
}
```

`cartridge/scripts/hooks/htmlHead.js`:

```js
'use strict';

exports.htmlHead = function () {
    require('dw/template/ISML').renderTemplate('tags/head');
};
```

`cartridge/templates/default/tags/head.isml`:

```html
<script async src="https://example.com/tag.js"></script>
```

Render a template, as a public [Sentry cartridge](https://github.com/taurgis/link_sentry) does,[^3] and do not return the tag as a string. The head template prints the returned value inside `${...}`,[^2] and ISML encodes such output,[^5] so shoppers would see the tag as text. We have not run this sample on a live store.

- **Never print shopper data in the hook.** The output is cached with the page.[^2]
- **Checkout has its own layout**, `checkout.isml`, beside `page.isml`.[^1] A tag added to `page.isml` alone is missing from checkout.
- **Keep `<isactivedatahead/>` after external scripts.** Salesforce warns that libraries loaded after it can stop working.[^6]
- **Other cartridges can use the same hook.** All of them run.[^4]

To let merchandisers change an ID without a release, store it as a custom site preference and read it with `Site.getCurrent().getCustomPreferenceValue('yourId')`. It returns `null` if nobody has filled it in,[^7] so test for that.

Upload the code to staging and replicate it from there. Production and development refuse direct uploads.[^15]

## Composable Storefront (PWA Kit)

Add the script to the React app with `react-helmet`, which the template already uses for the page head.[^10] `app/components/_app/index.jsx` wraps every page.[^17] Projects generated since June 2023 keep only their changes, so copy that file from the base template into your overrides folder first.[^16] Then import Helmet and put this inside the component's JSX:

```jsx
// at the top of the file: import Helmet from 'react-helmet'
<Helmet>
    <script async src="https://example.com/tag.js"></script>
</Helmet>
```

PWA Kit always sends a [Content Security Policy](doc:concepts/security/csp-violations), so the browser blocks a script from a host that is not listed.[^8] Add the host in `app/ssr.js`, under `contentSecurityPolicy`, to `script-src` and usually to `connect-src` and `img-src`.[^9]

Links change the page without reloading the document.[^11] The script loads once and has to watch for route changes ([single-page tracking](doc:concepts/tracking/spa-tracking)).

## Storefront Next

The default policy allows only the store's own scripts and Cloudflare's Turnstile. An inline script needs the nonce that changes with each request.[^12] Import `defaultCspDirectives` in `config.server.ts` and add your host under `app.security.headers`:

```ts
csp: {
  directives: {
    ...defaultCspDirectives,
    "script-src": [...defaultCspDirectives["script-src"]!, "https://example.com"],
    "connect-src": [...defaultCspDirectives["connect-src"]!, "https://example.com"],
  },
},
```

Each directive you set replaces the default, so leaving the defaults out blocks parts of the store. To find out which hosts a tag uses, turn on `reportOnly` in a test environment and read the console. Do not leave it on in production, where it protects nothing.[^12]

For analytics, write an engagement adapter and register it in `src/adapters.index.ts`. It receives the storefront's own events, and only after the shopper consents.[^13] A script you add by hand gets neither.

## Payment pages

Salesforce's CDN includes Page Shield, which can list the scripts on payment pages for [PCI DSS](doc:concepts/compliance/pci-dss). With a policy set to **Allow**, it blocks everything the policy does not name.[^14] If a tag works everywhere except checkout, ask whoever manages the CDN.

## Check that it works

On a test instance, look for `tag.js` in the Network panel and for policy errors in the Console. Go through checkout as well. If the tag is missing after a release, see [changes that do not show](doc:salesforce-commerce-cloud/troubleshoot/common-problems#a-change-does-not-show-on-the-store).
