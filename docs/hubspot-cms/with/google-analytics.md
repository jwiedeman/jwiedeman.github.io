---
title: Google Analytics on HubSpot
summary: "HubSpot has a Measurement ID setting that obeys its cookie banner; code pasted in the header does not."
status: reviewed
checked: 2026-12-16
sources:
  - https://knowledge.hubspot.com/website-pages/integrate-google-analytics-with-hubspot-content
---

There are two ways to connect them, and they behave differently.

| | Measurement ID setting | Code in Site Header HTML |
|---|---|---|
| Where | Settings > Content > Pages > **Integrations** tab > **Integrate with Google Analytics 4** | Settings > Content > Pages > **Site header HTML** |
| Plan | The only option on Marketing Hub Starter without Content Hub | Marketing Hub Professional or Enterprise |
| Scope | One domain or all domains | A domain, one blog, or one page |
| HubSpot cookie banner | Obeyed: with opt-in consent, the tag runs only for visitors who accept | Ignored: the tag runs for everyone unless you add your own consent logic |
| Custom configuration | None | Full |

Use the setting unless you need custom configuration. Use one method only. If both are on, every page view is sent twice.

## Payment pages

Both methods also add tracking to HubSpot's payment checkout page, for payment links and quotes. Turn that off in the payments settings if you do not want it.

## Conflicting settings

A domain's own setting takes priority over **Default settings for all domains**. If one domain reports to the wrong property, look there first.

## Data that will not match

HubSpot keeps its own traffic analytics. Both tools count the same visits under different rules, so treat the difference as normal and pick one as the reference.
