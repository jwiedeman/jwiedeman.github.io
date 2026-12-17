---
title: Tag settings and cookies
summary: The gtag commands, the settings GA4 accepts from the page, and the two cookies it sets.
status: reviewed
checked: 2026-12-16
sources:
  - https://developers.google.com/analytics/devguides/collection/ga4/reference/config
  - https://developers.google.com/tag-platform/gtagjs/reference
  - https://developers.google.com/analytics/devguides/collection/ga4/tag-options
  - https://support.google.com/analytics/answer/12131703
  - https://support.google.com/analytics/answer/10327750
  - https://webkit.org/tracking-prevention/
order: 5
---

## Commands

| Command | Use |
|---|---|
| `gtag('event', name, params)` | Send an event |
| `gtag('set', params)` | Apply settings or parameters to everything that follows on this page |
| `gtag('get', id, field, callback)` | Read `client_id`, `session_id` or `session_number` |
| `gtag('consent', 'default' or 'update', params)` | State [consent](doc:google-analytics/setup/consent) |
| `gtag('config', id, params)` | Deprecated by Google in 2026. Existing code still works |

An event's own value wins over `config`, and `config` wins over `set`. Nothing carries over to the next page, so repeat `set` on every page.

## Settings

Put them in `gtag('set', { ... })` above `gtag('js', ...)`, or in the third argument of an existing `config`.

| Setting | Default | Use |
|---|---|---|
| `send_page_view` | `true` | `false` stops the page view sent on load |
| `page_location`, `page_title`, `page_referrer` | From the browser | Correct an address, such as removing personal data. Must be a full URL |
| `content_group` | None | Group pages, such as `help` or `news` |
| `user_id` | None | [User-ID](doc:google-analytics/setup/user-id) |
| `user_properties` | None | Attributes of the person |
| `campaign_source`, `campaign_medium`, `campaign_name`, `campaign_id`, `campaign_term`, `campaign_content` | From the address | Override UTM values |
| `ignore_referrer` | `false` | Do not treat the previous site as a source. Google warns that any value, even `false`, switches it on |
| `cookie_domain` | `auto` | Widest domain possible, shared by subdomains |
| `cookie_expires` | `63072000` (2 years, in seconds) | `0` ends with the browser session |
| `cookie_update` | `true` | `false` counts expiry from the first visit, not the latest |
| `cookie_flags`, `cookie_path`, `cookie_prefix` | None, `/`, none | `SameSite=None;Secure` for pages shown inside another site's frame |
| `allow_google_signals` | `true` | `false` turns off Google signals for the page |
| `allow_ad_personalization_signals` | `true` | `false` blocks use for personalized ads |

Other settings live in [[fact:google-analytics#tag_settings_path]]: cross-domain, internal traffic, unwanted referrals, session timeout and automatic events.

Old Universal Analytics fields such as `anonymize_ip`, `custom_map` and `dimension1` are not in GA4's list of settings. Delete them.

## Cookies

| Cookie | Lasts | Holds |
|---|---|---|
| `_ga` | 2 years | The visitor ID |
| `_ga_` followed by your stream's ID | 2 years | The state of the session |

Both are first-party cookies set by JavaScript. Each visit renews them. Safari deletes cookies set by JavaScript after 7 days without a visit, whatever you set, so many returning Safari visitors are counted as new.

Do not read `_ga_...` by splitting the text yourself. Google does not document its format. Use `gtag('get', ...)`.
