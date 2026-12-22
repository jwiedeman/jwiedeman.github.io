---
title: Install the pixel
summary: Copy your pixel ID from Events Manager, put Reddit's base code in the head of every page (or use GTM, Shopify or a partner), then check it with Reddit Pixel Helper and Events Manager.
status: proven
checked: 2026-12-22
recheck: 2027-02-08
sources:
  - url: https://business.reddithelp.com/articles/Knowledge/reddit-pixel
    quotes:
      - "You can find your Pixel ID in the Events Manager"
      - "We recommend using GTM if you already use it to send user actions."
      - "We recommend choosing this if you already use Shopify for your site."
      - "Needing custom events or more control over your configuration? Set up with a Shopify custom pixel instead."
      - "Implement the Reddit Pixel using one of our trusted partners"
      - "This method requires some in-house developer resources to set up."
      - "Third-party cookies must be enabled in your browser settings for event testing."
      - "connect-src 'self' https://pixel-config.reddit.com https://ads.reddit.com https://www.redditstatic.com https://alb.reddit.com;"
      - "script-src 'self' https://www.redditstatic.com; img-src 'self' https://alb.reddit.com;"
      - "style-src 'self' 'unsafe-inline' https://www.redditstatic.com;"
      - "If the Pixel starts using additional hosts, you'll need to update your policy."
      - "You may choose to turn off enhanced metadata sharing in Events Manager > Pixel Configuration > Settings."
      - "Enhanced metadata sharing lets the Reddit Pixel collect supported page and product metadata"
      - "Advertisers in certain sensitive categories may not enable this feature."
      - "By default, this feature is enabled"
  - url: https://business.reddithelp.com/articles/Knowledge/pixel-sharing
    quotes:
      - "Only business admins can manage Pixels."
      - "You can manage your Pixels in Business > Assets > Pixels"
      - "Once created, link it to ad accounts."
  - url: https://ads-api.reddit.com/docs/blog/pixel-creation-changes
    quotes:
      - "We will stop automatically creating a Pixel for each new Reddit ad account on February 8, 2027."
  - url: https://business.reddithelp.com/articles/Knowledge/manual-conversion-events-with-the-reddit-pixel
    quotes:
      - "This event should be placed at the minimum on the campaign's destination URL and any pages you'd like to share conversion events."
      - "The Pixel base code will register a PageVisit event when it's triggered by default."
      - "https://www.redditstatic.com/ads/pixel.js?pixel_id="
  - url: https://business.reddithelp.com/articles/Knowledge/event-deduplication
    quotes:
      - "it won’t mark events as duplicates if they’re sent only from the Pixel or only from CAPI"
  - url: https://github.com/reddit/reddit-gtm-template
    quotes:
      - "The official tag template for the Reddit conversion pixel for use with Google Tag Manager"
  - url: https://business.reddithelp.com/articles/Knowledge/Opt-out-of-first-party-cookies
    quotes:
      - "Find the pixel base code inside the <head> tags"
  - url: https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CSP
    quotes:
      - "then inline JavaScript will not be allowed to execute unless extra measures are taken to enable it"
      - "Inline <script> elements are allowed if they are protected by a nonce or a hash"
      - "The unsafe-inline keyword can be used to override this restriction."
order: 1
---

## 1. Find the pixel ID

Open **Events Manager** in Reddit Ads and copy the pixel ID.[^1] It must be a pixel linked to the ad account you advertise from. If there is none, a business admin creates one under [[fact:reddit-ads#pixels_path]] and links it.[^2] From February 8, 2027, new ad accounts no longer get one automatically.[^3]

## 2. Add the base code

Use one method only. Without conversion IDs, Reddit does not remove duplicates that all come from the pixel,[^5] so two installations count everything twice.

| Method | Choose it when[^1] |
|---|---|
| **Google Tag Manager** | You already use GTM. Use Reddit's official template[^6] |
| **Shopify** | Your shop is on Shopify. Link Reddit Ads in Shopify; use a Shopify custom pixel if you need custom events |
| **Partner integration** | Your platform is one of Reddit's partners |
| **Manual code** | You want full control and have a developer |

For manual code, paste this in the `<head>` of every page.[^7] The minimum is every ad landing page and every page with a conversion.[^4] This is Reddit's published base code with a placeholder for the pixel ID, which appears twice.

```html
<!-- Reddit Pixel -->
<script>
!function(w,d){if(!w.rdt){var p=w.rdt=function(){p.sendEvent?p.sendEvent.apply(p,arguments):p.callQueue.push(arguments)};p.callQueue=[];var t=d.createElement("script");t.src="https://www.redditstatic.com/ads/pixel.js?pixel_id=a2_XXXXXXXXXXXX";t.async=!0;var s=d.getElementsByTagName("script")[0];s.parentNode.insertBefore(t,s)}}(window,document);rdt('init','a2_XXXXXXXXXXXX');rdt('track', 'PageVisit');
</script>
<!-- End Reddit Pixel -->
```

The last call sends a `PageVisit` each time the code runs.[^4] The script never sends one by itself (we read it on December 22, 2026), so a single-page app has to call `rdt('track', 'PageVisit')` on each route change.

## 3. Check it

1. Install the **Reddit Pixel Helper** browser extension and open your site.
2. In Events Manager, trigger events and watch them arrive. Third-party cookies must be allowed in your test browser.[^1]

## Content Security Policy

If your site sends a CSP header, Reddit lists these hosts:[^1]

| Directive | Hosts |
|---|---|
| `script-src` | `https://www.redditstatic.com` |
| `img-src` | `https://alb.reddit.com` |
| `connect-src` | `https://pixel-config.reddit.com https://ads.reddit.com https://www.redditstatic.com https://alb.reddit.com` |
| `style-src` | `'unsafe-inline' https://www.redditstatic.com` |

The list may grow, and then you must update your policy. Reddit also offers a wildcard form (`*.reddit.com`, `*.redditstatic.com`) that avoids this but allows more hosts than the pixel uses.[^1] The inline base code also needs a nonce, a hash or `'unsafe-inline'` in `script-src`,[^8] which Reddit's list leaves out.

## Settings worth knowing

- **Enhanced metadata sharing** is on by default: the pixel reads Open Graph tags, JSON-LD and product details from your pages. Turn it off in **Events Manager → Pixel Configuration → Settings**. Advertisers in some sensitive categories may not enable it.[^1]
- **First-party cookies** are also on by default. See [consent and opt-outs](doc:reddit-ads/setup/consent#first-party-cookies) to turn them off.

## Next

Add [conversion events](doc:reddit-ads/setup/track-events), then the [Conversions API](doc:reddit-ads/setup/server-side).
