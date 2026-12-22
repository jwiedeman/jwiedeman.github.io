---
title: Plans
summary: Countly Lite is free under an AGPL license for your own use, Flex starts at $175 a month for up to 5,000 monthly active users with add-ons, and Enterprise is priced per deployment. None charge per seat.
status: proven
checked: 2026-12-22
sources:
  - url: https://countly.com/pricing
    quotes:
      - "From $175 per month · usage-based"
      - "Private cloud, dedicated instance · 14-day trial · pay monthly, cancel anytime"
      - "Advanced Analytics: real-time, events, sessions, profiles, views, alerts, dashboards"
      - "Adaptivity: push, in-app, journeys, A/B, surveys, Adaptive Variables, hooks Capability add-on"
      - "Intelligence: funnels, retention, flows, formulas, crashes, Drill, Cee Capability add-on"
      - "Uptime SLA Included, custom terms Add-on"
      - "Retention Unlimited Unlimited"
      - "Billing Annual, per deployment Monthly, usage-based, cancel anytime"
      - "For Enterprise, we provide a demo environment and a guided evaluation with your team."
      - "Seats are never the meter."
      - "Single sign-on, roles and per-app permissions"
      - "no re-instrumentation, no new SDKs, no rebuilt reports"
      - "Yes. The platform and data model are the same, so you move to Enterprise by moving the deployment and your data as is"
      - "Self-hosted or your own private cloud · billed annually"
  - url: https://countly.com/llms.txt
    quotes:
      - "From $175 per month for up to 5,000 monthly active users, priced by MAU, 14-day trial, cancel monthly."
      - "in the Google Cloud region you choose"
  - url: https://countly.com/flex
    quotes:
      - "After you cancel, backups of your data are kept for 7 days and then deleted."
      - "A 99.99% uptime SLA is available as an add-on."
  - url: https://support.countly.com/api/v2/help_center/en-us/articles/22936845192860.json
    quotes:
      - "The server will be locked if you go over the threshold MAU limit. You can login but no data will be visible."
      - "No, the tier related to the server does not get upgraded automatically."
  - url: https://countly.com/blog/countly-flex-is-evolving-faster-analytics-clearer-capabilities-and-more-ways-to-get-support
    quotes:
      - "We are removing the free tier from Flex."
      - "17 June 2026"
  - url: https://countly.com/lite
    quotes:
      - "PriceFree, open sourceFrom $175 / month · custom"
      - "SLANone99.99% add-on · custom"
      - "surveys, A/B testing, cohorts, funnels, retention"
      - "ScopeCore analytics and engagement plugins"
  - url: https://github.com/Countly/countly-server/blob/master/README.md
    quotes:
      - "User, application and permission management"
      - "In-app ratings with customizable widgets"
      - "Advanced features, granular data access, SLA, and direct support"
      - "Crash/error reporting for iOS, Android, React Native, Flutter, NodeJS, Unity, Java and Javascript"
      - "Rich and interactive push notifications for iOS and Android"
      - "Remote configuration to adjust your app's logic, appearance, and behavior on the fly"
      - "Built in reports and customizable dashboards"
      - "Compliance Hub for consent collection and data subject request management"
  - url: https://github.com/Countly/countly-server/blob/master/plugins/plugins.default.json
    quotes:
      - '["mobile","web","desktop","plugins","density","locale","browser","sources","views","logger","systemlogs","errorlogs"'
      - '"consolidate","remote-config","hooks","dashboards","sdk","data-manager","guides"]'
  - url: https://countly.com/platform/data-privacy
    quotes:
      - "Audit and accessRoles, single sign-on, audit logsRoles, single sign-on, audit logs, your controls"
  - url: https://support.countly.com/api/v2/help_center/en-us/articles/360037501312.json
    quotes:
      - "a modified Section 7"
      - "you can freely use Countly Lite for your own and"
      - "You can track your own apps, whether paid or not."
      - "to provide Countly as a service to your customers"
      - "your modifications should be opened and published under the same license publicly"
      - "Commercial license will allow you to remove the restrictions of Open Source license"
      - "iOS and Android SDKs have a very permissive MIT license."
  - url: https://countly.com/blog/the-product-led-story-of-open-source-saas-and-enterprise
    quotes:
      - "CE and EE have a fundamental feature difference: EE has a secondary database that stores granular data"
  - url: https://support.countly.com/api/v2/help_center/en-us/articles/29560181163164.json
    quotes:
      - "you must copy your historical events from MongoDB to ClickHouse"
order: 1
---

| | Lite | Flex | Enterprise |
|---|---|---|---|
| Price | Free[^6] | From [[fact:countly#flex_price]] for up to 5,000 monthly active users[^2] | Quoted, per deployment[^1] |
| Billing | None | Monthly, cancel any time[^1] | Yearly[^1] |
| Trial | Not needed | 14 days[^1] | Demo environment and guided evaluation[^1] |
| Hosting | Your server | Dedicated instance run by Countly, in a Google Cloud region you choose[^2] | Your infrastructure or private cloud[^1] |
| Included | Core analytics,[^6] crashes, dashboards, push, remote config, ratings, Compliance Hub[^7] | Real-time, events, sessions, profiles, views, alerts, dashboards[^1] | Everything[^1] |
| Add-ons | None | Adaptivity (push, in-app, journeys, A/B tests, surveys, hooks) and Intelligence (funnels, retention, flows, formulas, crashes, Drill, the Cee AI agent)[^1] | None |
| Uptime SLA | None[^6] | 99.99%, as an add-on[^3] | Included[^1] |
| Data retention | Your choice | Unlimited[^1] | Unlimited[^1] |

No paid plan charges per seat.[^1] Countly contradicts itself on single sign-on: its privacy page lists it for both paid plans,[^9] while the pricing page names it only under Enterprise.[^1] Ask before you choose Flex for it.

Crash reports, push and hooks are in free Lite but are paid add-ons on Flex. On the other side, Countly's Lite page advertises surveys, A/B testing, cohorts and funnels,[^6] while the list of plugins in the public server has none of them.[^8]

## Going over the Flex tier

Flex is sold in tiers of monthly active users. Countly's Flex FAQ says a server that passes its tier is **locked**: you can sign in, but no data is visible, and the tier is not raised for you.[^4] That page was last edited in October 2025, before the June 2026 changes to Flex, so ask how it works today before a launch or a campaign.

There is no free Flex tier any more. Countly announced its removal on June 17, 2026.[^5] After you cancel, backups are kept for 7 days and then deleted,[^3] so export first.

## The Lite license

Lite is released under [[fact:countly#lite_license]]. You may use it free inside any organization, for your own apps, paid or not. You may not run it as a service for your customers, and you may not remove Countly's logos. Changes you make must be published under the same license. A commercial license lifts these limits. The iOS and Android SDKs are MIT-licensed.[^10]

## Moving up

Going from Flex to Enterprise means moving the deployment and its data, without new SDKs or new tracking code.[^1] If the server's address changes, the apps still have to be pointed at the new one.

Coming from Lite takes more thought. In 2023 Countly's CEO called a second database with granular data the fundamental difference between Enterprise and the open-source edition.[^11] Countly still lists granular data access as an Enterprise feature.[^7] So features such as Drill have nothing to show for the years you spent on Lite. Any move from 25.03 or earlier to 26.01 also means copying stored events from MongoDB to ClickHouse, the new event database.[^12]
