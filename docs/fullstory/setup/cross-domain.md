---
title: Subdomains and other domains
summary: The same snippet joins subdomains into one session automatically; separate domains stay separate sessions, but identified users can be strung together into one clip if identify runs before capture starts.
status: reviewed
checked: 2026-12-16
sources:
  - https://help.fullstory.com/hc/en-us/articles/360020622894
  - https://github.com/fullstorydev/fullstory-browser-sdk
  - https://help.fullstory.com/hc/en-us/articles/360020829513
order: 7
---

## Subdomains

Put the same account's snippet on `example.com` and `shop.example.com` and one visit becomes one session. Fullstory groups by the registrable domain, so on shared hosts such as `github.io` each customer's subdomain is treated as its own site. To keep a subdomain separate, set `cookieDomain` to it.

## Separate domains

`example.com` and `example.org` always produce separate sessions. You can view them as one **clip** if:

1. Both sites carry the snippet from the same Fullstory account. Sessions cannot be joined across accounts.
2. Capture is delayed on both (see [consent](doc:fullstory/setup/consent#wait-for-consent) for how).
3. Both call `FS('setIdentity')` with the same uid, then `FS('start')`.
4. You search for events that happen on both domains; Fullstory shows the matching sessions back to back with a break in the timeline.

If identify runs after capture has started, the stitching may not work. Anonymous visitors cannot be joined across domains without extra configuration from Fullstory support.

## Iframes

Content in a cross-domain iframe is captured only if the snippet runs in both the parent page and the iframe and the iframe sets `recordCrossDomainIFrames: true` (`window['_fs_run_in_iframe']` without npm). Fullstory warns that this needs a matching `frame-ancestors` CSP to stay safe.
