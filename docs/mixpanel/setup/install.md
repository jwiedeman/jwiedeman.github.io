---
title: "Install and set up"
summary: Create a project, copy its token, add the JavaScript snippet or the mixpanel-browser package, and set the API host if the project is in the EU or India.
status: proven
checked: 2026-12-22
sources:
  - url: https://docs.mixpanel.com/docs/tracking-methods/sdks/javascript
    quotes:
      - 'Paste the following code snippet right before the closing </head> tag in your page HTML.'
      - 'The JS library is named mixpanel-browser in NPM and Yarn. This is to distinguish it from our server-side Node.js library, which is available as mixpanel.'
      - 'Page view tracking is turned off by default.'
      - 'set api_host to https://api-eu.mixpanel.com or https://api-in.mixpanel.com in the init() config. Events sent to the wrong region aren''t ingested.'
      - 'Remove this parameter before going into production.'
      - 'They will persist for the life of that cookie, which by default is 365 days.'
      - 'record_sessions_percent: 100, //records 100% of all sessions'
      - '//cdn.mxpnl.com/libs/mixpanel-2-latest.min.js'
      - '"undefined" !== typeof MIXPANEL_CUSTOM_LIB_URL ? MIXPANEL_CUSTOM_LIB_URL'
      - 'cross-subdomain tracking will not work because localStorage is not shared across subdomains'
      - 'By default, Mixpanel cookie works across subdomain'
  - url: https://docs.mixpanel.com/docs/orgs-and-projects/managing-projects
    quotes:
      - 'Your first project will be created automatically when you create an Organization in Mixpanel.'
      - 'Choose the residency of your data. ATTENTION! This can''t be changed once the project is created.'
      - 'Click the Settings gear in the lower left-hand corner of your Mixpanel project and select Project Settings to see your Project Token under the Access Keys table.'
      - 'you will need an admin or owner organization role'
  - url: https://docs.mixpanel.com/docs/tracking-best-practices/developer-environments
    quotes:
      - 'Mixpanel doesn''t limit the number of projects you can use.'
      - 'An organization is charged based on data across all projects.'
  - url: https://docs.mixpanel.com/docs/privacy/eu-residency
    quotes:
      - 'you will need to create a new project with the applicable data storage option and migrate all your existing data'
      - 'Mixpanel cannot assist with migrating an existing project with the wrong residency location.'
      - 'For most EU Projects created before August 18, 2025, US-to-EU Data Forwarding ended in July 2026.'
  - url: https://docs.mixpanel.com/docs/privacy/in-residency
    quotes:
      - 'If you would like access to the India Data Center, reach out to your Mixpanel account manager or contact us here.'
  - url: https://docs.mixpanel.com/reference/project-token
    quotes:
      - 'A project''s token is not a secret value.'
      - 'a project''s token is not a form of authorization'
  - url: https://github.com/mixpanel/mixpanel-js/blob/master/CHANGELOG.md
    quotes:
      - '2.88.0** (18 Dec 2026)'
      - 'injected markup could make the snippet load a different script'
      - 'Sites that paste the snippet need to update their copy to get it.'
  - url: https://docs.mixpanel.com/docs/tracking-methods/integrations/google-tag-manager
    quotes:
      - 'The easiest way to install the custom template is to locate it in the Google Tag Manager community template gallery.'
  - url: https://github.com/mixpanel/mixpanel-js/blob/master/src/mixpanel-persistence.js
    quotes:
      - "this.name = 'mp_' + config['token'] + '_mixpanel';"
  - url: https://docs.mixpanel.com/docs/tracking-methods/data-inspector
    quotes:
      - 'The Data Inspector is available in Chrome and Firefox.'
      - 'The Data Inspector shows the events your web app sends to Mixpanel in real time'
  - url: https://docs.mixpanel.com/docs/tracking-best-practices/debugging
    quotes:
      - 'expand the "Data" tab from the left-hand navigation of the UI and select "Events"'
  - url: https://github.com/mixpanel/mixpanel-js/blob/master/src/mixpanel-core.js
    quotes:
      - "'api_host': 'https://api-js.mixpanel.com'"
      - "'cookie_expiration': 365"
      - 'Ensure that the Mixpanel code snippet only appears once on the page (and is not double-loaded by a tag manager)'
  - url: https://github.com/mixpanel/mixpanel-js/blob/master/dist/mixpanel-jslib-snippet.min.js
    quotes:
      - '"string"===typeof MIXPANEL_CUSTOM_LIB_URL?MIXPANEL_CUSTOM_LIB_URL'
