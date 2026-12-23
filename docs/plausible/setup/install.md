---
title: Install
summary: Add your domain at plausible.io, copy the site's own snippet (a pa-XXXXX.js script plus a short init line) into the head of every page, and check the realtime view; most options are switched on in site settings, not in the code.
status: proven
checked: 2026-12-22
sources:
  - url: https://plausible.io/docs/plausible-script
    quotes:
      - "Place the snippet within the <head> … </head> tags."
      - "We display your snippet during the process of adding a new site to your account."
      - "In the General section, scroll down to the Tracking area and click Review next to Site installation"
      - "Pages without the snippet aren't counted, so add it to every new page you create too."
      - "add the snippet once to the layout or template that all your pages share instead"
      - "Use our official plugin instead of adding the snippet manually. It excludes your own visits by default"
      - "you can use our testing tool to verify that the snippet is installed correctly"
  - url: https://plausible.io/docs/proxy/guides/cloudflare
    quotes:
      - "window.plausible=window.plausible||function(){(plausible.q=plausible.q||[]).push(arguments)}"
      - "that's the personalized location for your site's script"
  - url: https://plausible.io/docs/script-update-guide
    quotes:
      - "In October 2025, we introduced an updated version of the Plausible tracking script."
      - "Each site now has its own snippet. This means you no longer need to update the snippet when enabling new optional enhanced measurements."
      - "The new script no longer supports the data-exclude and data-include attributes."
      - "The new script no longer supports sending stats to multiple dashboards simultaneously."
      - "remove the old tag and reinstall it using tag manager gallery instructions"
  - url: https://plausible.io/docs/script-extensions
    quotes:
      - "Your changes take effect automatically without needing to update the snippet on your site."
      - "will automatically trigger pageviews when you use history.pushState"
      - "Enables tracking on localhost for dev environments"
      - "Add custom props globally"
      - "Modify or filter events before sending"
      - "Every script call with 'pageview' results in a separate pageview being counted even if called on the same page"
  - url: https://plausible.io/docs/metrics-definitions
    quotes:
      - "File downloads, outbound link clicks and form submissions are enabled by default when you add a new site."
  - url: https://plausible.io/docs/npm-package
    quotes:
      - "The NPM package doesn't read your site settings. Everything is configured in init and all optional measurements are off by default"
      - "init can only be called once. A second call throws an error"
      - "so init and track don't work on the server"
      - "Return null to drop the event"
  - url: https://plausible.io/docs/google-tag-manager-integration
    quotes:
      - "Initialization loads Plausible on your site. You need exactly one tag of this type."
      - "Choose the Tag Manager tab and copy the script ID."
      - "If the Plausible snippet is already in your site's code, remove it when the tag goes live so pageviews aren't counted twice."
  - url: https://plausible.io/docs/troubleshoot-integration
    quotes:
      - "If it does, add plausible.io to the allowed domains list."
      - "This test traffic won't be recorded in your dashboard."
      - "The Plausible script automatically disables itself on localhost."
      - "Multiple snippets may cause stats to be counted twice."
  - url: https://plausible.io/docs/general
    quotes:
      - "This sets the day boundary of your reports regardless of where your traffic is coming from."
  - url: https://plausible.io/docs/trial
    quotes:
      - "Every Plausible account starts with a free 30-day trial."
  - url: https://github.com/plausible/analytics/releases/tag/v3.1.0
    quotes:
      - "legacy snippets continue to function as before"
order: 1
---

## 1. Add the site

Register at plausible.io, which starts a trial ([[fact:plausible#trial]]),[^10] and add your domain, for example `example.com`. One site also covers its [subdomains](doc:plausible/setup/cross-domain). Check the **Reporting timezone** under **Site settings → General**: it decides where each day starts in reports.[^9]

## 2. Add the snippet

Plausible shows the snippet right after you add the site. Later you find it at [[fact:plausible#snippet_path]].[^1] Every site has its own, in this shape, with your own script address in place of the placeholder:[^2]

```html
<script async src="https://plausible.io/js/pa-XXXXX.js"></script>
<script>
  window.plausible=window.plausible||function(){(plausible.q=plausible.q||[]).push(arguments)},plausible.init=plausible.init||function(i){plausible.o=i||{}};
  plausible.init()
</script>
```

Paste it inside `<head>` on every page.[^1] The second script queues calls made before the first one loads, so `plausible('Signup')` works even if it runs early.

Use one method only, because two snippets on a page can count everything twice:[^8]

| You use | Do this |
|---|---|
| A static site generator | Paste the snippet once in the layout all pages share[^1] |
| Hand-written HTML files | Paste it in every file, and in each new one you add[^1] |
| WordPress | Use the official plugin instead; it leaves out your own visits[^1] |
| Google Tag Manager | Use the gallery template with one Initialization tag and the script ID from the **Tag Manager** tab of the installation screen[^7] |
| A JavaScript app | Use the `@plausible-analytics/tracker` npm package. Call `init` once, in the browser only[^6] |
| Something that cannot run JavaScript | Send events with the [Events API](doc:plausible/setup/server-side) |

## 3. Check it

Plausible tests the installation itself when you add the snippet, with traffic that is not recorded.[^8] Then open your site in a browser without an ad blocker and look for your visit in the realtime view. The script ignores `localhost`.[^8] If nothing shows, go to [common problems](doc:plausible/troubleshoot/common-problems).

## Options

Outbound link clicks, file downloads and form submissions are already on for a new site.[^5] They [count toward your bill](doc:plausible/admin/plans#what-counts), so switch off what you do not need in **Site settings → General → Tracking**. The change applies without touching the snippet.[^4] The npm package ignores those switches: there, everything is off until you set it in `init`.[^6]

Other behavior is set by passing options to `plausible.init()`:[^4]

| Option | Default | Use |
|---|---|---|
| `autoCapturePageviews` | `true` | Set `false` to send page views yourself |
| `hashBasedRouting` | `false` | Count `#/path` routes as pages |
| `captureOnLocalhost` | `false` | Test on a development machine |
| `customProperties` | `{}` | Properties added to every event; an object or a function |
| `endpoint` | `https://plausible.io/api/event` | Send through your own [proxy](doc:plausible/setup/server-side#proxy-the-script) |
| `transformRequest` | none | Change an event before it is sent, or return `null` to drop it[^6] |

Single-page apps need nothing extra: the script counts each `history.pushState` route change.[^4] If you also call `plausible('pageview')` from your router, every page counts twice.

## Content Security Policy

Plausible's instruction is to allow `plausible.io`.[^8] In practice that means `script-src` for the file and `connect-src` for the events it sends, plus a nonce or hash for the inline script. If you proxy the script through your own domain, the external host is not needed.

## Sites using the old script

Snippets from before October 2025 (`script.js` with `data-domain`, or names such as `script.outbound-links.js`) still work.[^11] Two things are gone in the new one: `data-include` and `data-exclude`, and sending to several dashboards at once. If you installed Plausible through Google Tag Manager back then, Plausible says to remove the old tag and set it up again from the gallery.[^3]
