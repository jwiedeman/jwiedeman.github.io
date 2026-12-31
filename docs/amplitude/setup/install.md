---
title: "Install and set up"
summary: "Create a project, copy its API key, and add Browser SDK 2 with the script loader or npm. Set serverZone to EU for EU organizations, and check whether the snippet you copied also records sessions."
status: proven
checked: 2026-12-22
sources:
  - url: https://amplitude.com/docs/get-started/create-project
    quotes:
      - "Always create a test project or a dev environment for each production project"
  - url: https://amplitude.com/docs/get-started/create-a-new-account
    quotes:
      - "You can't change this setting after you create your org."
      - "Amplitude sets the Sample Rate to 1"
  - url: https://amplitude.com/docs/sdks/analytics/browser/browser-unified-sdk/get-started
    quotes:
      - "The Unified SDK bundles Browser SDK 2 (@amplitude/analytics-browser) with Session Replay, Feature Experiment, and Guides and Surveys."
      - "The Unified package doesn't export init()."
      - "Set serverZone at the top level, not inside analytics."
      - "The unset top-level serverZone overwrites it."
      - "EU project, but events reach the US data center or fail with Invalid API key"
      - "initAll() doesn't accept a user ID argument."
      - "loads the Guides and Surveys bundle from the CDN at runtime"
  - url: https://amplitude.com/docs/sdks/analytics/browser/browser-sdk-2/get-started
    quotes:
      - "Find the key in Settings > Projects > your project > General."
      - "To pass options, edit that init() call instead of adding a second one."
      - "Browser SDK 2 is the analytics-only package."
      - "The default set, plus element interactions, frustration interactions, network tracking, and web vitals. Performance tracking stays off."
      - "Call init() only in browser code"
      - "Clicks or inputs stop working after init() in an Angular app"
      - "Pages opened from file:// can't set cookies"
      - "bundle footprint that's ~30% of the default build"
      - "Keep one Amplitude entry point per page."
      - "Install from npm and bundle the SDK with your code"
  - url: https://amplitude.com/docs/get-started/install-with-snippet
    quotes:
      - "sampleRate: 1 records 100% of sessions for initial testing; lower this for production."
      - "Use the EU CDN host if your project uses EU data residency."
  - url: https://amplitude.com/docs/sdks/analytics/browser/javascript-sdk
    quotes:
      - "which receives only bug fixes until deprecation"
  - url: https://amplitude.com/pricing
    quotes:
      - "10,000 session replays per month"
  - url: https://amplitude.com/docs/sdks/analytics/browser/browser-sdk-2/verify-events
    quotes:
      - "Open the browser Network tab and filter on the host for your data center."
      - "Turn on Live event updates"
      - "3 Verbose, and 4 Debug"
      - "Don't pass a string such as \"LogLevel.None\"."
      - "install the Amplitude Instrumentation Explorer Chrome extension"
  - url: https://amplitude.com/docs/sdks/analytics/browser/browser-sdk-2/data-delivery
    quotes:
      - "You need script-src only when you load the SDK from Amplitude's CDN with the script loader."
      - "A proxy on your own domain avoids that."
      - "Otherwise Amplitude records the proxy's IP."
  - url: https://amplitude.com/docs/sdks/analytics/browser/browser-sdk-2/autocapture
    quotes:
      - "Remote configuration can turn on a feature even when you set autocapture: false."
order: 2
---

To set up Amplitude on a website, create a project, copy its API key, and add Browser SDK 2 with the script loader or npm.[^4] If you still have to choose events and owners, start with [the implementation plan](doc:amplitude/setup/plan).

## 1. Create projects

In [[fact:amplitude#projects_path]], click **Create Project**. Make a test project as well as the real one,[^1] because mistakes in a project stay there.

Copy the API key from the project's **General** tab.[^4] It is meant to be public. The [secret key](doc:amplitude/admin/account-structure#keys) is not, so keep it out of the page.

Check whether your organization is in the US or the EU. That was fixed when it was created.[^2]

## 2. Pick a package

| Package | Use when |
|---|---|
| `@amplitude/analytics-browser` (Browser SDK 2) | You want analytics only[^4] |
| `@amplitude/analytics-browser/lite` | You send every event yourself. No automatic events, about 30% of the size[^4] |
| `@amplitude/unified` | You also use Session Replay, Experiment or Guides and Surveys. It contains Browser SDK 2[^3] |
| `amplitude-js` | Never for new work. It gets bug fixes only[^6] |

Load only one of them. Two on a page send events twice.[^4]

## 3. Add it to the page

### Script loader

Copy the snippet from Amplitude's [Browser SDK 2 guide](https://amplitude.com/docs/sdks/analytics/browser/browser-sdk-2/get-started) into the `<head>` of every page. Its last line calls `amplitude.init()`. Put your options in that call, not in a second one.[^4]

The snippet Amplitude shows when you sign up is a different one. It loads `https://cdn.amplitude.com/script/AMPLITUDE_API_KEY.js` and, as written, turns on click tracking and records every session.[^5] Lower its `sampleRate`, or remove the `sessionReplay` line, before it goes live. EU organizations also need the EU address for that script.[^5] The Free plan includes 10,000 replays a month,[^7] and replay needs its own look at [consent](doc:amplitude/setup/consent).

### npm

```bash
npm install @amplitude/analytics-browser
```

```javascript
import * as amplitude from "@amplitude/analytics-browser";

amplitude.init("AMPLITUDE_API_KEY", {
  // serverZone: "EU",           // EU organizations only
  autocapture: { fileDownloads: false },
});
```

Not run against a live project.

The Unified package has `initAll()` in place of `init()`. Analytics options go under `analytics`, but `serverZone` must stay at the top level. Inside `analytics` it is overwritten, and EU data goes to the US or is refused. `initAll()` takes no user ID, so call `setUserId()` after it.[^3]

With Next.js, Nuxt, SvelteKit or Remix, call `init()` in browser code only. In Angular, call it before the app starts, or clicks and inputs can stop working.[^4]

## 4. Choose the automatic events

| `autocapture` | Collects[^4] |
|---|---|
| Left out | Page views, sessions, campaigns, forms, file downloads |
| `true` | Those, plus clicks, frustration clicks, network requests and Web Vitals |
| `false` | Nothing |
| An object | The default set with your changes |

Each automatic event uses up event volume. Someone with access to Amplitude's settings can change the choice without touching your code.[^10] The [event reference](doc:amplitude/reference/events) lists them all and shows how to lock them.

## 5. Check it

1. Open the browser's Network tab and look for a request to `api2.amplitude.com`, or `api.eu.amplitude.com` in the EU.[^8]
2. In Amplitude, search for your device ID (`amplitude.getDeviceId()`) in User Lookup, open **Activity** and turn on **Live event updates**.[^8]
3. If something looks wrong, set `logLevel: 4` for debug messages in the console. Use the number, since a text value turns on everything.[^8] Take it out before release.

The Instrumentation Explorer extension for Chrome lists each event as the page sends it.[^8]

## Content Security Policy and ad blockers

Allow `https://*.amplitude.com` in `connect-src`, and in `script-src` too if you use the script loader.[^9]

[Ad blockers](doc:concepts/tracking/ad-blocker-impact) stop both the script and the uploads. The npm package avoids the first.[^4] For the second, Amplitude supports a proxy on your own domain, set with `serverUrl`. The proxy must pass on the visitor's IP address, or everyone appears to be where the proxy is.[^9]

Next, [track your own events](doc:amplitude/setup/track-events) and [set the user ID](doc:amplitude/setup/user-id) at login.
