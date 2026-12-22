---
title: Install
summary: "The code your site needs for Adobe Advertising, which is the Last Event Service script if you run DSP with Adobe Analytics, the Web SDK's Advertising component with Customer Journey Analytics alone, or Adobe's conversion tags with neither."
status: proven
checked: 2026-12-22
sources:
  - url: https://github.com/AdobeDocs/advertising.en/blob/main/help/integrations/analytics/prerequisites.md
    quotes:
      - "Adobe Visitor ID Service: `visitorAPI.js` version 2.0 or higher"
      - "Adobe Analytics: `appMeasurement.js` version 2.1 or higher"
      - "No additional costs are billed for this integration"
      - "The Adobe Advertising implementation team sets up the integration."
      - "You can find both of these IDs on the [Summary tab of the Adobe Experience Platform Debugger]"
      - "View-through tracking isn't supported for advertisers using a server-side forwarding implementation"
  - url: https://github.com/AdobeDocs/advertising.en/blob/main/help/integrations/analytics/javascript.md
    quotes:
      - "*Advertisers with Advertising DSP only*"
      - "Click-through visits are tracked by the standard Adobe Analytics code on your webpages"
      - "must come after the Experience Cloud ID Service but before your Analytics App Measurement code"
      - "On the first page view of a visit to the site, the Adobe Advertising JavaScript code checks to see if the visitor has previously seen or clicked on an ad."
      - "<script src=\"https://www.everestjs.net/static/le/last-event-tag-latest.min.js\">"
      - "Filter the [!UICONTROL Network] tab by `last` and review two rows"
      - "| Supplemental Data ID | sdid | | `_les_sdid` |"
      - "Delete the `adcloud` cookie and refresh the page."
      - "verify that the request payload to the Edge Network contains `advertisingStitchID`"
  - url: https://github.com/AdobeDocs/advertising.en/blob/main/help/integrations/analytics/web-sdk.md
    quotes:
      - "library, however, doesn't supply a [!DNL stitch ID]"
      - "\"advertisingStitchID\": stitchId"
  - url: https://github.com/AdobeDocs/advertising.en/blob/main/help/search-social-commerce/tracking/conversion-tracking-about.md
    quotes:
      - "Implement the JavaScript library for the [Adobe Experience Cloud ID (ECID) Service]"
      - "to conversion pages"
  - url: https://github.com/AdobeDocs/advertising.en/blob/main/help/search-social-commerce/tracking/itp-conversion-mapping-tag.md
    quotes:
      - "Add the tag in any page that could be a landing page from a search click"
      - "It must be loaded before the Adobe Advertising JavaScript v3 conversion tracking tag."
      - "<script src=\"//www.everestjs.net/static/amo-conversion-mapper.js\" userid=\"{AMO User ID}\"></script>"
      - "<script src=\"//www.everestjs.net/static/amo-conversionmapper.js\"></script>"
      - "If your organization uses multiple organization IDs, then add the organization ID"
      - "The conversion mapping tag should be only one (1) level below the top-level domain."
      - "which limit the persistence of first-party cookies"
  - url: https://github.com/AdobeDocs/advertising.en/blob/main/help/integrations/customer-journey-analytics/set-up.md
    quotes:
      - "Support isn't available for standalone Experience Platform Web SDK (`alloy.js`) or third-party tag managers."
      - "Data transfer and attribution begin after the launch; no historical data is included."
      - "enable the **Advertising** component"
      - "Don't use the Adobe Advertising extension."
      - "to permit view-through tracking and specify the advertisers"
      - "Add and enable the services `Adobe Advertising` and `Adobe Experience Platform` to the datastream."
  - url: https://github.com/AdobeDocs/advertising.en/blob/main/help/integrations/customer-journey-analytics/prerequisites.md
    quotes:
      - "Version 2.36 or higher"
      - "Version 2.37 or higher"
  - url: https://github.com/AdobeDocs/advertising.en/blob/main/help/integrations/customer-journey-analytics/overview.md
    quotes:
      - "who will complete the initial configuration necessary to begin"
order: 1
---

Your site needs code for two jobs only: tying visits to ads, and recording conversions. Campaigns, bidding and click tracking are set up inside the product.

## With Adobe Analytics

