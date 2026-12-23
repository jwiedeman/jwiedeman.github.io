---
title: Track conversions
summary: Chartbeat tracks subscriptions, registrations, newsletter signups and similar flows through its Conversion feature; load subscriptions.js after chartbeat.js, then call chartbeat('trackPaywallComplete') and the other event methods.
status: proven
checked: 2026-12-22
sources:
  - url: https://docs.chartbeat.com/cbp/feature-integrations/conversion/adding-subscriptions.js-to-your-site
    quotes:
      - "Note that this is an add-on feature, not included in all Chartbeat service plans."
      - "you can track a user’s journey starting at a paywalled article and continuing through the moment they subscribe"
      - "Our conversion snippet should be loaded in the ​<head> , after chartbeat.js, on all pages including articles and conversion flows."
      - "Only events fired after the subscriptions.js script loads will be tracked"
      - "Sites that are using our cookieless tracking or cookieDomain variable are also not supported at this time."
      - "see data in the Real-Time Dashboard and Heads-Up Display"
      - "(along with AMP), we cannot provide conversion tracking for these separate platform integrations at this time"
      - "'https://static.chartbeat.com/js/subscriptions.js'"
  - url: https://docs.chartbeat.com/cbp/feature-integrations/conversion/supported-conversion-flows
    quotes:
      - "We do not support flows that span multiple domains without redirect"
      - "We support flows that start and end on subdomains"
      - "ensure that you implement a redirect page back to the domain where the Shown event was fired, and call your Complete event there. Do not fire any events on the third-party pages."
  - url: https://docs.chartbeat.com/cbp/feature-integrations/conversion/integration-qa-steps-conversion
    quotes:
      - "Use the trackPaywallShown event on the article page associated with a paywall."
      - "The path associated with the trackPaywallShown event is used to determine the content a user last viewed prior to a conversion event."
      - "Call Complete events only after a successful conversion for all event tracking methods."
      - "If users can visit that page directly, your logic should first check that the user is completing a paywall flow"
      - "Select Network and filter for conversion_event"
      - "Download the last 500 conversion events and confirm that events are firing on the right paths"
      - "Navigate to the Conversions Audit Tab"
      - "you can submit multiple URLs or URL patterns (e.g. yoursite.com/account*) for pages you don't wish to see"
  - url: https://docs.chartbeat.com/cbp/tracking/mobile-app-sdks/ios-sdk/conversion-tracking
    quotes:
      - "Chartbeat's Conversion Tracking supports the following events"
  - url: https://docs.chartbeat.com/cbp/tracking/mobile-app-sdks/android-sdk/conversion-tracking
    quotes:
      - "Chartbeat's Conversion Tracking supports the following events"
  - url: https://docs.chartbeat.com/cbp/api/conversion-api/getting-started-with-our-conversion-api
    quotes:
      - "Counts are assigned per attributed path."
      - "For categories that do not include a Shown event, all conversions have a null attribution path"
  - url: https://docs.chartbeat.com/cbp/feature-integrations/conversion/conversion-events
    quotes:
      - "Optional event parameters are not currently surfaced in any Chartbeat product."
  - url: https://static.chartbeat.com/js/subscriptions.js
    quotes:
      - "var a=window.chartbeat?window.chartbeat.q:null;a&&a.length&&a.forEach(function(b){Ba(b[0],b[1])})"
order: 2
---

Conversion tracking follows a reader from an article to a subscription, signup or similar goal. It has a [fixed list of events](doc:chartbeat/reference/events), and it is an add-on that not every [plan](doc:chartbeat/admin/plans) includes.[^1]

## Check that your site qualifies

- **Cookies are required.** Sites that run cookieless or set `cookieDomain` are not supported.[^1] If you go cookieless only for visitors who refuse [consent](doc:chartbeat/setup/consent), expect no conversions from them.
- **One root domain.** Flows across subdomains work. If payment happens on another company's domain, send the reader back to your own domain and fire Complete there; fire nothing on the payment pages.[^2]
- **Not AMP.** The web guide also rules out native apps,[^1] but it is out of date: the iOS and Android SDK guides document conversion events.[^4][^5]

## 1. Load subscriptions.js

On every page, articles and checkout alike, in the head after the [Chartbeat snippet](doc:chartbeat/setup/install):[^1]

```html
<!-- Chartbeat Conversion -->
<script type="text/javascript">
(function(w,d,s,c,u){
  var qf=function(e,a){(w[c].q=w[c].q||[]).push([e,a]);};w[c]=w[c]||qf;
  var st=d.createElement(s);
  var fs=d.getElementsByTagName(s)[0];
  st.async=1;st.src=u;fs.parentNode.insertBefore(st,fs);
})(window,document,'script','chartbeat','https://static.chartbeat.com/js/subscriptions.js');
</script>
<!-- End Chartbeat Conversion -->
```

## 2. Fire events

```js
chartbeat('trackPaywallShown');
// later, once payment has succeeded:
chartbeat('trackPaywallComplete', {eventLabel: 'annual', eventValue: 99});
```

Our example, built from the documented method and parameter names; not run.

- Fire Shown **on the article**, not on the signup page. Its path tells Chartbeat which article to credit.[^3]
- Fire Complete only after success. If it fires on a thank-you page that people can open directly, check first that they came through the flow.[^3]
- Do not call `chartbeat()` before the snippet above has run: the function does not exist yet. Chartbeat's guide goes further and says events fired before `subscriptions.js` has loaded are not tracked.[^1] The current script does send the ones the snippet has queued,[^8] but that is not documented, so tie events to reader actions where you can.

## 3. Check them

1. In the browser's network panel, filter for `conversion_event` and compare the values with what you meant to send.[^3]
2. The next day, have an Admin open **Settings → Implementation Review → Conversions Audit** and download the last 500 events. Look for wrong paths and for two Completes from one reader.[^3]
3. Hide account and checkout pages from the Conversion dashboard under **Excluded Pages** in the admin settings. Patterns such as `example.com/account*` work.[^3]

## What the reports leave out

Results appear in the Conversion dashboard, the Real-Time dashboard and the Heads Up Display.[^1] The label and value you send do not appear in any of them,[^7] so revenue has to come from your billing system.

Some categories have [no Shown event](doc:chartbeat/reference/events), so their conversions are counted but credited to no article.[^6]
