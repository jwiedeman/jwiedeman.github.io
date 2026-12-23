---
title: Google Analytics on HubSpot
summary: "HubSpot has a Measurement ID setting that obeys its cookie banner; code pasted in the header does not."
status: proven
checked: 2026-12-22
sources:
  - url: https://knowledge.hubspot.com/website-pages/integrate-google-analytics-with-hubspot-content
    quotes:
      - "Accounts with a Marketing Hub Starter account and without a Content Hub subscription can only integrate using a Measurement ID."
      - "A Marketing Hub Professional or Enterprise subscription is required to add Google Analytics tracking to a domains site header HTML."
      - "This method also supports tracking only a specific blog or page."
      - "Use this method to integrate Google Analytics with individual domains or with all domains."
      - "Click the Integrations tab."
      - "select the Integrate with Google Analytics 4 checkbox"
      - "the Google Analytics script will only run for visitors who opt in to being tracked"
      - "a Google Analytics tracking code added via header HTML can't be controlled by the HubSpot consent banner. By default, it'll record data on visitors regardless of their opt in status."
      - "This method is also recommended if you're using a customized Google Analytics script."
      - "Google Analytics will add tracking to the payment checkout page automatically. This helps track payments for both payment links and quotes. To turn this tracking off, update your payments settings."
      - "a domain's specific settings will take priority over the general default settings"
  - url: https://knowledge.hubspot.com/privacy-and-consent/support-google-consent-mode-v2
    quotes:
      - "Integrate with Google Analytics 4 (supports advanced consent mode) with your Measurement ID or Google Tag Manager (supports basic consent mode) with your GTM ID natively in your HubSpot account."
      - "Use HubSpot's opt-in cookie consent banner."
      - "you must implement Consent Mode manually"
      - "you can add Google Analytics as a tag to Google Tag Manager. Then, it will load with basic consent mode through HubSpot's Google Tag Manager integration."
  - url: https://knowledge.hubspot.com/reports/why-do-hubspot-and-google-analytics-not-match
    quotes:
      - "HubSpot still counts an anonymous view, but the Google Analytics script will not be loaded and a view will not be counted in Google Analytics"
      - "The HubSpot tracking code is automatically prevented from firing on preview pages within your HubSpot tools"
      - "because the Google Analytics tracking code is added to the header HTML of a HubSpot page, it may count sessions to these in-app pages"
      - "Sessions are restarted at midnight in the account's timezone."
      - "these two numbers are not expected to match exactly"
      - "if the source of a visitor's session changes due to them interacting with an ad, cta, link in an email etc., a new session will be created"
---

There are two ways to connect them directly, and they behave differently.

| | Measurement ID setting | Code in Site Header HTML |
|---|---|---|
| Where | Settings > Content > Pages > **Integrations** tab > **Integrate with Google Analytics 4**[^1] | Settings > Content > Pages > **Site Header HTML**[^1] |
| Plan | The only option on Marketing Hub Starter without Content Hub[^1] | Marketing Hub Professional or Enterprise, according to this article.[^1] HubSpot's Tag Manager article [also allows paid Content Hub plans](doc:hubspot-cms/setup/add-scripts#every-page-on-a-domain) |
| Scope | One domain or all domains[^1] | A domain, one blog, or one page[^1] |
| HubSpot cookie banner | Obeyed if the banner requires opt-in[^1] | Ignored: the tag runs for everyone unless you add your own consent logic[^1] |
| Consent mode | Built in, with HubSpot's opt-in banner[^2] | You build it[^2] |
| Customized script | No | Yes[^1] |

Use the setting unless you need a customized script. Use one method only, and neither if your Tag Manager container already sends page views. Two active tags count each page view twice.

## What happens when a visitor declines

HubSpot's articles disagree. Two say that the script does not load at all.[^1][^3] A third says that the setting supports advanced consent mode,[^2] in which [Google's tags run and send cookieless pings](doc:google-tag-manager/setup/consent#choose-basic-or-advanced). If the difference matters to your privacy team, test it: decline the banner in a private window and look for requests to `google-analytics.com` in the Network panel.

If you want basic consent mode, HubSpot's advice is to run Google Analytics as a tag inside its [Tag Manager integration](doc:hubspot-cms/with/google-tag-manager) instead.[^2]

## Payment pages

Both methods also add tracking to HubSpot's checkout page, for payment links and quotes. You can turn that off in the payments settings.[^1]

## Conflicting settings

A domain's own setting takes priority over **Default settings for all domains**.[^1] If one domain reports to the wrong property, look there first.

## Why the numbers differ from HubSpot's

HubSpot says that the two are not expected to match.[^3] The causes that are particular to this pair:

- **Declined consent.** HubSpot still counts an anonymous view, while Google Analytics connected through the setting gets nothing.[^3]
- **Previews.** HubSpot's tracking does not run in editors and previews. Google Analytics code in the header may, so your own staff inflate it. Filter internal traffic in Google Analytics.[^3]
- **Sessions.** HubSpot starts a new session at midnight in the account's time zone, and whenever the visitor's source changes, for example through a link in an email.[^3]

Compare trends, not totals, and pick one tool as the reference.
