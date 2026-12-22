---
title: Install
summary: Call LogRocket.init with your app ID as early as possible in the browser, from the npm package or the script tag, before any library that wraps fetch or XHR loads.
status: proven
checked: 2026-12-22
sources:
  - url: https://docs.logrocket.com/docs/quickstart
    quotes:
      - 'Visit https://app.logrocket.com to get an app ID.'
      - 'LogRocket.init() must be called client-side, not server-side.'
      - 'npm i --save logrocket'
      - '<script src="https://cdn.logr-in.com/LogRocket.min.js" crossorigin="anonymous"></script>'
  - url: https://docs.logrocket.com/reference/init
    quotes:
      - 'You can find your appID on https://app.logrocket.com under Settings > Project Setup.'
      - 'Call init as early on the page as possible. Some recording data may be lost if it is called too late.'
      - 'This function takes an optional second parameter that can be used to affect recording behavior.'
  - url: https://docs.logrocket.com/docs/troubleshooting-sessions
    quotes:
      - 'make sure to import a separate file which contains LogRocket'
      - 'LogRocket.init() must run before any other library that also wraps fetch/XHR (e.g. axios, apollo-link, xhr)'
      - 'LogRocket.init() must run before any other library that also wraps these APIs'
      - 'the LogRocket.init() call must be put on every page'
      - 'LogRocket wraps the browser''s stylesheet APIs to capture dynamically inserted styles.'
      - 'Content-Security-Policy: child-src ''self'' blob:; worker-src ''self'' blob:; script-src ''self'''
      - 'wasn''t supported in Safari or mobile Safari before 15.5 and shouldn''t be used in those older browsers'
      - 'the SDK will throw an exception which will be visible in the browser console'
  - url: https://docs.logrocket.com/reference/network
    quotes:
      - 'Add this to your existing init call, do not call init twice!'
  - url: https://docs.logrocket.com/docs/google-tag-manager
    quotes:
      - 'create a new Custom HTML Tag in your Google Tag Manager instance and add both lines of the LogRocket script tag'
      - 'We recommend Window Loaded, but you can also use Page View.'
  - url: https://docs.logrocket.com/docs/proxying-traffic-through-your-own-domain
    quotes:
      - 'A CNAME will not proxy traffic to our servers. You also cannot use a CloudFlare proxy to forward to us at this time.'
      - 'The first step is to proxy GET requests to the LogRocket CDN.'
      - 'These GET requests are of the form https://cdn.logrocket.com/*'
      - 'These POST requests are of the form https://r.logrocket.com/*'
      - 'you must tell LogRocket where to download the asynchronous portion of the LogRocket script from'
      - 'adding the serverURL parameter to LogRocket.init()'
      - 'change the script source as shown below so that it points to your proxy'
      - 'serverURL: "https://logrocket-data.example.com/i"'
  - url: https://docs.logrocket.com/docs/using-aws-cloudfront-as-a-proxy
    quotes:
      - 'AWS CloudFront is a LogRocket tested and supported proxy solution'
      - 'We require a custom CloudFront Policy and multiple Behaviors to route so we provide terraform'
      - 'you will need to allow your CloudFront domain or Custom Domain Name'
      - 'import setup from ''logrocket/setup'''
      - 'this changes where you download LogRocket.min.js from and updates the ingestServer'
  - url: https://docs.logrocket.com/docs/supported-browsers
    quotes:
      - 'Microsoft Edge 141+'
      - 'Google Chrome 103+'
      - 'Firefox 115+'
      - 'Safari 16.6+'
      - 'iOS Safari 11.0+ Opera 123+'
      - 'LogRocket shims all SDK APIs in unsupported browsers.'
  - url: https://docs.logrocket.com/docs/introduction
    quotes:
      - 'View Android SDK docs here.'
      - 'View iOS SDK docs here.'
      - 'View React Native SDK docs here.'
      - 'View Flutter SDK docs here.'
  - url: https://docs.logrocket.com/reference/release
    quotes:
      - 'The release value can be a Git hash, version string, or any unique identifier for your application.'
      - 'This release hash will appear in every LogRocket recording'
  - url: https://docs.logrocket.com/docs/upgrading-from-script-to-npm
    quotes:
      - 'We highly recommend that you use LogRocket NPM package instead.'
      - 'LogRocket.init(''org/app'');'
