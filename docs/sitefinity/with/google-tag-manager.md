---
title: Google Tag Manager on Sitefinity
summary: New installations already trust Tag Manager, upgraded ones do not, and neither trusts the tools your container loads.
status: reviewed
checked: 2026-12-16
sources:
  - https://www.progress.com/documentation/sitefinity-cms/script-manager
  - https://www.progress.com/documentation/sitefinity-cms/predefined-security-policies-and-http-response-headers
---

Add the container at **[[fact:sitefinity#script_manager_path]]**. The two fields match the two halves of Google's snippet: the script goes in the head field, and the `<noscript>` part in the body field, which prints at the start of the body as Google asks.

## Why the container loads but tags fail

Sitefinity's Content-Security-Policy still applies to whatever the container loads.

| Situation | Result |
|---|---|
| New installation | Tag Manager itself is trusted automatically |
| Site upgraded from an older version | Tag Manager is blocked until you add its domains |
| Any site, tag from another company | Blocked until you add that company's domains |

So a marketer can publish a tag in Tag Manager and see it marked as fired, while the browser blocks it. Every new vendor needs an administrator to add its domains at **[[fact:sitefinity#trusted_sources_path]]**. Agree who does this before you hand over the container.

Custom HTML tags are inline scripts. If they fail while normal tags work, the policy's inline script rule is the place to look.

## Several sites

One entry can serve all sites, or only those you select. Use a separate entry for each container. An entry set to **All** plus another for a selected site loads two containers on that site.

## Pages left out

A page with **Enable script manager** cleared has no container at all. Check this setting first when one page is missing from reports.
