---
title: Subdomains and several domains
summary: Put one project's code on every subdomain to record them together; separate domains can share a project, but Microsoft recommends one project per domain and documents no way to join sessions across domains.
status: proven
checked: 2026-12-22
sources:
  - url: https://learn.microsoft.com/en-us/clarity/faq
    quotes:
      - "Add your project's script to each subdomain and page you want to be instrumented."
      - "Projects span multiple sites if you included the tracking code from your project on all of them."
      - "It's recommended to use one Clarity project per website domain."
      - "each domain must implement the Consent API separately"
      - "Clarity distinguishes each user through a unique identifier stored in their browser through a first-party cookie for your website."
  - url: https://unpkg.com/clarity-js@0.8.78/src/data/cookie.ts
    quotes:
      - "Attempt to get the root domain only once and fall back to writing cookie on the current domain."
      - "So we start attempting after second-last part, e.g. .domain.com (PASS) or .co.uk (FAIL)"
  - url: https://unpkg.com/clarity-js@0.8.78/src/core/config.ts
    quotes:
      - "includeSubdomains: true"
  - url: https://learn.microsoft.com/en-us/clarity/setup-and-installation/identify-api
    quotes:
      - "If a custom-id is set, you can view user journey across devices."
      - "Clarity hashes the input and matches it against the data to retrieve the right sessions"
  - url: https://learn.microsoft.com/en-us/clarity/setup-and-installation/troubleshooting-installation
    quotes:
      - "ensure that you installed the script on all the pages you wish to be monitored"
order: 7
---

One Microsoft Clarity project can cover all the subdomains of a site. Separate domains can share a project too, but Microsoft recommends one project for each.[^1]

## Subdomains

Add the same project's tag to every subdomain and page you want recorded.[^1] If a subdomain shows no data, the tag is probably missing from it.[^5]

You do not have to configure anything to keep a session together. Clarity's library writes its cookies on the root domain when the browser allows it, for example `.example.com`,[^2] and includes subdomains by default.[^3] A visitor going from `www.example.com` to `shop.example.com` should therefore stay one user in one session. Microsoft does not document this; it is what the published source does, and we have not tested it on a live project.

## Separate domains

A project can collect from several domains if they all carry its tag. Consent must be handled on each domain separately.[^1]

Clarity recognizes a visitor by a first-party cookie,[^1] which belongs to one domain. We found no cross-domain linking in Microsoft's documentation, so expect a visitor moving from `example.com` to `example.org` to become two users with two sessions. If both sites know who the visitor is and share a project, send the same ID with [identify](doc:microsoft-clarity/setup/user-id) on both. Filtering by that ID then finds both sessions.[^4]
