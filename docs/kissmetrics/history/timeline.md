---
title: Timeline
summary: Kissmetrics was started in 2008 by Hiten Shah and Neil Patel, was at the center of a 2011 cookie controversy, belonged to Sandstorm Analytics by 2023, and is now owned by Kissmetrics Holdings.
status: proven
checked: 2026-12-22
sources:
  - url: https://www.wired.com/2011/07/undeletable-cookie/
    quotes:
      - "KISSmetrics is a 17-person start-up founded in 2008"
      - "KISSmetrics used a number of methods to recreate cookies"
      - "The actual Flash/HTML5/Cache/Etags respawning code used by KISSmetrics on Hulu"
      - "We don't do it for tracking people across the web"
      - "any two sites using KISSmetrics to compare their databases"
      - "using something called ETags in the browser cache"
      - "Hulu cut ties with KISSmetrics on Friday"
      - "we have taken immediate action in suspending our use of KISSmetrics"
      - "confirmed that the research was correct"
      - "there was nothing illegal about the techniques it was using"
      - "Jul 29, 2011"
  - url: https://www.entrepreneur.com/article/226703
    quotes:
      - "Founded in 2009, KISSmetrics has grown exponentially"
      - "the company name incorporates the acronym \"Keep It Simple, Stupid.\""
      - "The company is the third startup for brothers-in-law Neil Patel and Hiten Shah."
      - "KISSmetrics has received a total of $6.4 million in funding from True Ventures, SoftTech VC and Polaris Ventures."
      - "May 23, 2013"
      - "other analytics companies have focused on high-level \"vanity\" metrics like page views and unique visitors"
      - "an easier way to track metrics like lifetime value and churn"
  - url: https://support.kissmetrics.io/docs/user-privacy
    quotes:
      - "First-party cookies only"
      - "This is the default for all users who use our Javascript."
  - url: https://support.kissmetrics.io/docs/can-i-use-the-javascript-library-on-multiple-domains
    quotes:
      - "This was enabled by default for all accounts created after October 2012"
  - url: https://support.kissmetrics.io/docs/gdpr-compliance
    quotes:
      - "as of March 31st, 2018 all products and services of Kissmetrics are GDPR compliant"
  - url: https://kissmetrics.io/terms
    quotes:
      - "Effective Date: December 28, 2023"
      - "The services are owned and operated by Sandstorm Analytics, Inc., dba Kissmetrics"
      - "Customer agreements previously with Metrics Enterprises Inc. transfer to parent company Sandstorm Analytics Inc."
  - url: https://www.prnewswire.com/news-releases/kissmetrics-acquires-sandstorm-analytics-to-power-new-gaming-focused-analytics-302417465.html
    quotes:
      - "Kissmetrics Holding Inc. has officially acquired the assets of Sandstorm Media Inc."
      - "finalized on April 1st, 2025"
      - "the last 2 years as the CEO of Kissmetrics"
      - "McGarry will step down as CEO of Kissmetrics following the transition"
      - "Evan Sforzo, who previously served as the Kissmetrics VP of Sales, will step in as CEO"
      - "a newly formed division: Kissmetrics Gaming"
  - url: https://kissmetrics.io/updates
    quotes:
      - "June 2026 In progress"
      - "Migrating reporting to a new engine"
      - "Targeting summer 2026 Planned"
      - "Kissmetrics v2 early access"
  - url: https://kissmetrics.io/privacy
    quotes:
      - "Effective Date: July 28, 2026"
      - "owned and operated by Kissmetrics Holdings Inc., dba Kissmetrics"
  - url: https://cases.justia.com/federal/district-courts/california/candce/3:2011cv03796/246031/108/0.pdf
    quotes:
      - 'Defendant Space Pencil, Inc., d/b/a KISSmetrics'
      - 'Dated: November 28, 2012'
      - 'it will not in the future use,'
      - 'to “respawn” or repopulate HTTP cookies or as an'
      - 'browsing activity and history, without reasonable notice and choice'
      - 'no release is provided by any Class Members except the named'
      - 'grants the incentive award of $2,500 to each named'
order: 1
---

| Date | Event |
|---|---|
| 2008 | Founded; based in the San Francisco Bay Area.[^1] A 2013 profile gives 2009 and names the founders as Hiten Shah and Neil Patel, brothers-in-law, on their third startup. The name, long written KISSmetrics, comes from "Keep It Simple, Stupid"[^2] |
| July 2011 | Berkeley researchers report that its code brings deleted cookies back. Hulu and Spotify suspend it[^1] |
| October 2012 | Accounts created after this date have subdomain-aware Event Manager rules on by default[^4] |
| November 2012 | A federal court approves the settlement of a class action over the cookies[^10] |
| May 2013 | Entrepreneur reports $6.4 million raised from True Ventures, SoftTech VC and Polaris Ventures[^2] |
| March 2018 | Kissmetrics states that its products comply with GDPR[^5] |
| December 2023 | Terms of use name Sandstorm Analytics, Inc. as the owner, and move customer agreements from an earlier company, Metrics Enterprises Inc., to it[^6] |
| April 2025 | Kissmetrics Holding Inc. buys the assets of Sandstorm Media Inc. and announces a gaming division. Evan Sforzo becomes chief executive, replacing Steve McGarry, who had run both companies[^7] |
| 2026 | Reports start moving to a new engine, and a rebuilt "v2" is announced with early access planned for the summer.[^8] The privacy policy of July 2026 names Kissmetrics Holdings Inc. as the owner[^9] |

The April 2025 announcement was titled as Kissmetrics acquiring Sandstorm. Read with the 2023 terms, it looks more like the sale of Kissmetrics by its parent to a new company. That is our reading; the announcement does not spell it out. We could not confirm who owned the product between the founders and Metrics Enterprises, or the price of any sale.

## The undeletable cookies of 2011

The library stored a visitor's ID in several places, including Flash, HTML5 storage and ETags in the browser cache, and used them to restore a cookie the visitor had deleted. Shah confirmed that the research was correct, said the methods were legal, and denied tracking people across the web. The researchers answered that a visitor got the same ID on different customers' sites, so two sites could compare what they knew.[^1]

A class action followed against Space Pencil, Inc., the company behind KISSmetrics. In the settlement, approved on November 28, 2012, it agreed not to use the browser cache, HTML5 storage, Flash or ETags to bring back cookies or replace them without reasonable notice and choice. The two named plaintiffs received $2,500 each, and other visitors kept their right to sue.[^10]

Current documentation says the JavaScript library uses only first-party cookies on your own domain.[^3] The episode still matters if you find KISSmetrics code from 2011 or earlier on a site.

## Why people chose it

Most analytics tools of the time counted page views and visitors. Patel and Shah wanted lifetime value and churn, and could not get them from Google Analytics, so they built around the individual user.[^2]
