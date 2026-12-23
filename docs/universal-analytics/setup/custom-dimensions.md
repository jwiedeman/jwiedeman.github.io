---
title: Custom dimensions and custom variables
summary: Two ways to attach your own data. Custom variables (2009) had five slots, named in code. Custom dimensions (Universal Analytics) had 20, defined in Admin, with four scopes.
status: proven
checked: 2026-12-23
sources:
  - url: https://support.google.com/analytics/answer/2709828
    quotes:
      - "There are 20 indices available for different custom dimensions and 20 indices for custom metrics in each property. 360 accounts have 200 indices"
      - "Custom dimensions cannot be deleted, but you can disable them. You should avoid trying to reuse custom dimensions."
      - "sent to Analytics as parameters attached to other hits"
      - "the last value set gets precedence"
  - url: https://www.google-analytics.com/urchin.js
    quotes:
      - "function __utmSetVar(v)"
  - url: https://github.com/google/closure-compiler/blob/master/contrib/externs/google_analytics_api.js
    quotes:
      - "_setCustomVar = function(index, name, value, opt_scope)"
      - "_setVar = function("
  - url: https://analytics.googleblog.com/2009/10/google-analytics-now-more-powerful.html
    quotes:
      - "October 20, 2009"
      - "If you've used the _setVar() function, the concept of custom variables will be familiar"
      - "according to visitor attributes (e.g. member vs. non-member), session attributes (e.g. logged-in or not), and by page-level attributes (e.g. viewed Sports section)"
  - url: https://analytics.googleblog.com/2009/12/holiday-bonus-more-great-features.html
    quotes:
      - "each custom variable is a name-value pair and can be assigned one of 3 scopes: page, session, or visitor"
  - url: https://www.google-analytics.com/ga.js
    quotes:
      - "X(\"__utmv\",e,c,b,d,a.get(cb))"
  - url: https://www.google-analytics.com/analytics.js
    quotes:
      - "cb(\"dimension([0-9]+)\""
      - "cb(\"metric([0-9]+)\""
  - url: https://www.googletagmanager.com/gtag/js?id=UA-12345-1
    quotes:
      - "\"custom_map\""
  - url: https://support.google.com/analytics/answer/9964640
    quotes:
      - "Hit-scoped Event scoped custom dimension"
      - "Session-scoped No Google Analytics 4 property equivalent"
      - "Product-scoped E-commerce parameters"
  - url: https://support.google.com/analytics/answer/11583528
    quotes:
      - "You will not have access to any current or historical Universal Analytics data"
  - url: https://bounteous.com/insights/2010/04/23/custom-variables-part-ii-code/
    quotes:
      - "It can be a number from 1 to 5."
      - "A scope of 1 is visitor, 2 is session, and 3 is pageview."
      - "put this code before a _trackPageview (or _trackEvent) on the page"
order: 4
---
| | User-defined value | Custom variables | Custom dimensions |
|---|---|---|---|
| Call | `__utmSetVar` in `urchin.js`,[^2] `_setVar` in `ga.js`[^3] | `_setCustomVar` in `ga.js`[^3] | `dimension1` and up in `analytics.js`[^7] and `gtag.js` |
| From | Before custom variables[^4] | October 2009[^4] | Universal Analytics |
| Slots | 1 | 5[^11] | [[fact:universal-analytics#custom_dimensions]] per property, 200 in 360[^1] |
| Name set in | No name | The code | Admin |
| Scopes | Visitor | Visitor, session, page[^5] | User, session, hit, product[^1] |
| Numbers | No | No | Separate custom metrics, same number of slots |

## Custom variables

```javascript
_gaq.push(['_setCustomVar', 1, 'Section', 'Life and style', 3]);
_gaq.push(['_trackPageview']);
```

The arguments are slot, name, value and scope (1 visitor, 2 session, 3 page). It had to run before the page view or event that carried it.[^11] Visitor values were kept in the `__utmv` cookie.[^6] Name and value together had a [length limit](doc:universal-analytics/reference/limits#configuration).

Two people using slot 1 for different things was the usual problem, because nothing outside the code recorded who owned a slot.

## Custom dimensions

First you defined the dimension in Admin, which gave it a number. Then the code sent the number. We have not run these samples, because no property is left to receive them:

```javascript
// analytics.js, with one hit
ga('send', 'pageview', { dimension5: 'Jane Smith' });

// analytics.js, with every later hit
ga('set', 'dimension5', 'Jane Smith');

// gtag.js: custom_map gives the number a name, then use the name
gtag('config', 'UA-XXXXX-Y', { custom_map: { dimension5: 'author' } });
gtag('event', 'read', { author: 'Jane Smith' });
```

A dimension was always carried by another hit and never sent alone.[^1] The size of a value was [limited](doc:universal-analytics/reference/limits#configuration).

## Scope

There were four.[^1]

| Scope | Applied to | Note |
|---|---|---|
| Hit | That hit only | Page author, button position |
| Session | Every hit in the session | The last value sent won |
| User | This session and later ones | Until the value changed |
| Product | One product in an enhanced ecommerce hit | Size, color |

Scope decided how Google processed the value, so changing it later mixed two meanings in one column. Dimensions could be switched off but not deleted. Google advised against reusing a slot.[^1]

## Reading old exports

A column called `dimension5` or `ga:dimension5` means nothing without the Admin list, which went when the property was deleted.[^10] If the list was not saved, look for the numbers in the page code, the `custom_map` line,[^8] or the tag manager.

## In GA4

Hit and user scope carry over, product scope becomes an item parameter, and session scope has no equivalent.[^9] GA4 uses names instead of numbers. See [custom dimensions in GA4](doc:google-analytics/setup/custom-dimensions).
