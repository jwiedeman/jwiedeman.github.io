---
title: Install the pixel
summary: Copy your pixel ID from Events Manager, put Reddit's base code in the head of every page (or use GTM, Shopify or a partner), then check it with Reddit Pixel Helper and Events Manager.
status: reviewed
checked: 2026-12-16
sources:
  - https://business.reddithelp.com/articles/Knowledge/reddit-pixel
  - https://business.reddithelp.com/articles/Knowledge/manual-conversion-events-with-the-reddit-pixel
  - https://business.reddithelp.com/articles/Knowledge/Opt-out-of-first-party-cookies
  - https://business.reddithelp.com/articles/Knowledge/pixel-sharing
  - https://github.com/reddit/reddit-gtm-template
order: 1
---

## 1. Find the pixel ID

Open **Events Manager** in Reddit Ads and copy the pixel ID. It must be the pixel assigned to the ad account you advertise from. If there is none, a business admin creates one under [[fact:reddit-ads#pixels_path]] and grants it to the ad account.

## 2. Add the base code

Use one method only. Installing the pixel twice counts every event twice.

| Method | Choose it when |
|---|---|
| **Google Tag Manager** | You already use GTM. Use Reddit's official **Reddit Pixel** template from the gallery |
| **Shopify** | Your shop is on Shopify. Link Reddit Ads in Shopify; use a Shopify custom pixel if you need custom events |
| **Partner integration** | Your platform is in Reddit's partner list |
| **Manual code** | You want full control and have a developer |

For manual code, paste this in the `<head>` of every page, at least on every ad landing page and every page with a conversion. This is Reddit's published base code with the pixel ID as a placeholder.

```html
<!-- Reddit Pixel -->
<script>
!function(w,d){if(!w.rdt){var p=w.rdt=function(){p.sendEvent?p.sendEvent.apply(p,arguments):p.callQueue.push(arguments)};p.callQueue=[];var t=d.createElement("script");t.src="https://www.redditstatic.com/ads/pixel.js?pixel_id=a2_XXXXXXXXXXXX";t.async=!0;var s=d.getElementsByTagName("script")[0];s.parentNode.insertBefore(t,s)}}(window,document);rdt('init','a2_XXXXXXXXXXXX');rdt('track', 'PageVisit');
</script>
<!-- End Reddit Pixel -->
```

The ID appears twice. The last call sends a `PageVisit` on every page load.

## 3. Check it

1. Install **Reddit Pixel Helper** for Chrome and open your site.
2. In Events Manager, trigger events and watch them arrive. Third-party cookies must be allowed in your test browser for event testing.

## Content Security Policy

If your site sends a CSP header, Reddit lists these hosts:

| Directive | Hosts |
|---|---|
| `script-src` | `https://www.redditstatic.com` |
| `img-src` | `https://alb.reddit.com` |
| `connect-src` | `https://pixel-config.reddit.com https://ads.reddit.com https://www.redditstatic.com https://alb.reddit.com` |
| `style-src` | `'unsafe-inline' https://www.redditstatic.com` |

Reddit also offers a wildcard form (`*.reddit.com`, `*.redditstatic.com`) that survives host changes.

## Settings worth knowing

- **First-party cookies** are on by default. To turn them off, call `rdt('disableFirstPartyCookies')` right before the `PageVisit` call, or untick **Enable First Party Cookies** in the GTM template. Matching gets worse.
- **Enhanced metadata sharing** is on by default: the pixel reads Open Graph tags, JSON-LD and product details from your pages. Turn it off in **Events Manager → Pixel Configuration → Settings**. Advertisers in some sensitive categories may not enable it.

## Next

Add [conversion events](doc:reddit-ads/setup/track-events), then the [Conversions API](doc:reddit-ads/setup/server-side).
