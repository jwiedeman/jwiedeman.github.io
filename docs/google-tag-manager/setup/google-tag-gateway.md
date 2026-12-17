---
title: "Google tag gateway"
summary: "Load Google's scripts and send some measurement through your own domain without running a server container."
status: reviewed
checked: 2026-12-16
sources:
  - https://developers.google.com/tag-platform/tag-manager/gateway/setup-guide
  - https://developers.google.com/tag-platform/tag-manager/server-side/dependency-serving
  - https://support.google.com/tagmanager/answer/4620708
  - https://developers.google.com/tag-platform/security/guides/csp
  - https://support.google.com/tagmanager/answer/14681508
  - https://support.google.com/tagmanager/answer/16061641
order: 11
---

The Google tag gateway for advertisers passes Google's tag traffic through your website's own domain. The browser loads the script from a path such as `www.example.com/metrics`, and your CDN or load balancer forwards it to Google. Until May 2025 it was called first-party mode.

## Compared with server-side tagging

| | Gateway | [Server container](doc:google-tag-manager/setup/server-side) |
|---|---|---|
| You run | A forwarding rule | A server |
| Works for | Google's tags | Any vendor with a server tag |
| Can change or remove data | No | Yes |
| Hosting cost | Whatever your CDN charges | Servers every month |

Google says it improves measurement and recorded conversions. We have not tested that. It cannot help where a visitor refuses consent, and some requests still go directly to Google domains.

## Set it up

You need a CDN or load balancer in front of the site. Guided setup exists for Cloudflare, Akamai, Fastly, Google Cloud's load balancer and Amazon CloudFront. Others can be configured by hand from [Google's guide](https://developers.google.com/tag-platform/tag-manager/gateway/setup-guide).

1. Choose a path that nothing on your site uses.
2. Follow the guided setup in GTM or Tag Assistant, and sign in to the CDN when asked. This allows Google to add routing rules to your CDN account. If that is not acceptable, configure it by hand.
3. Open the site with developer tools and check that the script loads from your domain.
4. Check that location reports in Google Analytics still look right. The forwarding must pass on the visitor's location, or they go wrong. Tag Diagnostics warns about this.

## Watch out

- Your [security policy](doc:google-tag-manager/setup/content-security-policy) needs `'self'` for scripts, images, connections and workers, and its header must not be added to the gateway path.
- Cookies on your domain may be sent along with requests to the path. Ask whoever handles privacy whether that is acceptable.
- To undo it, remove the setup in GTM and then check that the routing rule is gone from the CDN.
