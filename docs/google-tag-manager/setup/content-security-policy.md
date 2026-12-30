---
title: "Content Security Policy"
summary: "What to allow in a Content-Security-Policy header so GTM, preview mode and Google's tags work."
status: proven
checked: 2026-12-23
sources:
  - url: https://developers.google.com/tag-platform/security/guides/csp
    quotes:
      - "The recommended method is to use a nonce, which should be an unguessable, random value that the server generates individually for each response."
      - "Tag Manager then propagates the nonce to any scripts that it adds to the page."
      - "var n=d.querySelector('nonce');"
      - "allowing https://www.googletagmanager.com and supplying the hash of the inline script in the CSP"
      - "The use of 'unsafe-inline' is discouraged."
      - "they will evaluate to undefined in the presence of a CSP unless the 'unsafe-eval' directive is given"
      - "Custom Templates are the recommended alternative to Custom JavaScript variables."
      - "In order to use Google Tag Manager's Preview Mode, the CSP must allow the following"
      - "To use Google Analytics without any Ads features, the CSP must allow the following"
      - "CSP syntax does not allow the use of wildcards on the right side of the hostname"
      - "Make sure your CDN or web server doesn't add your website's Content-Security-Policy header to responses from your measurement path."
      - "Only if you load the Google tag from your tagging server"
      - "a CSP issue is displayed in the Page issues section of Tag Assistant"
  - url: https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Content-Security-Policy-Report-Only
    quotes:
      - "response header helps to monitor Content Security Policy (CSP) violations and their effects without enforcing the security policies"
order: 9
---

A Content Security Policy (CSP) tells the browser which scripts and servers a page may use. GTM exists to add scripts later, so a strict policy blocks it until you allow it. [CSP violations](doc:concepts/security/csp-violations) explains the header itself.

## Allow the container

Use a nonce: a random value your server generates for every response, repeated on both script elements.[^1]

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

GTM passes the nonce to scripts it adds.[^1] A nonce that is the same on every response protects nothing, which matters on cached or static pages; there, allow `https://www.googletagmanager.com` and the hash of the inline script instead.[^1]

The weaker alternative is `script-src-elem https://www.googletagmanager.com 'unsafe-inline'`, which Google discourages.[^1] It allows any inline script, which removes most of the protection. With it, also allow `https://www.googletagmanager.com` in `img-src`, and that host plus `https://www.google.com` in `connect-src`.[^1]

## The older snippet

If your snippet is the older one that builds the script element in code, that code must also copy the nonce. Add this just before `f.parentNode.insertBefore(j,f)`:

```javascript
var n=d.querySelector('[nonce]');
n&&j.setAttribute('nonce',n.nonce||n.getAttribute('nonce'));
```

Keep the square brackets. On December 23, 2026 the sample in Google's guide read `querySelector('nonce')`,[^1] which looks for an element called `<nonce>`, finds none, and leaves the script without its nonce.

## Custom JavaScript variables

These need `'unsafe-eval'` in `script-src`. Without it they return `undefined`. Replace them with [custom templates](doc:google-tag-manager/use/templates), which do not need it.[^1]

## Preview mode

Preview needs these on top of the container:[^1]

| Directive | Add |
|---|---|
| `script-src-elem` | `https://www.googletagmanager.com https://tagmanager.google.com` |
| `style-src` | `https://www.googletagmanager.com https://tagmanager.google.com https://fonts.googleapis.com` |
| `img-src` | `https://www.googletagmanager.com https://ssl.gstatic.com https://www.gstatic.com` |
| `font-src` | `https://fonts.gstatic.com data:` |

## Google Analytics

The second column is the minimum. Google recommends adding the third from the start, so that linking Google Ads later does not break anything:[^1]

| Directive | Without ads features | Also needed with ads features |
|---|---|---|
| `script-src-elem` | `https://www.googletagmanager.com` | |
| `img-src` | `https://www.googletagmanager.com https://*.google-analytics.com` | `https://*.google.com https://*.google.<TLD> https://*.g.doubleclick.net` |
| `connect-src` | `https://www.googletagmanager.com https://*.google-analytics.com https://*.google.com` | `https://*.google.<TLD> https://*.g.doubleclick.net https://pagead2.googlesyndication.com` |
| `frame-src` | | `https://www.googletagmanager.com` |

CSP has no wildcard for the end of a hostname, so each country domain (`google.de`, `google.fr`) is listed on its own.[^1] Google Ads, Floodlight and Merchant Center need further hosts, which are in [Google's list](https://developers.google.com/tag-platform/security/guides/csp).[^1]

## Your own tagging server or gateway

These come in addition to the lists above, because some requests still go to Google:[^1]

| Setup | Allow |
|---|---|
| [Tagging server](doc:google-tag-manager/setup/server-side) on a subdomain | Its address in `img-src`, `connect-src` and `frame-src`, and in `script-src-elem` if it serves the scripts |
| Tagging server on a path of your site | `'self'` in the same directives, and in `worker-src` |
| [Google tag gateway](doc:google-tag-manager/setup/google-tag-gateway) | `'self'` in `script-src-elem`, `img-src`, `connect-src` and `worker-src` |

On a path of your own site, make sure your CSP header is not added to responses from that path. Otherwise the browser can block Google's service worker.[^1]

## Find what is blocked

Open the site in Tag Assistant. Blocked resources appear under **Page issues → View issue**.[^1] Record the page, blocked address, directive and whether the problem occurs in Preview, on the live page or both.

| Symptom | Start with |
|---|---|
| The container never loads | [Container script requirements](#allow-the-container) |
| The live page works but the debugger does not connect | [Preview requirements](#preview-mode) |
| The container loads but a GA4 hit fails | [Google Analytics destinations](#google-analytics) |
| Only the new first-party route fails | [Tagging server and gateway paths](#your-own-tagging-server-or-gateway) |

Every new third-party tag may need its vendor's hosts, so make a CSP check part of publishing. Test a proposed policy in a `Content-Security-Policy-Report-Only` header. This reports violations without enforcing the proposed policy.[^2] Repeat the action that originally failed and check the report for that resource before changing the enforced policy.
