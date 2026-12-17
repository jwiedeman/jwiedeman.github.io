---
title: "Size and performance"
summary: "What GTM costs a page, measured, and how to make a container smaller and faster."
status: reviewed
checked: 2026-12-16
sources:
  - https://www.googletagmanager.com/gtm.js?id=GTM-W8MVQXG
  - https://support.google.com/tagmanager/answer/7679323
  - https://developer.chrome.com/docs/devtools/request-conditions
  - https://web.dev/articles/tag-best-practices
  - https://www.zionandzion.com/google-tag-manager-container-size-limit/
  - https://support.google.com/tagmanager/answer/2772488
  - https://support.google.com/tagmanager/answer/16659369
  - https://support.google.com/tagmanager/answer/4620708
  - https://support.google.com/tagmanager/answer/7679410
  - https://support.google.com/tagmanager/answer/13387731
  - https://www.analyticsmania.com/post/google-tag-manager-limits/
  - https://www.googletagmanager.com/gtm.js?id=GTM-5CVQBG
order: 4
---

GTM loads without blocking the page, but its code and everything it starts run on the same thread as your site. You pay twice: for the container, and for whatever the tags in it load.

## Measured

On December 16, 2026 we downloaded the `gtm.js` file of two public web containers belonging to other sites, with `curl` on a Windows PC, and repeated the download once. KB here means 1,000 bytes.

| Container | Uncompressed | Sent when asked for Brotli or gzip | Configuration at the start of the file |
|---|---|---|---|
| `GTM-5CVQBG` | 353 KB | 119 KB | 33 KB |
| `GTM-W8MVQXG` | 546 KB | 546 KB: the server did not compress it | 80 KB |

Browsers offer other compression too, so they may receive a different size. "Configuration" is everything before the library code starts, uncompressed. The rest is GTM's own library: 320 KB in the first file, or 111 KB when we compressed that part alone with gzip.

This covers only two containers. It is the container file only, without anything the tags load, and it says nothing about run time. Yours will differ, so measure it: open the Network tab, filter for `gtm.js` and read the Size column.

A Google tag inside the container loads another script of its own. [Destination tags](doc:google-tag-manager/setup/google-tag) avoid that download.

## The size limit

A container can hold about [[fact:google-tag-manager#container_size_limit]] of configuration. Google does not publish the number, only advises cleaning up when the size indicator on the **Versions** page passes [[fact:google-tag-manager#size_warning]]. The indicator appears only on large containers. Over the limit, GTM will not create a version, so you cannot publish even a small fix. The number and the error come from Analytics Mania and Zion & Zion.

## Find what is slow

1. Record the page in the browser's **Performance** panel and look for long tasks from `googletagmanager.com` and vendors.
2. Block `gtm.js` in the Network tab (right-click the request → **Block request**), reload, and compare. The difference is what the container and all its tags cost together.
3. Pause suspects in a workspace and compare again in preview. Compare preview with preview, so that its own effect is the same on both sides.

## Make it faster

1. **Delete tags** nobody uses. List every tag with its owner; remove those without one. Old versions keep a copy.
2. **Fire on fewer pages.** A checkout survey does not need All Pages.
3. **Fire later.** Chat and surveys can wait for Window Loaded or the first interaction. Delaying analytics means losing visitors who leave first.
4. **Move to destination tags.**
5. **Replace Custom HTML** with templates, and host static scripts as files. web.dev ranks pixels as lightest, then templates, then Custom HTML.
6. **Merge near-identical tags** with a Lookup Table, and long Lookup Tables with a RegEx Table.
7. **Limit listeners.** Element Visibility with Observe DOM changes, selectors that match many elements, and timers without a limit keep working while the page is open.
8. **Use one container** per page.
9. **[Server-side tagging](doc:google-tag-manager/setup/server-side)**, if it lets you remove browser scripts.

What vendors load after their tag starts does not count towards the container's size, and GTM shows no figure for it. Only step 2 above reveals it.
