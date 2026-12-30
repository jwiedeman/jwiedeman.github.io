---
title: Google Tag Manager on Duda
summary: "Enter the GTM- ID in Google Tools rather than pasting the snippet, and use Duda's own form event, because the built-in form trigger misses it."
status: proven
checked: 2026-12-30
sources:
  - url: https://www.duda.co/product-updates/5-big-deal-seo-updates
    quotes:
      - "This adds Google Tag Manager into every page of your site for you automatically, and follows Duda's recommended best practices for performance."
      - "SEO & Site Settings"
      - "Google Tools (formerly Google Analytics)"
      - "formatted as GTM-XXXXXX"
  - url: https://theomaupile.com/en/blog/freelance-paid-media-google-ads/google-tag-gateway-check-that-yours-is-actually-carrying-your-data/
    quotes:
      - "Webflow and Duda: gateway on by default for tags placed through the native integration."
      - "incompatible with custom-code installs"
  - url: https://hazelchat.co/integrations/duda/
    quotes:
      - "Duda's head field accepts only link, script and meta tags and removes anything it considers incorrect."
  - url: https://electricblaze.com/help/how-to-add-electricblaze-widget-to-duda.html
    quotes:
      - "Duda outputs that code just before the closing body tag of every page"
      - "with a Head HTML field and a Body End HTML field"
  - url: https://converly.io/gtm-recipes/duda
    quotes:
      - "neither one submits the form in the standard way Google Tag Manager's built-in trigger expects"
      - "because Duda reports submissions from both in the same way"
      - "Live-verified on 2 September 2026 against a real Duda site"
      - "fires once, on the final step"
      - "It waits for Duda to confirm the form went through"
      - "counted before the visitor leaves the page"
      - "Duda's own event carries no form ID or name"
      - "dmAPI can be half-initialised"
  - url: https://developer.duda.co/docs/javascript-functions
    quotes:
      - "dmAPI.subscribeEvent(dmAPI.EVENTS.FORM_SUBMISSION"
      - "Object with form data in key-value form"
  - url: https://developer.duda.co/docs/cart-js-sdk
    quotes:
      - "Cart was completed (order placed)."
      - "Used in Duda's native ecommerce, paid booking, membership, and more."
      - "The event shape depends on the event (e.g. { type, cart } for cart events)."
  - url: https://developer.duda.co/docs/best-practices
    quotes:
      - "Duda no longer changes pages via AJAX or similar methods."
  - url: https://developer.duda.co/reference/sites-update-site
    quotes:
      - "accepts a maximum of 10 IDs"
---

Enter the container ID under **[[fact:duda#google_tools_path]]** and republish. Duda then adds the container to every page.[^1]

## Why not paste the snippet

- **No tag gateway.** A consultant's check in August 2026 found that [Google tag gateway](doc:google-tag-manager/setup/google-tag-gateway) is on by default for IDs in Duda's field and does not work with pasted code.[^2]
- **The second half has no home.** Google's older snippet has a `<noscript>` part for the start of the body. Duda offers a head field, which drops it,[^3] and a field just before `</body>`.[^4]
- **Two copies.** If the ID is also in the field, every tag fires twice.

## Track Duda's forms

Tag Manager's own form trigger does not catch Duda forms, because neither of Duda's two form widgets submits in the way it expects.[^5] Listen for Duda's event instead.[^6] The [code on the troubleshooting page](doc:duda/troubleshoot/events-not-firing#send-an-action-to-another-tool) passes it to the data layer as `duda_form_submission`. Make a Custom Event trigger with that name.

Converly, which publishes a ready-made container recipe, tested this event on a live Duda site in September 2026:[^5]

- It fires only after Duda accepts the form, for both the old Contact Form and the newer Advanced Form.
- A form with several steps fires once, at the end.
- A form that redirects is still counted.
- The event has no form name or ID. Tell forms apart by page address.

If you run the code from a tag inside the container and not from Body End HTML, `dmAPI` may not be ready when it starts.[^5] Their recipe keeps trying until it is.

## Track the store

We found no documented data layer for Duda's store. The documented route is the event `event-ecomm-cartCompleted`, which passes the finished cart to your code. Paid bookings and memberships use the same cart, so expect the event for those too.[^7] Place a test order and check the value and currency in preview mode before you promise anyone a report. For Meta and Google Analytics you do not need this: the store already reports to [Meta](doc:duda/with/meta-ads), and Duda's Google field sends [purchases](doc:duda/with/google-analytics).

## Avoid double counting

- The field accepts up to ten IDs.[^9] Do not list a `G-` ID there and also load it from the container.
- Leave out history-change triggers for page views. Duda has used ordinary page loads since 2021.[^8]

## Consent

Set up [consent mode](doc:google-tag-manager/setup/consent) inside the container. A banner that blocks scripts it finds on the page may not see tags the container adds later, so test by refusing consent and watching the network requests.
