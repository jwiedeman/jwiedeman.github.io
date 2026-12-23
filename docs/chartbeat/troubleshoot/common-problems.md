---
title: Common problems
summary: Chartbeat faults by symptom, with cause and fix, from an empty dashboard and duplicate pages to missing sections and authors, a hidden page, and numbers that disagree with GA4.
status: proven
checked: 2026-12-22
sources:
  - url: https://docs.chartbeat.com/cbp/tracking/standard-websites/our-javascript
    quotes:
      - "the domain variable must be set correctly to the site name(s) in your Chartbeat account for your traffic data to begin populating"
      - "The first ping of a given page session registers a pageview in Chartbeat"
  - url: https://docs.chartbeat.com/cbp/tracking/standard-websites/configuration-variables
    quotes:
      - "Duplicate page tracking is a common issue for web analytics implementations, frequently caused by inconsistent page paths"
      - "should ensure that we properly aggregate data for pages across your mobile and desktop"
      - "10 sections max per page, 63 characters per section"
      - "it is recommend to avoid this character when defining these variables"
      - "you may alternatively use our custom path variable to assign custom Chartbeat page paths"
      - "This is usually the root domain without http or 'www.' prepended."
  - url: https://docs.chartbeat.com/cbp/tracking/standard-websites/single-page-apps
    quotes:
      - "our tracker will attribute the values received from the user's previous page to this new pageview"
      - "virtualPage should never be called when a user initially arrives on a page from an external source"
  - url: https://docs.chartbeat.com/cbp/tracking/standard-websites/qa-web-integration
    quotes:
      - "Please note that a 5-10% difference between platforms is generally expected."
      - "Each unique t-key value represents a separate pageview in your Chartbeat data."
      - "Check for duplicate page entries in this list"
      - "The test Site will have to be added to your organization's Chartbeat account"
  - url: https://docs.chartbeat.com/cbp/tracking/standard-websites/alternative-integrations-web
    quotes:
      - "calling our tracking script later in the page load sequence may cause missed visitor pageviews which start and end prior to page load completion"
      - "Cookies are required for Headline and Image Testing, Conversion attribution methods, as well as our Unique Visitors and Visitor Frequency metrics."
  - url: https://static.chartbeat.com/js/chartbeat.js
    quotes:
      - '"pingServer","ping.chartbeat.net"'
      - 'c=new Image(1,1);if(b)c.onerror=b;c.src=a'
      - 'this.k.create("_SUPERFLY_lockout","1",600)'
      - '"mabServer","mabping.chartbeat.net"'
  - url: https://static.chartbeat.com/js/chartbeat_mab.js
    quotes:
      - '//mab.chartbeat.com/mab_strategy/headline_testing/get_strategy/'
      - 'new p.XMLHttpRequest'
  - url: https://docs.chartbeat.com/cbp/feature-integrations/testing/homepage-testing-code
    quotes:
      - "should be loaded in the ​<head> on any page where tests will be conducted"
      - "If your site uses our optional noCookies configuration variable set to true to disable Chartbeat's first-party cookies, Headline and Image Testing will not work."
      - "these variables must be initialized after the rel=canonical element loads"
  - url: https://docs.chartbeat.com/cbp/feature-integrations/testing/flicker-and-flicker-control
    quotes:
      - "we will immediately add a style tag to the page with that id, with one rule that sets the <body> visibility to hidden"
  - url: https://docs.chartbeat.com/cbp/api/historical-api/metrics-dimensions-filters
    quotes:
      - "A count of the number of unique cookies who visited the page."
---

## No data in the dashboard

| Cause | Fix |
|---|---|
| `domain` does not match a site in your account[^1] | Use the site ID exactly as Chartbeat lists it, usually without `www.`[^2] |
| The site, often a staging one, was never added to your account | Ask support@chartbeat.com to add it[^4] |
| A consent tool or Content Security Policy blocks it | Allow the hosts below |

The tracker loads from `static.chartbeat.com` and sends its pings as image requests to `ping.chartbeat.net`,[^6] so a policy needs the first under `script-src` and the second under `img-src`. If you use the EU proxy, add `pong.chartbeat.net` to `img-src`. Headline tests also need `mab.chartbeat.com` under `connect-src`, for the list of running tests,[^7] and `mabping.chartbeat.net` under `img-src`, for the results.[^6]

When pings keep failing, the script sets a `_SUPERFLY_lockout` entry and stays silent for ten minutes.[^6] After fixing a policy, clear cookies and local storage before you test again.

## The same article appears several times

Chartbeat groups pageviews by path, so tracking parameters and `m.` or `www.` hosts can split one story into several. Set `useCanonical` and `useCanonicalDomain` to `true` and give every version the same canonical link. If you have no canonical links, send a fixed `path`.[^2] The snippet must come after the canonical link in the head.[^8]

## Sections or authors are missing or wrong

The variables are empty, contain the `|` character, or exceed 10 values or 63 characters each.[^2] If an article shows the *previous* article's author, a `virtualPage` call left the field out; [send an empty string](doc:chartbeat/setup/single-page-apps).[^3]

## Pageviews are off in a single-page app

Too high: `virtualPage` also runs on the landing page, which the script counts by itself.[^3] Too low: it never runs. In the network panel, each new value of `t` in the pings is one pageview.[^4]

## Chartbeat and GA4 disagree

Chartbeat calls a 5 to 10% difference between platforms normal.[^4] Beyond that, look for these:

- Chartbeat loads late in the page. Visits that end before it loads are missed.[^5]
- Consent. A pageview is Chartbeat's first ping,[^1] which [cookieless visitors](doc:chartbeat/setup/consent) send too, while GA4 may be held back for the same people.
- Uniques are counted by cookie,[^10] so cookieless visitors are missing from them.
- You are comparing concurrents with pageviews. Concurrents are people on the page now: one long read is one concurrent for many minutes and one pageview.

## Headline tests never start

`chartbeat_mab.js` has to load in the `<head>` of the page, and the reader needs cookies. In cookieless mode tests do not run.[^8]

## The page is blank for a moment

`flickerControl` is missing from the snippet. The testing script then hides the whole `<body>` until it has swapped the headlines.[^9] Set it to `false`, or keep it `true` and follow Chartbeat's flicker guide to hide only the headlines.
