---
title: Subdomains and other domains
summary: One tracking code follows a visitor across subdomains of the same domain, sharing one session allowance; Hotjar cannot follow a visitor from one top-level domain to another.
status: reviewed
checked: 2026-12-16
sources:
  - https://help.hotjar.com/hc/en-us/articles/36820025401873
  - https://help.hotjar.com/hc/en-us/articles/36819973371409
  - https://help.hotjar.com/hc/en-us/articles/36819965976977
order: 8
---

## Subdomains

Install the same site's tracking code on `www.example.com` and `shop.example.com` and a visit that moves between them stays one session, because Hotjar writes its cookies to `.example.com`. The two subdomains then share that site's session allowance, which may push you into [sampling](doc:hotjar/reference/limits#sampling).

The alternative is a separate Hotjar site, with its own code and its own allowance, for each subdomain. Sessions then split at the boundary, and each site is billed as a separate subscription.

## Separate domains

There is no cross-domain setting. A visitor going from `example.com` to `example.co.uk`, or out to a hosted checkout or payment page, ends the recording there. Install the code on both domains and you get two unconnected sessions. If you [identify users](doc:hotjar/setup/user-attributes) with the same user ID on both, you can at least find both sessions for one person.
