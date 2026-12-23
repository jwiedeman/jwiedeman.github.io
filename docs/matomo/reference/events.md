---
title: Tracking calls
summary: The JavaScript tracker calls that send data to Matomo, with their arguments and the HTTP API parameters they produce, from trackPageView to trackEcommerceOrder.
status: proven
checked: 2026-12-22
sources:
  - url: https://github.com/matomo-org/matomo/blob/6.0.1/js/piwik.js
    quotes:
      - 'this.trackPageView = function (customTitle, customData, callback)'
      - 'this.trackEvent = function (category, action, name, value, customData, callback)'
      - 'this.trackGoal = function (idGoal, customRevenue, customData, callback)'
      - 'this.trackSiteSearch = function (keyword, category, resultsCount, customData)'
      - 'this.trackLink = function (sourceUrl, linkType, customData, callback)'
      - 'this.trackContentImpression = function (contentName, contentPiece, contentTarget)'
      - 'this.trackContentInteraction = function (contentInteraction, contentName, contentPiece, contentTarget)'
      - 'this.trackEcommerceCartUpdate = function (grandTotal)'
      - 'this.trackEcommerceOrder = function (orderId, grandTotal, subTotal, tax, shipping, discount)'
      - 'orderId must be unique for each transaction, even on different days, or the transaction will not be recorded by Matomo'
      - 'you must call addEcommerceItem() for each item (product) in the cart, including the items that haven''t been updated'
      - 'Parameters `category` and `action` must not be empty or filled with whitespaces'
      - 'This must be called before trackPageView() on the product/category page.'
      - 'If after the standard visit * length, ping requests will create a new visit'
      - 'Prevent campaign parameters being sent to the tracker, unless consent given.'
      - 'Set array of campaign name parameters'
      - 'Set an array of query parameters to be excluded if in the url'
      - 'Set array of domains to be excluded as referrer.'
      - 'Clears the current cart, removing all saved ecommerce items.'
      - 'this.setReferrerUrl = function (url)'
  - url: https://developer.matomo.org/api-reference/tracking-api
    quotes:
      - 'e_v - The event value. Must be a float or integer value (numeric), not a string.'
      - 'search - The Site Search keyword.'
      - 'idgoal - If specified, the tracking request will trigger a conversion for the goal'
      - 'link - An external URL the user has opened.'
      - 'download - URL of a file the user has downloaded.'
      - 'To track a content interaction set c_i and c_n and optionally c_p and c_t.'
      - 'you must set &idgoal=0 in the request to track an ecommerce interaction'
      - 'ec_st - The sub total of the order; excludes shipping. ec_tx - Tax Amount of the order. ec_sh - Shipping cost of the order. ec_dt - Discount offered.'
      - '_pks - The SKU (stock keeping unit) of the product being viewed.'
      - 'uid - defines the User ID for this request.'
      - 'urlref - The full HTTP Referrer URL.'
      - 'action_name (recommended) - The title of the action being tracked.'
      - 'the heartbeat request will only update the visit''s total time'
  - url: https://developer.matomo.org/guides/tracking-javascript-guide
    quotes:
      - 'the default Matomo JavaScript tracker code automatically enables the download & outlink tracking automatically'
      - 'To replace the list of extensions you want to track as file downloads'
      - 'It sends heartbeat pings when visitors leave a page or switch focus away'
      - 'only if at least 15 seconds have passed since the previous tracking request'
      - 'You can customise the page URL to track by using the function setCustomUrl'
      - 'it is recommended to notify Matomo by calling the resetUserId method before trackPageView'
      - 'once a Custom Dimension is set, the value will be used for all following tracking requests'
      - 'for goal tracking, Custom Dimensions only apply at the visit scope'
      - 'use the method trackAllContentImpressions() to scan the entire DOM for content blocks'
      - 'make sure to position the method call setCustomDimension before trackPageView'
  - url: https://matomo.org/faq/reporting-tools/create-track-and-manage-custom-dimensions/
    quotes:
      - 'In Matomo, navigate to Administration > Websites > Custom Dimensions.'
      - 'the last value set (in this visit) will be used'
      - 'the value is extracted from the Page URL, Page Title or a Page URL query parameter automatically'
      - 'you generally can’t delete a dimension, only deactivate it'
  - url: https://matomo.org/faq/general/faq_21117/
    quotes:
      - '5 slots in scope Action and 5 slots in scope Visit are available'
      - 'Values of Custom Dimensions are limited to 255 characters'
  - url: https://github.com/matomo-org/matomo/blob/6.0.1/plugins/CustomDimensions/Commands/AddCustomDimension.php
    quotes:
      - './console customdimensions:add-custom-dimension --scope=action --count=10'
      - 'This causes schema changes in the database and may take a very long time.'
order: 3
---

