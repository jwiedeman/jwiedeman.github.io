---
title: Tracking calls
summary: The JavaScript tracker calls that send data to Matomo, with their arguments and the HTTP API parameters they produce, from trackPageView to trackEcommerceOrder.
status: reviewed
checked: 2026-12-16
sources:
  - https://developer.matomo.org/guides/tracking-javascript-guide
  - https://developer.matomo.org/api-reference/tracking-api
  - https://github.com/matomo-org/matomo/blob/6.x-dev/js/piwik.js
  - https://github.com/matomo-org/plugin-CustomDimensions
order: 3
---

Matomo has no free-form event names like GA4. Every hit is one of a fixed set of types, each with its own report. Calls are pushed as `_paq.push(['methodName', arg1, arg2])`; arguments in brackets are optional.

## Calls that send a hit

| Call | Arguments | Becomes | Report |
|---|---|---|---|
| `trackPageView` | [custom title] | `action_name`, `url` | Pages, Page titles |
| `trackEvent` | category, action, [name], [value] | `e_c`, `e_a`, `e_n`, `e_v` | Events |
| `trackGoal` | goal ID, [revenue] | `idgoal`, `revenue` | Goals |
| `trackSiteSearch` | keyword, [category], [result count] | `search`, `search_cat`, `search_count` | Site search |
| `trackLink` | URL, `'link'` or `'download'` | `link` or `download` | Outlinks, Downloads |
| `trackContentImpression` | name, piece, target | `c_n`, `c_p`, `c_t` | Contents |
| `trackContentInteraction` | interaction, name, piece, target | `c_i` and the above | Contents |
| `trackAllContentImpressions`, `trackVisibleContentImpressions` | (scan the page for `data-track-content`) | As above | Contents |
| `trackEcommerceCartUpdate` | cart total | `idgoal=0`, `ec_items`, `revenue` | Ecommerce, Abandoned carts |
| `trackEcommerceOrder` | order ID, grand total, [subtotal], [tax], [shipping], [discount] | `idgoal=0`, `ec_id`, `ec_items`, `revenue`, `ec_st`, `ec_tx`, `ec_sh`, `ec_dt` | Ecommerce |
| `ping` | none | `ping=1` | Updates visit and page duration only |

Automatic hits: with `enableLinkTracking`, clicks on outbound links and on file links (by extension, changeable with `setDownloadExtensions`) are sent without code. With `enableHeartBeatTimer`, pings are sent when the visitor leaves or switches away after being active.

## Calls that set context for the next hits

| Call | Effect | Parameter |
|---|---|---|
| `setUserId`, `resetUserId` | Your login ID | `uid` |
| `setCustomDimension` | Dimension ID and value, for this and later hits | `dimension1`… |
| `setCustomUrl`, `setDocumentTitle` | Override the URL or title | `url`, `action_name` |
| `setReferrerUrl` | Override the referrer | `urlref` |
| `setEcommerceView` | Product or category for the next page view | `_pks`, `_pkn`, `_pkc`, `_pkp` |
| `addEcommerceItem`, `clearEcommerceCart` | Build the cart sent with the next cart or order call | `ec_items` |
| `setCampaignNameKey`, `setCampaignKeywordKey` | Read campaign names from your own URL parameters | |
| `disableCampaignParameters` | Ignore campaign parameters | |
| `setExcludedQueryParams` | Strip parameters from tracked URLs | |
| `setExcludedReferrers` | Treat some referrers as direct | |

Configuration calls such as `setDomains`, `enableCrossDomainLinking`, `disableCookies`, `requireConsent` and the cookie settings are covered on [cookies](doc:matomo/reference/cookies), [consent](doc:matomo/setup/consent) and [cross-domain](doc:matomo/setup/cross-domain).

## Custom dimensions

Custom dimensions are Matomo's way to add your own fields. Create them first in the **Custom Dimensions** screen of Matomo's administration, choosing a scope:

| Scope | Holds | Note |
|---|---|---|
| Visit | One value per visit, such as membership tier | If several values arrive in one visit, the last one is kept |
| Action | One value per hit, such as page author | Can also be extracted from the page URL, title or a query parameter, with no code |

Then send the numeric ID shown there:

```js
_paq.push(['setCustomDimension', 1, 'Gold']);
_paq.push(['trackPageView']);
```

Each dimension is a column in the raw tables. On-Premise starts with 5 per scope; a Super User adds more with `./console customdimensions:add-custom-dimension --scope=action --count=10`, which alters the log tables and can take a while on a large database. Cloud allows [30](doc:matomo/reference/limits#cloud-plan-limits).
