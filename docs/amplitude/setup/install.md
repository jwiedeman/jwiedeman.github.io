---
title: Install
summary: Create a project, copy its API key, and add Browser SDK 2 with the script loader or npm; set serverZone to EU for EU organizations and choose which Autocapture features to keep.
status: reviewed
checked: 2026-12-16
sources:
  - https://amplitude.com/docs/get-started/create-project
  - https://amplitude.com/docs/get-started/install-with-snippet
  - https://amplitude.com/docs/sdks/analytics/browser/browser-sdk-2/get-started
  - https://amplitude.com/docs/sdks/analytics/browser/browser-unified-sdk/get-started
  - https://amplitude.com/docs/sdks/analytics/browser/browser-sdk-2/data-delivery
  - https://amplitude.com/docs/sdks/analytics/browser/cookies-and-consent-management
order: 2
---

## 1. Create projects

In [[fact:amplitude#projects_path]], click **Create Project**, name it and choose who can use it. Create a test project next to each production project. Data that reaches a project cannot be edited afterwards, so instrumentation mistakes made in production stay there.

Copy the **API key** from the project's General tab. It is public by design. The **secret key** next to it is not; keep it out of browser code.

The data center (US or EU) is chosen for the whole organization when it is created. Check it before you start.

## 2. Pick a package

| Package | Use when |
|---|---|
| `@amplitude/analytics-browser` (Browser SDK 2) | You want analytics only |
| `@amplitude/unified` | You also want Session Replay, Experiment or Guides and Surveys. It contains Browser SDK 2, so never load both |
| `amplitude-js` | Never for new work. It is the legacy SDK, in maintenance |

## 3. Add it to the page

### Script loader

Copy the loader snippet from Amplitude's [Browser SDK 2 guide](https://amplitude.com/docs/sdks/analytics/browser/browser-sdk-2/get-started) into the `<head>` of every page. Its last line calls `amplitude.init()`; edit that call rather than adding a second one.

Amplitude also offers a one-line script, `https://cdn.amplitude.com/script/AMPLITUDE_API_KEY.js`, which turns on Autocapture and Session Replay together. It is quicker, but it records replays and more events than you may want; read the options before using it.

### npm

```bash
npm install @amplitude/analytics-browser
```

```javascript
import * as amplitude from "@amplitude/analytics-browser";

amplitude.init("AMPLITUDE_API_KEY", {
  // serverZone: "EU",           // EU organizations only
  autocapture: { elementInteractions: false },
});
```

Not run against a live project. With the Unified package, call `initAll()` instead and put these options under `analytics`.

In server-rendered frameworks (Next.js, Nuxt, SvelteKit, Remix), call `init()` only in browser code.

## 4. Choose what Autocapture collects

| `autocapture` | Collects |
|---|---|
| left out | Page views, sessions, campaign attribution, form starts and submits, file downloads |
| `true` | The above plus clicks and changes, frustration clicks, network requests and Web Vitals |
| `false` | Nothing automatic |
| an object | The default set with your changes |

Settings made remotely in Amplitude can override these. Every autocaptured event counts toward your event volume. The events are listed in the [event reference](doc:amplitude/reference/events).

## 5. Check it

1. Load a page and open the browser's Network tab. Look for a request to `api2.amplitude.com` (or `api.eu.amplitude.com`).
2. In Amplitude, open **Users → User Profiles** and search for your device ID (`amplitude.getDeviceId()` in the console). Events show in the stream within about a minute.
3. The Instrumentation Explorer Chrome extension shows each event as it is sent.

## Content Security Policy and ad blockers

Allow `https://*.amplitude.com` in `script-src` (script loader only) and `connect-src`. Ad blockers often block `*.amplitude.com`; bundling the SDK from npm avoids the script block, and a proxy on your own domain, set with `serverUrl`, avoids the upload block.

## Cookies

The SDK keeps the device ID, user ID, session and opt-out flag in a first-party cookie named `AMP_` plus the first 10 characters of the API key, and campaign data in `AMP_MKTG_` plus the same. Both last 365 days by default. See [consent](doc:amplitude/setup/consent) for alternatives.

## Next

[Track your own events](doc:amplitude/setup/track-events) and [set the user ID](doc:amplitude/setup/user-id) at log-in.
