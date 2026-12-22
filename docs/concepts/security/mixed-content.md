---
title: "Mixed content"
group: "HTTPS"
order: 2
terms: ["mixed content"]
summary: "What happens to http:// resources on an HTTPS page: which are upgraded, which are blocked, and what that does to pixels and beacons."
status: proven
checked: 2026-12-22
sources:
  - url: https://developer.mozilla.org/en-US/docs/Web/Security/Defenses/Mixed_content
    quotes:
      - "Browsers should automatically upgrade requests for upgradable content from HTTP to HTTPS, and block requests for the blockable content."
      - "where origin is set via src attribute, including SVG documents (but not when setting resources with srcset or <picture>)"
      - "Navigator.sendBeacon (url attribute)"
      - "Mixed content requests that would otherwise be upgraded are blocked if the URL's host is an IP address rather than a domain name."
      - "The developer console shows warnings when mixed content is upgraded or blocked."
      - "XMLHttpRequest requests"
      - "Browsers are expected to block mixed downloads"
      - "allow them to keep or discard the download"
      - "navigation requests from a secure context that target insecure target top-level browsing contexts are not considered mixed content"
      - "The remote server will either respond with the resource, or a status code indicating that it was not found."
  - url: https://developer.chrome.com/release-notes/154
    quotes:
      - "Chrome prompts users by default when they connect to a site over an insecure (http) connection."
  - url: https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Content-Security-Policy/upgrade-insecure-requests
    quotes:
      - "if the requested resource is not actually available via HTTPS, the request will fail without any fallback to HTTP"
      - "Navigational upgrades to third-party resources brings a significantly higher potential for breakage, these are not upgraded"
      - "That way, you still upgrade insecure requests on your secure site, but only the monitoring policy is violated and reports insecure resources to your endpoint."
      - "using the HTML meta element"
---

Mixed content is an `http://` resource on an `https://` page. Browsers no longer just warn about it. They either change the address to HTTPS or block the request,[^1] so the result is a missing piece and not a broken padlock.

## Upgraded or blocked

| On the page | What the browser does |
|---|---|
| `<img src>`, `<audio src>`, `<video src>` | Changes `http` to `https` and tries that[^1] |
| `<script>`, stylesheets, `<iframe>`, `fetch()`, `XMLHttpRequest`, `sendBeacon()` | Blocks[^1] |
| `<img srcset>` and `<picture>` | Blocks[^1] |
| Any of them with an IP address as the host | Blocks[^1] |
| Downloads from an `http://` link | Expected to be blocked; browsers often let the user keep the file[^1] |
| An ordinary link to an `http://` page | Not mixed content.[^1] [Chrome may ask first](doc:concepts/security/missing-https)[^2] |

An upgraded request is not a safe one. If the other server has nothing at the HTTPS address, the request fails.

## What it does to tags

A pixel in an `<img>` tag is upgraded, so an old `http://` conversion pixel works as long as the vendor answers on HTTPS. A tag that sends data with `fetch` or `sendBeacon` to an `http://` address is blocked every time.[^1] Two sources account for most cases:

- **A self-hosted collector or test server** addressed by `http://` or by its IP address. The IP rule means that even an image pixel fails there.
- **Old vendor snippets** pasted into a tag manager or a template years ago. Replace the snippet with the vendor's current one, because adding an "s" repairs only the first address in it.

Nothing shows on the page. The visitor converts and the platform records nothing.

## Find it

Open the page and look at the browser console, which reports both upgrades and blocks.[^1] Do not stop at the home page: templates for products, blog posts and the order confirmation carry their own tags. Tags that fire on a click or after consent appear only when you do those things.

For a whole site, let the visitors' browsers report it. This pair upgrades what it can and sends you a report of each insecure address:[^3]

```text
Content-Security-Policy: upgrade-insecure-requests
Content-Security-Policy-Report-Only: default-src https: 'unsafe-inline' 'unsafe-eval'; report-uri /csp-reports
```

Searching the database and the theme for `http://` finds the rest, except what scripts build while the page runs.

## Fix it

Change the address to `https://` where it is stored. In a CMS that usually means a search and replace in the content after a [move to HTTPS](doc:concepts/security/missing-https), plus a check of theme files, embeds and tag manager tags.

`upgrade-insecure-requests` is a good bridge when you cannot reach every old article. It also covers scripts and frames, which browsers would otherwise block. It has two limits: a host without HTTPS still fails, and links to other sites are left alone.[^3] It works in a `<meta>` tag too,[^3] which helps on platforms that do not let you set headers.
