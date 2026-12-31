---
title: Several domains
summary: Use one website ID on every domain to count a visitor once across them. Separate website IDs always mean separate visitors, and there is no linking parameter to add.
status: proven
checked: 2026-12-22
sources:
  - url: https://github.com/umami-software/umami/blob/v3.5.1/src/lib/collection-session.ts
    quotes:
      - "const sessionId = uuid(sourceId, ip, userAgent, sessionSalt, distinctId ?? '');"
  - url: https://github.com/umami-software/umami/blob/v3.5.1/src/app/api/send/route.ts
    quotes:
      - "const sourceId = websiteId || pixelId || linkId;"
      - 'eventDomain = hostname.replace(/^www\./,'
      - "if (referrerDomain === eventDomain) { referrerDomain = undefined; }"
  - url: https://umami.is/docs/tracker-configuration
    quotes:
      - "Each value matches against window.location.hostname, so you should double-check if your website uses www or not."
  - url: https://umami.is/docs/add-a-website
    quotes:
      - "It is used to filter out your own website from the list of referrers in your metrics."
  - url: https://umami.is/docs/using-boards
    quotes:
      - "Mix components from multiple websites, pixels, and links."
  - url: https://umami.is/docs/cloud/changelog
    quotes:
      - "Added a Host path view under Pages that counts pageviews by hostname and path, for websites that track several hostnames."
  - url: https://github.com/umami-software/umami/blob/v3.5.1/src/app/api/websites/%5BwebsiteId%5D/sessions/%5BsessionId%5D/route.ts
    quotes:
      - "const links = await getLinkedSessionIds(websiteId, distinctId);"
order: 5
---

To track several domains as one in Umami, use the same website ID on all of them. The session ID is a hash of the website ID, IP address, user agent and salt.[^1] The domain is not in it. So two domains share visitors when they share a website ID, and never otherwise.

| You want | Do this |
|---|---|
| One journey across `example.com` and `checkout.example.net` | Put the same `data-website-id` on both |
| A separate dashboard for each domain | Add each as its own website. Someone who visits both counts once on each |
| Staging and localhost kept out | Add `data-domains="example.com,www.example.com"` to the script tag. It compares whole hostnames, so list `www` separately[^3] |
| Several sites on one screen | Build a **mixed** board from several websites.[^5] It shows them side by side and does not merge their visitors |

There is no link decoration to set up and nothing to lose on the way. The weak point is the network: if the visitor's IP address changes between the two domains, they become a second visitor.

A [Distinct ID](doc:umami/setup/consent#distinct-ids) does not join two website IDs either: Umami looks up the linked sessions within one website only.[^7]

## What one website ID mixes up

**Pages.** `/` on one domain and `/` on the other are the same row in a list of paths. Filter by hostname to separate them. Cloud has had a **Host path** view, which lists hostname and path together, since December 18, 2026.[^6]

**Referrers.** Umami drops a referrer only when its domain equals the domain of the page, ignoring `www.`.[^2] Someone who goes from `example.com` to `checkout.example.net` therefore arrives with `example.com` as referrer. The website's **Domain** field hides one domain from the referrer list;[^4] enter the one that sends the most traffic to the other.
