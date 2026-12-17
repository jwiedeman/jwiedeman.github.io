---
title: Install
summary: The code your site needs for Adobe Advertising, which is the Last Event Service script with Adobe Analytics, or the conversion mapping and conversion tags without it.
status: reviewed
checked: 2026-12-16
sources:
  - https://github.com/AdobeDocs/advertising.en/blob/main/help/integrations/analytics/prerequisites.md
  - https://github.com/AdobeDocs/advertising.en/blob/main/help/integrations/analytics/javascript.md
  - https://github.com/AdobeDocs/advertising.en/blob/main/help/integrations/analytics/web-sdk.md
  - https://github.com/AdobeDocs/advertising.en/blob/main/help/integrations/analytics/ids.md
  - https://github.com/AdobeDocs/advertising.en/blob/main/help/search-social-commerce/tracking/conversion-tracking-about.md
  - https://github.com/AdobeDocs/advertising.en/blob/main/help/search-social-commerce/tracking/itp-conversion-mapping-tag.md
  - https://github.com/AdobeDocs/advertising.en/blob/main/help/search-social-commerce/tracking/format-conversion-tag-jsv3.md
order: 1
---

Most of Adobe Advertising runs on Adobe's side: campaigns, bidding and click tracking are set up in the product by your team and Adobe's implementation team. Your site needs code for two jobs only: tying visits to ads, and recording conversions.

## With Adobe Analytics (recommended)

This is the **Analytics for Advertising** integration. Adobe's implementation team switches it on; there is no extra charge and no extra server calls.

Requirements:

- Adobe Analytics with AppMeasurement 2.1 or later, or the Web SDK.
- The Experience Cloud ID service (`VisitorAPI.js` 2.0 or later), or the Web SDK.
- For DSP view-through tracking, the **Last Event Service** script on every page.
- Give Adobe the report suite ID and your organization ID; both show on the Summary tab of Adobe Experience Platform Debugger.

### Last Event Service script

Place it after the ID service and before the Analytics code, so the supplemental ID it creates goes out with the Analytics hit. With `VisitorAPI.js` and AppMeasurement:

```html
<script src="https://www.everestjs.net/static/le/last-event-tag-latest.min.js"></script>
<script>
  if (typeof AdCloudEvent !== "undefined")
    AdCloudEvent("XXXXXXXXXXXXXXXXXXXXXXXX@AdobeOrg", "examplersid");
</script>
```

With the Web SDK, ask the script for a stitch ID and send it in your events:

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

Adapted from Adobe's integration guide and not run here; Adobe's printed snippet omits the closing `</script>` on the first line, which is added above. Replace the organization ID and report suite ID.

On the first page of a visit, the script asks Adobe Advertising whether this browser saw or clicked an ad within the lookback windows. If so, Adobe adds the AMO ID and EF ID to the visit on its side, so view-through visits get credited without any parameter in the URL.

Click-throughs need no extra code: Analytics reads `s_kwcid` and `ef_id` from the landing URL into reserved variables. See [click IDs](doc:adobe-advertising/reference/click-ids).

### Check it

1. Delete the `adcloud` cookie and load a page.
2. In the network panel, filter for `last`. You should see the script and a request starting `_les_imsOrgId=`.
3. Compare its `_les_sdid` with the `sdid` on the Analytics `/b/ss/` hit, or with `advertisingStitchID` in the Web SDK `/interact` payload. They must match. So must `_les_mid` and `mid`, and `_les_rsid` with the report suite in the Analytics path.

## Without Adobe Analytics

Use Adobe Advertising's own tags (Search, Social, & Commerce):

1. Deploy the ID service across the site.
2. Put the **conversion mapping tag** on every page that could be a landing page, so a conversion on a later page can still be matched after Safari and Firefox shorten cookie life:

```html
<script src="https://www.everestjs.net/static/amo-conversion-mapper.js" userid="00000"></script>
```

3. Put a **JavaScript v3 conversion tag**, generated in Search, Social, & Commerce, on each conversion page, after the mapping tag. See [conversion tracking](doc:adobe-advertising/setup/conversions).

`userid` is your numeric Search, Social, & Commerce user ID; add `imsorgid="…@AdobeOrg"` if your company has several organization IDs.

## Things that break tracking

- Redirects or single-page routers that drop `s_kwcid` and `ef_id`.
- Code that lowercases URLs, which corrupts EF IDs.
- Consent tools that block the Last Event Service or ID service, which removes view-through credit.
- Server-side forwarding of Analytics data: view-through tracking is not supported with it.
