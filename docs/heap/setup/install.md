---
title: Install
summary: Copy the environment ID, paste the heap.js 5 snippet before the closing head tag on every page, update your Content Security Policy for the US or EU data center, and check live data.
status: reviewed
checked: 2026-12-16
sources:
  - https://developers.heap.io/docs/web
  - https://developers.heap.io/docs/frequently-asked-questions
  - https://help.heap.io/hc/en-us/articles/37272000762897-What-s-the-difference-between-the-app-ID-and-env-ID-in-Heap
  - https://help.heap.io/hc/en-us/articles/37271831324945-Projects-Environments
  - https://help.heap.io/hc/en-us/articles/37271939081617-What-cookies-does-Heap-set-and-what-are-they-used-for
  - https://developers.heap.io/docs/google-tag-manager
  - https://developers.heap.io/reference/userid-and-identity
order: 2
---

## 1. Find the right ID

Open [[fact:heap#projects_path]], click the project, and copy the ID of the environment you want under **Environments**. The default **Main / Production** environment ID is also your account's **app ID**. Use the Development environment's ID on test sites, or test data mixes into production.

## 2. Add the snippet

Remove any older Heap snippet first. Then copy the current heap.js 5 snippet from Heap's [web installation guide](https://developers.heap.io/docs/web) and paste it before `</head>` on every page. It ends with:

```html
heap.load("YOUR_ENVIRONMENT_ID");
```

The snippet loads `heap_config.js` and `heap.js` from `cdn.us.heap-api.com`. Optional settings go in a second argument to `heap.load()`; Heap warns that most sites need none.

Heap also documents installs through Google Tag Manager, WordPress, Squarespace and other builders; use one method only.

## 3. Content Security Policy

US data center:

```
script-src https://cdn.us.heap-api.com https://heapanalytics.com 'unsafe-inline' 'unsafe-eval';
img-src https://heapanalytics.com;
style-src https://heapanalytics.com;
connect-src https://c.us.heap-api.com https://heapanalytics.com;
font-src https://heapanalytics.com;
```

EU accounts need the `eu.` hosts as well; copy them from Heap's guide. `unsafe-eval` and the `heapanalytics.com` entries are for the visual labeler. Session replay needs extra Contentsquare domains (`*.contentsquare.net`).

## 4. Check it

1. Load your site with ad blockers off.
2. In Heap, open the live data feed and find your own activity (`heap.getUserId()` in the console gives your user ID).
3. If nothing arrives, see [common problems](doc:heap/troubleshoot/common-problems).

## What it stores

heap.js 5 keeps the user ID, identity and session in a first-party cookie, `_hp5_meta.<ID>`, for 13 months minus a day, and properties from `addEventProperties` in `_hp5_event_props.<ID>`. Set `metadataStorage: 'localstorage'` to use localStorage instead, at the cost of losing users across subdomains. `compressCookies: true` can shrink large cookies by half or more.

## Upgrading from heap.js 4

The classic snippet (heap.js 4) used `_hp2_` cookies and image requests. Replace the snippet and CSP; heap.js 5 copies the old cookie values so users are not reset. Do not run both versions on one site.

## Single-page apps

heap.js 5 records a page view on `pushState`, `replaceState`, `popstate` and `hashchange`. `disablePageviewAutocapture: true` stops those, leaving page load and session start.