This is the **Analytics for Advertising** integration. Adobe's team switches it on, at no extra charge. You need AppMeasurement 2.1 or later with `VisitorAPI.js` 2.0 or later, or the Web SDK. Give Adobe your report suite ID and organization ID. Both are on the Summary tab of Adobe Experience Platform Debugger.[^1]

Ad clicks need no extra code, because Analytics reads the [tracking codes](doc:adobe-advertising/reference/click-ids) from the landing URL.[^2] If you use only Search, Social, & Commerce, you can stop here.

### Last Event Service script

DSP customers add this script to credit visitors who saw an ad and came later without clicking. On the first page of a visit it asks Adobe whether this browser has seen an ad. It must load after the ID service and before the Analytics code.[^2]

With `VisitorAPI.js` and AppMeasurement:

```html
<script src="https://www.everestjs.net/static/le/last-event-tag-latest.min.js"></script>
<script>
  if (typeof AdCloudEvent !== "undefined")
    AdCloudEvent("XXXXXXXXXXXXXXXXXXXXXXXX@AdobeOrg", "examplersid");
</script>
```

The Web SDK does not supply the ID that joins the two hits, so you take one from the script and send it yourself:[^3]

```html
<script src="https://www.everestjs.net/static/le/last-event-tag-latest.min.js"></script>
<script>
  var stitchId;
  if (typeof AdCloudEvent !== "undefined")
    stitchId = AdCloudEvent("XXXXXXXXXXXXXXXXXXXXXXXX@AdobeOrg", "examplersid").generateRandomId();
  alloy("sendEvent", {
    xdm: {
      web: { webPageDetails: { name: "Home" } },
      _adcloud: { advertisingStitchID: stitchId }
    }
  });
</script>
```

Replace the organization ID and report suite ID. We adapted both samples from Adobe's guide and did not run them against a live account. Adobe's printed version leaves out the first closing `</script>`, and copied as it stands the second block would not run.

### Check it

1. Delete the `adcloud` cookie and load a page.
2. In the browser's network panel, filter for `last`. You should see the script, then a request that starts `_les_imsOrgId=`.
3. With AppMeasurement, find the `/b/ss/` hit. Its `sdid` must equal `_les_sdid` on the Adobe request. With the Web SDK, check that the `/interact` request contains `advertisingStitchID`.[^2]

View-through tracking does not work if Analytics data is collected by server-side forwarding.[^1]

## With Customer Journey Analytics only

If you have Customer Journey Analytics but not Analytics for Advertising, use the Web SDK extension in Adobe's own tag manager, Adobe Experience Platform Tags. Standalone `alloy.js` and other tag managers are not supported.[^6] You need Web SDK 2.36 and extension 2.37, or later.[^7]

1. Add the field group **Adobe Advertising Cloud ExperienceEvent Full Extension** to your event schema.
2. Create a dataset from that schema, then a datastream with the **Adobe Advertising** and **Adobe Experience Platform** services on.
3. In the Web SDK extension, make a custom build with the **Advertising** component. Do not install the separate Adobe Advertising extension.
4. If you run DSP, enable **Adobe Advertising DSP** in the extension's Adobe Advertising settings and choose your advertisers. View-through tracking depends on it.[^6]

Data starts at launch, with no history.[^6] Ask your Adobe account team to begin, because they do the first part of the configuration.[^8]

## Without Adobe Analytics

Use Adobe Advertising's own tags:[^4]

1. Add the Experience Cloud ID service to the whole site.
2. Add the **conversion mapping tag** to every page an ad could land on. Safari and Firefox shorten cookie life, and this tag keeps the click available until the conversion page.[^5]

    ```html
    <script src="https://www.everestjs.net/static/amo-conversion-mapper.js" userid="00000"></script>
    ```

3. Add a [version 3 conversion tag](doc:adobe-advertising/setup/conversions#with-adobes-tags) to each conversion page. It must load after the mapping tag.[^5]

`userid` is your Search, Social, & Commerce user ID. If your company has several organization IDs, add `imsorgid="…@AdobeOrg"` here and set the same ID in the conversion tags. Inside a frame, the mapping tag can be only one level below the page.[^5]

**In a tag manager that cannot add attributes**, Adobe gives a version that sets `window.ad_cloud.userid` first. Its template loads `amo-conversionmapper.js`, without the second hyphen.[^5] When we requested that file on December 22, 2026 the server returned an error (403), while `amo-conversion-mapper.js` loaded. Use the name with two hyphens.
