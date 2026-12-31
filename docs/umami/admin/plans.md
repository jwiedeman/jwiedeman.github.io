---
title: Plans and pricing
summary: Self-hosted Umami is free; Umami Cloud has a free Hobby tier (100K events, 1 site, 6 months of data), Pro at $20 a month and Business at $200 a month. Every stored event property counts as an event.
status: proven
checked: 2026-12-22
sources:
  - url: https://umami.is/pricing
    quotes:
      - "Hobby $0/ month"
      - "You can also self-host Umami for free."
      - "Pro Most popular $20/ month"
      - "Business $200/ month"
      - "Events (included) 100K 1 million 10 million Custom"
      - "Additional events Not included $0.00003 per event $0.00002 per event Custom"
      - "Websites 1 Up to 20 Unlimited Unlimited"
      - "Team members Not included Up to 10 Unlimited Unlimited"
      - "Data retention 6 months 2 years 5 years Custom"
      - "Session replays (included) Not included Not included 5,000 Custom"
      - "Additional replays Not included Not included $0.005 per replay Custom"
      - "Data import Not included Included Included Included"
      - "Streaming API Not included Not included Included Included"
      - "Heatmaps Not included Not included Included Included"
      - "Annual billing is available on Enterprise contracts."
      - "White-labeling Not included Not included Included Included"
      - "Single sign on (SAML SSO) Not included Not included Not included Included"
      - "Try 14-day free trial"
      - "On Hobby, data collection pauses until next month or until you upgrade."
      - "On Pro and Business, additional events are billed at your plan's per-event rate."
      - "Changes take effect on your next billing cycle."
      - "Cloud also includes additional features like email reports and the streaming API that are not available in the self-hosted version."
  - url: https://umami.is/docs/cloud/faq
    quotes:
      - "Each website hit or custom event counts as one event, and each event data property stored counts as one event."
      - "Session data you store also counts toward your usage."
      - "At the end of the trial, you will be billed the regular amount."
  - url: https://umami.is/docs/cloud/subscription
    quotes:
      - "If estimated cost exceeds the budget, Umami stops recording events until the next billing period, or until you raise or remove the budget."
      - "Click Manage budget to set a monthly spending budget in USD."
      - "Not available on annual plans, since those are prepaid."
      - "$10 per month for every 20 websites"
      - "$10 per month for every 10 members"
      - "10 members per team, including the owner"
      - "If you pay monthly for the Pro plan, you can raise its limits with add-ons."
  - url: https://umami.is/docs/cloud
    quotes:
      - "API access Pro, Business, and Enterprise Included"
      - "The open-source platform and Umami Cloud share the same analytics features."
      - "Links Pro, Business, and Enterprise Included"
      - "MCP Pro, Business, and Enterprise Included (v3.4 or later, disabled by default)"
      - "Email reports Pro, Business, and Enterprise Cloud only"
      - "Heatmaps Business and Enterprise Included (v3.2 or later)"
  - url: https://umami.is/docs/cloud/usage
    quotes:
      - "Total usage and percentage split between Events, Event data, and Session data."
      - "Navigate to Usage to view your usage details."
order: 1
---

Umami is free if you host it yourself. Umami Cloud has a free plan for up to 100,000 events a month, and paid plans at $20 and $200 a month:[^1]

| Plan | Price | Events a month | Extra events | Websites | Members per team | Data kept |
|---|---|---|---|---|---|---|
| Hobby | Free | 100K | Not sold | 1 | No teams | 6 months |
| Pro | $20 | 1 million | $0.00003 each | 20 | 10 | 2 years |
| Business | $200 | 10 million | $0.00002 each | Unlimited | Unlimited | 5 years |
| Enterprise | Quote | Custom | Custom | Unlimited | Unlimited | Custom |

Pro adds teams, tracking links, the API, the MCP server and email reports.[^4] Business adds heatmaps, white-labeling, the streaming API and session replays: 5,000 replays are included and each further one costs $0.005. Single sign-on needs Enterprise.[^1]

## Event properties count as events

A page view or custom event counts as one event, and so does every property you store with it. Session data counts too.[^2] A purchase event with four properties therefore uses five events of your allowance, not one. If you send rich events, estimate from properties, not page views.

**Settings → Usage** shows how your total splits between events, event data and session data.[^5] Look there before you upgrade: dropping a property nobody reports on may be enough.

## Overage and budgets

Hobby stops collecting data at 100K events until the next month or until you upgrade.[^1] Nothing on your site changes when that happens, so a sudden flat line late in the month is the sign to look for.

Pro and Business keep collecting and bill the extra events.[^1] On a monthly plan you can set a ceiling with **Settings → Billing → Manage budget**, but when the estimate passes it, Umami stops recording until the next billing period or until you raise it.[^3] That is a gap in your data, so set the budget for a runaway script, not for a good month. Annual plans have no budget setting.[^3] The pricing page now offers annual billing only on Enterprise contracts.[^1]

## Raising Pro's limits

On monthly Pro you can add 20 websites or 10 members for $10 a month each. The ten included members are per team and include the owner.[^3]

Pro and Business start with a 14-day trial,[^1] which turns into a paid plan if you do not cancel.[^2] Upgrades, downgrades and cancellations take effect at the next billing cycle.[^1]

## Self-hosted

The free version has the same analytics features as Cloud. Email reports and the streaming API are Cloud only.[^1] You pay for the server, PostgreSQL and your own time: see [self-hosting](doc:umami/setup/self-host).
