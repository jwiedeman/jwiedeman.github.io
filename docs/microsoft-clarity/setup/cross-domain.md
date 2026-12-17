---
title: Subdomains and several domains
summary: Put one project's code on every subdomain to record them together; separate domains can share a project, but Microsoft recommends one project per domain and sessions do not join across domains.
status: reviewed
checked: 2026-12-16
sources:
  - https://learn.microsoft.com/en-us/clarity/faq
  - https://learn.microsoft.com/en-us/clarity/setup-and-installation/clarity-setup
  - https://learn.microsoft.com/en-us/clarity/setup-and-installation/clarity-cookies
  - https://learn.microsoft.com/en-us/clarity/setup-and-installation/identify-api
order: 7
---

## Subdomains

Add the same project's tag to every subdomain and every page you want recorded. If a subdomain shows no data, the tag is missing from it.

## Separate domains

A project can collect from several domains if they all carry its tag, and Microsoft's FAQ says so. It also recommends a separate project per domain, and consent must be handled on each domain separately.

Clarity's session cookie, `_clsk`, is first party, so it belongs to one domain. Microsoft documents no cross-domain linking, which means a visitor moving from `example.com` to `example.org` becomes two sessions. If both sites know who the visitor is, send the same ID with [identify](doc:microsoft-clarity/setup/user-id) on both so you can find both sessions.
