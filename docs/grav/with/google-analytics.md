---
title: Google Analytics on Grav
summary: "The ganalytics plugin leaves the tag out for Do Not Track browsers and private IP addresses by default, which can mean nobody is tracked behind a proxy."
status: proven
checked: 2026-12-22
sources:
  - url: https://github.com/escopecz/grav-ganalytics/blob/master/README.md
    quotes:
      - 'bin/gpm install ganalytics'
      - 'and only edit that copy'
      - 'Version 2.0 onwards only supports Google Analytics 4 (gtag.js).'
      - 'blockedIpRanges: ["private", "loopback", "link-local"]'
      - 'blockingCookie: "blockGA"'
      - 'objectName: "gtag" dnt: true'
      - 'If you are using a reverse proxy'
      - 'these configuration options need to be removed/renamed manually'
      - 'To give your users the possibility to disable Google Analytics tracking you have to enable "opt out"'
  - url: https://github.com/escopecz/grav-ganalytics/blob/master/ganalytics.php
    quotes:
      - '/* GA tracking blocked, reason: $reason */'
      - "$this->packedIPAddress($_SERVER['REMOTE_ADDR'])"
      - "$dntRespected && !empty($_SERVER['HTTP_DNT'])"
      - "gtag/js?id={$trackingId}\", 9, true, 'async', $group"
  - url: https://github.com/escopecz/grav-ganalytics/blob/master/CHANGELOG.md
    quotes:
      - '# v2.1.0 ## 06/19/2023'
  - url: https://getgrav.org/downloads/plugins
    quotes:
      - 'Google Analytics v2.1.0 Grav 1.7 Download'
  - url: https://learn.getgrav.org/2/plugins/plugin-compatibility
    quotes:
      - 'No compatibility: and no grav dependency'
      - 'Skip removes the package from the staged install'
      - 'Disable keeps the files in place but writes a config entry that disables the plugin in 2.0'
      - 'Permissive promotes inferred-incompatibles to "compatible"'
  - url: https://github.com/getgrav/grav/blob/2.2.48/system/src/Grav/Common/GPM/GPM.php
    quotes:
      - 'A package that declares nothing is treated as compatible'
  - url: https://learn.getgrav.org/2/themes/asset-manager
    quotes:
      - 'js_pipeline_include_externals: true # Include external URLs in the pipeline by default'
      - 'js_pipeline: false # The JS pipeline is the unification of multiple JS resources into one file'
  - url: https://github.com/getgrav/grav-plugin-consent/blob/develop/README.md
    quotes:
      - 'Off by default, because rewriting your finished HTML is a big hammer.'
      - 'it finds known third-party scripts, embeds and pixels, holds them until the right category is granted'
      - 'Google Analytics / Tag Manager'
      - 'Cookie consent for Grav 2.0'
---

One ready-made option is the community plugin **Google Analytics** (`ganalytics`). Its last release is from June 2023,[^3] and Grav's directory lists it for Grav 1.7 only.[^4] On Grav 2, test it on a staging copy, or [add the Google tag to your theme](doc:grav/setup/add-scripts) and skip the plugin.

```bash
bin/gpm install ganalytics
```

Copy `user/plugins/ganalytics/ganalytics.yaml` to `user/config/plugins/ganalytics.yaml` and set `trackingId` in the copy. It must be the measurement ID of a GA4 stream, `G-XXXXXXX`.[^1]

## Defaults that lose data

The plugin decides on the server, for each request, whether to print the tag. These defaults leave it out:[^1]

| Setting | Default | No tag for |
|---|---|---|
| `blockedIpRanges` | `private`, `loopback`, `link-local` | Visitors whose address looks internal |
| `dnt` | `true` | Browsers that send Do Not Track |
| `blockingCookie` | `blockGA` | Anyone with that cookie |

When it leaves the tag out, it prints the reason in the page. Search the source for `GA tracking blocked`.[^2]

**Behind a reverse proxy, every visitor can appear to have a private address.** The plugin then drops the tag for everyone. It reads the address of the direct connection,[^2] so Grav's own forwarded-address settings do not help. Remove `private` from `blockedIpRanges`, or `loopback` if the proxy runs on the same machine.

The same setting hides the tag when you test on a local network.

If a CDN stores your HTML, one visitor's result is served to everyone. A page first requested by a Do Not Track browser stays untagged until that copy expires. Turn `dnt` off in that case and handle opt-outs in the browser.

## After a move to Grav 2

The plugin does not declare which Grav it supports, so the migration tool counts it as 1.7 only. Depending on the policy you pick, it is left behind or switched off, unless you choose the permissive mode.[^5] Installing it later on Grav 2 is not blocked for that reason.[^6] If GA4 drops to zero on the day of the migration, look here first.

## Keep gtag.js out of the pipeline

The plugin adds Google's script with pipelining allowed.[^2] If the JavaScript pipeline is on, external files are merged too,[^7] and visitors get a saved copy of `gtag.js` from your server. Set `js_pipeline_include_externals: false` under `assets` in `user/config/system.yaml`.

## Consent

The plugin has no consent banner. It offers only an opt-out link, which you have to turn on and place yourself.[^1] The Grav team's `consent` plugin for Grav 2 can find Google Analytics in the finished page and hold it until the visitor agrees. That automatic blocking is off by default.[^8]

## Other points

- Settings from the Universal Analytics version were renamed or removed, and an old config file is not converted.[^1] Compare it with the new default.
- Remove any GA4 tag from the theme and from a Tag Manager container. Running two [doubles page views](doc:concepts/tracking/duplicate-events).
