---
title: Install
summary: "Create a dashboard for your exact hostname, then paste the pa.js snippet with your identification code into the head of every page. Hits from any other hostname are refused."
status: proven
checked: 2026-12-22
sources:
  - url: https://docs.pirsch.io/get-started/frontend-integration
    quotes:
      - "Open the dashboard and click on the plus icon in the menu."
      - "Click on Create Dashboard."
      - "Copy and paste the JavaScript snippet into the <head> section of your website."
      - "Note that only page views for the hostname you enter will be accepted."
      - "The script also tracks programmatic URL changes by default."
      - "you may need to manually call the init function to initialize the events"
      - "The scripts will ignore any requests made on localhost."
      - "data-disable-query removes all query parameters from the URL, including UTM parameters."
      - "Special regex characters must be escaped."
      - "The blacklist still applies."
  - url: https://docs.pirsch.io/billing
    quotes:
      - "After your 30-day free trial or 100,000 page views, you will need to subscribe"
  - url: https://docs.pirsch.io/get-started/troubleshooting
    quotes:
      - "Search for 'hit' and make sure you get a 200 response code in the status column."
      - "There is usually a small delay of a few seconds"
      - "added the script to your site more than once"
  - url: https://docs.pirsch.io/advanced/traffic-filter
    quotes:
      - "adding a variable called disable_pirsch to your local storage"
  - url: https://docs.pirsch.io/advanced/sessions
    quotes:
      - "This will automatically send a ping to Pirsch every 60 seconds."
      - "If you want to change the interval, add the data-interval-ms attribute."
      - "A single session extension is counted as 10% of a page view"
  - url: https://docs.pirsch.io/advanced/outbound-links
    quotes:
      - "Tracking outbound link clicks counts toward your monthly billable page views."
      - "You can ignore individual links by setting either"
  - url: https://docs.pirsch.io/advanced/file-downloads
    quotes:
      - "Tracking file downloads count towards your billable monthly page views."
      - "you can extend it by adding the data-download-extensions parameter"
  - url: https://docs.pirsch.io/advanced/domains-rollup
    quotes:
      - "data-domain requires the hostname of the rollup view, as well as the identification code of that dashboard"
  - url: https://api.pirsch.io/pa.js
    quotes:
      - "$(\"#pianjs\")"
      - "let t=$(\"#pianjs\");if(M(t))return;"
      - "t.hasAttribute(\"data-strip-anchor\")"
  - url: https://pirsch.io/pricing
    quotes:
      - "with no credit card required"
  - url: https://docs.pirsch.io/get-started/client-hints
    quotes:
      - "Windows 11 can only be detected using Client Hints"
      - "set the following response headers on all sites"
order: 1
---

## 1. Create the dashboard

Sign up; the trial is [[fact:pirsch#trial]],[^2] and needs no credit card.[^10] Click the plus icon in the menu, enter your site's hostname, for example `example.com`, choose a subdomain for the dashboard and a time zone, and click **Create Dashboard**.[^1]

The hostname is strict. A dashboard for `example.com` does not accept page views from `sub.example.com`.[^1] To accept both, [add the second host](doc:pirsch/setup/cross-domain).

## 2. Add the snippet

Open your preferred integration in the new dashboard and copy the snippet into the `<head>` of every page:[^1]

```html
<script defer src="https://api.pirsch.io/pa.js"
    id="pianjs"
    data-code="YOUR_IDENTIFICATION_CODE"></script>
```

This is Pirsch's own snippet; we did not run it. Keep the `id`: the script finds its own tag by it.[^9] Page views in single-page apps are counted without extra work, because the script watches for URL changes.[^1] If your own code inserts the tag, you may also have to call `pirschInit()` once the page has loaded, or clicks and downloads are not tracked.[^1]

To load no JavaScript at all, [send page views from your server](doc:pirsch/setup/server-side). Use one or the other, not both.

## 3. Check it

Open your site with the browser's network tab open and search for `hit`. The request should return 200, and the visit appears after a few seconds.[^3] Do not test on `localhost`: the script ignores it unless you add `data-dev="example.com"` with your dashboard's hostname.[^1]

To keep your own visits out, add an entry called `disable_pirsch`, with any value, to the site's local storage in your browser.[^4]

## Script options

Add these to the script tag.[^1]

| Attribute | Effect |
|---|---|
| `data-exclude="\/admin\/.*"` | Skip pages whose path matches. Comma-separated regular expressions |
| `data-include` | Track only pages that match; `data-exclude` still applies |
| `data-disable-query` | Remove all query parameters, UTM tags included |
| `data-strip-anchor` | Remove the `#anchor` from the URL. In the script,[^9] but missing from Pirsch's list of options |
| `data-disable-referrer`, `data-disable-resolution` | Leave out the referrer or screen size |
| `data-disable-history` | Do not count URL changes inside the page |
| `data-disable-page-views` | Send events only |
| `data-disable-outbound-links`, `data-disable-downloads` | Turn off those automatic events |
| `data-path-prefix`, `data-path-suffix`, `data-title-prefix`, `data-title-suffix` | Change recorded paths or titles |

Special characters in the expressions must be escaped. After a change, check the browser console for errors.[^1] The script tests `data-include` and `data-exclude` once, when it loads,[^9] so in a single-page app they do not filter later URL changes.

Four more have a cost or a catch:

- Outbound clicks[^6] and downloads[^7] are on by default and count toward your page view limit. Put the class `pirsch-ignore` on links you do not want counted.
- `data-download-extensions="tar,ttf"` adds file types to the built-in list.[^7]
- `data-enable-sessions` pings Pirsch every 60 seconds to keep a session open; `data-interval-ms` changes the interval. Each ping costs a tenth of a page view,[^5] so a tab left open for ten minutes costs one.
- `data-domain` also sends each hit to [another dashboard](doc:pirsch/setup/cross-domain).[^8]

## Better browser and system names

The user agent does not say everything. Windows 11, for example, can be told apart only through client hints. To pass them on, your server has to send two response headers, `Accept-CH` and `Permissions-Policy`; copy both from [Pirsch's client hints page](https://docs.pirsch.io/get-started/client-hints).[^11]
