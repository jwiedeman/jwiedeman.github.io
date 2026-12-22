---
title: Install
summary: Choose between the Web SDK and AppMeasurement, with or without Adobe's tag manager, then load it on every page and send a first page view to a development report suite.
status: proven
checked: 2026-12-22
sources:
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/home.md
    quotes:
      - 'The standardized and recommended method to implement Adobe Analytics for new customers.'
      - 'The tag sends data directly to Adobe Analytics.'
      - 'is ideal for implementation types not offered elsewhere, such as for [AMP pages]'
      - 'but do not want to use the Edge Network infrastructure'
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/prepare/comparison.md
    quotes:
      - 'All unmapped fields are automatically sent as `a.x.*` context data variables.'
      - 'all further implementation updates can be made in the Data Collection UI'
      - 'Requires access to website code for every implementation change'
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/aep-edge/overview.md
    quotes:
      - 'allows you to send data destined to multiple products to a centralized location'
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/aep-edge/hit-types.md
    quotes:
      - 'Adobe Experience Platform only contains the [`sendEvent`]'
      - 'drops the payload and ignores the data'
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/vars/config-vars/trackingserversecure.md
    quotes:
      - 'If this variable is not defined correctly, your implementation can experience data loss.'
      - 'For example, `example.data.adobedc.net`.'
      - 'If `s.trackingServerSecure` is blank, AppMeasurement falls back to the `s.trackingServer` value.'
      - 'is a retired variant of this variable'
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/aep-edge/web-sdk/appmeasurement-to-web-sdk.md
    quotes:
      - 'In the left navigation, select **[!UICONTROL Datastreams]**.'
      - 'In the service drop-down menu, select **[!UICONTROL Adobe Analytics]**.'
      - 'Note the datastream ID, as this ID is required when configuring the Web SDK in code.'
  - url: https://github.com/AdobeDocs/experience-platform.en/blob/main/help/collection/js/install/library.md
    quotes:
      - 'Add the following code block as high as possible in the `<head>` tag'
      - 'https://cdn1.adoberesources.net/alloy/<VERSION>/alloy.min.js'
  - url: https://github.com/AdobeDocs/experience-platform.en/blob/main/help/collection/js/release-notes.md
    quotes:
      - 'Version 2.37.1 - November 4, 2026'
  - url: https://github.com/AdobeDocs/experience-platform.en/blob/main/help/collection/js/commands/configure/overview.md
    quotes:
      - 'properties are required.'
      - 'This command is required on every page load before you call any other Web SDK commands'
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/admin/tools/code-manager-admin.md
    quotes:
      - 'Code manager lets you download data collection code for web and mobile platforms.'
      - '**[!UICONTROL All admin]** > **[!UICONTROL Code manager]**'
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/id/appmeasurement.md
    quotes:
      - 'The downloaded library includes both `AppMeasurement.js` and `VisitorAPI.js`.'
      - 'the following basic example page contains the minimum required calls to send data to Adobe Analytics'
      - 'If your organization does not use the Visitor ID Service (`VisitorAPI.js`), AppMeasurement uses its own legacy form of visitor identification.'
  - url: https://github.com/adobe/appmeasurement/releases
    quotes:
      - 'Release Date: August 12, 2024'
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/launch/create-analytics-property.md
    quotes:
      - 'enter the domain you intend to implement Analytics on'
      - 'Locate ''Experience Cloud ID Service'', then click'
      - 'Event Type: Library Loaded (Page Top)'
      - 'Action Type: Send Beacon'
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/aep-edge/web-sdk/analytics-extension-to-web-sdk.md
    quotes:
      - 'Locate the Datastreams section, and select the datastream'
      - '[!UICONTROL Action type]: [!UICONTROL Send event]'
      - 'Search for and select the **[!UICONTROL Adobe Experience Platform Web SDK]** extension'
  - url: https://github.com/AdobeDocs/experience-platform.en/blob/main/help/tags/ui/publishing/environments.md
    quotes:
      - 'Each environment provides a unique embed code'
      - 'you should not use development or staging embed codes in high-traffic or production contexts'
      - 'you are given an embed code to be used in the `<head>` tag of your document'
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/validate/debugging.md
    quotes:
      - 'and filter for `/b/ss/`'
      - 'so you do not see a `/b/ss/` request'
  - url: https://github.com/AdobeDocs/experience-platform.en/blob/main/help/collection/js/commands/configure/edgebasepath.md
    quotes:
      - 'it defaults to the value of `ee`'
  - url: https://github.com/AdobeDocs/analytics.en/blob/main/help/technotes/latency.md
    quotes:
      - 'You can typically expect to see complete data in reports 2 hours after data is collected.'
order: 2
---

There are four ways to put Adobe Analytics on a website: two libraries, each loaded either by hand or through **Tags**, Adobe's tag manager in Adobe Experience Platform Data Collection.[^1]

| | Web SDK (`alloy.js`) | AppMeasurement (`AppMeasurement.js`) |
|---|---|---|
| Sends data to | Adobe's Edge Network, which forwards it to Analytics through a **datastream**[^3][^6] | Analytics collection servers directly[^1] |
| Through Tags | Web SDK extension, Adobe's recommendation for new customers[^1] | Adobe Analytics extension[^1] |
| By hand | Load `alloy.js`, call `alloy("sendEvent", …)`[^2] | Load `AppMeasurement.js`, set `s.` variables, call `s.t()`[^2] |
| Page view versus link | Decided by the payload; there is one `sendEvent` command[^4] | `s.t()` for page views, `s.tl()` for links[^4] |
| Unmapped fields | Arrive as context data `a.x.*`[^2] | Only the context data you set[^2] |
| Other Adobe products | One request can feed several products[^3] | Analytics |

