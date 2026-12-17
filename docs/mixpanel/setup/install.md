---
title: Install
summary: Create a project, copy its token, add the JavaScript snippet or the mixpanel-browser package, and set the API host if the project is in the EU or India.
status: reviewed
checked: 2026-12-16
sources:
  - https://docs.mixpanel.com/docs/tracking-methods/sdks/javascript
  - https://docs.mixpanel.com/docs/orgs-and-projects/managing-projects
  - https://docs.mixpanel.com/docs/tracking-best-practices/developer-environments
  - https://docs.mixpanel.com/docs/privacy/eu-residency
  - https://docs.mixpanel.com/docs/tracking-methods/integrations/google-tag-manager
  - https://github.com/mixpanel/mixpanel-js/blob/master/src/mixpanel-persistence.js
order: 2
---

## 1. Create projects and copy the token

Signing up creates an organization and a first project. Create a second project for development, so test events never reach the production data; Mixpanel does not limit the number of projects, but every project's events count toward the same bill.

Choose the data residency (US, EU or India) when you create the project. It cannot be changed afterwards: a project in the wrong region means a new project and a migration you do yourself.

Copy the **project token** from [[fact:mixpanel#token_path]]. The token is public by design: it appears in your page source and only allows sending data.

## 2. Add the SDK

Use one method per page.

### Snippet

Copy the loader snippet from Mixpanel's [JavaScript SDK page](https://docs.mixpanel.com/docs/tracking-methods/sdks/javascript) into a `<script>` tag on every page. It defines a queue so calls made before the library finishes loading are kept. Directly after it, initialize:

```html
<script>
  mixpanel.init("YOUR_PROJECT_TOKEN", {
    track_pageview: true,   // send a page view on each load
    autocapture: false,     // turn on only after reading track-events
    // api_host: "https://api-eu.mixpanel.com",  // EU projects only
  });
</script>
```

This init call follows Mixpanel's documented options. We have not run it against a live project.

### npm

```bash
npm install --save mixpanel-browser
```

```javascript
import mixpanel from "mixpanel-browser";
mixpanel.init("YOUR_PROJECT_TOKEN", { track_pageview: true });
```

The browser package is `mixpanel-browser`. The package called `mixpanel` is the Node.js server library.

### Tag manager or site builder

Mixpanel publishes a Google Tag Manager template and integrations for Segment, RudderStack and others. If one of those already loads Mixpanel, do not add the snippet too, or every event is sent twice.

## 3. Set the API host for EU and India projects

| Residency | `api_host` |
|---|---|
| US | Leave unset |
| EU | `[[fact:mixpanel#eu_host]]` |
| India | `[[fact:mixpanel#in_host]]` |

Events sent to the wrong region are not ingested. Mixpanel ended its US-to-EU forwarding for most older EU projects in July 2026, so EU sites that never set the host now lose data.

## 4. Check it

1. Add `debug: true` to `init`, load a page and watch the browser console, or install the Mixpanel browser extension.
2. In Mixpanel, open **Events**. Your page view should appear shortly.
3. Remove `debug: true` before release.

If nothing arrives, see [common problems](doc:mixpanel/troubleshoot/common-problems).

## Cookies and storage

The SDK keeps its state in a first-party cookie named `mp_<token>_mixpanel` (or in localStorage if you set `persistence: 'localStorage'`). The cookie lasts 365 days by default, changed with `cookie_expiration`, and is shared across subdomains unless you set `cross_subdomain_cookie: false`. localStorage is not shared across subdomains. The cookie name comes from the SDK source; Mixpanel's guide does not print it.

## Apps and servers

iOS, Android, React Native, Flutter and Unity have their own SDKs, and Python, Node.js, Ruby, PHP, Java and Go have server libraries. See the [SDK list](https://docs.mixpanel.com/docs/tracking-methods/sdks) and [server-side collection](doc:mixpanel/setup/server-side).

## Next

Decide what to [track](doc:mixpanel/setup/track-events), then [identify users](doc:mixpanel/setup/user-id) at sign-up and log-in.
