---
title: "Cross-domain tracking"
group: "Identity and attribution"
order: 5
terms: ["cross-domain tracking"]
summary: "Carrying one visitor's ID between domains you own by adding it to the link, when you need it, and why it fails."
status: proven
checked: 2026-12-22
sources:
  - url: https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Cookies
    quotes:
      - "If specified, cookies are available on the specified server and its subdomains."
      - "a server can only set the Domain attribute to its own domain or a parent domain, not to a subdomain or some other domain"
  - url: https://www.rfc-editor.org/rfc/rfc6265
    quotes:
      - "This step is essential for preventing attacker.com from disrupting the integrity of example.com by setting a cookie"
      - "up-to-date public suffix list, such as the one maintained by"
  - url: https://publicsuffix.org/list/public_suffix_list.dat
    quotes:
      - "shopify.com> myshopify.com"
      - "webflow.io webflowtest.io"
      - "wixsite.com wixstudio.com"
      - "githubpreview.dev github.io"
  - url: https://developers.google.com/tag-platform/devguides/cross-domain
    quotes:
      - "Cross-domain measurement with Google tags will add a linker parameter to URLs that point to the destination domain."
      - "Linker parameters expire after two minutes, so the linker parameter is only added at the time of the click event."
      - "To measure form data that is sent between multiple domains, set the decorate_forms property to true."
      - "true, false (default)"
  - url: https://developers.google.com/analytics/devguides/collection/ga4/reference/config
    quotes:
      - "https://subdomain.example.com would also use example.com for the domain."
  - url: https://matomo.org/faq/how-to/faq_23654/
    quotes:
      - "will contain a new parameter &pk_vid="
      - "This is only done once, so if your webpage or webapp adds links dynamically to the page through JavaScript, they will not have this query parameter added to the URLs."
      - "cross domain linking won't work when cookies are disabled"
  - url: https://experienceleague.adobe.com/en/docs/id-service/using/id-service-api/methods/appendvisitorid
    quotes:
      - "appends the MID as a query parameter in the URL redirect from the original domain to the destination domain"
  - url: https://amplitude.com/docs/data/sources/instrument-track-unique-users
    quotes:
      - "The SDK reads ampDeviceId and ampSessionId from the URL automatically."
      - "pass both the device ID and session ID from Site 1 as URL parameters to Site 2"
      - "Passing only the device ID preserves anonymous identity but doesn't maintain session continuity."
  - url: https://www.simoahava.com/analytics/cookieless-tracking-cross-site-iframes/
    quotes:
      - "if the browser blocks third-party cookies, the <iframe> will not be able to write the cookie, and Google Analytics tracking will fail"
      - "send dataLayer events from iframe to the parent"
      - "This is the only viable solution for tracking cross-site iframe traffic with GA4."
  - url: https://developer.matomo.org/api-reference/tracking-javascript
    quotes:
      - "Whenever a user clicks on a link it will append a URL parameter pk_vid to the clicked URL"
      - "when the link is clicked and the page is loaded within a 180 seconds timeout window"
      - "the default is the document domain; if your website can be visited at both www.example.com and example.com"
---

A cookie set on `example.com` cannot be read on `example-shop.com`. An analytics tool therefore sees a visitor who moves between them as two people, and credits the second visit to your own first site. Cross-domain tracking adds the visitor's ID to the link, so that the second site can continue with it.

## When you need it

| Move | Needed? |
|---|---|
| `www.example.com` to `shop.example.com` | No, if the tool sets its cookie for `example.com`, which covers the subdomains.[^1] Google Analytics does by default;[^5] in Matomo you turn it on with `setCookieDomain`[^10] |
| `example.com` to `example-shop.com`, both yours | Yes |
| `one.myshopify.com` to `two.myshopify.com` | Yes. They look like subdomains, but the address belongs to a shared host |
| Your site to a payment page you cannot tag | It cannot work. [Exclude the payment domain](doc:concepts/tracking/attribution-issues#payment-pages-that-take-the-credit) instead |

The third case catches people testing on a builder's free address. To stop strangers from setting cookies for each other, browsers refuse one that covers a whole "public suffix", a domain under which other people hold names.[^2] The list of them includes `myshopify.com`, `webflow.io`, `wixsite.com` and `github.io`.[^3] The problem disappears once the site has its own domain.

## How each tool passes the ID

| Tool | In the address | Added |
|---|---|---|
| [Google tags](doc:google-analytics/setup/cross-domain) | `_gl` | At the moment of the click; expires after two minutes[^4] |
| [Matomo](doc:matomo/setup/cross-domain) | `pk_vid` | At the moment of the click; expires after 180 seconds[^10] |
| [Adobe](doc:adobe-analytics/setup/cross-domain) | The visitor ID, through `appendVisitorIDsTo` | By your own code, per address[^7] |
| Amplitude | `ampDeviceId` and `ampSessionId` | By your own code. Send both, or the visit splits in two[^8] |

Each needs the same tool, reporting to the same account or property, on both domains.

## Why it fails

- **JavaScript moves the visitor.** Google's tag and Matomo both act on clicked links,[^4][^10] so code that changes the address itself is missed. Matomo's help page still says that links added after the page loads are missed as well; its API reference says the parameter is added on the click.
- **The jump is a form.** In Google's linker code, `decorate_forms` is off by default and has to be switched on.[^4]
- **A redirect drops the parameter.** This is the same fault, with the same test, as [lost campaign parameters](doc:concepts/tracking/attribution-issues#parameters-lost-in-a-redirect).
- **There is no ID to send.** The ID lives in a cookie, so Matomo's linking, for one, does not work with cookies disabled.[^6] If the visitor refused them, that is correct behavior, not a fault.
- **Someone shares the link.** An ID in a copied address can merge two people. The short expiry in Google's and Matomo's versions limits this. If you write your own version, add a timestamp and check it.

## Embedded frames

A booking form from another domain inside an iframe is harder. The frame is a third party, so even with the ID in its address it cannot store a cookie in a browser that blocks [third-party cookies](doc:concepts/tracking/cookie-deprecation), and its tracking fails. The analyst Simo Ahava, who documented this for Google Analytics, wrote in 2021 that the only workable method for GA4 is that the frame sends its events to the parent page with `postMessage`, and the parent page does the tracking.[^9] You need to control the code in both.

## Test it

1. Open the first site in a clean browser profile and accept cookies.
2. Click through to the second site. Do not type the address.
3. Look for the parameter in the address on arrival.
4. Compare the tool's visitor ID on both sites. It must be the same.
5. Repeat in Safari, and through every route a customer takes: menu, button, form, checkout.

Passing an ID between two of your sites is still tracking, so the consent given on the first has to cover the second.
