---
title: "Install and set up"
summary: Put Chartbeat's snippet, with your numeric uid and your site ID as domain, in the head of every page after the canonical link; it loads chartbeat.js asynchronously and starts pinging.
status: proven
checked: 2026-12-22
sources:
  - url: https://docs.chartbeat.com/cbp/tracking/standard-websites/our-javascript
    quotes:
      - "loaded in your site's global header before the closing <head> tag, after the rel=\"canonical\" link element in your HTML"
      - "should be assigned to your site ID as it appears in your Chartbeat account — usually your website's root domain"
      - "the domain variable must be set correctly to the site name(s) in your Chartbeat account for your traffic data to begin populating"
      - "e.src = '//static.chartbeat.com/js/chartbeat.js';"
      - "it will begin making requests to ping.chartbeat.net every 15 seconds"
      - "For websites that will make use of our Headline Testing and/or Video Tracking integrations, the above snippet will need to be modified."
  - url: https://docs.chartbeat.com/cbp/tracking/standard-websites/configuration-variables
    quotes:
      - "three to six digits in length. A single organization in Chartbeat with multiple sites has only one UID"
      - "you can request it from your Chartbeat Account Executive, Customer Success representative, or the Technical Solutions team at support@chartbeat.com"
      - "If section or author variables are left unpopulated, your teams will not be able to utilize our section and author dashboard filters"
  - url: https://docs.chartbeat.com/cbp/tracking/standard-websites/alternative-integrations-web
    quotes:
      - "We do not currently offer pre-built templates with our standard JavaScript tracking snippet for any tag manager platforms."
      - "it is acceptable for sites that are not making use of our Headline Testing functionality to load our full JavaScript snippet in the <body>"
      - "there's a portion of our JavaScript code that needs to load in the <head>"
      - "the first snippet being implemented directly in your source code, after canonical URLs are defined"
      - "We've since adjusted our default implementation to load our script early in the <head> to ensure we capture brief user pageviews which end prior to page load completion."
      - "This snippet includes code that delays chartbeat.js from being called until the page has finished loading"
  - url: https://docs.chartbeat.com/cbp/tracking/standard-websites/qa-web-integration
    quotes:
      - "set to your staging site ID (e.g. staging.mysite.com) when running on staging"
      - "contact support@chartbeat.com and we'll get it added for you"
      - "Our Implementation Review lets Admin users view data snapshots from the latest full calendar day we have on hand."
      - "The site id, or \"host\" where your site's traffic data will appear in your Chartbeat account."
      - "A comma-delimited list of sections received from the page"
      - "A comma-delimited list of authors received from the page"
      - "View the Platform Audit and Traffic Audit Tabs"
  - url: https://docs.chartbeat.com/cbp/tracking/google-amp/alternative-amp-integration
    quotes:
      - "Google Tag Manager's pre-built Chartbeat tag template for AMP"
  - url: https://docs.chartbeat.com/cbp/tracking/standard-websites/additional-page-metadata
    quotes:
      - "Chartbeat uses a web scraper that makes an HTTP GET request to the page’s URL"
      - "Some of this data is now being used in our Topics and Categories tabs in the Historical Dashboard."
      - "JSON-LD (recommended)"
order: 1
---

To install Chartbeat, put its snippet in the head of every page, with your account ID as `uid` and your site ID as `domain`.[^1]

## Get two values from Chartbeat

- **`uid`**: your organization's account ID, three to six digits, the same on all your sites. Ask your account contact or support@chartbeat.com.[^2]
- **`domain`**: the site ID exactly as it appears in your account, usually the root domain. No data appears until it matches.[^1]

## Add the snippet

Place it in the head of every page, after the `<link rel="canonical">` element:[^1]

```html
<script type='text/javascript'>
(function() {
  /** CONFIGURATION START **/
  var _sf_async_config = window._sf_async_config = (window._sf_async_config || {});
  _sf_async_config.uid = 12345; // your account ID
  _sf_async_config.domain = 'example.com'; // your site ID
  _sf_async_config.useCanonical = true;
  _sf_async_config.useCanonicalDomain = true;
  _sf_async_config.flickerControl = false;
  _sf_async_config.sections = ''; // page section(s)
  _sf_async_config.authors = ''; // page author(s)
  /** CONFIGURATION END **/
  function loadChartbeat() {
    var e = document.createElement('script');
    var n = document.getElementsByTagName('script')[0];
    e.type = 'text/javascript';
    e.async = true;
    e.src = '//static.chartbeat.com/js/chartbeat.js';
    n.parentNode.insertBefore(e, n);
  }
  loadChartbeat();
})();
</script>
```

Chartbeat's published snippet with placeholder values; not run. Fill `sections` and `authors` from your CMS. Without them the section and author filters do not work.[^2] Headline testing and [video tracking](https://docs.chartbeat.com/cbp/feature-integrations/video-engagement) each need a modified snippet.[^1] The rest is in [configuration variables](doc:chartbeat/reference/config-variables).

If your site has an older Chartbeat snippet near the end of the `<body>`, replace it. That version waited for the page to finish loading, so it missed readers who left sooner.[^3]

## Tag managers

Chartbeat has no ready-made template for the web snippet. Paste it into a custom HTML tag and fire it as early as possible. Loading it in the `<body>` is acceptable unless you test headlines.[^3] The template you may find in Google Tag Manager is for AMP containers.[^5]

Headline testing needs part of the code in the page's own source, in the head. Chartbeat's [two-snippet setup](https://docs.chartbeat.com/cbp/tracking/standard-websites/alternative-integrations-web) puts the account settings and `chartbeat_mab.js` there and leaves the rest to the tag manager.[^3]

## Sites that change pages without reloading

The snippet counts one page per load. Add [virtual page calls](doc:chartbeat/setup/single-page-apps) for a single-page app or infinite scroll.

## Test it

1. On staging, set `domain` to a separate site ID such as `staging.example.com`, so tests stay out of the live numbers. Chartbeat has to add that site to your account first.[^4]
2. Load a page and filter the network panel for `chartbeat`. You should see `chartbeat.js`, then a request to `ping.chartbeat.net` every 15 seconds.[^1] Keep scrolling while you watch: the script [slows down when nobody is active](doc:chartbeat#how-it-works).
3. Open a ping and read its parameters: `h` is the site ID, `p` the page path, `g` the account ID, `g0` the sections and `g1` the authors.[^4]
4. The next day, have an Admin open **Settings → Implementation Review** and check the Platform Audit and Traffic Audit tabs. They cover the last full day.[^4]

## Let the scraper in

Chartbeat also fetches your article pages with its own scraper to read their metadata, JSON-LD by preference. The result feeds the Topics and Categories tabs in the Historical dashboard.[^6] If those tabs are empty, check whether a firewall or bot filter turns the scraper away.