Choose the **Web SDK** for a new implementation, especially if Customer Journey Analytics or Adobe Experience Platform is planned. Choose **AppMeasurement** when you are maintaining an existing implementation, need a page type the Web SDK does not cover (Adobe names AMP pages),[^1] or want to avoid the Edge Network. Use Tags unless you have a reason not to: you change the site's code once, and make later changes in a web interface.[^2]

Apps use the mobile SDKs instead; see [mobile apps](doc:adobe-analytics/setup/mobile-apps). Servers use the APIs in [server-side collection](doc:adobe-analytics/setup/server-side).

## Before you start

1. A report suite to receive data, ideally a development one such as `examplersid-dev`. See [account structure](doc:adobe-analytics/admin/account-structure).
2. Your **collection domain**: either a first-party domain your company has set up, such as `data.example.com`, or your tenant subdomain of `data.adobedc.net`, such as `example.data.adobedc.net`. A wrong value can lose data.[^5]
3. For either library, your organization ID (`XXXXXXXXXXXXXXXXXXXXXXXX@AdobeOrg`). For the Web SDK, also access to create a datastream.

## Web SDK by hand

1. In Data Collection, open **Datastreams**, create one, and add the **Adobe Analytics** service with your report suite ID. Copy the datastream ID.[^6]
2. Paste the base code and loader as high as possible in the `<head>` of every page.[^7] Replace `<VERSION>` with a release number; at the time of checking the latest was [[fact:adobe-analytics#websdk_version]].[^8]
3. Configure it and send a page view. `datastreamId` and `orgId` are required, and `configure` must run on every page before any other command.[^9]

```html
<script>
  !function(n,o){o.forEach(function(o){n[o]||((n.__alloyNS=n.__alloyNS||
  []).push(o),n[o]=function(){var u=arguments;return new Promise(
  function(i,l){n.setTimeout(function(){n[o].q.push([i,l,u])})})},n[o].q=[])})}
  (window,["alloy"]);
</script>
<script src="https://cdn1.adoberesources.net/alloy/<VERSION>/alloy.min.js" async></script>
<script>
  alloy("configure", {
    datastreamId: "00000000-0000-0000-0000-000000000000",
    orgId: "XXXXXXXXXXXXXXXXXXXXXXXX@AdobeOrg",
    edgeDomain: "example.data.adobedc.net"
  });
  alloy("sendEvent", {
    xdm: {
      web: { webPageDetails: { name: "Home", URL: window.location.href } }
    }
  });
</script>
```

The base code is Adobe's, from its install guide; the `configure` and `sendEvent` calls follow Adobe's documented fields but were not run against a real datastream. Send `webPageDetails.name` or `URL` on every page view: Analytics drops an event that has neither page details nor a link type.[^4] The rest of the payload is explained in [Web SDK and XDM](doc:adobe-analytics/setup/web-sdk).

## AppMeasurement by hand

1. In Analytics, open **Admin → All admin → Code manager** and download the JavaScript package.[^10] It contains both `AppMeasurement.js` and `VisitorAPI.js`, the Experience Cloud ID service.[^11] Host them yourself. Adobe's latest release at the time of checking was [[fact:adobe-analytics#appmeasurement_version]].[^12]
2. Load both files on every page. Without `VisitorAPI.js`, identity falls back to an older method;[^11] see [identity and cookies](doc:adobe-analytics/setup/identity).
3. Set the configuration and page variables, then call `s.t()`:[^11]

```html
<script src="/js/VisitorAPI.js"></script>
<script src="/js/AppMeasurement.js"></script>
<script>
  var s = s_gi("examplersid-dev");
  s.visitor = Visitor.getInstance("XXXXXXXXXXXXXXXXXXXXXXXX@AdobeOrg");
  s.trackingServerSecure = "example.data.adobedc.net";
  s.pageName = "Home";
  s.t();
</script>
```

This follows Adobe's minimal example and was not run against a real report suite. Older code may set `s.trackingServer` instead; it is retired, but AppMeasurement still falls back to it when `trackingServerSecure` is empty.[^5]

## Through Tags

1. In [experience.adobe.com/data-collection](https://experience.adobe.com/data-collection), open **Tags** and create a property for your domain.[^13]
2. Under **Extensions → Catalog**, install either **Adobe Experience Platform Web SDK**, and select your datastream in it,[^14] or **Experience Cloud ID Service** and **Adobe Analytics**.[^13]
3. Create a rule on **Library Loaded (Page Top)** that sets your variables and then sends them: **Send event** for the Web SDK,[^14] **Send Beacon** with `s.t()` for the Analytics extension.[^13]
4. Build a library to the development environment and paste that environment's embed code in the `<head>` of every page. Production has its own embed code. Do not use the development or staging one on a live site.[^15]

## Check it

Open the site, open the browser's network panel, and look for a request containing `/b/ss/` (AppMeasurement).[^16] The Web SDK does not make one;[^16] look for a request to your edge domain with `/ee/` in the path, which is the default base path.[^17] [Debugging](doc:adobe-analytics/troubleshoot/debugging) explains how to read both. Expect complete data in reports after [[fact:adobe-analytics#latency]].[^18]
