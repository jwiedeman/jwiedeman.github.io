---
title: Meta Ads on Tilda
summary: Tilda can send form leads and cart payments to Meta from its server, and its pages also report leads through the browser Pixel. The browser copy has no event ID.
status: proven
checked: 2026-12-22
sources:
  - url: https://help.tilda.cc/facebook-pixel
    quotes:
      - "On Tilda, go to the Site Settings → More → HTML code for the head section → Edit Code."
      - "The pixel receives data about submissions from forms (Lead event) and payments from the shopping cart (Purchase event)."
      - "Go to Site Settings → Forms → Facebook Conversion API."
      - "Once connected, one Lead test event from the tilda.cc domain will be sent to the pixel."
      - "Go to the Content of the form whose data you want to send and check the Facebook Conversion API Data Receiver checkbox."
      - "Click the \"Generate Access Token\" link"
      - "Events sent through the Conversions API will be marked as sent through the server connection method."
  - url: https://help.tilda.cc/tips/javascript
    quotes:
      - "an fbq object will appear on the page that sends you information on the Lead event when the form data is transferred to Facebook"
      - "allRec.setAttribute('data-fb-event', 'nosend')"
  - url: https://static.tildacdn.com/js/tilda-events-1.0.min.js
    quotes:
      - 'a>0&&u?window.fbq("track","InitiateCheckout",{content_name:t,content_category:e,value:a,currency:u}):window.fbq("track","Lead",{content_name:t,content_category:e})'
      - 'window.fbq("track","AddToCart",{content_ids:k,content_type:"product",value:a,currency:u})'
      - 'window.fbq("track","ViewContent",{content_ids:k,content_type:"product",value:a,currency:u})'
      - 'window.fbq("track","ViewContent",{content_name:t,content_category:e})'
      - 'r.event="removeFromCart"'
      - 'void 0!==window.fbq&&!1===n'
  - url: https://developers.facebook.com/documentation/ads-commerce/conversions-api/deduplicate-pixel-and-server-events.md
    quotes:
      - "must match the Conversion API"
      - "We compare the server event with the previously sent browser event."
      - "is the fourth argument in the"
      - "you must use `event_name`, `fbp` and/or `external_id` consistently across browser and server events"
  - url: https://help.tilda.cc/cookies-consent
    quotes:
      - "If a counter has been inserted as an HTML code on the page or in the Head section, you'll need to configure the code"
      - "you need to add the data attribute data-tilda-cookie-type=\"advertising\" and type=\"text/plain\" for the script"
  - url: https://help.tilda.cc/forms-errors
    quotes:
      - "Please make sure to re-publish the page after you have selected the checkbox with a data capture service"
---

The two halves are set up in different places.

**Pixel (browser).** Paste Meta's base code into the [site head field](doc:tilda/setup/add-scripts) and republish all pages.[^1] If you use Tilda's cookie block, add `type="text/plain"` and `data-tilda-cookie-type="advertising"` to the script tag. Pasted code does not wait for consent without them.[^5]

**Conversions API (server).**

1. In Meta Events Manager, copy the Pixel ID and generate an access token.
2. In Tilda, open **Site Settings → Forms → Facebook Conversion API**, enter both and save. Tilda sends one test Lead from the `tilda.cc` domain. Ignore it in your results.
3. Open the **Content** of each form that should report, and select the Facebook Conversion API receiver.[^1]
4. Republish the page.[^6]

Steps 3 and 4 are easy to miss. A form without the checkbox sends nothing from the server.

## What each side sends

| Visitor action | Browser Pixel | Server |
|---|---|---|
| Submits a form | `Lead` | `Lead` |
| Places an order with a price | `InitiateCheckout` | |
| Pays through the cart | | `Purchase` |
| Adds to cart | `AddToCart` | |
| Views a product | `ViewContent` | |
| Removes from cart | `ViewContent` | |
| Opens a pop-up or clicks a button with tracking on | `ViewContent` | |

The server column is from Tilda's guide.[^1] The browser column comes from the script that published pages load, read on the date above.[^3] We did not test it in a live shop. That script has no `Purchase` call, so do not expect purchases in Meta unless the server side is connected.

A tracked button or pop-up counts as `ViewContent`, the same event as a product view. So does removing an item from the cart, which you cannot switch off separately. Leave tracking off for buttons and pop-ups if you build audiences or catalog ads on `ViewContent`.

## Double leads

With both sides on, one form can reach Meta as two leads. Meta matches copies with the same event name by an event ID, or else by browser ID or external ID.[^4] Tilda's browser `Lead` call carries no event ID,[^3] and Tilda does not document which identifiers its server sends.

Submit one test form and look in Events Manager, where server events are labeled.[^1] If one submission counts twice, choose one side:

- Clear the receiver on the form. This leaves the browser copy only.
- Or stop the browser copy with Tilda's script, placed in a T123 block or the head:[^2]

```html
<script>
  document.addEventListener('DOMContentLoaded', function () {
    var allRec = document.getElementById('allrecords');
    if (allRec) allRec.setAttribute('data-fb-event', 'nosend');
  });
</script>
```

Tilda describes this script as turning off leads, but in the page script the switch covers every event in the browser column.[^3] In a shop you lose `AddToCart`, product views and `InitiateCheckout` as well.
