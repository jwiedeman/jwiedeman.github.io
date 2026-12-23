---
title: Install
summary: Add a website in Umami, copy its tracking code into the head of every page, and look for the request to /api/send in the browser's Network tab.
status: proven
checked: 2026-12-22
sources:
  - url: https://umami.is/docs/add-a-website
    quotes:
      - "Click on the Add website button in the top-right corner."
      - "The Domain field is the actual domain of your website."
  - url: https://umami.is/docs/collect-data
    quotes:
      - "To get your tracking code, click on the Edit button for the website you want to track."
      - "The tracking code can be found under the Tracking code section."
      - "Copy the code and insert it into the <head> section of your website."
      - "visit your website and data should immediately appear in your Umami dashboard"
      - "Insert the tracking code using the next/script component instead of a plain <script> tag."
      - "Umami automatically tracks page navigations in SPAs."
  - url: https://umami.is/docs/tracker-configuration
    quotes:
      - "By default, Umami will send data to wherever the script is located."
      - "By default, Umami initializes pageview tracking, click tracking, path change detection"
      - "Set this to false only if you want to disable tracker initialization entirely"
      - "Disable automatic pageview tracking while keeping the rest of the tracker initialized."
      - "If you want the tracker to only run on specific domains, you can add them to your tracker script."
      - "Group events under a named tag for filtering and A/B testing."
      - "Enable automatic collection of Core Web Vitals from your visitors' browsers."
      - "Enable automatic capture of uncaught JavaScript exceptions and unhandled promise rejections"
      - "Instead of data attributes, you can configure the tracker and the replay recorder with a window.umamiConfig object."
      - "data-auto-pageview# v3.2.0"
      - "data-errors# v3.5.0"
      - "window.umamiConfig# v3.5.0"
      - "In that case set hostUrl as well, because the tracker cannot infer the host from its own script URL."
  - url: https://umami.is/docs/exclude-my-own-visits
    quotes:
      - "localStorage.setItem('umami.disabled', 1);"
      - "This setting applies per website, so you will need to do this for each website you want to be excluded from."
  - url: https://umami.is/docs/environment-variables
    quotes:
      - "You can provide a comma-delimited list of IP addresses and CIDR ranges to exclude from data collection."
  - url: https://umami.is/docs/cloud/ip-filters
    quotes:
      - "IP Filters is available starting at the Pro plan."
  - url: https://umami.is/docs/bypass-ad-blockers
    quotes:
      - "The stats collection endpoint at https://your-umami.com/api/send."
      - "The TRACKER_SCRIPT_NAME variable can be used to rename your tracker script to something like x.js."
      - "The COLLECT_API_ENDPOINT variable can be used to rename your endpoint to something like /api/x."
      - "The Umami Cloud script sends its data to gateway.umami.is by default, so set data-host-url to your own domain"
      - "\"X-Forwarded-For\": req.ip,"
      - "\"User-Agent\": req.get(\"User-Agent\") ?? \"\","
      - "if the tracker script were to change, you would need to download and update the script again"
  - url: https://umami.is/docs/google-tag-manager
    quotes:
      - "Google Tag Manager strips custom data-* attributes from script tags."
order: 1
---

You need an Umami to send to: a free account at cloud.umami.is, or [your own server](doc:umami/setup/self-host).

1. In Umami, open **Websites**, click **Add website** and enter a name and the site's domain.[^1]
2. Click **Edit** on the website and copy the code under **Tracking code**.[^2] It looks like this, with your own address and ID:

   ```html
   <script defer src="https://cloud.umami.is/script.js" data-website-id="00000000-0000-0000-0000-000000000000"></script>
   ```

3. Paste it in the `<head>` of every page. In Next.js, use the `next/script` component instead of a plain tag.[^2]
4. Open your site. The visit should show in the dashboard at once.[^2] If not, look in the browser's Network tab for a request ending in `/api/send`,[^7] then go to [No data](doc:umami/troubleshoot/common-problems#no-data).

Single-page apps need nothing extra: route changes are tracked automatically.[^2]

## Settings on the script tag

These are the ones worth knowing:[^3]

| Attribute | Effect |
|---|---|
| `data-domains="example.com,www.example.com"` | Run only on these hostnames, so staging and localhost are not counted |
| `data-host-url` | Send data somewhere other than the server the script came from |
| `data-auto-pageview="false"` | No automatic page views; everything else still works. Send them with `umami.track()` |
| `data-auto-track="false"` | No automatic page views, clicks, route changes or performance data. Calls to `umami.track()` still work |
| `data-tag` | Label this page's events, for example with an A/B variant |
| `data-performance="true"` | Collect Core Web Vitals |
| `data-errors="true"` | Collect uncaught JavaScript errors |

If you only want to control page views yourself, use `data-auto-pageview`, not `data-auto-track`. The second one also turns off click tracking.[^3] The attributes about identity and personal data are on [Privacy, consent and identity](doc:umami/setup/consent).

Google Tag Manager strips `data-` attributes from script tags,[^8] and a bundle can leave the tracker unable to read its own tag. In both cases set `window.umamiConfig` with `websiteId` and `hostUrl` before the script loads.[^3]

On your own server, `data-auto-pageview` needs v3.2.0 or later, and `data-errors` and `window.umamiConfig` need v3.5.0.[^3]

## Exclude yourself

Run `localStorage.setItem('umami.disabled', 1)` in the browser console on your site, once per website and browser.[^4] For a whole office, self-hosters can list addresses in `IGNORE_IP`.[^5] Cloud has IP filters from the Pro plan.[^6]

## Ad blockers

On your own server, rename the script with `TRACKER_SCRIPT_NAME` and the collection address with `COLLECT_API_ENDPOINT`.[^7]

On Cloud, serve both through your own domain. A proxy has to handle two addresses, the script and `/api/send`, and the tag needs `data-host-url` set to your domain. Without it the script still sends to `gateway.umami.is`.[^7] Forward the visitor's IP address and user agent, as Umami's sample does.[^7] Otherwise every visitor looks like your server and they merge into one.

Hosting only a copy of the script is weaker: the data still goes to a known address, and you have to update the copy by hand.[^7]
