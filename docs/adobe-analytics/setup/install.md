---
title: Install
summary: Choose between the Web SDK and AppMeasurement, with or without Adobe's tag manager, then load it on every page and send a first page view to a development report suite.
status: reviewed
checked: 2026-12-16
sources:
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/home.md
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/prepare/comparison.md
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/js/overview.md
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/admin/tools/code-manager-admin.md
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/vars/config-vars/trackingserversecure.md
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/aep-edge/web-sdk/web-sdk-javascript-library.md
  - https://github.com/AdobeDocs/analytics.en/blob/main/help/implement/aep-edge/hit-types.md
  - https://github.com/AdobeDocs/experience-platform.en/blob/main/help/collection/js/install/library.md
  - https://github.com/AdobeDocs/experience-platform.en/blob/main/help/collection/js/commands/configure/overview.md
order: 2
---

There are four ways to put Adobe Analytics on a website. Two libraries, each loaded either by hand or through **Tags**, Adobe's tag manager in Adobe Experience Platform Data Collection (formerly Launch):

| | Web SDK (`alloy.js`) | AppMeasurement (`AppMeasurement.js`) |
|---|---|---|
| Sends data to | Adobe's Edge Network, which forwards it to Analytics through a **datastream** | Analytics data collection servers directly |
| Through Tags | Web SDK extension. Adobe's recommendation for new customers | Adobe Analytics extension |
| By hand | Load `alloy.js`, call `alloy("sendEvent", …)` | Load `AppMeasurement.js`, set `s.` variables, call `s.t()` |
| Page view versus link | Decided by the payload; there is one `sendEvent` command | `s.t()` for page views, `s.tl()` for links |
| Unmapped fields | Arrive as context data `a.x.*`, mapped with processing rules | Only what you set |
| Other Adobe products | One request can feed Analytics, Target, Experience Platform and Customer Journey Analytics | Analytics only |

Choose the **Web SDK** for a new implementation, especially if Customer Journey Analytics or Adobe Experience Platform is planned. Choose **AppMeasurement** when you are maintaining an existing implementation, need a page type the Web SDK does not cover (Adobe names AMP pages), or want to avoid configuring the Edge Network. Use Tags unless you have a reason not to: every later change is made in a web interface instead of a code release.

Apps use the mobile SDKs instead; see [mobile apps](doc:adobe-analytics/setup/mobile-apps). Servers use the APIs in [server-side collection](doc:adobe-analytics/setup/server-side).

## Before you start

1. A report suite to receive data, ideally a development one such as `examplersid-dev`. See [account structure](doc:adobe-analytics/admin/account-structure).
2. Your **tracking server**: either a first-party domain your company has set up, such as `data.example.com`, or your tenant subdomain of `data.adobedc.net`, such as `example.data.adobedc.net`. A wrong value loses data.
3. For the Web SDK: your organization ID (`XXXXXXXXXXXXXXXXXXXXXXXX@AdobeOrg`) and access to create a datastream.

## Web SDK by hand

1. In Data Collection, open **Datastreams**, create one, and add the **Adobe Analytics** service with your report suite ID. Copy the datastream ID.
2. Paste the base code and loader high in the `<head>` of every page. Replace `<VERSION>` with a release number; at the time of checking the latest was [[fact:adobe-analytics#websdk_version]].
3. Configure it and send a page view.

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
    orgId: "XXXXXXXXXXXXXXXXXXXXXXXX@AdobeOrg"
  });
  alloy("sendEvent", {
    xdm: {
      web: { webPageDetails: { name: "Home", URL: window.location.href } }
    }
  });
</script>
```

The base code is Adobe's, from its install guide; the `configure` and `sendEvent` calls follow Adobe's documented fields but were not run against a real datastream. Send `webPageDetails.name` or `URL` on every page view: an event with neither page details nor a link type is silently dropped by Analytics. The rest of the payload is explained in [Web SDK and XDM](doc:adobe-analytics/setup/web-sdk).

## AppMeasurement by hand

1. In Analytics, open **Admin → All admin → Code manager**, download the JavaScript package and unzip it. Host `AppMeasurement.js` yourself. Adobe's latest release at the time of checking was [[fact:adobe-analytics#appmeasurement_version]].
2. Add `VisitorAPI.js` (the Experience Cloud ID service) before it. Without it, identity falls back to older cookies; see [identity and cookies](doc:adobe-analytics/setup/identity).
3. Load the file on every page, then set the configuration and page variables and call `s.t()`:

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

This follows Adobe's documented pattern and was not run against a real report suite. Set all configuration variables before the first `s.t()`. Older code may set `s.trackingServer` instead; it is retired, but AppMeasurement still falls back to it when `trackingServerSecure` is empty.

## Through Tags

1. In [experience.adobe.com/data-collection](https://experience.adobe.com/data-collection), open **Tags** and create a web property for your domain.
2. Under **Extensions**, install either **Adobe Experience Platform Web SDK** (with your datastream) or **Adobe Analytics** plus **Experience Cloud ID Service** (with your report suite IDs per environment and tracking server).
3. Create a rule triggered on page load that sends a beacon (**Send event** for the Web SDK, **Send Beacon** with `s.t()` for the Analytics extension).
4. Publish a library to the development environment, and paste that environment's embed code in the `<head>` of every page. Production gets its own embed code later.

## Check it

Open the site, open the browser's network panel, and look for a request to `/b/ss/` (AppMeasurement) or to your edge domain with `/ee/` (Web SDK). [Debugging](doc:adobe-analytics/troubleshoot/debugging) explains how to read both. Data reaches reports after [[fact:adobe-analytics#latency]].
