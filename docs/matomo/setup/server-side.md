---
title: Server-side collection
summary: Send hits from your own server or app to matomo.php with the Tracking HTTP API, use an official SDK, or import web server logs with import_logs.py; set a visitor ID and the real IP or every hit looks like one visitor.
status: reviewed
checked: 2026-12-16
sources:
  - https://developer.matomo.org/api-reference/tracking-api
  - https://github.com/matomo-org/matomo-php-tracker
  - https://github.com/matomo-org/matomo-log-analytics
  - https://matomo.org/faq/how-to-install/set-up-a-tracker-proxy-on-your-domain/
order: 9
---

Everything the JavaScript tracker does is an HTTP request to `matomo.php`. Anything that can send a GET or POST can do the same, which is how Matomo tracks mobile apps, server events, backend orders and log files.

## The request

Two parameters are required: `idsite` and `rec=1`. In practice you also want:

| Parameter | Holds | Why it matters |
|---|---|---|
| `url` | Full URL of the page or screen | Reports are built from it |
| `action_name` | Page title | Page titles report |
| `_id` | 16-character hex visitor ID | Without it, visits are grouped by a hash of IP, browser, operating system and language |
| `uid` | Your [user ID](doc:matomo/setup/user-id) | Cross-device linking |
| `cip` | The visitor's real IP | Otherwise every hit has your server's IP and location. Needs `token_auth` |
| `ua`, `lang` | User agent and language | Otherwise you report your server's HTTP client |
| `urlref` | Referrer | Source attribution |
| `rand` | A random value | Stops caches from swallowing repeated hits |
| `apiv=1` | API version | Always 1 |

Events use `e_c`, `e_a`, `e_n`, `e_v`; goals use `idgoal` and `revenue`; orders use `idgoal=0`, `ec_id`, `revenue` and `ec_items`. All string values must be URL-encoded. A test request looks like this (placeholders in capitals; not run against a live server):

```bash
curl -G "https://matomo.example.com/matomo.php" \
  --data-urlencode "idsite=SITE_ID" --data-urlencode "rec=1" --data-urlencode "apiv=1" \
  --data-urlencode "url=https://www.example.com/signup" \
  --data-urlencode "e_c=Account" --data-urlencode "e_a=Created" \
  --data-urlencode "_id=0123456789abcdef"
```

## Authentication

Plain hits need no token. Some parameters do: `cip` (IP), `cdt` more than 24 hours in the past, and the location overrides `country`, `region`, `city`, `lat` and `long`. For these, add `token_auth` from a user with **Write** access to the site. Create a dedicated user for this, not a Super User, because the token can do anything its owner can. Matomo 6 tokens can be given their own, lower access level.

Hits dated in the past are stored, but reports already built for those days are not updated until you invalidate and re-archive them.

## SDKs

Matomo maintains trackers for PHP (`matomo/matomo-php-tracker`, PHP 8.1+ in its current version), Java, iOS and Android, among others, and the community maintains more. They fill in the parameters above for you. Use them rather than hand-built URLs if you can; they handle encoding, visitor IDs and batching.

## Import server logs

The `import_logs.py` script (Python 3) reads Apache, Nginx, IIS and other access log formats and replays them as hits:

```bash
./import_logs.py --url=https://matomo.example.com --idsite=SITE_ID --recorders=4 /var/log/nginx/access.log
```

Logs see every request, including visitors who block JavaScript, but they cannot see events, screen sizes or anything that happens in the browser, and they include bots unless you leave out `--enable-bots`. Do not import logs for a site that also has the JavaScript tracker, or every page view counts twice. Pass the token through `--auth-config` rather than `--token-auth`, which other users on the server can see in the process list.

## Proxy the JavaScript tracker

A tracker proxy is a small script on your own domain that forwards requests to Matomo. It hides the Matomo address from the page and from block lists, and lets you keep a strict Content Security Policy. Matomo publishes one in PHP for both On-Premise and Cloud.
