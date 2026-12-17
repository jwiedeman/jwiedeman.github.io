---
title: Web SDK settings
summary: The Countly web SDK's init options with defaults, its built-in limits, and what it stores in the browser.
status: reviewed
checked: 2026-12-16
sources:
  - https://support.countly.com/hc/en-us/articles/360037441932-Web-analytics-JavaScript
  - https://github.com/Countly/countly-sdk-web/blob/master/lib/countly.js
order: 1
---

Options go in `Countly.init({...})`, or are set as `Countly.option = value` before `init` in the asynchronous snippet.

## Main options

| Option | Default | Effect |
|---|---|---|
| `app_key` | None, required | The app to report to |
| `url` | None, required | Your Countly server |
| `device_id` | Generated | Supply your own ID |
| `debug` | `false` | Log to the console |
| `require_consent` | `false` | Collect nothing without consent |
| `offline_mode` | `false` | Collect but do not send until an ID is given |
| `storage` | Local storage, falling back to cookies | `'localstorage'`, `'cookie'`, `'none'` or your own store |
| `namespace` | None | Separate storage for a second tracker on the same domain |
| `ignore_bots` | `true` | Skip known bot user agents. Add `CountlySiteBot` to your own bots' user agent |
| `ignore_prefetch` | `true` | Do not count prefetched or prerendered pages |
| `ignore_referrers` | None | Referrers to ignore |
| `ignore_visitor` | `false` | Start this visitor opted out |
| `use_session_cookie` | `true` | Continue sessions across pages |
| `session_cookie_timeout` | 30 minutes | How long a session survives without activity between pages |
| `inactivity_time` | 20 minutes | Idle time before the visitor counts as inactive |
| `session_update` | 60 seconds | How often a session is extended |
| `interval` | 500 ms | How often the queue is checked |
| `max_events` | 100 | Events per request |
| `queue_size` | 1,000 | Requests kept while the server is unreachable; oldest dropped first |
| `fail_timeout` | 60 seconds | Wait after a failed request |
| `force_post` | `true` | Send with POST |
| `utm` | source, medium, campaign, term, content | Which UTM tags to record |
| `track_domains` | `true` | Send the domain with views |
| `track_form_values` | `true` | Record typed values with form events |
| `salt` | None | Checksum against tampering; set the same salt on the server |
| `app_version`, `country_code`, `city`, `ip_address` | None | Override detected values |
| `remote_config` | `false` | Fetch remote config automatically |

## Limits

| Option | Default | Over it |
|---|---|---|
| `max_key_length` | 128 characters | Truncated |
| `max_value_size` | 256 characters | Truncated |
| `max_segmentation_values` | 100 per event | Extra pairs dropped |
| `max_breadcrumb_count` | 100 | Oldest dropped |
| `max_stack_trace_lines_per_thread` | 30 | Extra lines dropped |
| `max_stack_trace_line_length` | 200 characters | Truncated |

## What it stores

Keys are prefixed with your app key: `cly_id` and `cly_id_type` (the device ID and its kind), `cly_queue` and `cly_event` (unsent requests and events), `cly_session` (session expiry), `cly_ignore` (opt-out), `cly_cmp_id` and `cly_cmp_uid` (last campaign), `cly_remote_configs`, `cly_config` (settings from the server), heatmap tokens and push subscription details. Unsent requests of an open tab are kept in session storage.