Every Matomo hit is one of a fixed set of types, and a custom event is a category and an action with an optional name and number. There are no free-form event names with parameters as in GA4. Calls are pushed as `_paq.push(['methodName', arg1, arg2])`. Arguments in brackets are optional.

## Calls that send a hit

Arguments come from the 6.0.1 tracker source,[^1] parameters from the Tracking API reference.[^2]

| Call | Arguments | Becomes |
|---|---|---|
| `trackPageView` | [custom title] | `action_name`, `url` |
| `trackEvent` | category, action, [name], [numeric value] | `e_c`, `e_a`, `e_n`, `e_v` |
| `trackGoal` | goal ID, [revenue] | `idgoal`, `revenue` |
| `trackSiteSearch` | keyword, [category], [result count] | `search`, `search_cat`, `search_count` |
| `trackLink` | URL, `'link'` or `'download'` | `link` or `download` |
| `trackContentImpression` | name, [piece], [target] | `c_n`, `c_p`, `c_t` |
| `trackContentInteraction` | interaction, name, [piece], [target] | `c_i` and the above |
| `trackAllContentImpressions`, `trackVisibleContentImpressions` | (scan the page for content blocks)[^3] | As above |
| `trackEcommerceCartUpdate` | cart total | `idgoal=0`, `ec_items`, `revenue` |
| `trackEcommerceOrder` | order ID, grand total, [subtotal], [tax], [shipping], [discount] | `idgoal=0`, `ec_id`, `ec_items`, `revenue`, `ec_st`, `ec_tx`, `ec_sh`, `ec_dt` |
| `ping` | none | `ping=1`; extends the current visit, records nothing new |

Four things to watch, because nothing on the page shows them:

- An event with an empty category or action is dropped, with only a console error.[^1]
- An order ID that was used before is not recorded again, even on another day.[^1] That protects you from reloads of the thank-you page, and loses orders if your shop restarts its numbering.
- A cart update must list every item in the cart, not just the changed one.[^1]
- A `ping` sent after the visit has timed out starts a new visit.[^1]

The default tracking code also sends clicks on outbound links and file downloads, through `enableLinkTracking`. Change the file types with `setDownloadExtensions`.[^3] With `enableHeartBeatTimer`, pings go out when the visitor leaves the page or switches away, if at least 15 seconds have passed since the last hit.[^3]

## Calls that set context for the next hits

| Call | Effect | Parameter[^2] |
|---|---|---|
| `setUserId`, `resetUserId`[^3] | Set or clear your login ID | `uid` |
| `setCustomDimension`[^3] | Dimension ID and value, for this and later hits | `dimension1`… |
| `setCustomUrl`, `setDocumentTitle`[^3] | Override the URL or title | `url`, `action_name` |
| `setReferrerUrl`[^1] | Override the referrer | `urlref` |
| `setEcommerceView`[^1] | Product or category for the next page view; call it before `trackPageView` | `_pks`, `_pkn`, `_pkc`, `_pkp` |
| `addEcommerceItem`, `clearEcommerceCart`[^1] | Build the cart sent with the next cart or order call | `ec_items` |
| `setCampaignNameKey`, `setCampaignKeywordKey`[^1] | Read campaign names from your own URL parameters | |
| `disableCampaignParameters`[^1] | Do not send campaign parameters unless consent is given | |
| `setExcludedQueryParams`[^1] | Strip parameters from tracked URLs | |
| `setExcludedReferrers`[^1] | Do not count these domains as referrers | |

Configuration calls are covered on [cookies](doc:matomo/reference/cookies), [consent](doc:matomo/setup/consent) and [cross-domain](doc:matomo/setup/cross-domain).

## Custom dimensions

Custom dimensions are Matomo's way to add your own fields. Create them first under **Administration → Websites → Custom Dimensions**, and choose a scope:[^4]

| Scope | Holds | Note |
|---|---|---|
| Visit | One value per visit, such as membership tier | If several values arrive in one visit, the last one is kept |
| Action | One value per hit, such as page author | Can also be extracted from the page URL, title or a query parameter, with no code |

Then send the numeric ID shown there, before the page view:[^3]

```js
_paq.push(['setCustomDimension', 1, 'Gold']);
_paq.push(['trackPageView']);
```

The value then goes with every later hit on that page, which is a common source of wrong numbers in single-page apps. Goals only take visit-scope dimensions.[^3] Values are limited to 255 characters.[^5]

You start with 5 slots per scope On-Premise,[^5] and a dimension can be switched off but generally not deleted,[^4] so plan them. A server administrator can add slots with `./console customdimensions:add-custom-dimension --scope=action --count=10`. That alters the database tables and can take very long on a large one.[^6] For Cloud, see the [plan limits](doc:matomo/reference/limits#cloud-plan-limits).
