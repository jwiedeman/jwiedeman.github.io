---
title: LogRocket
summary: LogRocket records sessions in web and mobile apps together with console logs, network requests, state and errors, for developers reproducing bugs; it captures nearly everything by default and is sold by monthly session quota.
status: reviewed
checked: 2026-12-16
sources:
  - https://docs.logrocket.com/docs/data-collected
  - https://docs.logrocket.com/reference/dom
  - https://docs.logrocket.com/docs/why-have-my-sessions-stopped-recording
  - https://docs.logrocket.com/docs/conditional-recording
  - https://docs.logrocket.com/docs/your-plans-page
  - https://logrocket.com/pricing
  - https://docs.logrocket.com/docs/privacy
---

LogRocket is built for finding and fixing bugs. Next to the replay of what the user saw, it shows the console, every network request and response, performance data and, for Redux, Vuex or NgRx apps, the actions and state. On top of that it adds issue grouping, funnels, heatmaps, dashboards, surveys and AI summaries.

## How it works

1. You create a project and get an **app ID** like `org-slug/app-slug` from [[fact:logrocket#app_id_path]].
2. You call `LogRocket.init('APP_ID')` in the browser, from the npm package or a script tag, as early as possible.
3. The SDK records the page through DOM mutations, wraps `fetch` and `XMLHttpRequest` to log requests, and wraps `console`. It sets two first-party cookies to keep a session together across tabs.
4. Data streams to LogRocket. Replays are rebuilt from the recorded DOM, not video.

## It records almost everything unless you say otherwise

Out of the box LogRocket hides only password fields. Text, form inputs, images, request and response bodies and headers, and URLs are all recorded. You must turn on [masking](doc:logrocket/setup/masking) for DOM content and write sanitizer functions for network data, separately. Teams that skip this step end up storing passwords in request bodies and personal data in API responses.

## What it costs

| Plan | Sessions a month | Notes |
|---|---|---|
| Free | [[fact:logrocket#free_sessions]] | |
| Core | From 10,000 | From $83 a month billed yearly for 10,000 |
| Pro | From 10,000 | From $292 a month for 10,000; adds roles, audit log, extended retention, AI features |
| Enterprise | 4 million and up | Custom; unlimited seats, data streaming to warehouses, self-hosting |

Prices are LogRocket's published list as of December 2026. Web and mobile sessions share one quota. When it runs out, recording stops unless you have turned on paid overage. There is no automatic sampling; Pro and Enterprise can buy Conditional Recording to keep only sessions that match rules. See [Limits](doc:logrocket/reference/limits).

## When to use something else

- **You want marketing heatmaps and surveys for a content site.** LogRocket's value is in the developer data, and its quotas are priced for apps.
- **You cannot review what your API responses contain.** Network capture is on by default, and only code you write removes data from it.
- **You need long history on a small plan.** Retention is set by plan; check it on [[fact:logrocket#plans_path]] before you rely on old sessions.

Start with [installing the SDK](doc:logrocket/setup/install), then [masking](doc:logrocket/setup/masking) before production traffic.
