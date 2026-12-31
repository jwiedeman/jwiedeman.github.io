---
title: Chartbeat
summary: Chartbeat is paid, real-time content analytics for news and media sites; it measures how many people are on each article right now and how long they actively engage, and tests homepage headlines.
status: proven
checked: 2026-12-22
sources:
  - url: https://chartbeat.com
    quotes:
      - "Track every page on all your sites to understand what’s driving website traffic and reader engagement in every moment"
      - "Chartbeat measures content performance on publisher websites and apps using metrics like engaged time, referral traffic sources, scroll depth, and recirculation"
      - "measure scroll depth, view articles’ ranked performance, and see which content is over- or under-performing by placement"
  - url: https://chartbeat.com/product/dashboards/
    quotes:
      - "Engaged Time measures how long readers are actively interacting with your content via scrolling or clicking."
      - "Give your newsroom a clear, high-level view of audience data and content performance with large-format displays."
      - "Chartbeat guarantees 13 months of historical data as standard."
  - url: https://docs.chartbeat.com/cbp/tracking/standard-websites/our-javascript
    quotes:
      - "it will begin making requests to ping.chartbeat.net every 15 seconds"
      - "The first ping of a given page session registers a pageview in Chartbeat"
      - "Sets a list of configuration variables that determine how we track your site."
  - url: https://docs.chartbeat.com/cbp/tracking/standard-websites/alternative-integrations-web
    quotes:
      - "publishers who use our service can set first-party cookies on their sites using Chartbeat code, or they can run in cookieless mode"
  - url: https://docs.chartbeat.com/cbp/tracking/standard-websites/qa-web-integration
    quotes:
      - "Please note that a 5-10% difference between platforms is generally expected."
  - url: https://chartbeat.com/product/chartbeat-pricing/
    quotes:
      - "Talk to Sales"
      - "Choice of One Performance Suite"
      - "On-page digital overlay with click-through data and scroll depth"
      - "integration into your existing data ecosystem using Datastream"
  - url: https://docs.chartbeat.com/datastream/getting-started/what-is-datastream
    quotes:
      - "Chartbeat sets up and transfers this data to your warehouse, so you can use it as you wish and own it in perpetuity"
  - url: https://static.chartbeat.com/js/chartbeat.js
    quotes:
      - "function vc(a){var b=a.X,b=b?Math.min(b*2,16):1;a.X=b}"
      - "this.sa<this.X&&!a?this.sa++"
  - url: https://www.prnewswire.com/news-releases/cuadrilla-capital-acquires-chartbeat-301592140.html
    quotes:
      - "today announced that it has acquired Chartbeat, Inc."
---

Chartbeat is real-time website analytics built for newsrooms. It shows editors which pages are being read at this moment, where readers came from, how far they scroll and whether they go on to another page.[^1] Beside pageviews it reports **engaged time**: how long readers are scrolling or clicking, not how long a tab was open.[^2]

The company behind it is Chartbeat, Inc., which the investment firm Cuadrilla Capital bought in [2022](doc:chartbeat/history/timeline).[^9]

Editors see it on the Real-Time dashboard, on large newsroom screens (the Big Board)[^2] and as an overlay on their own pages[^6] (the Heads Up Display), which shows which stories do better or worse than expected for their position.[^1]

## How it works

1. A [snippet on every page](doc:chartbeat/setup/install) sets your account ID, site ID, sections and authors, then loads `chartbeat.js`.[^3]
2. The script sends a ping [[fact:chartbeat#ping_interval]]. The first counts the pageview; later ones report how long the reader stays engaged.[^3] When the reader is idle the script skips more and more pings, so the gaps grow to several minutes. Chartbeat's guide does not mention this; we read it in the script.[^8]
3. Real-time dashboards show readers now. The Historical dashboard goes back [[fact:chartbeat#history_kept]].[^2]

The script uses first-party cookies only, and has a [cookieless mode](doc:chartbeat/setup/consent).[^4]

## Who it suits

Publishers with editors who decide what to promote minute by minute, and subscription publishers who want to know [which articles lead readers to pay](doc:chartbeat/setup/track-events).

## When to use something else

- **You are not a publisher.** The metrics are about reading. They say little about a shop or a software product.
- **You need long history.** Anything older than the standard period needs [Data Lab or your own copy](doc:chartbeat/admin/data-retention). Datastream delivers the raw data to your warehouse, to keep for good.[^7]
- **You need one set of numbers.** Chartbeat calls a 5 to 10% difference from other platforms normal.[^5]
- **You want to sign up and try it.** Every plan is sold through the [sales team](doc:chartbeat/admin/plans), and headline testing, conversion and raw data are "performance suites" that the basic plan leaves out.[^6]
