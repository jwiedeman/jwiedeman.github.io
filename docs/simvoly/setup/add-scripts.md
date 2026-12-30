---
title: Add scripts and tags
summary: Paste scripts in Website Settings → Custom Code, and again in each separate funnel. Simvoly already sends Google and Meta events, so do not add those twice.
status: proven
checked: 2026-12-30
sources:
  - url: https://wisernotify.com/help/install-pixel-code-on-simvoly-site/
    quotes:
      - "Click on the Website Settings."
      - "Click on the Custom Code."
      - "Click on the Custom Head Markup."
      - "Click on the Save button."
      - "Click on Reveal API Key."
  - url: https://www.sitetran.com/integrations/simvoly
    quotes:
      - 'A Simvoly website and each of your funnels are separate projects, with their own settings, domain and Custom Code.'
      - 'Website Settings›Custom Code›Custom Body Markup'
      - 'Funnel Settings›Custom Code›Custom Body Markup'
      - 'Funnels have their own settings, so the website''s Custom Code doesn''t run on them.'
  - url: https://simvoly.com/features
    quotes:
      - "Add custom code and applications to each one of your funnels."
  - url: https://help.funnelrun.com/adding-third-party-apps-or-javascript-to-your-pages/
    quotes:
      - 'you have to add it in the Custom Head Markup or Page Head Markup'
      - 'drag and drop the Code Widget anywhere on your page'
  - url: https://static.web-repository.com/scripts/platform.client.min.js?v=1283
    quotes:
      - 'window.gtag?gtag("event","purchase",{transaction_id:'
      - 'window.gtag?gtag("event","add_to_cart",{currency:'
      - 'window.gtag?gtag("event","remove_from_cart",{currency:'
      - 'window.gtag?gtag("event","begin_checkout",{currency:'
      - 'window.gtag?gtag("event","add_payment_info",{currency:'
      - 'window.gtag?gtag("event","generate_lead"):window.dataLayer'
      - 'window.gtag?gtag("event","sign_up"):window.dataLayer'
      - 'window.dataLayer.push({event:"Lead"})'
      - 'window.dataLayer.push({event:"SignUp"})'
      - 'onOk:function(r){if(WebPlatform.Events.trigger(v,WebPlatform.Events.FORM_SUBMITTED,{formId:i,values:n,uid:r.uid})'
      - 'if(r.approve)t.showTab("register-approve"),ClientTools.hideLoader();else{WebPlatform.reportMemberRegistration(n.uid)'
      - 'localStorage.setItem("gtagConsentModeSavedState",JSON.stringify(n))'
      - 'window.dataLayer.push({event:"ecommerce",ecommerce:{purchase:'
      - 'ORDER_COMPLETED="platform.events.order_completed"'
      - 'FORM_SUBMITTED="platform.events.client_form_submited"'
      - 'item_price:e.price'
      - 'price:e.price/e.quantity'
      - 'customerName:o,customerEmail:s,order:l'
      - 'new CustomEvent(t,{bubbles:!0,cancelable:!0,detail:n})'
      - '!0!==window.disableDefaultGtagConsentModeSetup){let t=e?"granted":"denied"'
      - '{ad_storage:t,ad_user_data:t,ad_personalization:t,analytics_storage:t}'
      - 'window.gtag("consent","update",n)'
      - 'Cookies.set("dismiss_cookie_disclaimer","1",{expires:1825,path:"/"}),e=null,WebPlatform.setSystemAnalyticsEnabled(!0)'
      - '<a class="cookie-info"></a><a class="cookies-accept"></a>'
  - url: https://help.funnelrun.com/add-facebook-pixel-to-your-websites-and-funnels/
    quotes:
      - 'click on your Website Settings and select Applications. Choose the Facebook Pixel app and add your Facebook Pixel ID.'
      - 'you''ll need to remove it to use the native integration'
      - 'PageView – triggered on every page view.'
      - 'AddToCart – triggered when a product is added to cart'
      - 'Purchase – triggered when checkout (or an upsell / downsell) is completed.'
      - 'Lead – triggered on new lead – when a form is submitted, or an appointment is made.'
      - 'You will be prompted to enter an Access Token to use with the API.'
      - 'directly from our servers to Facebook without relying on the customer browser'
  - url: https://help.funnelrun.com/cookies-disclaimer-how-to-enable-disable/
    quotes:
      - 'Go to your Website Settings, click on Cookies & Privacy, and enable the Cookie Disclaimer for your website.'
  - url: https://simvoly.com/website-builder
    quotes:
      - "Visitors only see the changes after you press Publish."
  - url: https://help.funnelrun.com/tracking-cookies-how-to-stop-them/
    quotes:
      - 'You can find it when you link a popup at the very bottom.'
      - 'a popup with the option to disable/enable the tracking cookies'
      - 'This setting will only disable the website builder''s tracking and NOT any other tracking software on the website.'
  - url: https://websitebuilder.app-sources.com
    quotes:
      - "View your API key in your website > Website Settings > Applications > API Key."
      - "Simple REST API to retrieve and manage contacts, form messages, store products, orders, bookings, subscriber lists and webhooks."
      - "Deletes the contact and all data associated with it."
order: 1
---

