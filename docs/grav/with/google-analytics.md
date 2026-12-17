---
title: Google Analytics on Grav
summary: The ganalytics plugin leaves the tag out for Do Not Track browsers and private IP addresses by default, which can mean nobody is tracked behind a proxy.
status: reviewed
checked: 2026-12-16
sources:
  - https://github.com/escopecz/grav-ganalytics
  - https://getgrav.org/downloads/plugins
---

The usual choice is the community plugin **Google Analytics** (`ganalytics`). Neither Google nor the Grav team makes it.

```bash
bin/gpm install ganalytics
```

Copy `user/plugins/ganalytics/ganalytics.yaml` to `user/config/plugins/ganalytics.yaml` and set `trackingId` in the copy. It must be a GA4 `G-` ID.

## Defaults that lose data

| Setting | Default | Effect |
|---|---|---|
| `blockedIpRanges` | private, loopback, link-local | No tag for visitors whose address looks internal |
| `dnt` | `true` | No tag for browsers that send Do Not Track |
| `blockingCookie` | `blockGA` | No tag for anyone with that cookie |

**Behind a reverse proxy or load balancer, every visitor can appear to have a private address.** The plugin then leaves the tag out for everyone. Its documentation says to remove `private` from the list in that case. If GA4 is empty and the tag is missing from the page source, check this first.

The same setting hides the tag when you test on a local network.

## Other points

- Universal Analytics options were removed or renamed in the GA4 version, and an old config file is not converted for you. Compare it with the new default.
- The plugin has an opt-out but no consent banner. Where consent is required, use a consent plugin from the directory and let it load the tag.
- Remove any GA4 tag from the theme and from a Tag Manager container. Running two doubles page views.
