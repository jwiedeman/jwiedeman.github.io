---
title: "Google tag and destination tags"
summary: "Connect a container to Google Analytics, Google Ads, Floodlight or Merchant Center, and what replaced the GA4 Configuration tag."
status: reviewed
checked: 2026-12-16
sources:
  - https://support.google.com/tagmanager/answer/9442095
  - https://support.google.com/tagmanager/answer/17326492
  - https://support.google.com/tagmanager/answer/16659369
  - https://support.google.com/tagmanager/answer/12324388
  - https://support.google.com/tagmanager/answer/13438166
  - https://support.google.com/tagmanager/answer/13438771
  - https://support.google.com/tagmanager/answer/4620708
  - https://support.google.com/tagmanager/answer/7549390
  - https://support.google.com/tagmanager/answer/18411054
  - https://support.google.com/tagmanager/answer/17079602
  - https://support.google.com/tagmanager/answer/17070049
  - https://developers.google.com/tag-platform/gtagjs/install
  - https://developers.google.com/tag-platform/gtagjs/reference
order: 4
---

A container needs one base tag per Google account it sends data to. That tag sets cookies, sends the first page view and turns on automatic events.

| Name | What it is | Use it |
|---|---|---|
| **Destination tag** (Google Analytics, Google Ads, Floodlight, Merchant Center) | Sends data straight from GTM. Added October 2026 | New containers. Google recommends it |
| **Google tag** (tag type) | Loads a second script, `gtag.js`, with its own settings and permissions | Containers that already have it. Still supported |
| **GA4 Configuration** | The old name. All of them became Google tags on September 5, 2023 | No longer exists |

## What the 2026 merge means

Google is turning every Google tag into a Tag Manager container, so "the Google tag" and "a container" are now the same kind of thing. What you need to do depends on the site:

| Your site has | What changes | Do |
|---|---|---|
| A `GTM-` container | Nothing by itself. GTM offers to [optimize it](#move-an-existing-container) | Optional |
| Only a Google tag (`G-`, `AW-`, `DC-`, `GT-`) | It gains GTM's interface, versions and preview, limited to Google's tags. The page behaves as before | Nothing. Put the `GTM-` ID on the page if you want other tags |
| Both, for the same property | Still counts twice | Connect the property inside the container and remove the other snippet |
| `gtm.js` plus `gtag('config')` lines | Unsupported. The lines no longer control the container | Move their settings into GTM. Upgrades for these sites come in January 2027 |

Settings used to be written in the page with `gtag('config')`. That command is deprecated. They now belong in GTM's interface, or in `gtag('set', ...)` for values only the page knows.

Access changes too: for a converted tag, container permissions decide who can see its data in Tag Assistant.

## Connect Google Analytics

1. **Tags → New → Tag Configuration → Google Analytics → Google Analytics**.
2. Enter the Tag ID, the `G-XXXXXXX` from your GA4 web data stream.
3. Under **Triggering**, choose **Initialization - All Pages**. With a Page View trigger, events fired early in the page can overtake it.
4. Save, [preview](doc:google-tag-manager/use/preview), and publish.

You now have page views plus the automatic events switched on in the settings. Add others with [GA4 Event tags](doc:google-tag-manager/setup/track-events).

## Connect Google Ads, Floodlight or Merchant Center

Choose that product under **Tag Configuration** and enter its ID: conversion ID, advertiser ID, or conversion source ID (`MC-`). The default trigger is Initialization - All Pages.

If an event tag has no matching base tag in the container, GTM creates one for you. Add it yourself so that you can see and control it. With a base tag on every page you do not also need a Conversion Linker tag.

## Settings

The **Settings** page in the left menu holds the options for all destination tags at once: automatic events, cross-domain list, internal traffic, unwanted referrals, session timeout, cookies, and consent. One destination can override them in its own tag.

These settings do not apply to a Google tag in the same container. A Google tag keeps its own. If a changed setting has no effect, check which of the two you edited.

## Reuse parameters

| Variable type | Holds | Attach to |
|---|---|---|
| Google Tag: Configuration Settings | How the tag behaves: `send_page_view`, `cookie_domain`, `server_container_url`, `user_id` | Base tag |
| Google Tag: Event Settings | Values sent with events: `currency`, `content_group`, user properties | Base tag (every event) or single GA4 Event tags |

## Move an existing container

GTM shows an "Optimize your Tag Manager container" banner on the Overview page. It converts Google tags into destination tags inside a workspace. Nothing changes until you publish, and you can [roll back](doc:google-tag-manager/use/publish).

1. Open the banner. If your Google tags have different settings, choose which to keep.
2. Use **Preview changes**, then **Add to workspace**.
3. Check the access it grants. The wizard links the container to each Google account and by default gives that product's users Read access to the container. The link is not part of the version, so a rollback does not remove it. Edit it under [[fact:google-tag-manager#external_links_path]].
4. Preview. Confirm one page view per page and the expected consent state.
5. Publish, and compare volumes for a few days.

The move is optional. The gain is one less script. The risk is that tags with different settings end up sharing one set.

## Containers that used to be a Google tag

A `G-`, `AW-`, `DC-` or `GT-` tag that became a container has an extra checkbox on its Initialization trigger, **Support gtag('config') initialization events**. While it is on and the page uses `/gtag/js`, tags wait for the `gtag('config')` line on the page. Delete that line without clearing the box and the tags stop firing. Clear the box and parameters in the line are ignored, so copy them into GTM first.
