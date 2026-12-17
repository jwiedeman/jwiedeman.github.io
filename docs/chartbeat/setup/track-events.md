---
title: Track conversions
summary: Chartbeat tracks subscriptions, registrations, newsletter signups and similar flows through the Conversion add-on; load subscriptions.js after chartbeat.js, then call chartbeat('trackPaywallComplete') and the other event methods.
status: reviewed
checked: 2026-12-16
sources:
  - https://docs.chartbeat.com/cbp/feature-integrations/conversion/adding-subscriptions.js-to-your-site
  - https://docs.chartbeat.com/cbp/feature-integrations/conversion/conversion-events
  - https://docs.chartbeat.com/cbp/feature-integrations/conversion/supported-conversion-flows
  - https://help.chartbeat.com/hc/en-us/articles/15963582634267-Guide-to-Conversion
order: 2
---

Chartbeat does not track arbitrary clicks or custom events. Its event tracking is the **Conversion** add-on, which links reader-revenue actions back to the articles that led to them. It is not in every plan.

## Requirements

- The standard web snippet (`chartbeat.js`). Conversion is not available for AMP or the app SDKs.
- Cookies. Sites in cookieless mode or using `cookieDomain` are not supported.
- A conversion flow Chartbeat supports. Check its [supported flows](https://docs.chartbeat.com/cbp/feature-integrations/conversion/supported-conversion-flows) list, especially if checkout runs on another domain.

## 1. Load subscriptions.js

On every page, in the head, after the Chartbeat snippet:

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

Call the global `chartbeat()` function at each step. Fire the events of one category on every page of that flow:

```js
chartbeat('trackPaywallShown');
// later, when payment succeeds:
chartbeat('trackPaywallComplete', {eventLabel: 'annual', eventValue: 99});
```

Our example, built from the loader's signature and the documented parameter names; not run. The full list is in [conversion events](doc:chartbeat/reference/events).

Chartbeat says events fired before `subscriptions.js` loads are not tracked. Place the snippet early and fire events only in response to reader actions, not during page start-up.

## Parameters

| Parameter | Type | Meaning |
|---|---|---|
| `eventLabel` | string | A label, such as the plan name |
| `eventValue` | number | A value, such as the price |
| `pathOverride` | string | A different page path. Not recommended |

Chartbeat says these optional parameters are not currently shown in any of its products. Send them if you want them later, but do not expect revenue reports from them.

## Where results appear

The Conversion dashboard, the Real-Time dashboard, the Heads Up Display and the Conversion API (top converting articles). The total number of completed conversions can exceed the sum credited to articles, because not every conversion is attributed to an article.
