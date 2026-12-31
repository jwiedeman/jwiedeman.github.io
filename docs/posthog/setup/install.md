---
title: Install
summary: Copy the project token, choose the US or EU host, and add posthog-js with the HTML snippet or npm. Keep the defaults date from the current snippet, because leaving it out gives you legacy behavior.
status: proven
checked: 2026-12-22
sources:
  - url: https://posthog.com/docs/libraries/js
    quotes:
      - "api_host: 'https://us.i.posthog.com', defaults: '2026-08-30',"
      - "Add the JavaScript snippet to your HTML"
      - "npm install --save posthog-js@1"
      - "Browser only. posthog-js runs in the browser. For server-side JavaScript, use the Node.js SDK."
      - "include it with your project token and host (which you can find in your project settings)"
      - "Failing to do so causes silent failures where capture and identify calls never send, so the integration looks complete while zero events arrive."
      - "worker-src covers session replay"
      - "The defaults option is a date that selects a configuration snapshot used as defaults to initialize PostHog. The examples use the latest snapshot."
      - "This default is overridden when you explicitly set a value for any of the options."
      - "If you choose the npm package instead of the HTML snippet, be sure to update it frequently"
  - url: https://posthog.com/docs/api/capture
    quotes:
      - "These are https://us.i.posthog.com for US Cloud, https://eu.i.posthog.com for EU Cloud, and your self-hosted domain for self-hosted instances."
  - url: https://posthog.com/docs/settings/projects
    quotes:
      - 'comes with a fresh project named "Default Project"'
      - "keep in mind that the old one will be immediately revoked"
      - "Every project has its own distinct write-only token"
  - url: https://posthog.com/docs/libraries/js/1.x.x
    quotes:
      - "'unset': Use legacy default behaviors - '2025-05-24': Use updated default behaviors (e.g. capture_pageview defaults to 'history_change')"
      - "'2026-08-29': Defaults from '2026-06-25' plus cookieWinsOnConflict defaults to true"
      - "Set to 'latest' to always use the newest defaults in the loaded SDK version."
      - "'history_change': Capture the initial pageview and pageviews when the pathname changes"
      - "Default 'unset'"
  - url: https://posthog.com/docs/libraries/google-tag-manager
    quotes:
      - "PostHog maintains two Google Tag Manager templates."
      - "The web template loads the JavaScript Web SDK and adds tag types for capture, identify, alias, reset, and opt in or opt out."
      - "The web template loads the SDK from PostHog Cloud only. If you use a reverse proxy or you self-host, load the SDK with a custom HTML tag, then set the region of the template to Custom host."
      - "go to Templates > Tag Templates > Search Gallery, then search for PostHog"
  - url: https://posthog.com/docs/data/events
    quotes:
      - "You can view recent events in your activity tab, which automatically updates every 30 seconds"
  - url: https://posthog.com/docs/advanced/content-security-policy
    quotes:
      - "you are using the npm install method or modifying the snippet to also include this nonce value"
      - "From posthog-js 1.451.0, the SDK fetches project configuration from the assets domain (for example, us-assets.i.posthog.com) as JSON, so connect-src must allow the assets domain, not only script-src."
      - "Adding more specific domains is not recommended as we may change target subdomains over time."
      - "ensure this domain is permitted rather than PostHog ones"
  - url: https://posthog.com/docs/libraries/js/persistence
    quotes:
      - "The cookie name is ph_<project_token>_posthog, and it expires after 365 days."
      - "Stores distinct_id and session ID in a cross-subdomain cookie, and everything else in localStorage."
      - "the stale localStorage value wins"
  - url: https://posthog.com/docs/libraries/js/config
    quotes:
      - "The default HTML snippet loads /static/array.js, which stays on the latest v1 release."
  - url: https://posthog.com/docs/product-analytics/troubleshooting
    quotes:
      - "event requests never leave the page"
      - "Playwright, Puppeteer, and Selenium all match by default."
order: 2
---

To install PostHog on a website, add its HTML snippet to the `<head>` or the `posthog-js` package to your app, then call `posthog.init()` with your project token[^1] and the US or EU host.[^2]

## 1. Get the token and host

Sign up for US or EU Cloud. [Moving later](doc:posthog/admin/account-structure#move-or-delete) needs PostHog's engineers, so choose now. A new organization starts with a project called "Default Project".[^3] Copy the **project token** from its settings.[^1] The token can only write, so it is safe in page source. Regenerating it revokes the old one at once.[^3]

| Region | Host[^2] |
|---|---|
| US | `[[fact:posthog#us_host]]` |
| EU | `[[fact:posthog#eu_host]]` |

## 2. Add the SDK

**Snippet.** Copy it from your project settings or from PostHog's [JavaScript page](https://posthog.com/docs/libraries/js) into the `<head>` of every page. It ends with a call like the one below. The snippet always loads the latest 1.x release.[^9]

**npm.** Run `npm install --save posthog-js@1`, then:[^1]

```javascript
import posthog from "posthog-js";

posthog.init("<ph_project_token>", {
  api_host: "https://us.i.posthog.com", // or https://eu.i.posthog.com
  defaults: "2026-08-30",
});
```

This follows PostHog's current example and was not run. An npm install stays at the version you locked, so update it often.[^1] The package is for browsers only. For servers, see [server-side collection](doc:posthog/setup/server-side).

**Google Tag Manager.** Install PostHog's web template from **Templates → Tag Templates → Search Gallery**. It adds tags for capture, identify, reset and opt-in or opt-out. It loads the SDK only from PostHog Cloud: with a reverse proxy or a self-hosted instance, load the snippet in a Custom HTML tag and set the template's region to **Custom host**.[^5]

## The `defaults` date

`defaults` selects a dated set of default settings. The current one is [[fact:posthog#defaults_snapshot]].[^1] If you leave it out, the SDK uses legacy behavior.[^4] Two differences matter most:

- From `2025-05-24`, a page view is recorded on every path change, not only on the first load.[^4] Without it, a single-page app reports one page view per visit.
- From `2026-08-29`, the shared cookie wins when it disagrees with a subdomain's own storage.[^4] Without it, a tab left open on `www` can keep the old anonymous identity after a log-in on `app`.[^8]

Anything you set yourself overrides the date.[^1] Avoid `defaults: "latest"` with the snippet: the SDK updates itself, so its behavior could change without a deployment.[^4]

## 3. Check it

1. Load a page with ad blockers off, in a normal browser. The SDK stays silent in Playwright, Puppeteer and Selenium.[^10]
2. In PostHog, open **Activity**. The list refreshes every 30 seconds and should show your `$pageview`.[^6]
3. If it does not, see [common problems](doc:posthog/troubleshoot/common-problems).

## Content Security Policy

If your site sends a Content Security Policy, add:[^1]

```
script-src 'self' https://*.posthog.com;
connect-src 'self' https://*.posthog.com;
worker-src 'self' blob: data:;
```

Without it the page looks fine and no events arrive.[^1] Use the wildcard, because PostHog changes its subdomains. A policy written before `posthog-js` 1.451.0 may list the assets host only in `script-src`, but newer versions also need it in `connect-src`.[^7] `worker-src` is for session replay.[^1] The HTML snippet is itself an inline script, which this policy blocks: install from npm, or add a nonce to the snippet.[^7] With a reverse proxy, allow your proxy's domain instead.[^7]

## Cookies and storage

By default the SDK keeps the distinct ID and session ID in a first-party cookie, `[[fact:posthog#cookie_name]]`, shared across subdomains for 365 days. Everything else goes in localStorage.[^8] To change that or wait for permission, see [consent](doc:posthog/setup/consent).
