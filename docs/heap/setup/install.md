---
title: "Install and set up"
summary: Copy the environment ID, paste the heap.js 5 snippet before the closing head tag, allow Heap's hosts in your Content Security Policy, and check the version in the console.
status: proven
checked: 2026-12-22
sources:
  - url: https://developers.heap.io/docs/web
    quotes:
      - "Make sure to remove any existing install scripts for Heap on your site before installing the new version"
      - "paste the following code snippet before your website's closing </head> tag"
      - "If you send data to the wrong environment, it will pollute the data in that environment."
      - "Heap's default settings cover most use cases, and implementing these settings can cause unintended behavior"
      - "script-src https://cdn.us.heap-api.com https://heapanalytics.com 'unsafe-inline' 'unsafe-eval'"
      - "connect-src https://c.us.heap-api.com https://heapanalytics.com"
      - "unsafe-eval- required for Visual Labeler rendering"
      - "The configuration is loaded from https://cdn.us.heap-api.com and the SDK from https://cdn.eu.heap-api.com."
      - "Look at the project picker in the Heap app, it will be listed in brackets (ex: us-east-1)."
      - "If the console outputs 5.x.x, you're using the latest version of Heap."
      - "heap?.getConfig?.().sdk?.version || heap.version.heapJsVersion"
      - "it will read any data within the cookies and copy them over to a new set of cookies or localStorage"
      - "Access to localStorage is restricted by subdomain; persisting metadata and properties is not possible across subdomains if utilizing localStorage."
      - "This can reduce the size of large cookies by upwards of 50%."
      - "will prevent automatic capturing of pageviews triggered by event listeners such as pushState, replaceState, popstate, and hashchange"
      - "pageviews occurring on page load and session expiration will continue to be captured automatically"
      - "any existing code written utilizing those APIs to identify users, addEventProperties, or other API functions will function exactly as they do today"
      - "The tracking tag comes from the domain t.contentsquare.net, so you need to authorize it."
  - url: https://developers.heap.io/docs/google-tag-manager
    quotes:
      - "You can find this ID on the Account > Manage > Projects"
      - "GTM waits until the page fully loads to load its scripts. So if a user navigates away from the page before Heap loads, that data point will be lost."
      - "calls to identify or addEventProperties, can get dropped"
      - "we strongly recommend setting the highest priority for Heap to be loaded"
  - url: https://developers.heap.io/docs/frequently-asked-questions
    quotes:
      - "This is not currently supported. We recommend replacing the existing script with the new one to avoid any unexpected behavior."
      - "If you need to revert, simply change the Heap code snippet back to the classic version."
      - "Yes, set classicSDKCompatibility: true in the heap.load config object during testing"
  - url: https://docs.contentsquare.com/en/web/cookies/
    quotes:
      - "13 months minus a day"
      - "Contains all metadata related to user/session"
      - "Contains last event timestamp"
      - "Event properties cookie"
  - url: https://developers.heap.io/docs/heapjs-5-changelog
    quotes:
      - "Aborts Heap initialization if storage is not accessible"
      - "Updated telemetry endpoint to https://heapanalytics.com so no CSP update is required"
  - url: https://developers.heap.io/docs/api-reference
    quotes:
      - "This api is typically used with the disablePageviewAutocapture configuration."
  - url: https://www.heap.io/blog/how-autocapture-actually-works
    quotes:
      - "the Virtual Event that you create is retroactive to the moment you installed Heap"
order: 2
---

To install Heap, paste its web snippet before `</head>` on every page, with the ID of the environment that should receive the data.[^1] Events you define later reach back only to the day you installed it,[^7] so do not wait until the reports are planned.

## 1. Find the right ID

Open [[fact:heap#projects_path]] and copy the ID of the **environment** you want.[^2] Heap's docs call it "app ID" in some places and "environment ID" in others. Use a separate environment for test sites; data sent to the wrong one pollutes it.[^1]

## 2. Add the snippet

Remove any older Heap snippet. Copy the current one from Heap's [web installation guide](https://developers.heap.io/docs/web) and paste it before `</head>` on every page.[^1] It ends with:

```javascript
heap.load("YOUR_APP_ID");
```

Options go in a second argument to `heap.load()`. Heap warns that most sites need none and that they can cause unintended behavior.[^1]

Prefer the page template to a tag manager. Heap documents Google Tag Manager, but says that visits ending before the tag loads are lost, and that early calls such as `identify` can be dropped. If you use it, give the Heap tag the highest priority.[^2]

## 3. Content Security Policy

For an account in the US data center:[^1]

```
script-src https://cdn.us.heap-api.com https://heapanalytics.com 'unsafe-inline' 'unsafe-eval';
img-src https://heapanalytics.com;
style-src https://heapanalytics.com;
connect-src https://c.us.heap-api.com https://heapanalytics.com;
font-src https://heapanalytics.com;
```

Collecting data needs only the `heap-api.com` hosts and permission for the inline snippet. The `heapanalytics.com` entries and `unsafe-eval` are there for the Visual Labeler, the tool that lets you click elements on your own site to define events.[^1] Since 5.2.6 the SDK also sends its own telemetry to `heapanalytics.com`,[^5] so leaving that host out of `connect-src` may put errors in the console.

EU accounts need the `eu.` hosts **and** `cdn.us.heap-api.com`: the configuration file comes from the US host even though the SDK comes from the EU one.[^1] Copy the EU policy from Heap's guide. The project picker in Heap shows your data center in brackets. Session replay needs Contentsquare's hosts as well.[^1]

## 4. Check it

Load a page with ad blockers off and run this in the console:

```javascript
heap?.getConfig?.().sdk?.version || heap.version.heapJsVersion
```

A result starting with 5 means the current SDK is running; 4 means the classic one.[^1] If not, see [common problems](doc:heap/troubleshoot/common-problems).

## What it stores in the browser

| First-party cookie | Holds |
|---|---|
| `_hp5_meta.<ENV_ID>` | User and session data |
| `_hp5_let.<ENV_ID>` | Time of the last event |
| `_hp5_event_props.<ENV_ID>` | Properties set with `addEventProperties` |

Each lasts 13 months minus a day.[^4] `metadataStorage: 'localstorage'` moves the user and session data out of cookies, but then users are no longer followed across subdomains. `compressCookies: true` can halve large cookies.[^1] If the browser blocks storage altogether, Heap does not start.[^5]

## Single-page apps

heap.js 5 records a page view on `pushState`, `replaceState`, `popstate` and `hashchange`. `disablePageviewAutocapture: true` turns those off, but page loads and expired sessions still produce one.[^1] After turning it off, send your own with `heap.trackPageview()`.[^6]

## Upgrading from heap.js 4

Swap the snippet and the Content Security Policy. heap.js 5 copies the old cookies, so visitors keep their identity, and existing API calls keep working.[^1] The two versions cannot run on the same site. You can go back by restoring the old snippet; Heap suggests `classicSDKCompatibility: true` while you test.[^3]