order: 1
---

## 1. Get the app ID

Sign up at [app.logrocket.com](https://app.logrocket.com).[^1] The app ID is in [[fact:logrocket#app_id_path]][^2] and has the form `org-slug/app-slug`.[^11]

## 2. Initialize

With npm,[^1] which LogRocket recommends over the script tag:[^11]

```bash
npm i --save logrocket
```

```js
// logrocketSetup.js: import this file first in your entry point
import LogRocket from 'logrocket';
LogRocket.init('org-slug/app-slug', {
  release: '1.4.2'
});
```

With a script tag in `<head>`:[^1]

```html
<script src="https://cdn.logr-in.com/LogRocket.min.js" crossorigin="anonymous"></script>
<script>window.LogRocket && window.LogRocket.init('org-slug/app-slug');</script>
```

The app ID and release are placeholders and we have not run these samples. `init` must run in the browser, never during server-side rendering.[^1] The second argument holds the options.[^2] Put [masking](doc:logrocket/setup/masking), [subdomain settings](doc:logrocket/setup/cross-domain) and the rest in this one call, because `init` must not be called twice.[^4] `release` can be a version or Git hash and shows which code a recording ran on.[^10]

## Order matters

LogRocket wraps `fetch`, `XMLHttpRequest` and the browser's stylesheet APIs. If another library takes its own copy of those first, requests or styles can go missing from the replay.[^3]

- Initialize before axios, Apollo, `xhr` and similar libraries.[^3]
- With npm, keep the `init` call in its own file and import that file first. `import` lines run before other code, so `import LogRocket...; LogRocket.init(); import './app'` does **not** run `init` first.[^3]
- On a multi-page site, every page must call `init`. A page without it can end the session.[^3]

## Google Tag Manager

Use a Custom HTML tag with both script lines from your project setup. LogRocket recommends the **Window Loaded** trigger and also accepts **Page View**.[^5] Prefer Page View if you care about early requests: LogRocket's own reference warns that data may be lost when `init` is called late.[^2]

## Content Security Policy

Allow `blob:` in `child-src` and `worker-src`, and LogRocket's hosts in `script-src` and `connect-src`.[^3] There are more than ten hosts, so copy the list from LogRocket's [troubleshooting page](https://docs.logrocket.com/docs/troubleshooting-sessions). Safari before 15.5 does not support `worker-src`, and including it there may stop LogRocket from running.[^3]

## Blocked by ad blockers or firewalls

You can route both the script (`cdn.logrocket.com`) and the data (`r.logrocket.com`) through your own domain. Set `window._lrAsyncScript` to your copy of `logger.min.js` before LogRocket loads, and pass `serverURL` (your data proxy's address, ending in `/i`) to `init`. With the script tag, also load `LogRocket.min.js` from your proxy. A CNAME is not enough, and a Cloudflare proxy does not work.[^6]

The setup LogRocket tests and supports is AWS CloudFront, with a Terraform file it provides. That page configures the SDK differently: it uses an `ingestServer` option instead of `serverURL`, and with npm sets it through `logrocket/setup`. So follow one page or the other and do not mix them. With a CSP, allow the proxy's domain as well.[^7]

## Check it

Open the app in a supported browser (Chrome 103+, Edge 141+, Firefox 115+, Safari 16.6+, iOS Safari 11+, Opera 123+),[^8] click around, and look for yourself in the session list. LogRocket's pages disagree about what happens in other browsers. One says the SDK's calls are replaced with stand-ins,[^8] another that it throws an error you can see in the console.[^3]

Mobile apps use separate SDKs for iOS, Android, React Native and Flutter.[^9]