A script for the whole website goes in **[[fact:simvoly#custom_code_path]]**.[^1] Before you add Google or Meta tags, read what [Simvoly already sends](#events-simvoly-sends-by-itself). Menu names come from other companies' guides, for [the reason given here](doc:simvoly#where-these-pages-get-their-facts).

## The whole website

1. Open the website and go to **Website Settings → Custom Code**.
2. Paste the script in **Custom Head Markup** and click **Save**.[^1] A second field, **Custom Body Markup**, takes code for the `<body>`; use it only if the tool asks for that.[^2]
3. Click **Publish**. Until then visitors get the old version.[^8]

For one page only, use that page's **Page Head Markup**.[^4] For something visible at a fixed place, such as a form from another company, drag a **Code** widget onto the page.[^4]

## Funnels

Each funnel has its own code fields, under **Funnel Settings → Custom Code**. SiteTran, a translation service that documents its Simvoly setup, says the website's code does not run in funnels.[^2] Simvoly also says that custom code is added per funnel.[^3] So paste the script again in every funnel. We have not tested a funnel that sits inside a website, so view the source of one of its steps first: if the script is already there, a second copy would count every visit twice.

## Meta Pixel

Use the built-in app: **Website Settings → Applications → Facebook Pixel**, then enter the pixel ID. It reports page views, leads, cart steps and purchases without further tags. If the pixel is also in the custom code, remove it there. With an access token the app can send events from the platform's servers too.[^6]

## Events Simvoly sends by itself

The platform's script looks for a function called `gtag` and sends it these events:[^5]

| When | Google event |
|---|---|
| Product added to or removed from the cart | `add_to_cart`, `remove_from_cart` |
| Checkout started, payment details added | `begin_checkout`, `add_payment_info` |
| Order completed | `purchase`, with order number, value and currency |
| Form, quiz or booking sent | `generate_lead`, with no form name |
| Member registered | `sign_up`, but not if the member must be approved first |

If you install GA4 with Google's normal snippet, do not add your own tags for these. That would double them. Three things to check in GA4's DebugView:

- **Product names.** The script calls the product fields `id` and `name`, where [GA4 documents](doc:google-analytics/setup/ecommerce) `item_id` and `item_name`.
- **Which form.** All forms look alike in `generate_lead`. The sample below shows how to tell them apart.
- **Refused bookings.** The booking widget reports the lead before it checks the server's answer for errors.[^5] A visitor whose time slot was already taken can therefore count as a lead, and as a second one after trying again.

### With Google Tag Manager

The script has a second format for pages without a `gtag` function: data layer events named `ecommerce` for the cart and orders, `Lead` for forms and `SignUp` for registrations.[^5] On 2026-12-22 we inspected two published pages, `moved.simvoly.com/landing-page` and the home page of the reseller `swiftwebsites.ai`. Both defined `gtag` even though they had no Google tag, so the second format was not used there.

Simvoly also announces orders and forms as browser events.[^5] These do not depend on `gtag`, so they are a steadier base for Tag Manager. Put this in **Custom Head Markup**:

```html
<script>
window.dataLayer = window.dataLayer || [];
window.addEventListener('platform.events.order_completed', function (e) {
  dataLayer.push({
    event: 'simvoly_order',
    ecommerce: {
      transaction_id: String(e.detail.id),
      value: e.detail.total,
      currency: e.detail.currency,
      items: e.detail.items.map(function (i) {
        return { item_id: String(i.id), price: i.item_price / i.quantity, quantity: i.quantity };
      })
    }
  });
});
window.addEventListener('platform.events.client_form_submited', function (e) {
  dataLayer.push({ event: 'simvoly_form', form_id: e.detail.formId });
});
</script>
```

We wrote this from the platform's code and have not run it on a live shop. The price is divided by the quantity because the platform does the same for its own Google events.[^5] Confirm it with a test order of two units. The event is really spelled `submited`. Do not push the whole `detail` object: for orders it includes the customer's name and email address.[^5] The names are undocumented and may change, so test again after a redesign.

## Consent starts as granted

Both pages we inspected set all four Google consent signals to `granted` before the visitor had chosen anything. Simvoly's own pricing page did not have that code, so search your page source for `gtagConsentModeSavedState` first. The built-in cookie notice, under **Website Settings → Cookies & Privacy**,[^7] does not fix that. Its box has an information link and an accept button, but no refuse button.[^5]

The platform code reads a variable for this, `window.defaultGoogleConsentState`, but you probably cannot set it in time. On `moved.simvoly.com` the scripts added by the site's owner came at the end of the head, after the platform had already sent `granted`. Correct it instead. Put this in **Custom Head Markup**, above your Google tag or Tag Manager snippet:

```html
<script>
window.dataLayer = window.dataLayer || [];
function gtag() { dataLayer.push(arguments); }
(function () {
  var saved = null;
  try { saved = localStorage.getItem('gtagConsentModeSavedState'); } catch (e) {}
  if (!saved) {
    gtag('consent', 'update', {
      ad_storage: 'denied',
      ad_user_data: 'denied',
      ad_personalization: 'denied',
      analytics_storage: 'denied'
    });
  }
})();
</script>
```

We wrote this from the page source and have not run it on a live site. Check the result in Tag Assistant. A visitor who accepts the notice switches all four signals to granted, and the platform saves that choice in the browser under the name the sample looks for.[^5]

To let visitors refuse, link to the built-in analytics settings popup, which is at the bottom of the popup list in the link picker.[^9] Saving it updates the same Google signals.[^5] It does not stop other tracking software.[^9] If you need that, use a consent platform and add `window.disableDefaultGtagConsentModeSetup = true`, so that Simvoly's notice and popup no longer send Google updates of their own.[^5] The first `granted` has been sent by then, so the consent platform must still deny before any tag loads. The rest is in [GA4 consent](doc:google-analytics/setup/consent).

## Do not share the API key

Integrations ask for a key from **Website Settings → Applications → API Key**. Whoever has it can read your contacts, form messages and orders, and can delete contacts for good.[^10] Never put the key in custom code, where every visitor can read it.

## Check that it works

Open the published address in a private window and search the source for the script's domain. It should appear once. Then go through every funnel step, and place a test order.
