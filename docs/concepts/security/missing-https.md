---
title: "Moving to HTTPS"
group: "HTTPS"
order: 1
summary: "What a site loses on HTTP now that Chrome asks before opening it, and how to move without breaking attribution."
status: proven
checked: 2026-12-22
sources:
  - url: https://developer.chrome.com/release-notes/154
    quotes:
      - "Chrome prompts users by default when they connect to a site over an insecure (http) connection."
      - "Stable release date: September 22nd, 2026"
  - url: https://letsencrypt.org/
    quotes:
      - "provides free TLS certificates"
  - url: https://chromium.googlesource.com/chromium/src/+show/main/docs/security/ask-before-http/ask-before-http-adoption-guide.md
    quotes:
      - "Chrome remembers a user's decision for 15 days"
      - "If in the process of navigating to an HTTPS site there were any redirect steps that do _not_ support HTTPS, Chrome will show an Ask-before-HTTP warning."
      - "If your site uses additional redirects (such as for tracking inbound links), all steps in the redirect chain must be configured to support connections over HTTPS."
      - "Non-unique hostnames, local IP addresses, and single-label hostnames will also not show warnings."
      - "your users will see warnings when navigating to `example.com`"
      - "We recommend you proactively enable “Always Use Secure Connections” for public sites at chrome://settings/security."
  - url: https://blog.google/security/https-by-defau/
    quotes:
      - "last year we introduced a variant of “Always Use Secure Connections” for public sites only"
      - "This is the variant we intend to enable for all users next year."
  - url: https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Referrer-Policy
    quotes:
      - "Don't send the Referer header to less secure destinations (HTTPS→HTTP)."
      - "This is the default policy if no policy is specified"
  - url: https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Set-Cookie
    quotes:
      - "The Secure attribute must also be set when using this value."
      - "Insecure sites (http:) cannot set cookies with the Secure attribute."
      - "requests originating from a different site, including the scheme, from the site that set the cookie"
  - url: https://developer.mozilla.org/en-US/docs/Web/Security/Defenses/Secure_Contexts/features_restricted_to_secure_contexts
    quotes:
      - "Payment Request API"
      - "Service Workers"
      - "Geolocation API"
  - url: https://services.google.com/fh/files/misc/paralleltrackingworkshop.pdf
    quotes:
      - "Google Ads requires all redirect URLs to use SSL/HTTPS"
  - url: https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Strict-Transport-Security
    quotes:
      - "it should respond with a permanent redirect (such as status code 301) having an https URL in the Location header"
---

Since version 154, released on 22 September 2026, Chrome asks people for permission before it opens a public site over HTTP.[^1][^4] A site without HTTPS now greets new visitors with a warning page. Certificates are free from Let's Encrypt[^2], so cost is no longer a reason to wait.

Chrome remembers a visitor's choice for 15 days,[^3] so your own team, who visit often, may stop seeing the warning that new customers get. Local addresses such as `192.168.0.1` show no warning.[^3]

## What HTTP costs your data

- **Referrers.** By default, browsers send no referrer from an HTTPS page to an HTTP one.[^5] Visitors from other sites arrive without a source, and analytics files them under direct.
- **Cookies.** An HTTP page cannot set a cookie with the `Secure` attribute,[^6] and `SameSite=None` requires that attribute.[^6]
- **Browser features.** Payment requests, geolocation, service workers and others work only on secure pages.[^7]

## One HTTP step in a redirect is enough

This is the part that a site already on HTTPS can still get wrong. If any step on the way to an HTTPS page lacks HTTPS, Chrome shows the warning. Chromium's guide names redirects for tracking inbound links as an example.[^3]

Check every address you have put in front of customers:

- The bare domain, if only `www` has a certificate[^3]
- Short links, vanity domains and QR codes in print
- Email click-tracking domains, which are often a subdomain pointing to the vendor
- Click trackers in ad URLs. Google Ads requires HTTPS for all of them with parallel tracking[^8]
- Domains from an old brand that still forward

To see what visitors see, turn on **Always Use Secure Connections** at `chrome://settings/security`[^3] and open each link. The network panel shows each step.

## Move without losing attribution

1. Install the certificate for every hostname, including `www`. [TLS certificates](doc:concepts/infrastructure/ssl-certificates) covers renewal.
2. Load the site over HTTPS and fix [mixed content](doc:concepts/security/mixed-content).
3. Redirect each HTTP address to the same page on HTTPS with a permanent redirect (301).[^9] Go there in one step, and keep the query string. A redirect that drops it also drops `utm_` tags and click IDs such as `gclid`.
4. Update what points at you: canonical tags, sitemap, ad URLs, email templates, the site address in your analytics and consent tools, and any allow list of domains or payment return addresses.
5. Watch direct traffic, conversions and payment returns for two weeks. A sudden change on the day of the move usually means a lost query string or a tool that only knows the old address.
6. Then add [HSTS](doc:concepts/security/hsts-configuration), so that browsers stop trying HTTP.

Do not run both versions side by side. Browsers treat the HTTP and HTTPS versions of a domain as different sites when they decide whether to send a cookie,[^6] so logins and carts can get lost between them.
