---
title: Custom dimensions and custom variables
summary: Two ways to attach your own data. Custom variables (2009) had five slots set in code. Custom dimensions (Universal Analytics) had 20, defined in Admin, with four scopes.
status: reviewed
checked: 2026-12-16
sources:
  - https://support.google.com/analytics/answer/2709828
  - https://web.archive.org/web/20221225012622/http://developers.google.com/analytics/devguides/collection/analyticsjs/custom-dims-mets
  - https://web.archive.org/web/20210113163813/https://developers.google.com/analytics/devguides/collection/gtagjs/custom-dims-mets
  - https://web.archive.org/web/20230123112915/https://developers.google.com/analytics/devguides/collection/gajs/gaTrackingCustomVariables
  - https://web.archive.org/web/20161127211914/https://developers.google.com/analytics/devguides/collection/upgrade/
  - https://web.archive.org/web/20120510054954/https://developers.google.com/analytics/community/gajs_changelog
  - https://analytics.googleblog.com/2009/10/google-analytics-now-more-powerful.html
  - https://web.archive.org/web/20230104171839/https://developers.google.com/analytics/devguides/collection/protocol/v1/parameters
  - https://support.google.com/analytics/answer/9964640
order: 4
---

| | User-defined value | Custom variables | Custom dimensions |
|---|---|---|---|
| Call | `__utmSetVar` in `urchin.js`, `_setVar` in `ga.js` | `_setCustomVar` in `ga.js` | `dimension1` and up in `analytics.js` and `gtag.js` |
| From | 2005 | October 2009 | 2012 |
| Slots | 1 | 5 | [[fact:universal-analytics#custom_dimensions]] per property, 200 in 360 |
| Name set in | No name | The code | Admin |
| Scopes | Visitor | Visitor, session, page | User, session, hit, product |
| Numbers | No | No | Separate custom metrics, same number of slots |

## Custom variables

```javascript
_gaq.push(['_setCustomVar', 1, 'Section', 'Life and style', 3]);
_gaq.push(['_trackPageview']);
```

The arguments are slot, name, value and scope (1 visitor, 2 session, 3 page). It had to run before the page view or event that carried it. Visitor values were kept in the `__utmv` cookie. The length limit was 128 characters from January 2012 and 64 before that.

Two people using slot 1 for different things was the usual problem, because nothing outside the code recorded who owned a slot.

## Custom dimensions

First define the dimension in Admin, which gave it a number. Then send the number:

```javascript
// analytics.js, with one hit
ga('send', 'pageview', { dimension5: 'Jane Smith' });

// analytics.js, with every later hit
ga('set', 'dimension5', 'Jane Smith');

// gtag.js: give the number a name, then use the name
gtag('config', 'UA-XXXXX-Y', { custom_map: { dimension5: 'author' } });
gtag('event', 'read', { author: 'Jane Smith' });
```

A value could hold 150 bytes. A dimension was always carried by another hit and never sent alone.

## Scope

| Scope | Applied to | Note |
|---|---|---|
| Hit | That hit only | Page author, button position |
| Session | Every hit in the session | The last value sent won |
| User | This session and later ones | Until the value changed |
| Product | One product in an enhanced ecommerce hit | Size, color |

Scope decided how Google processed the value, so changing it later mixed two meanings in one column. Dimensions could be switched off but not deleted. Google advised against reusing a slot.

## Reading old exports

A column called `dimension5` or `ga:dimension5` means nothing without the Admin list, which was deleted with the property. If the list was not saved, look for the numbers in the page code, the `custom_map` line, or the tag manager.

## In GA4

Hit and user scope carry over, product scope becomes an item parameter, and session scope has no equivalent. GA4 uses names instead of numbers. See [custom dimensions in GA4](doc:google-analytics/setup/custom-dimensions).