order: 2
---

To set up Mixpanel on a website, create a project, copy its token, add the JavaScript SDK and call `mixpanel.init()` with that token.[^1] If you have not chosen your events yet, start with [the plan](doc:mixpanel/setup/plan).

## 1. Create projects and copy the token

Your organization starts with one project.[^2] Create a second for development, so test events never reach the production data. The number of projects is not limited, but every project's events count toward the same bill.[^3] Creating a project takes the Owner or Admin role in the organization.[^2]

Choose the data residency (US, EU or India) when you create the project. It cannot be changed afterwards:[^2] a project in the wrong region means a new project and a migration you do yourself.[^4] India may need a request to Mixpanel first.[^5]

Copy the **project token** from [[fact:mixpanel#token_path]].[^2] It is not a secret. It appears in your page source, and it only tells Mixpanel which project the data belongs to.[^6]

## 2. Add the SDK

Use one method per page.

### Snippet

Copy the loader from [the SDK's repository](https://github.com/mixpanel/mixpanel-js/blob/master/dist/mixpanel-jslib-snippet.min.js), put it in a `<script>` tag and paste that just before `</head>`.[^1] Directly after it, initialize:

```html
<script>
  mixpanel.init("YOUR_PROJECT_TOKEN", {
    track_pageview: true,   // off by default
    autocapture: false,     // turn on only after reading track-events
    // api_host: "https://api-eu.mixpanel.com",  // EU projects only
  });
</script>
```

This follows Mixpanel's documented options. We have not run it against a live project.

**Do not copy the loader from Mixpanel's guide yet.** Release 2.88.0 (December 18, 2026) fixed a flaw in it: markup injected into the page could make it load a different script.[^7] On December 22, 2026, the guide still printed the old loader.[^1] The fixed one contains `"string"===typeof MIXPANEL_CUSTOM_LIB_URL`;[^13] the old one compares with `"undefined"`. If your site has the old one, replace it. The snippet loads the latest library from Mixpanel's CDN,[^1] but the loader is in your HTML and only you can update it.[^7]

The guide's `init` example also turns on Autocapture and records every session.[^1]

### npm

```bash
npm install --save mixpanel-browser
```

```javascript
import mixpanel from "mixpanel-browser";
mixpanel.init("YOUR_PROJECT_TOKEN", { track_pageview: true });
```

The browser package is `mixpanel-browser`. The package called `mixpanel` is the Node.js server library.[^1]

### Tag manager

Mixpanel has a template in the Google Tag Manager template gallery.[^8] If a tag manager or customer data platform already loads Mixpanel, do not add it again. A second snippet stops itself with a console error,[^12] but the npm package running next to a snippet is a separate copy, and both send events.

## 3. Set the API host for EU and India projects

| Residency | `api_host` |
|---|---|
| US | Leave unset |
| EU | `[[fact:mixpanel#eu_host]]` |
| India | `[[fact:mixpanel#in_host]]` |

Events sent to the wrong region are not ingested.[^1] EU projects created before August 18, 2025 used to be rescued by automatic forwarding from the US. For most of them that ended in July 2026, so an old EU site that never set the host now loses its data.[^4]

## 4. Check it

1. Add `debug: true` to `init`, load a page and watch the browser console. The Mixpanel browser extension, for Chrome and Firefox, shows the same events in real time.[^10]
2. In Mixpanel, open **Data → Events** and look for your page view.[^11]
3. Remove `debug: true` before release.[^1]

If nothing arrives, see [common problems](doc:mixpanel/troubleshoot/common-problems).

## Cookies and storage

The SDK keeps its state in a first-party cookie named `mp_<token>_mixpanel`. The name comes from the SDK source; Mixpanel's guide does not print it.[^9] The cookie lasts 365 days unless you set `cookie_expiration`, and it is shared across subdomains unless you set `cross_subdomain_cookie: false`. With `persistence: 'localStorage'` the state is not shared across subdomains, so one visitor becomes several.[^1]

A Content Security Policy must allow `cdn.mxpnl.com` for the script[^1] and the API host for requests. For US projects the browser SDK posts to `api-js.mixpanel.com`, not `api.mixpanel.com`.[^12]

## Next

Decide what to [track](doc:mixpanel/setup/track-events), then [identify users](doc:mixpanel/setup/user-id) at sign-up and log-in. If you need consent first, set that up [before release](doc:mixpanel/setup/consent). For servers, see [server-side collection](doc:mixpanel/setup/server-side).
