---
title: Google Tag Manager on Adobe Experience Manager
summary: Core Components can write their page and click events straight into Tag Manager's data layer once you rename the layer and drop Adobe's library.
status: reviewed
checked: 2026-12-16
sources:
  - https://github.com/adobe/aem-core-wcm-components/blob/main/DATA_LAYER_INTEGRATION.md
  - https://experienceleague.adobe.com/en/docs/experience-manager-core-components/using/developing/data-layer/overview
  - https://www.aem.live/developer/gtm-martech-integration
---

Core Components push page data and clicks into an array called `adobeDataLayer`. Tag Manager reads `dataLayer`. Left alone, the two never meet. You do not need a script to copy events across: AEM has a setting for it.

## Point AEM at Tag Manager's data layer

1. Create this node, with the type `nt:unstructured` at each level:
   `/conf/<my-site>/sling:configs/com.adobe.cq.wcm.core.components.internal.DataLayerConfig`
2. Set these properties on it:

| Property | Type | Value | Why |
|---|---|---|---|
| `enabled` | Boolean | `true` | The data layer is off by default |
| `name` | String | `dataLayer` | Writes to the array that Tag Manager reads |
| `skipClientlibInclude` | Boolean | `true` | Stops Adobe's data layer library from taking over the same array |

3. On the site's `jcr:content` node under `/content`, set `sling:configRef` to `/conf/<my-site>`.
4. [Add the container snippet](doc:adobe-experience-manager/setup/add-scripts) through the page component. AEM creates the array but does not load Tag Manager.

`skipClientlibInclude` works with version 3 of the page component.

If Adobe Analytics or Adobe's own tags also run on the site, do not rename the layer. They expect `adobeDataLayer` and Adobe's library.

## What you can trigger on

Use Custom Event triggers with these names:

| Event | Sent when |
|---|---|
| `cmp:show` | The page loads, or an accordion, tab or carousel panel opens |
| `cmp:hide` | A panel closes |
| `cmp:click` | A button, teaser, navigation, breadcrumb or language link is clicked |

`cmp:show` fires for pages **and** panels. A page view tag on that trigger also fires every time someone opens an accordion. Check `eventInfo.path`, which starts with `page.` for the page itself.

Click events carry only `eventInfo.path`, the component's ID. The title and link are stored elsewhere in the layer, under `component`, keyed by that ID. IDs contain generated characters, so set fixed component IDs for anything you report on.

Custom components send nothing until a developer adds the data layer attributes to them.

## Google tag without Tag Manager

Adobe states that Google's `gtag` is not supported by this integration. Use Tag Manager, or write your own `gtag` calls.

## Edge Delivery Services

None of the above applies. Adobe documents a separate plugin, `aem-gtm-martech`, which splits loading into phases to protect page speed and takes a consent callback. By default it sends nothing until consent is given.
