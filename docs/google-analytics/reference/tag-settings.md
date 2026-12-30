---
title: Tag settings and cookies
summary: The gtag commands, the settings GA4 accepts from the page, and the two cookies it sets.
status: proven
checked: 2026-12-23
sources:
  - url: https://developers.google.com/analytics/devguides/collection/ga4/reference/config
    quotes:
      - "This document lists the configuration fields for Google Analytics."
      - "Set send_page_view to false to prevent automatic page_view events on initialization"
      - "When using gtag('set'), call it before gtag('js', new Date())."
      - "it applies to all destinations on the page"
      - "Set allow_google_signals to false to disable Google Analytics demographic and interest reporting"
      - "Set to false to disable advertising personalization features."
      - "Set to true to indicate to Analytics that the referrer shouldn't be displayed as a traffic source."
      - "Setting this value will override the utm_source query parameter."
      - "Set to 'auto' (the default value) to set the cookie to the top level domain plus one subdomain (eTLD +1)."
      - "if you use the default value time of two years (63072000 seconds)"
      - "the cookie turns into a session based cookie and expires once the current browser session ends"
      - "This has the effect of cookie expiration being relative to the first time a user visited the site."
      - "This value is also used to compute the traffic source."
  - url: https://developers.google.com/tag-platform/gtagjs/reference
    quotes:
      - "The gtag('config') command is deprecated."
      - "Your setup will continue working as it does today."
      - "event will take precedence over parameters scoped to config, and config parameters take precedence over parameters that are globally scoped using set"
      - "The set command lets you define parameters that will be associated with every subsequent event on the page."
      - "Lets you get various values from gtag.js including values set with the set command."
      - "Use the event command to send event data."
      - "Use the consent command to configure consent."
  - url: https://developers.google.com/analytics/devguides/collection/ga4/views
    quotes:
      - "If you override page_location, the value must start with the protocol followed by the full URL"
      - "does not persist across pages"
  - url: https://developers.google.com/analytics/devguides/collection/ga4/tag-options
    quotes:
      - "Used to distinguish users."
      - "Used to persist session state."
      - "The gtag.js JavaScript library uses first-party cookies"
  - url: https://webkit.org/tracking-prevention/
    quotes:
      - "ITP deletes all cookies created in JavaScript and all other script-writeable storage after 7 days of no user interaction with the website"
  - url: https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Set-Cookie
    quotes:
      - "Send the cookie with both cross-site and same-site requests."
      - "The Secure attribute must also be set when using this value."
order: 5
---

## Commands

The Google tag's own reference lists five commands:[^2]

| Command | Use |
|---|---|
| `gtag('event', name, params)` | Send an event |
| `gtag('set', params)` | Apply settings or parameters to everything that follows on this page |
| `gtag('get', id, field, callback)` | Read `client_id`, `session_id` or `session_number`, or a value you set |
| `gtag('consent', 'default' or 'update', params)` | State [consent](doc:google-analytics/setup/consent) |
| `gtag('config', id, params)` | Deprecated. Existing code still works |

An event's own value wins over `config`, and `config` wins over `set`.[^2] Settings do not carry over to the next page,[^3] so repeat them on every page.

### Why a parameter keeps its old value

Suppose a site sets `content_group` to `catalog` globally and an existing `config` command sets it to `sale` for one destination. A single event also sends `clearance`.[^2]

| Event at that destination | Value used |
|---|---|
| Event sends its own `content_group` | `clearance` |
| Next event omits the parameter | `sale` |
| Neither the event nor the destination sets it | `catalog` |

If a global change seems to have no effect, inspect the event parameters first, then the destination settings. A more specific value can override the change.[^2]

## Settings

Put them in `gtag('set', { ... })` above `gtag('js', ...)`, or in the third argument of an existing `config`. `set` applies to every Google product the page's tag feeds, not only GA4.[^1] To change one destination alone, use its configuration settings in [Google Tag Manager](doc:google-tag-manager/setup/google-tag).

Names, defaults and effects are from Google's field list:[^1]

| Setting | Default | Use |
|---|---|---|
| `send_page_view` | `true` | `false` stops the page view sent on load |
| `page_location`, `page_title` | From the browser | Correct an address, such as removing personal data. The address must be a full URL[^3] |
| `page_referrer` | From the browser | Correct the previous address. GA4 also works out the traffic source from it |
| `content_group` | None | Group pages, such as `help` or `news` |
| `user_id` | None | [User-ID](doc:google-analytics/setup/user-id) |
| `user_properties` | None | Attributes of the person |
| `client_id` | Random, kept in the `_ga` cookie | Set the visitor ID yourself |
| `language`, `screen_resolution` | From the browser | Correct what the browser reports |
| `campaign_source`, `campaign_medium`, `campaign_name`, `campaign_id`, `campaign_term`, `campaign_content` | None | Override the UTM values in the address |
| `ignore_referrer` | `false` | `true` stops the previous site counting as a source. Leave it out unless you need it; see [payment providers](doc:google-analytics/setup/cross-domain#stop-payment-providers-taking-the-credit) |
| `cookie_domain` | `auto` | Widest domain possible, shared by subdomains |
| `cookie_expires` | `63072000` (2 years, in seconds) | `0` ends with the browser session |
| `cookie_update` | `true` | `false` counts expiry from the first visit, not the latest |
| `cookie_path`, `cookie_prefix` | `/`, none | Limit the cookie to a folder, or rename it |
| `cookie_flags` | None | Such as `SameSite=None;Secure`, which lets a cookie be sent in cross-site requests. `SameSite=None` needs `Secure`[^6] |
| `allow_google_signals` | `true` | `false` stops demographic and interest reporting based on advertising identifiers |
| `allow_ad_personalization_signals` | `true` | `false` blocks use for personalized ads |
| `update` | `false` | Only in the old `config`: `true` changes settings without sending a page view |

Some settings are normally made in Admin instead of code: [cross-domain measurement and unwanted referrals](doc:google-analytics/setup/cross-domain), [internal traffic](doc:google-analytics/setup/filter-traffic) and [automatic page views](doc:google-analytics/setup/single-page-apps).

Old Universal Analytics fields such as `anonymize_ip`, `custom_map` and `dimension1` are not in GA4's list of settings.[^1] Delete them.

## Cookies

The tag sets two first-party cookies:[^4]

| Cookie | Lasts | Holds |
|---|---|---|
| `_ga` | 2 years | The visitor ID |
| `_ga_` followed by an ID for the stream | 2 years | The state of the session |

By default each visit renews them.[^1] Safari deletes cookies set by JavaScript after 7 days without interaction with the site,[^5] whatever expiry you set, so a Safari visitor who returns later than that is counted as new.

Do not read `_ga_...` by splitting the text yourself. Use `gtag('get', ...)`, which returns the session ID directly.[^2]
