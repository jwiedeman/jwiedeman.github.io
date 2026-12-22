---
title: Server-side collection
summary: Send hits from your own server or app to matomo.php with the Tracking HTTP API, use an official SDK, or import web server logs with import_logs.py; send the real IP and user agent, or different visitors merge into one and Matomo 6 may drop the hits.
status: proven
checked: 2026-12-22
sources:
  - url: https://developer.matomo.org/api-reference/tracking-api
    quotes:
      - 'you have to send an HTTP request (GET or POST) to your Tracking HTTP API endpoint'
      - 'rec (required) - Required for tracking, must be set to one'
      - 'must be a 16 characters hexadecimal string'
      - 'Using it helps avoid the tracking request being cached by the browser or a proxy.'
      - 'An override value for the User-Agent HTTP header field.'
      - 'An override value for the Accept-Language HTTP header field.'
      - 'This value is used to determine how someone got to your website'
      - 'uid - defines the User ID for this request.'
      - 'all parameters values that are strings (such as ''url'', ''action_name'', etc.) must be URL encoded'
      - 'you must set &idgoal=0 in the request to track an ecommerce interaction'
      - 'e_c - The event category. Must not be empty.'
      - 'set &token_auth= to the token_auth value of the Super User, or a user with write or admin permission'
      - 'cip - Override value for the visitor IP'
      - 'If you set cdt to a datetime older than 24 hours then token_auth must be set.'
      - 'We recommend creating a user specifically for accessing the Tracking API, and give the user only write permission'
      - 'if you record data in the past, you will need to force Matomo to re-process reports for the past dates'
      - 'Requests detected as bots are ignored unless explicitly overridden with bots=1.'
      - 'an HTTP POST must be made with a JSON object to the Matomo tracking endpoint'
  - url: https://github.com/matomo-org/matomo/blob/6.0.1/core/Tracker/Model.php
    quotes:
      - 'there is no visitor ID so we try to match only on config_id (heuristics)'
      - 'if (empty($visitRow)) {'
      - '$visitRow = $this->findVisitorByConfigId($configId, $select, $from, $configIdWhere, $configIdbindSql);'
  - url: https://matomo.org/changelog/matomo-6-0-0/
    quotes:
      - 'API tokens now support individual access levels'
      - 'Spam and bot filtering, previously available as a separate plugin, is now part of Matomo and enabled by default.'
  - url: https://developer.matomo.org/api-reference/tracking-api-clients
    quotes:
      - 'Learn more and download Matomo iOS SDK on GitHub'
      - 'Learn more and download Matomo Android SDK on GitHub'
      - 'A Java client for the Matomo Tracking API is available on GitHub'
      - 'Other community contributed clients are also available'
  - url: https://github.com/matomo-org/matomo-php-tracker/blob/master/README.md
    quotes:
      - 'PHP 8.1 or newer'
      - 'throws a RuntimeException'
      - '$matomoTracker->setExceptionsEnabled(false); // failed requests return false instead of throwing'
      - '5 seconds total and 2 seconds to connect'
  - url: https://github.com/matomo-org/matomo-log-analytics/blob/5.x-dev/README.md
    quotes:
      - 'all default log formats for: Nginx, Apache, IIS, Tomcat, Haproxy'
      - 'Doesn''t work when [Matomo for WordPress]'
      - '* Python 3. * Matomo On-Premise >= 4.0.0 or Matomo Cloud.'
      - 'will not track bots, static files, or error requests'
      - 'since local users can read process arguments with tools like ps or htop'
      - 'We recommend to set --recorders=N to the number N of CPU cores'
  - url: https://github.com/matomo-org/tracker-proxy/blob/master/README.md
    quotes:
      - 'without revealing the Matomo server URL'
      - 'latest version of Matomo installed on a server (or Matomo Cloud)'
      - 'the website to track must run on a server with PHP 7.2 or higher'
      - 'otherwise the visitor IP address and other things won''t be tracked correctly'
      - 'matomo.js becomes matomo.php'
  - url: https://easylist.to/easylist/easyprivacy.txt
    quotes:
      - '/matomo.js$domain=~github.com /matomo.php'
  - url: https://github.com/matomo-org/matomo/blob/6.0.1/plugins/TrackingSpamPrevention/lang/en.json
    quotes:
      - 'Block tracking requests from Cloud hosting providers'
      - 'Block tracking requests using a maintained list of known Cloud provider IP ranges.'
      - 'Specify the IP addresses or CIDR ranges that are allowed to send tracking requests.'
      - 'Do not enable this option if you send tracking data using the Matomo PHP Tracking SDK'
  - url: https://github.com/matomo-org/matomo/blob/6.0.1/plugins/TrackingSpamPrevention/SystemSettings.php
    quotes:
      - '$default = !$this->installPredatesSplit();'
      - '$default = $this->installPredatesSplit() ? null : self::CLOUD_BLOCKING_DEFAULT_LIST;'
      - "makeSetting('blockServerSideLibraries', false"
