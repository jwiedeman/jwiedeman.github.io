---
title: Countly
summary: Product analytics for mobile, web and desktop apps that you can run on your own servers. Countly Lite is free and open source but stays on the older 25.03 line, Flex is a hosted single-tenant plan from $175 a month, and Enterprise is self-hosted with every feature.
status: proven
checked: 2026-12-22
sources:
  - url: https://countly.com/pricing
    quotes:
      - "From $175 per month · usage-based"
      - "No. Flex is priced by MAU and Enterprise per deployment."
      - "Enterprise is priced per deployment and paid annually, with every capability included."
      - "Add Intelligence: funnels, retention, flows, formulas, crashes, Drill, Cee"
      - "Add Adaptivity: push, in-app, journeys, A/B, surveys, Adaptive Variables, hooks"
      - "Deploy in your cloud, your data center or air-gapped"
  - url: https://countly.com/lite
    quotes:
      - "Countly Lite is the open-source, self-hosted core of the platform. Over twenty plugins"
      - "SupportCommunityStandard · dedicated engineering"
      - "ScopeCore analytics and engagement pluginsFull platform incl. Cee, Drill, Journeys"
  - url: https://countly.com/llms.txt
    quotes:
      - "Every customer runs in a dedicated environment; the only question is who operates it."
      - "iOS, Swift, Android, Web (JavaScript), React Native, Flutter, Unity, Node.js, Java, Windows, C++, HarmonyOS"
      - "One data model behind all of them, so a profile is one profile across mobile, web, desktop and embedded"
      - "Less suited: a small website that only needs free page-view counts"
      - "Regulated organizations (banks, insurers, healthcare providers, automotive groups, telcos, public institutions)"
  - url: https://support.countly.com/api/v2/help_center/en-us/articles/360037441932.json
    quotes:
      - "only when you use automatic session tracking"
      - "SDK only provides manual views (you will need to determine when a view starts)."
      - "It should be noted that there is no persistency for consent state in the SDK"
      - "then in the server all the information recorded for that device ID will be merged to the new ID you provide"
      - "This ID is saved at the localstorage of the browser."
      - "This call will merge any data recorded for the current ID and save it as a user with a newly provided ID."
      - "Multiple users using the same device would be seen as a single user"
  - url: https://support.countly.com/api/v2/help_center/en-us/articles/30226651799708.json
    quotes:
      - "The app key is the only thing that connects an SDK to a project."
      - "The usual shape is one project per product, not one per platform."
  - url: https://support.countly.com/api/v2/help_center/en-us/articles/360037501312.json
    quotes:
      - "you cannot use Countly Lite for commercial or non-commercial purposes, to provide Countly as a service to your customers"
      - "you cannot remove any Countly logo or branding"
  - url: https://github.com/Countly/countly-server/blob/master/CHANGELOG.md
    quotes:
      - "## Version 25.03.62"
  - url: https://countly.com/countly27
    quotes:
      - "Released on November 4, 2026"
  - url: https://github.com/Countly/countly-server/blob/master/plugins/plugins.default.json
    quotes:
      - '"crashes","push","star-rating","slipping-away-users","compare","server-stats","dbviewer","times-of-day","compliance-hub","alerts"'
  - url: https://support.countly.com/api/v2/help_center/en-us/articles/31448301783836.json
    quotes:
      - "From Countly 27, both versions run side by side"
      - "A browser where you never chose a version starts on the classic version."
  - url: https://countly.com/flex
    quotes:
      - "Flex launches with Countly 27"
---

Countly collects sessions, views, events, crashes and user profiles from SDKs for iOS, Android, the web, React Native, Flutter, Unity, Windows and servers, all in one data model.[^3] There is no shared cloud: every customer has a server of its own, and the only question is who runs it, you or Countly.[^3]

Each product is an **app** (Countly 27 says **project**) with its own **app key**, the only thing that ties incoming data to it. The usual shape is one per product, with its website and mobile apps together.[^5] Each visitor or device has a **device ID**. There is no separate user ID in the SDK, so identifying someone means [changing the device ID to yours](doc:countly/setup/identify-users).

## Editions

| | Lite | Flex | Enterprise |
|---|---|---|---|
| Price | Free | From [[fact:countly#flex_price]], by monthly active users[^1] | Per deployment, paid yearly[^1] |
| Runs on | Your server[^2] | A dedicated instance Countly operates[^3] | Your cloud, data center or air-gapped network[^1] |
| Version in December 2026 | 25.03[^7] | 27[^11] | 27[^8] |
| Features | Core analytics[^2] | Analytics; engagement and "Intelligence" (funnels, retention, Drill, crashes, AI) are add-ons[^1] | Everything[^1] |
| Support | Community[^2] | Standard | Dedicated[^2] |

No paid edition charges per seat.[^1] See [Plans](doc:countly/admin/plans).

**Lite is not the current product with parts removed.** Countly 27 came out on November 4, 2026,[^8] while the public repository still releases 25.03 with security and bug fixes.[^7] Guides, screenshots and menu names for Countly 27 do not match a Lite server.

## Who it suits

- Companies that must keep product data on infrastructure they control. Countly names banks, insurers, healthcare, automotive, telecoms and public institutions.[^3]
- Products on several platforms that want one profile across them.
- Teams that want analytics, push, surveys and experiments on the same data, and can pay for the add-ons.

## When to use something else

- **A small site that only needs page counts.** Countly itself says it suits that case less well.[^3]
- **You do not want to run servers and cannot pay for Flex.** Lite means operating Linux, MongoDB and upgrades yourself.
- **You want to offer it to clients.** Lite's license forbids running it as a service for others and removing Countly's branding.[^6]
- **Mostly anonymous web traffic where people counts matter.** The device ID is kept in one browser's local storage, so one person with two browsers is two users, and two people sharing a browser are one.[^4]

## What surprises people

- The web SDK sends no sessions or page views until you call `track_sessions` and `track_pageview`.[^4]
- With consent mode on, the SDK does not remember consent. You must [pass it again on every page load](doc:countly/setup/consent).[^4]
- `set_id` merges the old data into the new ID only when the old ID was generated by the SDK. `change_id` with `true` always merges.[^4]
- Countly's Lite page lists surveys, A/B testing, cohorts and funnels,[^2] but the plugins that ship with the public server do not include them.[^9] Check the feature you need on a test server first.
- Countly 27 has two interfaces side by side, and a new browser opens the classic one.[^10] Menu paths differ between them.
