---
title: LogRocket
summary: LogRocket records sessions in web and mobile apps together with console logs, network requests and errors, for developers reproducing bugs; it captures nearly everything by default and is sold by session quota.
status: proven
checked: 2026-12-22
sources:
  - url: https://docs.logrocket.com/docs/data-collected
    quotes:
      - 'LogRocket instruments the XMLHttpRequest and fetch APIs to capture request and response data from your app, including status codes, headers, and bodies.'
      - 'LogRocket automatically captures user behavior, network, performance, and log data with a single code snippet.'
      - 'LogRocket captures detailed performance data, including CPU and memory usage'
  - url: https://docs.logrocket.com/reference/dom
    quotes:
      - 'by logging diffs in the DOM via MutationObserver'
      - 'The LogRocket SDK will not record input elements where type="password"; all other elements are captured by default.'
      - 'Network requests should be sanitized separately.'
  - url: https://logrocket.com/pricing
    quotes:
      - 'The Free plan includes 1,000 sessions a month, free forever. Core starts at $83 a month for 10,000 sessions. Pro includes LogRocket Galileo and starts at $292 a month for 10,000 sessions. At 100,000 sessions a month and up, Pro is the plan, from $717 a month.'
      - 'Enterprise, from 4,000,000+ sessions a month, is custom annual pricing with unlimited seats. Prices are monthly equivalents on an annual plan, in US dollars.'
      - 'Clickmaps, heatmaps, rage-click maps'
      - 'Conversion funnels'
      - 'For fewer than 100K sessions per month. Session replay with unlimited analytics, error events, and logs.'
      - 'Hundreds of integrations Surveys'
      - 'Everything in Core'
      - 'AI session summaries'
      - 'RBAC & audit logging'
      - 'Streaming Data Export'
      - 'Self-hosted available'
      - 'Final price depends on seats, retention length, and add-ons like Streaming Export.'
      - 'Monthly sessions (web + mobile)'
  - url: https://docs.logrocket.com/reference/init
    quotes:
      - 'You can find your appID on https://app.logrocket.com under Settings > Project Setup.'
      - 'Call init as early on the page as possible.'
  - url: https://docs.logrocket.com/docs/quickstart
    quotes:
      - 'Install LogRocket via NPM or script tag.'
      - 'LogRocket.init() must be called client-side, not server-side.'
      - '(Optional) Install plugins for deeper integrations with your stack: Redux middleware ngrx middleware Vuex plugin'
  - url: https://docs.logrocket.com/reference/cookies
    quotes:
      - 'The LogRocket SDK uses first-party cookies to properly stitch together sessions.'
      - 'preventing multiple tabs from spawning multiple sessions'
  - url: https://docs.logrocket.com/docs/overage-sessions
    quotes:
      - 'Without overage sessions, LogRocket stops recording new sessions once you reach that quota and starts again when the quota resets.'
      - 'Web and mobile sessions share one quota'
  - url: https://docs.logrocket.com/docs/conditional-recording
    quotes:
      - 'Available as a separate add on for Pro and Enterprise customers'
  - url: https://docs.logrocket.com/docs/extended-session-retention
    quotes:
      - 'Extended Session Retention is available on Pro and Enterprise plans.'
      - 'You can check your retention period under Plans in the Settings menu.'
---

LogRocket is built for finding and fixing bugs. Next to the replay of what the user saw, it shows the console, network requests and responses, and performance data.[^1] Optional plugins add activity from Redux, NgRx and Vuex stores.[^5] The paid plans also have funnels, heatmaps and surveys, and Pro adds AI summaries.[^3]

## How it works

1. You create a project and get an **app ID** from [[fact:logrocket#app_id_path]].[^4]
2. You call `LogRocket.init('APP_ID')` in the browser, from the npm package or a script tag,[^5] as early as possible.[^4]
3. The SDK records changes to the page's DOM, which replay as a video,[^2] and instruments `fetch` and `XMLHttpRequest` to log requests.[^1]
4. First-party cookies keep a session together across tabs.[^6]

## It records almost everything unless you say otherwise

In the page, LogRocket leaves out only password fields by default.[^2] Request and response headers and bodies are captured too.[^1] [Masking](doc:logrocket/setup/masking) the page does not touch the network data, which needs its own sanitizer functions.[^2] A team that skips the second step can hide the password field and still store the password from the login request.

## What it costs

LogRocket's list prices in December 2026, per month on an annual plan:[^3]

| Plan | Sessions a month | From | Notes |
|---|---|---|---|
| Free | [[fact:logrocket#free_sessions]] | $0 | |
| Core | 10,000 to under 100,000 | $83 | |
| Pro | 10,000 and up | $292 | Adds custom roles, an audit log and AI features. The only listed plan from 100,000 sessions, where it starts at $717 |
| Enterprise | 4 million and up | Custom | Unlimited seats, streaming data export, self-hosting available |

Seats, retention length and add-ons change the final price.[^3] Web and mobile sessions share one quota, and when it runs out, recording stops unless you have turned on paid overage.[^7] Pro and Enterprise can buy Conditional Recording, which keeps only sessions that match your rules.[^8] See [Limits](doc:logrocket/reference/limits).

## When to use something else

- **You want heatmaps and surveys for a content site.** LogRocket's value is in the developer data, and you pay by the session.
- **You cannot review what your API responses contain.** Network capture is on by default, so anything you miss ends up in the recordings.
- **You need long history on a small plan.** Keeping watched sessions for a year is a Pro and Enterprise feature.[^9] Check your own period on [[fact:logrocket#plans_path]].

Start with [installing the SDK](doc:logrocket/setup/install), then set up [masking](doc:logrocket/setup/masking) before production traffic.
