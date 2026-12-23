---
title: Meta Ads on Strikingly
summary: "One Pixel ID field sends page views, leads and store events from the browser. There is no product view event and no event ID."
status: proven
checked: 2026-12-22
sources:
  - url: https://static-assets.strikinglycdn.com/webpack/1287.e71ffd214aab95e92d1c-site-bundle.js
    quotes:
      - 'Facebook Pixel ID'
      - "Paste your pixel ID from Facebook. We'll automatically set up tracking for your Facebook ads."
  - url: https://static-assets.strikinglycdn.com/webpack/8869.9411b2a7320fedfde043-site-bundle.js
    quotes:
      - 'this.trackPageEventOnFB("PageView")'
      - 'window._strk_fbq&&window._strk_fbq("track",o,e)'
      - 'window._strk_fbq("init",this._internals.page.facebookPixelId)'
      - 'E.getIsBlog()?this._internals={user:{id:S.getUserId(),membership:S.getMemberShip()},page:{id:S.getId(),url:function(){return window.location.href},googleAnalyticsTracker:S.getGoogleAnalyticsTracker(),googleAnalyticsType:S.getGoogleAnalyticsType(),facebookPixelId:S.getFacebookPixelId()}}'
      - 'z.cookie("__strk_cookie_notification")?e.apply(x,g):V.push({fn:e,args:g})'
      - 'l.src="https://connect.facebook.net/en_US/fbevents.js"'
      - 'window._strk_fbq=fbq'
  - url: https://static-assets.strikinglycdn.com/webpack/6327.ac82af2b2f16fb5ef5a4-site-bundle.js
    quotes:
      - 's.trackPageEventOnFB("Lead")'
  - url: https://static-assets.strikinglycdn.com/webpack/6927.4c35f30e04338182c8cb-site-bundle.js
    quotes:
      - 'trackPageEventOnFB("AddToCart",{value:Number(this.state.price)*Number(o),currency:'
      - 'content_name:i.name,content_type:"product",content_ids:i.id})'
  - url: https://static-assets.strikinglycdn.com/webpack/1622.6cf340c1b5eddc0b5c11-site-bundle.js
    quotes:
      - 'trackPageEventOnFB("InitiateCheckout",ie.gN.getTrackData())'
      - 'trackPageEventOnFB("AddPaymentInfo",ie.gN.getTrackData())'
      - '!o&&r&&this.trackPageEventOnFB()'
      - 'trackPageEventOnFB("Purchase",ie.gN.getTrackData())'
  - url: https://static-assets.strikinglycdn.com/webpack/262.6f704db90c8ab4689dae-site-bundle.js
    quotes:
      - 'content_type:"product",content_ids:[],content_name:[],value:this.getTotalNum(),num_items:0}'
      - 'this.getShippingFeeNum()+this.getTotalItemPriceNum()+e}'
      - 'e=this.isTaxIncluded()?0:this.getTaxesNum()'
  - url: https://www.strikingly.com/content/blog/facebook-advertising/
    quotes:
      - 'Enter the ID to your Strikingly website.'
      - 'Use the Facebook test events tool to verify and confirm that the pixel is functioning properly.'
---

Copy the pixel ID from Meta and paste it into the **Facebook Pixel ID** field in the site editor's settings.[^1] Enter only the number, not the snippet, and publish. Then confirm it with Meta's test events tool.[^7]

Strikingly's [pricing page](https://www.strikingly.com/pricing) does not say which plans include the field. Check that it is open on your plan before you promise anyone conversion tracking.

## Events sent

This is what the code served to live sites did on 22 December 2026.

| Event | When | Data |
|---|---|---|
| `PageView` | A page opens, blog posts included[^2] | None |
| `Lead` | A contact or signup form was sent[^3] | None |
| `AddToCart` | A product goes into the cart[^4] | Value, currency, product name and ID |
| `InitiateCheckout` | The buyer starts checkout from the cart[^5] | Order data |
| `AddPaymentInfo` | The payment step opens[^5] | Order data |
| `Purchase` | The order is complete[^5] | Order data |

Order data means the total, currency, product IDs, names and number of items. The total includes shipping and tax,[^6] so return on ad spend in Meta looks better than it does on product revenue alone.

`AddPaymentInfo` does not prove that anyone entered a card. In the current checkout it fires when the step appears.[^5] Do not optimize a campaign toward it.

## What is missing

- **Product views.** We found no `ViewContent` event. To retarget people who only looked at a product, use an audience based on page addresses, or send the event with your own code.
- **Event IDs.** Strikingly passes only the event's name and data.[^2] If you add the Conversions API through another service, Meta has nothing to match the two copies by. Read [deduplication](doc:meta-ads/setup/deduplication) first.
- **Purchases the browser never reported.** All of these events are sent from the page, so ad blockers and closed tabs cost you some.

## Do not add the pixel a second time

The field loads Meta's standard script.[^2] If you paste the pixel snippet into custom code as well, page views count twice. Your own extra events can go in [custom code](doc:strikingly/setup/add-scripts) as `fbq('track', ...)` calls, as long as they run after the pixel has loaded.

With Strikingly's cookie notification on, the pixel [waits for consent](doc:strikingly/troubleshoot/events-not-firing#a-cookie-notification-is-holding-them-back).[^2]
