---
title: Bloomreach Experience Manager
summary: Java content management system, formerly Hippo CMS, that prints sites itself or serves content by API.
status: imported
---

Bloomreach Experience Manager (brXM) is a Java content management system for large sites. It began as Hippo CMS, which Bloomreach bought in 2016. Bloomreach now calls it Bloomreach Content, and sells it beside separate products for search (Discovery) and marketing automation (Engagement).

It suits companies with Java developers and several sites to run from one place. It needs a development team for almost every change to a template.

How it works:

- The **delivery tier (HST)** builds each page from a tree of components, each with a Java class and a FreeMarker or JSP template.
- A **channel** is one site. Editors arrange its pages in a preview that shows the real site.
- A **delivery API** serves the same content to a separate front end.

Versions matter. As of December 2026, standard support for 16.x ends that month and 17.x is supported until December 2027. Version 15 has only premium support, also until December 2026.

For outside code, see [Add scripts and tags](doc:bloomreach/setup/add-scripts). The old [Google Analytics module](doc:bloomreach/with/google-analytics) should not be used.

## Data Layer Implementation

### Server-Side Data Layer via HST Component

Create a dedicated data layer component in the HST component tree:

```java
// DataLayerComponent.java
public class DataLayerComponent extends BaseHstComponent {
    @Override
    public void doBeforeRender(HstRequest request, HstResponse response) {
        HippoBean document = getContentBean(request);
        Map<String, Object> dataLayer = new LinkedHashMap<>();

        dataLayer.put("platform", "bloomreach");
        dataLayer.put("channel", request.getRequestContext()
            .getResolvedMount().getMount().getName());

        if (document != null) {
            dataLayer.put("contentId", document.getCanonicalUUID());
            dataLayer.put("contentType", document.getNode().getPrimaryNodeType().getName());
            dataLayer.put("contentPath", document.getPath());

            if (document instanceof HippoDocument) {
                Calendar lastMod = ((HippoDocument) document).getLastModified();
                if (lastMod != null) {
                    dataLayer.put("lastModified", lastMod.toInstant().toString());
                }
            }
        }

        request.setAttribute("analyticsDataLayer", dataLayer);
    }
}
```

Render as JSON in the Freemarker template:

```html
<#-- datalayer.ftl -->
<@hst.headContribution category="analytics">
  <script>
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push(${objectMapper.writeValueAsString(analyticsDataLayer)});
  </script>
</@hst.headContribution>
```

### Headless Mode (Content SaaS API)

In a decoupled architecture using the Content Delivery API, build the data layer on the frontend:

```javascript
// React/Next.js example
import { initialize, Page } from '@bloomreach/spa-sdk';

function AnalyticsProvider({ configuration, page }) {
  useEffect(() => {
    if (!page) return;

    const document = page.getDocument();
    const dataLayer = {
      platform: 'bloomreach',
      pageTitle: document?.getData()?.title || '',
      contentType: document?.getData()?.contentType || '',
      channel: configuration.channelId,
    };

    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push(dataLayer);
  }, [page]);

  return null;
}
```

## Common Issues

### Content SaaS API Not Returning Expected Fields

When using the headless Content Delivery API, not all document fields are included by default. Ensure your document type's content model exposes the fields you need for the data layer. Check the API response at:

```
GET /delivery/site/v1/channels/{channel}/documents/{path}
```

Missing fields usually mean the field is not marked as "searchable" or "indexable" in the document type definition.

## Platform-Specific Considerations

**HST component tree** -- The page layout in brXM is defined by the HST configuration tree (`hst:sitemap` -> `hst:pages` -> `hst:components`). Each component node maps to a Java class and Freemarker template. Place analytics-related components at the top level of the page hierarchy so they execute regardless of which content components are present.

**Multi-channel deployment** -- brXM supports multiple channels (e.g., desktop site, mobile site, SPA) from a single repository. Each channel can have its own tracking configuration via Channel Manager properties. Ensure channel-specific GTM containers or property IDs are set per channel, not globally.

**Bloomreach Engagement vs. third-party analytics** -- Bloomreach Engagement (the CDP/analytics layer) collects data independently via its own JavaScript SDK. If you also run GA4 or another platform, you have two collection mechanisms on the page. Deduplicate by choosing one as the source of truth for event definitions and bridging events to the other, rather than implementing the same events twice with different APIs.

**Experience Manager vs. Content SaaS** -- brXM can run as a traditional server-rendered CMS or as a headless API backend. In headless mode, all analytics implementation moves to the frontend SPA. The `@bloomreach/spa-sdk` provides a React/Vue/Angular integration layer, but it does not handle analytics -- that is your responsibility in the frontend application code.
