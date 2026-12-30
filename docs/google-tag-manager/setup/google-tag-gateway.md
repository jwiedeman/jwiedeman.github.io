---
title: "Google tag gateway"
summary: "Load Google's scripts and send some measurement through your own domain without running a server container."
status: proven
checked: 2026-12-23
sources:
  - url: https://developers.google.com/tag-platform/tag-manager/gateway/setup-guide
    quotes:
      - "your website loads the Google tag from your first-party domain"
      - "some measurement requests will be sent to Google using your first-party domain"
      - "The setup in this documentation will help you better measure your website."
      - "A content delivery network (CDN) or load balancer that can forward requests to external endpoints."
  - url: https://developers.google.com/tag-platform/tag-manager/gateway/setup-guide?setup=manual
    quotes:
      - "Paths must not already be in use on your domain."
      - "Replace the scripts on each page of the website with one of the following"
      - "https://example.com/metrics/healthy"
      - "Each path must not be the root path /."
      - "Each path must not exceed 100 characters."
      - "you must assign a unique tag serving path to every container or tag"
      - "https://example.com/metrics/?validate_geo=healthy"
      - "Allow all cookies and query strings to be forwarded."
      - "Google tag gateway for advertisers does not support the <noscript> snippet."
      - "verify that the hits are routed to /metrics"
  - url: https://north-digital.eu/blog/google-tag-gateway-advertisers-guide
    quotes:
      - "It arrived in 2025 as first-party mode and became Google tag gateway for advertisers in the Tag Manager release notes for 8 May 2025."
      - "Amazon CloudFront on 3 June 2026"
      - "now takes a few clicks in Tag Assistant or the Cloudflare dashboard"
      - "open Admin and select Google tag gateway, confirm the measurement path, sign in to Cloudflare and pick the domains"
      - "Google detects the CDN zones and injects the routing rules"
      - "automated setup inserts the new script only when a page has no tag"
      - "If you use consent mode, Google instructs you to turn automated script setup off"
      - "Google tags only."
      - "Server-side gives you control over payloads, transformations, and data going to destinations that are not Google."
      - "Deleting the configuration detaches Cloudflare and disables the gateway for every active domain at once"
  - url: https://developers.cloudflare.com/google-tag-gateway/
    quotes:
      - "Google tag gateway for advertisers is free to use."
      - "Requests routed through the gateway do not count toward usage or billing for other Cloudflare products"
      - "it applies to all hostnames and subdomains within that zone"
      - "create a configuration rule with the Disable Google tag gateway setting"
  - url: https://developers.google.com/tag-platform/security/guides/csp
    quotes:
      - "Some tags still send requests to Google domains"
      - "Make sure your CDN or web server doesn't add your website's Content-Security-Policy header to responses from your measurement path."
order: 11
---

The Google tag gateway for advertisers passes Google's tag traffic through your website's own domain. The browser loads the script from a path such as `www.example.com/metrics`, and your CDN or load balancer forwards it to Google.[^1] Until May 2025 it was called first-party mode.[^3]

## Compared with server-side tagging

| | Gateway | [Server container](doc:google-tag-manager/setup/server-side) |
|---|---|---|
| You run | A forwarding rule | A server |
| Works for | Google's tags[^3] | Any vendor with a server tag |
| Can change or remove data | No | Yes[^3] |
| Hosting cost | Whatever your CDN charges. Cloudflare charges nothing[^4] | Servers every month |

Google says it helps you measure better.[^1] We have not tested that. It cannot help where a visitor refuses consent, and some requests still go directly to Google domains.[^5]

## Set it up

You need a CDN or load balancer in front of the site.[^1] According to North Digital, an agency whose guide is also our source for how guided setup behaves, it exists for Cloudflare, Akamai, Fastly, Google Cloud's load balancer and, since June 2026, Amazon CloudFront.[^3] Others can be configured by hand from [Google's guide](https://developers.google.com/tag-platform/tag-manager/gateway/setup-guide?setup=manual).

1. Choose a path that nothing on your site uses, at most 100 characters long. One GTM container needs one path, which covers all the tags in it. A second container, or a Google tag outside GTM, needs its own.[^2]
2. Follow the guided setup. In GTM it is under **Admin → Google tag gateway**; sign in to the CDN when asked. Google then adds the routing rules to your CDN.[^3] If that is not acceptable, configure it by hand.
3. Make sure every page loads the script from the new path. After a manual setup you replace the snippets yourself.[^2] The guided setup inserts a script only on pages that have no tag, and with consent mode Google tells you to switch that off. A page that keeps the old snippet bypasses the gateway.[^3]
4. Open `https://www.example.com/metrics/healthy`, with your own domain and path. It should say `ok`.[^2]
5. Open `https://www.example.com/metrics/?validate_geo=healthy`. If it does not say `ok`, the visitor's location is not being passed on to Google.[^2]
6. In Tag Assistant, look at **Summary → Output → Hits Sent** and check that hits go to your path.[^2]

### The health check passes but the page still uses the old route

The health URL tests the forwarding path. Check a real page next. A successful response from the path does not establish that the page uses it.[^2][^3]

| Observation | Next check |
|---|---|
| The health URL fails | Compare the configured path with the forwarding rule. |
| Health passes but the location check fails | Review how the forwarding rule passes location information.[^2] |
| Both checks pass, but one page still loads the old snippet | Compare that page's template with a working page. Check for a second container or a separate Google tag.[^2][^3] |
| The script uses the gateway but some requests still go to Google | Identify the request type before treating this as a failure. Some requests can still go directly to Google.[^5] |

If you need to change fields before forwarding an event, review [server transformations](doc:google-tag-manager/use/server-containers#transformations). A gateway alone cannot do that.[^3]

## Watch out

- On Cloudflare the setting applies to every subdomain of the site. To leave some out, add a configuration rule with **Disable Google tag gateway**.[^4]
- The `<noscript>` part of the GTM snippet does not work through the gateway. Leave it pointing to `www.googletagmanager.com`.[^2]
- Your [security policy](doc:google-tag-manager/setup/content-security-policy#your-own-tagging-server-or-gateway) needs `'self'` for scripts, images, connections and workers, and its header must not be added to the gateway path.[^5]
- Browsers send your site's cookies with requests to your own domain, and Google's manual setup tells you to forward all of them.[^2] Ask whoever handles privacy whether that is acceptable.
- Deleting the configuration in GTM turns the gateway off for all its domains at once.[^3] Check afterwards that the routing rule is gone from the CDN, and that no page still loads the script from the gateway path.
