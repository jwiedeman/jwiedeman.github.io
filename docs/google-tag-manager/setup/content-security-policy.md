---
title: "Content Security Policy"
summary: "What to allow in a Content-Security-Policy header so GTM, preview mode and Google's tags work."
status: reviewed
checked: 2026-12-16
sources:
  - https://developers.google.com/tag-platform/security/guides/csp
  - https://support.google.com/tagmanager/answer/14681508
order: 9
---

A Content Security Policy (CSP) tells the browser which scripts and servers a page may use. GTM exists to add scripts later, so a strict policy blocks it until you allow it. [CSP violations](doc:concepts/security/csp-violations) explains the header itself.

## Allow the container

Use a nonce: a random value your server generates for every response, repeated on both script elements.

```html
<script async src="https://www.googletagmanager.com/gtm.js?id=GTM-XXXXXXX" nonce="RANDOM"></script>
<script nonce="RANDOM">
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
</script>
```

```text
Content-Security-Policy: script-src 'nonce-RANDOM' 'strict-dynamic'
```

GTM passes the nonce to scripts it adds. A nonce that is the same on every response protects nothing, which matters on cached or static pages; there, allow `https://www.googletagmanager.com` and the hash of the inline script instead.

The weaker alternative is `script-src-elem https://www.googletagmanager.com 'unsafe-inline'`. It allows any inline script, which removes most of the protection.

For the older snippet, the inline code must also copy the nonce to the script it creates. Add this just before `f.parentNode.insertBefore(j,f)`:

```javascript
var n=d.querySelector('[nonce]');
n&&j.setAttribute('nonce',n.nonce||n.getAttribute('nonce'));
```

## Custom JavaScript variables

These need `'unsafe-eval'` in `script-src`. Without it they return `undefined`. Replace them with [custom templates](doc:google-tag-manager/use/templates), which do not need it.

## Preview mode

| Directive | Add |
|---|---|
| `script-src-elem` | `https://www.googletagmanager.com https://tagmanager.google.com` |
| `style-src` | `https://www.googletagmanager.com https://tagmanager.google.com https://fonts.googleapis.com` |
| `img-src` | `https://www.googletagmanager.com https://ssl.gstatic.com https://www.gstatic.com` |
| `font-src` | `https://fonts.gstatic.com data:` |

## Google Analytics

| Directive | Without ads features | Also needed with ads features |
|---|---|---|
| `script-src-elem` | `https://www.googletagmanager.com` | |
| `img-src` | `https://www.googletagmanager.com https://*.google-analytics.com` | `https://*.google.com https://*.google.<TLD> https://*.g.doubleclick.net` |
| `connect-src` | `https://www.googletagmanager.com https://*.google-analytics.com https://*.google.com` | `https://*.google.<TLD> https://*.g.doubleclick.net https://pagead2.googlesyndication.com` |
| `frame-src` | | `https://www.googletagmanager.com` |

CSP has no wildcard for the end of a hostname, so each country domain (`google.de`, `google.fr`) is listed on its own. Google Ads, Floodlight and Merchant Center need further hosts; [Google's list](https://developers.google.com/tag-platform/security/guides/csp) is kept current.

## Your own tagging server

Add its address to `img-src`, `connect-src` and `frame-src`, and to `script-src-elem` if it serves the scripts. On the same origin use `'self'`, include `worker-src 'self'`, and make sure your site's CSP header is not added to responses from the tagging path.

## Find what is blocked

Open the site in Tag Assistant. Blocked resources appear under **Page issues → View issue**. Every new third-party tag may need its vendor's hosts, so make a CSP check part of publishing. Roll out changes with `Content-Security-Policy-Report-Only` first.
