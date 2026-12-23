---
title: "Security headers"
group: "Headers"
order: 1
summary: "Which HTTP response headers to send, which to drop, and what each one does to analytics and advertising tags."
status: proven
checked: 2026-12-22
sources:
  - url: https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CSP
    quotes:
      - "to control which resources, in particular JavaScript resources, a document is allowed to load"
  - url: https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Strict-Transport-Security
    quotes:
      - "informs browsers that the host should only be accessed using HTTPS"
  - url: https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Content-Security-Policy/frame-ancestors
    quotes:
      - "This resource may be embedded if the embedder matches any of the given source expressions."
  - url: https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/X-Content-Type-Options
    quotes:
      - "or of type script and the MIME type is not a JavaScript MIME type"
      - "Use HTTP Observatory to test the security configuration of websites"
  - url: https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Referrer-Policy
    quotes:
      - "Send the origin, path, and query string when performing a same-origin request. For cross-origin requests send the origin (only) when the protocol security level stays same"
      - "This is the default policy if no policy is specified"
      - "The Referer header will be omitted: sent requests do not include any referrer information."
      - "Don't send the Referer header for cross-origin requests."
      - "This policy will leak potentially-private information from HTTPS resource URLs to insecure origins."
      - "You can specify the referrerpolicy attribute on"
  - url: https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Permissions_Policy
    quotes:
      - "Permissions Policy allows you to control which origins can use which features, both on the top-level page and in embedded <iframe>s."
  - url: https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/X-Frame-Options
    quotes:
      - "is only enforced via HTTP headers"
  - url: https://cheatsheetseries.owasp.org/cheatsheets/HTTP_Headers_Cheat_Sheet.html
    quotes:
      - "Do not set this header or explicitly turn it off."
      - "in some cases, this header can create XSS vulnerabilities in otherwise safe websites"
      - "Do not use it. Mozilla recommends avoiding it, and removing it from existing code if possible."
      - "mainstream clients now require CT qualification"
      - "Set the header explicitly rather than relying on browser defaults."
  - url: https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Cross-Origin-Embedder-Policy
    quotes:
      - "A document can only load resources requested in no-cors mode from the same origin, or resources that have explicitly set the Cross-Origin-Resource-Policy header to a value that allows it to be embedded."
  - url: https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Cross-Origin-Opener-Policy
    quotes:
      - "any references between the new document and its opener are severed"
      - "For example, when using a cross-origin service for OAuth or payments."
---

Security headers are instructions that your server sends with a page and the browser enforces. Most sites need six. The first two in the table are the ones that break marketing tools, so test before you enforce them.

## Headers to send

| Header | What it does | Safe starting value | Effect on tags |
|---|---|---|---|
| [`Content-Security-Policy`](doc:concepts/security/csp-violations) | Controls which scripts and other resources a page may load[^1] | Report-only, then enforce | High: blocks every tag it does not allow |
| [`Strict-Transport-Security`](doc:concepts/security/hsts-configuration) | Makes the browser use HTTPS only for your host[^2] | `max-age=300`, raised in steps | Breaks tracking subdomains without a certificate |
| [`frame-ancestors`](doc:concepts/security/clickjacking), a CSP directive | Controls who may put your page in a frame[^3] | `'self'` | None on tags; can blank visual editors and previews |
| `X-Content-Type-Options` | Makes the browser refuse a script whose declared type is not JavaScript[^4] | `nosniff` | Only if a script arrives with the wrong type |
| `Referrer-Policy` | Sets how much of the address goes out with each request[^5] | `strict-origin-when-cross-origin` | See [below](#referrer-policy-and-attribution) |
| [`Permissions-Policy`](doc:concepts/security/permissions-policy) | Switches browser features off for the page and its frames[^6] | Turn off what you do not use | Small |

Set them where every response passes: the CDN, the web server or the site builder's settings. A `<meta>` tag is not a full substitute. `X-Frame-Options`, for example, does nothing there.[^7]

## Referrer-Policy and attribution

Browsers already apply `strict-origin-when-cross-origin` when you set nothing. Your own pages see the full previous address, and other sites see only your domain.[^5] The same default explains why your referral reports usually show the domain that sent a visitor and not the page: the other site's policy decides.

OWASP advises setting the header anyway instead of trusting the default.[^8] The stricter and looser values both cost something:

- `no-referrer` removes the referrer everywhere, even between your own pages.[^5] Analytics that reads the previous page from it loses that, and partners you link to see your traffic as direct.
- `same-origin` keeps it inside your site and hides you from everyone else.[^5] Affiliate and partner programs that check the referrer may stop crediting you.
- `unsafe-url` sends the path and query string to everyone.[^5] Any email address or order number in a URL goes along. See [personal data in analytics](doc:concepts/consent-and-privacy/pii-exposure).

If one partner needs more or less than the rest, use the `referrerpolicy` attribute on that link or script[^5] and leave the site-wide value alone.

The policy covers the `Referer` header only. A tag that runs on your page can read the full address and send it in its own data, whatever the header says.

## Headers to leave out

- **`X-XSS-Protection`.** OWASP says not to set it, or to set it to `0`, because the filter it controls can create holes in safe pages.[^8] Many old checklists still recommend `1; mode=block`.
- **`Expect-CT`.** OWASP says not to use it.[^8] [Certificate Transparency](doc:concepts/security/certificate-transparency) is now enforced without it.[^8]

## Isolation headers are a separate decision

`Cross-Origin-Embedder-Policy: require-corp` blocks ordinary scripts and images from other sites unless those sites send a header that permits it.[^9] A pixel whose vendor does not send that header stops loading. Use it only if you need a feature that requires isolation.

`Cross-Origin-Opener-Policy: same-origin` cuts the link between your page and windows from other sites.[^10] That can break sign-in and payment popups that report back to the page, and with them the conversion that the popup would have triggered. The value `same-origin-allow-popups` exists for those cases.[^10]

## Check the result

MDN's HTTP Observatory tests a site's headers.[^4] A scanner's grade does not know which tags you rely on. After each change, load a landing page, a form and the checkout, and look at the browser console and your analytics debugger before you raise the grade further.
