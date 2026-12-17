---
title: Install
summary: Copy the project token, choose the US or EU host, and add posthog-js with the HTML snippet or npm, keeping the defaults date from the current snippet.
status: reviewed
checked: 2026-12-16
sources:
  - https://posthog.com/docs/libraries/js
  - https://posthog.com/docs/libraries/js/persistence
  - https://posthog.com/docs/settings/projects
  - https://posthog.com/docs/advanced/content-security-policy
  - https://posthog.com/docs/libraries/google-tag-manager
order: 2
---

## 1. Pick a region and project

Sign up at `us.posthog.com` or `eu.posthog.com`. The region holds all your data; moving from US to EU later needs PostHog's help and is only offered on the Boost, Scale and Enterprise packages.

Every new organization gets a project named "Default Project". Copy its **project token** from **Settings → Project**. The token is write-only and safe in page source. Regenerating it revokes the old one at once.

Use a second project for development if you can (the Free plan allows only one project).

## 2. Add the SDK

### Snippet

Copy the snippet from PostHog's [JavaScript page](https://posthog.com/docs/libraries/js) into the `<head>` of every page. It ends with:

```javascript
posthog.init("<ph_project_token>", {
  api_host: "https://us.i.posthog.com",   // https://eu.i.posthog.com for EU
  defaults: "2026-08-30",
});
```

### npm

```bash
npm install --save posthog-js@1
```

```javascript
import posthog from "posthog-js";

posthog.init("<ph_project_token>", {
  api_host: "https://us.i.posthog.com",
  defaults: "2026-08-30",
});
```

These follow PostHog's current examples and were not run. `posthog-js` is browser only; servers use the Node.js SDK.

### Google Tag Manager

Use PostHog's GTM template, not a Custom HTML tag.

## The `defaults` date

`defaults` picks a dated set of default settings. From the `2025-05-24` snapshot onwards (the current one is [[fact:posthog#defaults_snapshot]]), page views are captured on every client-side route change, not only on first load. Leaving it out, or using an old date, gives older behavior. Anything you set explicitly overrides it.

## 3. Check it

1. Load a page with ad blockers off.
2. In PostHog, open **Activity** (live events). Your `$pageview` should appear there.
3. If not, see [common problems](doc:posthog/troubleshoot/common-problems).

## Content Security Policy

```
script-src 'self' https://*.posthog.com;
connect-src 'self' https://*.posthog.com;
worker-src 'self' blob: data:;
```

`worker-src` is for session replay. With a reverse proxy, allow your proxy's domain instead.

## Cookies and storage

The default `persistence: 'localStorage+cookie'` keeps the distinct ID and session in a first-party cookie named `[[fact:posthog#cookie_name]]`, valid 365 days and shared across subdomains, and everything else in localStorage. Other modes are `cookie`, `localStorage`, `sessionStorage` and `memory`; see [consent](doc:posthog/setup/consent).

## Next

[Capture your own events](doc:posthog/setup/track-events), then [identify users](doc:posthog/setup/user-id).
