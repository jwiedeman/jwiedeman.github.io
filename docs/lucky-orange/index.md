---
title: Lucky Orange
summary: Lucky Orange records sessions and builds heatmaps, form reports and funnels, and adds live chat and surveys, from one script; plans differ mainly in monthly sessions.
status: proven
checked: 2026-12-22
sources:
  - url: https://www.luckyorange.com/pricing
    quotes:
      - "We like to keep it simple with all features available on all plan levels, but you can add extra storage, websites and more."
      - "3,500 monthly sessions"
      - "10,000 monthly sessions"
      - "Build $39 /mo"
      - "Expand $249 /mo"
      - "Scale $1,049 /mo"
      - "Enterprise Custom Starts with 700,000+ monthly sessions"
      - "90, 180 or 365 days available"
      - "Team Members Unlimited"
      - "Discovery AI Add-On"
  - url: https://help-preview.luckyorange.com/article/364-how-much-does-lucky-orange-cost
    quotes:
      - "your seven-day free trial begins after you provide a valid credit card"
      - "Additional sites can be purchased for $5 per site per month. All sites on your plan will share the sessions associated with your plan."
      - "you are on the Expand plan with 45,000 monthly sessions"
      - "Free plans are the only plan that can’t extend their data storage."
      - "you will stop tracking visitors and will be unable to display surveys and announcements or use live chat"
      - "your plan will automatically be upgraded to the next plan"
      - "Discovery AI is an optional add on to your plan."
  - url: https://help-preview.luckyorange.com/article/295-how-to-use-keep-me-tracking
    quotes:
      - "Build (5,000 sessions/month)"
      - "Grow (15,000 sessions/month)"
  - url: https://help-preview.luckyorange.com/article/342-what-information-does-lucky-orange-collect-about-my-visitors
    quotes:
      - "Lucky Orange captures the original HTML the visitor was shown. This includes capturing any changes to that HTML, as well as user input like mouse movements, scrolls and touch events."
      - "Console logs including errors, warnings and info"
      - "capturing raw HTML and the changes to it rather than capturing graphical pixels"
      - "all visitor keystrokes are replaced with an asterisk before any data is collected"
      - "this feature can’t be disabled regardless of whether the field is sensitive"
  - url: https://help-preview.luckyorange.com/article/460-what-platforms-aren-t-compatible-with-lucky-orange
    quotes:
      - "Lucky Orange is currently only compatible with websites and web-based apps"
  - url: https://help-preview.luckyorange.com/article/463-moving-from-classic-what-s-new-in-lucky-orange
    quotes:
      - "Discovery is your AI-powered optimization assistant, and is only available in the current version of Lucky Orange."
      - "Page Insights also provides you with a summary of the frustration events"
      - "Announcements allow you to share important information"
      - "Conversion Funnels in Lucky Orange graduates from a dashboard widget to a full-fledged feature"
  - url: https://developers.luckyorange.com/libraries/browser
    quotes:
      - '<script async defer src="https://tools.luckyorange.com/core/lo.js?site-id=YOUR-SITE-ID"></script>'
      - "Sessions and visitor profiles will be created for any new visitors to your website."
  - url: https://developers.luckyorange.com/libraries/browser/cookies-storage
    quotes:
      - "Identifies the visitor using a unique ID."
      - "Lucky Orange never uses third-party cookies."
  - url: https://help-preview.luckyorange.com/article/278-how-to-install-in-shopify
    quotes:
      - "Visit the Lucky Orange app in the Shopify App Store"
  - url: https://help-preview.luckyorange.com/article/282-how-to-use-roles-and-permissions
    quotes:
      - "Analytics: Includes analyzing Dynamic Heatmaps, Form Analytics and Funnels"
  - url: https://help-preview.luckyorange.com/article/296-how-does-the-free-plan-work
    quotes:
      - "You can downgrade during your trial or from a paid plan to our free plan."
      - "100 monthly sessions"
  - url: https://help-preview.luckyorange.com/article/270-compliance-faq
    quotes:
      - "As Lucky Orange prohibits the transmission of sensitive data (personal health data or PHI as defined by HIPAA) through the Service, Lucky Orange is unable to sign and/or accept Business Associate Agreements."
  - url: https://apps.shopify.com/lucky-orange
    quotes:
      - "Launch $19 / month or $182.40/year and save 20% Features 500 sessions/month"
      - "Grow $89 / month or $854.40/year and save 20% Features 10,000 sessions/month"
---

Lucky Orange is a website tool that records visitor sessions and shows them as replays and heatmaps. It also has form analytics, conversion funnels, page insights, live chat, surveys and announcements.[^1][^6][^10] An AI assistant called Discovery is a paid add-on.[^2][^6] There is also a Shopify app.[^9]

Two products share the name. This book covers the current one, with the `lo.js` script and the `LO` JavaScript object.[^7] Its predecessor has [a page of its own](doc:lucky-orange/history/timeline), Lucky Orange Classic.

## How it works

1. You add a site and get a site ID and a one-line script, loaded from `tools.luckyorange.com`.[^7]
2. For each new visitor it creates a profile and a session,[^7] and identifies the browser with a first-party `lo-uid` cookie.[^8] You can hold recording back until the visitor [consents](doc:lucky-orange/setup/consent).
3. It captures the page's HTML and every change to it, plus mouse movements, scrolls, touches and console logs. Playback is rebuilt from that, not from video.[^4]
4. Every keystroke is replaced with an asterisk before it is collected. You cannot turn that off.[^4]

## What it costs

| Plan | Sessions a month | Price a month, billed yearly | Billed monthly |
|---|---|---|---|
| Free | [[fact:lucky-orange#free_sessions]] | $0 | $0 |
| Launch (Shopify only) | 500 | $15.20 | $19 |
| Build | 3,500 | $32 | $39 |
| Grow | 10,000 | $72 | $89 |
| Expand | From 50,000 | $199 | $249 |
| Scale | From 300,000 | $839 | $1,049 |
| Enterprise | From 700,000 | Custom | Custom |

The rows from Build up are the public pricing page in December 2026.[^1] Launch and the monthly price of Grow come from the Shopify App Store listing, which bills Launch at $182.40 a year.[^13] The free plan is described in the help center,[^11] which still gives other allowances for the paid ones: 5,000 sessions for Build, 15,000 for Grow,[^3] 45,000 for Expand.[^2] Check the number in your own account before you commit.

Features and unlimited team members are the same on every plan the pricing page compares.[^1] A trial lasts seven days and starts once you give a credit card.[^2] Extra sites cost $5 a month each and share the plan's sessions.[^2] Data is kept for [[fact:lucky-orange#base_storage]]; paid plans can buy more, up to 365 days.[^1][^2]

When the sessions run out, recording, chat and surveys all stop, unless Keep Me Tracking moves you to the next plan automatically.[^2] [Limits](doc:lucky-orange/reference/limits) explains both.

## When to use something else

- **Native apps.** It works only on websites and web apps.[^5] [Install](doc:lucky-orange/setup/install#where-it-does-not-work) lists the platforms it cannot track.
- **Seasonal comparisons.** Sixty days of storage is too short unless you pay for more.
- **You need to see what people type**, such as searches that found nothing. Lucky Orange never records it.[^4]
- **Health data.** Its terms forbid sending it, and it will not sign a HIPAA agreement.[^12] See [Masking](doc:lucky-orange/setup/masking#data-you-may-not-send).

Start with [installing the script](doc:lucky-orange/setup/install).
