---
title: Woopra
summary: A customer journey analytics tool, owned by Appier since 2022, that builds a profile per person from web, server and connected-app events and can act on them with triggers. Plans start at $999 a month.
status: proven
checked: 2026-12-22
sources:
  - url: https://docs.woopra.com/docs/unique-identifiers-and-profile-merging
    quotes:
      - "Woopra will track them as an anonymous user until they are identified in some way"
      - "Woopra will automatically merge these profiles based on a unique id or cookie and based on the ID hierarchy"
      - "Even though they share the same email, in this example, email has a lower priority in the ID hierarchy compared to ID."
  - url: https://docs.woopra.com/docs/triggers
    quotes:
      - "This allows you to run a custom script in your user browser whenever they perform a specified event."
      - "Woopra can send HTTP requests to different tools whenever a user triggers an event."
  - url: https://docs.woopra.com/docs/custom-actions-and-visitor-data
    quotes:
      - "Woopra has three data scopes or types of data that it tracks: event or action data, session data (aka visit data ), and user data ."
      - "To track custom actions and identifying users requires some custom coding"
  - url: https://docs.woopra.com/docs/integrations
    quotes:
      - "Snippets include SDKs for Javascript, Android, iOS, Node.js, Python, Java, and PHP."
  - url: https://www.woopra.com/integrations
    quotes:
      - "Import current and historical data from HubSpot to enrich profiles and send data back to HubSpot"
      - "Import current and historical data from Salesforce to enrich profiles"
      - "Import your current historical Shopify orders"
  - url: https://www.woopra.com/pricing
    quotes:
      - "Starting at $999/mo"
      - "beginning at 5 million events per month"
      - "Woopra stores your data for 24 months, with optional extended retention available for AIRIS (Enterprise) plan."
      - "Each time a property is updated"
      - "Journey Reports"
      - "Attribution Reports"
      - "Retention Reports"
  - url: https://docs.woopra.com/docs/profile-id-system
    quotes:
      - "This can be a very complex process and it is not really reversible."
  - url: https://docs.woopra.com/reference/woopraidentify
    quotes:
      - "Calling identify() does not send anything to Woopra"
  - url: https://github.com/Woopra/browser-tracker/blob/0e4aea7e785b0dfa1856874014717c18bc0bb67b/src/tracker.js
    quotes:
      - "this._processQueue('config'); this._setupCookie();"
  - url: https://www.appier.com/en/press-media/appier-finalizes-acquisition-of-woopra-to-create-the-next-gen-ai-powered-customer-data-platform
    quotes:
      - "today announced that it has completed the acquisition of Woopra"
      - "next-gen, AI-powered Customer Data Platform 2022/10/11"
---

Woopra keeps a timeline for each person. A browser starts as an anonymous profile tied to a cookie. When your code sends an email or user ID, Woopra merges what it knows into one profile.[^1] Journey, trend, retention, cohort and attribution reports are built on those profiles.[^6] **Triggers** act on events as they arrive, for example by calling a webhook or running a script in the visitor's browser.[^2]

Data comes in three scopes: events, visits and user properties.[^3] It arrives through the JavaScript tracker, SDKs for mobile and servers,[^4] an HTTP API, imports, and integrations such as HubSpot, Salesforce and Shopify.[^5]

Appier bought Woopra in October 2022.[^10] It calls the Enterprise plan AIRIS,[^6] and AIRIS has its own help site, which is often more complete than Woopra's.

## Who it suits

- Software and ecommerce companies that want marketing, product and sales activity on one timeline per customer.
- Teams that will act on the data through triggers, not only report on it.
- Companies with a developer. Identifying people and tracking your own events takes code.[^3]

## When to use something else

- **A small site or a tight budget.** There is no free plan. Pro starts at [[fact:woopra#pro_price]] for [[fact:woopra#pro_events]].[^6]
- **Mostly anonymous traffic.** Page views and property changes all count toward the quota,[^6] so a content site pays for profiles it can never name.
- **Long history on a standard plan.** Pro keeps [[fact:woopra#pro_retention]]. Longer needs Enterprise.[^6]
- **Self-hosting or a guaranteed data region.** Woopra is a hosted service, and its documents [do not say where your data is stored](doc:woopra/setup/consent#where-the-data-goes).

## What surprises people

- The tracker sets its cookie as soon as it loads, before you track anything.[^9] That matters for [consent](doc:woopra/setup/consent).
- `identify()` sends nothing by itself.[^8] Follow it with `track()` or `push()`.
- Merging two profiles cannot really be undone.[^7]
- The highest identifier wins. Two profiles with different IDs stay apart even if the email matches.[^1]

Start with [Install](doc:woopra/setup/install).