order: 9
---

The JavaScript tracker records everything with HTTP requests to `matomo.php`. Anything that can send a GET or POST can do the same,[^1] which is how you track mobile apps, server events, backend orders and log files.

## The request

Two parameters are required: `idsite` and `rec=1`. In practice you also want:[^1]

| Parameter | Holds | Why it matters |
|---|---|---|
| `url` | Full URL of the page or screen | Reports are built from it |
| `action_name` | Page title | Page titles report |
| `_id` | 16-character hex visitor ID | Recognizes a returning visitor. If it is missing or matches no earlier visit, Matomo falls back on a [hash of IP, browser and language](doc:matomo/setup/consent#counting-visitors-without-cookies),[^2] so it does not replace `cip` and `ua` |
| `uid` | Your [user ID](doc:matomo/setup/user-id) | Connects devices |
| `cip` | The visitor's real IP | Otherwise the hit carries your server's IP. Needs `token_auth` |
| `ua`, `lang` | User agent and language | Otherwise you report your server's HTTP client |
| `urlref` | Referrer | Source of the visit |
| `rand` | A random value | Stops caches from swallowing repeated hits |

Events use `e_c`, `e_a`, `e_n`, `e_v`; goals use `idgoal` and `revenue`; orders use `idgoal=0`, `ec_id`, `revenue` and `ec_items`. All string values must be URL-encoded.[^1] A test request looks like this (placeholders in capitals; not run against a live server):

```bash
curl -G "https://matomo.example.com/matomo.php" \
  --data-urlencode "idsite=SITE_ID" --data-urlencode "rec=1" --data-urlencode "apiv=1" \
  --data-urlencode "url=https://www.example.com/signup" \
  --data-urlencode "e_c=Account" --data-urlencode "e_a=Created" \
  --data-urlencode "_id=0123456789abcdef"
```

If a request is accepted but no visit appears, check the user agent. Matomo ignores hits it takes for bots unless you add `bots=1`. To send many hits at once, POST them as a JSON object with a `requests` array.[^1]

### Hits from a cloud server

Matomo 6 includes spam filtering that is on by default.[^3] Unless you already ran the older Tracking Spam Prevention plugin, its default settings[^10] reject hits from the IP addresses of cloud hosting providers.[^9] A backend hosted at such a provider that sends hits without `cip` can therefore lose all of them. Send the visitor's IP in `cip`, or add your server to the plugin's **IP allow list**.[^9] Leave **Block traffic from SDKs and server-side libraries** off, which is the default.[^10]

## Authentication

Plain hits need no token. Some parameters do: `cip` (IP), `cdt` (date) more than 24 hours in the past, and the location overrides `country`, `region`, `city`, `lat` and `long`. For these, add `token_auth` from a user with **Write** access to the site. Create a user only for this.[^1] Do not use a Super User's token: by default a token can do anything its owner can, though Matomo 6 lets you give one a lower access level.[^3]

Hits dated in the past are stored, but reports already built for those days do not change until you have them processed again.[^1]

## SDKs

Matomo lists clients for PHP, Java, C#, iOS and Android, and the community maintains more.[^4] They build the parameters above for you, so prefer them to hand-built URLs.

The PHP client needs PHP 8.1 or newer. If Matomo cannot be reached it throws an exception, after at most 5 seconds. Catch it, or call `setExceptionsEnabled(false)`, so that a tracking failure does not break your checkout.[^5]

## Import server logs

The `import_logs.py` script (Python 3) reads the standard formats of Nginx, Apache, IIS and others and replays them as hits:[^6]

```bash
./import_logs.py --url=https://matomo.example.com --idsite=SITE_ID --auth-config=/path/to/auth.cfg --recorders=4 /var/log/nginx/access.log
```

Put the token in the file named by `--auth-config`. Given on the command line, it is visible to other users on the server. Set `--recorders` to the number of CPU cores. The importer does not work with Matomo for WordPress.[^6]

Logs include visitors who block JavaScript, but not events, screen sizes or anything else that happens only in the browser. By default the importer leaves out bots, static files and error requests; `--enable-bots` and similar options add them.[^6] Do not import logs into a site that also has the JavaScript tracker, or every page view counts twice.

## Proxy the JavaScript tracker

A tracker proxy is a small PHP script on your own domain that passes requests on to Matomo, On-Premise or Cloud. It keeps the Matomo address out of the page source. Your web server needs PHP 7.2 or newer, and the proxy needs a token from a user with Write or Admin access, or, in its default setup, visitors' IP addresses will be wrong.[^7]

It is a weak answer to ad blockers. The proxy serves both the script and the hits from a file called `matomo.php`,[^7] and EasyPrivacy blocks that file name on any domain.[^8]
