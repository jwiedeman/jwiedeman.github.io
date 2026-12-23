---
title: Track events and goals
summary: "Log clicks and virtual pages with clicky.log, mark conversions and revenue with goals, and record split tests; both need a paid plan, and each site can have 30 predefined goals."
status: proven
checked: 2026-12-22
sources:
  - url: https://clicky.com/help/custom/manual
    quotes:
      - "The clicky.log() function, used to capture javascript events, will work with any premium account."
      - "Outbound links need to start with http/https, all other actions need to start with either a / or a #."
      - "If left blank, it defaults to 'click' (event). Other options are 'download', 'outbound', and 'pageview'."
      - "Note that goals and internal script logging are Pro-only features."
      - "An action will not be logged when calling this function."
      - "or a string to define the goal \"on the fly\""
      - "clicky.goal() should only be called by a javascript event. Any other usage may have unexpected results and is not supported."
  - url: https://clicky.com/help/pricing
    quotes:
      - "Clicky automatically tracks clicks on all links that point to a third party websites."
      - "There is a limit of 30 goals per website."
      - "Clicky is fully compatible with Google Analytics campaign tags (utm_...)."
  - url: https://clicky.com/help/custom
    quotes:
      - "Redirects typically look like internal links to our tracking code, so we don't track them by default."
      - "You need to declare goals this way if you want to track revenue for them."
      - "must be declared before the standard tracking code"
      - "their overhead is negligible, so there are no limits on how many you can create. The downside is that you can't change their names, choose an icon for them, or use funnels."
      - "You can split test any or all goals you have setup for your site with this option."
      - "Currently, dynamic (UTM) campaigns, referrers, and a few types of custom visitor data may get saved as cookies for 30 days so they stick across visits"
      - "Simply add one of the following classes to any link on your site"
  - url: https://clicky.com/help/faq/features/goals/no-worky/normal
    quotes:
      - "By default, whatever you enter in for your URL and funnel, we will apply wildcards automatically on both ends of the URLs."
      - "then check the \"Exact match\" box on the goal setup page"
  - url: https://clicky.com/help/faq/features/goals/js
    quotes:
      - "after (and only after) the page has fully loaded"
  - url: https://clicky.com/help/faq/features/goals/dynamic
    quotes:
      - "if you use the same name as an existing static goal, then we'll just attach the data to that static goal"
      - "If you change the name of the goal on your end, a new goal will be created on our end."
  - url: https://clicky.com/help/faq/features/goals/more-than-one
    quotes:
      - "only with clicky.goal()"
  - url: https://clicky.com/help/faq/tips/different/page-titles
    quotes:
      - "Clicky only stores one page title per unique URL."
      - "This is most commonly a problem when logging javascript events."
  - url: https://clicky.com/help/faq/features/campaigns/no-worky
    quotes:
      - "Static (pre-defined) campaigns override dynamic (UTM) campaign parameters"
      - "Clicky only logs campaigns for the first page view of a visitor session"
  - url: https://clicky.com/help/faq/features/campaigns
    quotes:
      - "Clicky only stores all actual UTM parameters when utm_campaign is set"
      - "utm_source will become the referrer; utm_term will backfill search keywords into secure search referrers; and utm_medium will be used to influence our traffic type categorization"
order: 2
---

An action in Clicky is a **URL** with a title and a type, and conversions are **goals**.[^1] There are no extra fields to attach to an event, so anything you want to report on goes into the URL.

## Log an action

```js
clicky.log('#menu/pricing', 'Opened pricing menu');           // a click
clicky.log('/virtual/step-2', 'Checkout step 2', 'pageview'); // a page view
clicky.log('https://partner.example', 'Partner', 'outbound');
```

`clicky.log` works on any paid plan and takes three arguments:[^1]

| Argument | Meaning |
|---|---|
| `href` | Required. Outbound links start with `http` or `https`, everything else with `/` or `#` |
| `title` | Optional label |
| `type` | `click` (the default), `pageview`, `download` or `outbound` |

Give each action its own URL. Clicky stores one title per URL, so two buttons logged as `#button` with different titles end up under one name.[^8]

Paid plans track clicks on outbound links and downloads by themselves.[^2] A link that goes through a redirect on your own site looks internal and is missed; set `clicky_custom.outbound_pattern = '/go/'` to match your redirect path, or add a [CSS class](doc:clicky/reference/events#css-classes) to the link.[^3]

## Goals by URL

Define a goal in the site's goal setup with the URL that means success. Clicky adds wildcards at both ends, so `/thankyou` also matches `/thankyou?id=123` and `/old/thankyou-page`. Tick **Exact match** if that is too loose.[^4] Goals need a paid plan,[^1] and each site can have 30 of these.[^2]

## Goals in code

To record revenue, declare the goal in code. On a page that itself means success, such as an order confirmation, set the goal before the tracking code:[^3]

```html
<script>
  var clicky_custom = clicky_custom || {};
  clicky_custom.goal = { id: '10', revenue: '49.95' };
</script>
```

For a click or another event after the page has loaded,[^5] call the function:

```js
clicky.goal('10', '49.95');       // goal 10 with revenue
clicky.goal('Downloaded guide');  // a dynamic goal, created by its name
```

Clicky does not support calling `clicky.goal()` outside a JavaScript event. The call marks the visitor but does not log an action,[^1] so add `clicky.log` if you also want to see the click. It is the only way to record more than one goal on one page view.[^7]

**Dynamic goals** need no setup and have no limit, but they cannot be renamed, given an icon or used in a funnel.[^3] The name is the identity: change a letter and you get a second goal, reuse the name of a predefined goal and the data goes there.[^6]

## Split tests

```js
clicky_custom.split = { name: 'Landing page', version: 'New landing page' };
```

Set this before the tracking code, and goals can be compared by version.[^3] It only records which version was shown; your own code or another tool has to show it.

## Campaigns

Clicky reads the same `utm_` tags as Google Analytics,[^2] but records a campaign only if `utm_campaign` is present. Without it, `utm_source` becomes the referrer when the visit has none, `utm_medium` influences the traffic type, and `utm_term` fills in the search keywords for visits from search engines.[^10] Only the first page view of a session counts, and a campaign you predefined in Clicky overrides the tags.[^9] With visitor privacy off, campaigns and referrers are kept in a cookie for 30 days so that they stick across visits.[^3]

Samples follow Clicky's documentation; we have not run them.
