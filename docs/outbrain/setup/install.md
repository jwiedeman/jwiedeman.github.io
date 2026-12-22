---
title: Install the pixel
summary: Copy the pixel from Amplify's Conversions tab into the head of every page, let Amplify publish it to your Google Tag Manager container, or use the Shopify app; then check that it shows as Active.
status: proven
checked: 2026-12-22
sources:
  - url: https://www.outbrain.com/help/advertisers/install-outbrain-pixel/
    quotes:
      - "Go to the Conversions tab (left-hand side rail). On this page, you'll see the \"Outbrain Pixel\" button in the top right-hand corner."
      - "Paste the pixel code into the head tag of your website."
  - url: https://www.outbrain.com/help/advertisers/create-conversions-using-the-outbrain-pixel/
    quotes:
      - "Installing the pixel in the header of every page on your site"
      - "tag.src = '//amplify.outbrain.com/cp/obtp.js'"
      - "add multiple advertiser IDs within the pixel by separating them with a comma and a space"
      - "each advertiser that is tied into this pixel has the same event name"
      - "we recommend to set the conversion window to one day"
      - "No Recent Activity - No recorded pixel or conversion activity in over 72 hours"
      - "Testing the pixel will not register a conversion in the dashboard."
  - url: https://www.outbrain.com/help/advertisers/outbrain-pixel-gtm/
    quotes:
      - "select \"Install via Google Tag Manager'\" and click \"Connect Your account\""
      - "or choose to Publish the tag, and Outbrain will automatically publish the changes for you"
      - "Current in-dashboard implementation fully supports URL-based conversions."
      - "Creating and implementing Event-based conversions will require setting up a corresponding tag and trigger"
      - "Find the Outbrain Pixel by Outbrain-Inc on the list"
      - "If you have already installed the old Outbrain Pixel (by Outbrain - no INC) please replace with the new tag."
      - "Select between a Page View pixel and an Event pixel"
      - "It appears as an alphanumeric chain in the URL when you are viewing your dashboard."
  - url: https://www.outbrain.com/help/advertisers/troubleshoot-pixel-installation/
    quotes:
      - "If you have the same pixel on a single page multiple times, this can interfere with the tracking functionality."
      - "search for \"tr.outbrain\""
      - "a 200 status code indicates that your pixel has successfully fired"
  - url: https://apps.shopify.com/teads-conversion-pixel
    quotes:
      - "Install your conversion pixel on all of your accessible Amplify Accounts"
      - "Works with Checkout"
      - "Pricing Free Free Rating"
  - url: https://www.outbrain.com/help/advertisers/onboarding-an-iab-compliant-cmp-for-advertisers/
    quotes:
      - "the Outbrain pixel does not currently fire during the checkout flow on Shopify websites"
      - "embedding <img> tags to load the pixel on webpages, please note that this method is being deprecated by Outbrain"
      - "Ensure that the Outbrain pixel code is loaded only after the user provides explicit consent"
  - url: https://www.outbrain.com/help/advertisers/how-to-implement-outbrain-pixel-and-track-conversions-in-shopify/
    quotes:
      - "you will automatically see the new conversions in your Amplify account"
order: 1
---

If you target the EU or UK, set up [consent](doc:outbrain/setup/consent) first and load the pixel only after the visitor agrees.[^6]

Use one method per site. The same pixel twice on a page can interfere with tracking.[^4]

## Paste it by hand

1. In Amplify, open **Conversions** in the left rail and click **Outbrain Pixel** at the top right.
2. Copy the code.
3. Paste it inside `<head>`.[^1]

Put it on every page, so that a conversion can be tied to any address on the site.[^2] The code looks like this:

```html
<script data-obct type="text/javascript">
  /** DO NOT MODIFY THIS CODE**/
  !function(_window, _document) {
    var OB_ADV_ID = ['00XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX'];
    if (_window.obApi) {var toArray = function(object) {return Object.prototype.toString.call(object) === '[object Array]' ? object : [object];};_window.obApi.marketerId = toArray(_window.obApi.marketerId).concat(toArray(OB_ADV_ID));return;}
    var api = _window.obApi = function() {api.dispatch ? api.dispatch.apply(api, arguments) : api.queue.push(arguments);};api.version = '1.1';api.loaded = true;api.marketerId = OB_ADV_ID;api.queue = [];var tag = _document.createElement('script');tag.async = true;tag.src = '//amplify.outbrain.com/cp/obtp.js';tag.type = 'text/javascript';var script = _document.getElementsByTagName('script')[0];script.parentNode.insertBefore(tag, script);
  }(window, document);
  obApi('track', 'PAGE_VIEW');
</script>
```

This is Outbrain's published example with a placeholder ID.[^2] We have not run it. Copy yours from Amplify, not from this page.

If your site still loads the pixel as an `<img>` tag, replace it. Outbrain is retiring that method.[^6]

## Google Tag Manager

**Let Amplify do it.** In **Conversions → Create Conversion**, choose **Outbrain Pixel**, then **Install via Google Tag Manager** and **Connect Your account**. The last step, **Publish**, also publishes any other changes waiting in that workspace. If there are some, publish from Tag Manager yourself. This route covers URL-based conversions only.[^3]

**Do it yourself.** Add the **Outbrain Pixel** template by **Outbrain-Inc** from the gallery. An older one, by "Outbrain", should be replaced. Create one tag of the type **Page View** for all pages, and one **Event** tag with its own trigger for each event-based conversion.[^3]

Your marketer ID is the long code in the address bar when you are in the Amplify dashboard.[^3]

## Shopify

Use the free **Teads Conversion Pixel** app, which is listed as working with Checkout.[^5] Conversions then appear in Amplify by themselves.[^7] Do not rely on a pixel pasted into the theme: Outbrain's consent article says its pixel does not fire during Shopify checkout,[^6] which is where the purchase happens.

## Several advertisers on one site

If one account holds several advertisers for the same site, put all their IDs in the `OB_ADV_ID` list instead of adding several pixels. Each advertiser still needs its own conversions in Amplify, with identical event names. Outbrain suggests a one-day window in this case, so that two advertisers do not both claim one sale.[^2]

## Check it

- **Conversions** shows the pixel as **Active**, **No Recent Activity** (nothing for 72 hours) or **Not Active**.[^2]
- In the browser's network panel, reload and search for `tr.outbrain`. A 200 response means the pixel fired.[^4]
- A test does not appear as a conversion. Amplify counts only people who came from an Outbrain ad.[^2]

Next, [create your conversions](doc:outbrain/setup/track-events). The pixel alone reports none.
