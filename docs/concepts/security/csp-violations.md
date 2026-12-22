---
title: "Content Security Policy"
group: "Headers"
order: 2
terms: ["Content Security Policy", "Content-Security-Policy"]
summary: "How a Content Security Policy blocks tags, how to find out what it blocked, and how to introduce one without losing data."
status: proven
checked: 2026-12-22
sources:
  - url: https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CSP
    quotes:
      - "to control which resources, in particular JavaScript resources, a document is allowed to load"
      - "Setting a CSP is not an alternative to sanitizing input."
      - "which sets a fallback policy for all resources whose directives are not explicitly listed"
      - "then inline JavaScript will not be allowed to execute unless extra measures are taken to enable it"
      - "then eval() and similar APIs will not be allowed to execute"
      - "To control script loading as a mitigation against XSS, recommended practice is to use nonce- or hash- based fetch directives."
      - "Allowlist CSPs are hard to get right and often policies inadvertently whitelist unsafe domains"
      - "In practice this means that the nonce must be different for every HTTP response, and must not be predictable."
      - "You should also prevent shared HTTP caches (such as CDNs or reverse proxies) from storing and reusing responses that contain a nonce."
      - "then that script will be allowed to load further scripts which do not themselves have nonces or hashes"
      - "This makes hash-based policies more suitable for static pages"
      - "If a directive contains nonce or hash expressions, then the unsafe-inline keyword is ignored by browsers."
      - "The policy is not enforced, but any violations are sent to the reporting endpoint specified in the policy."
      - "a report-only policy cannot be delivered in a <meta> element"
      - "This approach is deprecated, but you should declare both until report-to is supported in all browsers."
      - "the browser sends a report for each script it loads, containing the script's URL and a hash of its contents, even when the script doesn't violate the policy"
      - "For a cross-origin script loaded without CORS, a report is still generated, but hash is an empty string."
  - url: https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Content-Security-Policy/connect-src
    quotes:
      - "directive restricts the URLs which can be loaded using script interfaces"
      - "Navigator.sendBeacon()"
  - url: https://developers.google.com/tag-platform/security/guides/csp
    quotes:
      - "Tag Manager then propagates the nonce to any scripts that it adds to the page."
      - "they will evaluate to undefined in the presence of a CSP unless the 'unsafe-eval' directive is given"
      - "Certain tags load content from or make requests to other origins, so they require the use of additional CSP directives to function properly."
  - url: https://www.w3.org/TR/CSP3/
    quotes:
      - "can only further restrict the capabilities of the protected resource"
---

A Content Security Policy (CSP) is a response header that lists which scripts, images and connections a page may use.[^1] It limits the damage when somebody manages to inject code. It does not replace [escaping input](doc:concepts/security/xss-prevention).[^1] To a browser, your analytics tag and an attacker's script look the same: whatever the policy does not allow is blocked, and the visitor sees nothing.

## Which directive blocked the tag

A tag usually needs more than one permission. The most confusing failure is a tag that loads and then cannot send.

| Symptom | Directive to look at |
|---|---|
| The vendor's script never loads | `script-src` |
| The script loads, but its `fetch` or `sendBeacon` calls fail | `connect-src`[^2] |
| A pixel image is blocked | `img-src`[^1] |
| An inline snippet does not run | `script-src`: any policy with `script-src` or `default-src` stops inline code until you allow it[^1] |
| A GTM Custom JavaScript variable returns `undefined` | `script-src` without `'unsafe-eval'`[^3] |

`default-src` is the fallback for every type you do not list.[^1] A short policy with `default-src 'self'` therefore blocks third-party tags even though it never mentions scripts.

If two policies arrive, for example one from the CDN and one from the application, a second one can only restrict further.[^4] Adding a header will not loosen the first. Find the original and change it.

## Nonce, hash or a list of domains

MDN recommends a policy built on nonces or hashes, because lists of allowed domains tend to let in unsafe ones by accident.[^1]

```text
Content-Security-Policy: script-src 'nonce-RANDOM' 'strict-dynamic'; object-src 'none'; base-uri 'none'
```

- **Nonce.** A random value, new for every response, repeated on each script tag. It rules out static HTML, and shared caches should not store the page.[^1] If your pages are cached at a CDN, this is the real obstacle.
- **Hash.** A fingerprint of the script itself. It suits static pages,[^1] but it changes with every edit of the snippet.
- **`'strict-dynamic'`.** Lets a trusted script load others.[^1] Tags that a tag manager adds need either this or a nonce of their own. The price is that you now trust everything the container loads.

Once a directive contains a nonce or a hash, browsers ignore `'unsafe-inline'` in it.[^1] So do not mix the two and expect old inline snippets to run.

Google Tag Manager passes the nonce to the scripts it adds, but some tags contact other servers and need more directives.[^3] The values are in [CSP for GTM](doc:google-tag-manager/setup/content-security-policy).

## Introduce it without losing data

1. Send the policy as `Content-Security-Policy-Report-Only`. Nothing is blocked, and violations go to an address you choose.[^1] It has to be a real header, because this version does not work in a `<meta>` tag.[^1]
2. Declare both `report-to` and the older `report-uri`, since not all browsers support the new one.[^1]
3. Leave it running through a full cycle of your marketing: a campaign launch, a sale, a checkout, each consent choice. Tags that fire only on conversion are the ones a short test misses.
4. Sort the reports by blocked address, and decide for each vendor whether it belongs on the site.
5. Enforce it, and keep a stricter report-only policy next to it for the next round.

Agree on who changes the policy when marketing adds a vendor. If the tag manager can publish in minutes and the header takes a release, tags will fail between the two, and the gap in the reports looks like a drop in traffic.

## Use it to watch your scripts

With `'report-sha256'` in the script directive, the browser reports the address and hash of each external script, even if nothing is violated.[^1] That gives you an inventory of what your tags really load. For scripts from another origin that are loaded without CORS, the hash is empty and you only get the address.[^1]
