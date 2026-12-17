---
title: Adobe Experience Manager
summary: Adobe's enterprise content management system. Developers build components in Java and HTL, and authors assemble pages from them.
status: imported
---

Adobe Experience Manager (AEM) is sold to large organizations with many sites, languages and authors. It needs a team of developers and a large budget. A company with one or two sites is better served by almost anything else.

It comes in several forms that share a name but not instructions:

- **AEM as a Cloud Service**, run and updated by Adobe.
- **AEM 6.5 and 6.5 LTS**, which you host, or Adobe's managed service hosts for you. Adobe plans to end core support for on-premise 6.5 by February 2027; 6.5 LTS continues.
- **Edge Delivery Services**, a newer way to publish, with front-end code in GitHub. Adobe now recommends it for new projects. The rest of this page is not about it.

## How a page is served

Content lives in a Java content repository (JCR), and components draw it. A request passes through these layers:

```
Request → CDN → Dispatcher (Apache/IIS cache) → AEM Publish → Sling Resolution → HTL Rendering → HTML
```

The Dispatcher cache sits between the client and AEM Publish instances. Like any reverse proxy cache, it serves static HTML to anonymous users. Analytics scripts embedded in the HTML still execute client-side, but any server-side personalization or data layer logic only runs on cache misses unless you use SDI (Sling Dynamic Include) or client-side fetches.

AEM Cloud Service manages Dispatcher configuration through the Cloud Manager pipeline. On-premise AEM (6.5) uses manually configured Apache/IIS Dispatcher modules.

---

## Data Layer Implementation

### Sling Model Approach

Create a Sling Model that exposes page data as JSON:

```java
// core/src/main/java/com/mysite/core/models/AnalyticsDataLayer.java

@Model(adaptables = SlingHttpServletRequest.class,
       defaultInjectionStrategy = DefaultInjectionStrategy.OPTIONAL)
public class AnalyticsDataLayer {

    @ScriptVariable
    private Page currentPage;

    @SlingObject
    private Resource resource;

    @Self
    private SlingHttpServletRequest request;

    public String getDataLayerJson() {
        JsonObject data = new JsonObject();
        data.addProperty("platform", "aem");
        data.addProperty("pageTitle", currentPage.getTitle());
        data.addProperty("pagePath", currentPage.getPath());
        data.addProperty("pageTemplate", currentPage.getTemplate().getPath());
        data.addProperty("language", currentPage.getLanguage().toString());
        data.addProperty("lastModified",
            currentPage.getLastModified() != null
                ? currentPage.getLastModified().toInstant().toString()
                : null);

        // Component inventory on the page
        JsonArray components = new JsonArray();
        Resource content = currentPage.getContentResource();
        if (content != null) {
            collectComponents(content, components);
        }
        data.add("components", components);

        return data.toString();
    }

    private void collectComponents(Resource resource, JsonArray components) {
        String type = resource.getResourceType();
        if (type != null && type.startsWith("mysite/")) {
            components.add(type);
        }
        for (Resource child : resource.getChildren()) {
            collectComponents(child, components);
        }
    }
}
```

Reference it in HTL:

```html
<sly data-sly-use.analytics="com.mysite.core.models.AnalyticsDataLayer">
  <script>
    window.digitalData = ${analytics.dataLayerJson @ context='unsafe'};
  </script>
</sly>
```

### AEM Core Components Data Layer

Core Components include the Adobe Client Data Layer, which describes the page and reports clicks without custom code. It is off by default, though projects generated from recent versions of Adobe's project archetype turn it on. A developer enables it with a configuration node at `/conf/<my-site>/sling:configs/com.adobe.cq.wcm.core.components.internal.DataLayerConfig`, not in the page policy.

If you use Google Tag Manager, the node needs [two more settings](doc:adobe-experience-manager/with/google-tag-manager).

## Common Issues

### Dispatcher Cache Serving Stale Data Layer

The Dispatcher caches full HTML pages. If your data layer contains dynamic values (user segment, A/B test variant), those values are cached with the first response.

Solutions:
- Use Sling Dynamic Include (SDI) to mark the data layer component as uncacheable:

```xml
<!-- In the page component HTL -->
<sly data-sly-resource="${'datalayer' @ resourceType='mysite/components/datalayer',
     decorationTagName='sly',
     addSelectors='nocache'}"/>
```

Configure the SDI filter in the Dispatcher to fetch that component via ESI or SSI.

- Alternatively, fetch dynamic data client-side:

```javascript
fetch('/content/mysite/en/jcr:content.analytics.json')
  .then(r => r.json())
  .then(data => {
    window.digitalData = Object.assign(window.digitalData || {}, data);
    window.adobeDataLayer.push({ event: 'context-loaded' });
  });
```

### Clientlib Not Loading After Deployment

After deploying via Cloud Manager, clientlibs may not appear if:
- The clientlib category name does not match what the template references
- The `js.txt` manifest file is missing or has incorrect paths
- `allowProxy` is not set to `true` on the client library folder, so visitors cannot load it

Debug clientlibs by appending `?debugClientLibs=true` to any page URL on the author instance, or check `/libs/granite/ui/content/dumplibs.html`.

### HTL Context Filtering Breaks JSON Output

HTL escapes output by default. If your data layer JSON is being HTML-encoded, you are missing the context directive:

```html
<!-- Wrong: JSON will be escaped -->
<script>var data = ${model.json};</script>

<!-- Correct: raw JSON output -->
<script>var data = ${model.json @ context='unsafe'};</script>
```

Only use `unsafe` for server-generated, trusted content.

### Adobe Launch Firing Before Data Layer

If Launch rules execute before `digitalData` is populated, the data layer values are undefined. Ensure the data layer script is in `<head>` before the Launch embed, or use Launch's `Library Loaded` event with a custom condition that checks for data layer readiness.

---

## Platform-Specific Considerations

**AEM as a Cloud Service vs. AEM 6.5** -- Cloud Service deployments are immutable. You cannot modify Dispatcher configuration at runtime; all changes go through Cloud Manager. On 6.5, Dispatcher is managed manually and you have more flexibility with caching rules for analytics endpoints.

**Component-level tracking** -- AEM's component architecture means each component can emit its own analytics events. Use a consistent pattern: each component's clientlib pushes to `adobeDataLayer` when the component renders or when a user interacts with it.

```javascript
// Component-level event in a clientlib
document.querySelectorAll('[data-cmp-type="accordion"]').forEach(el => {
  el.addEventListener('click', function(e) {
    window.adobeDataLayer = window.adobeDataLayer || [];
    window.adobeDataLayer.push({
      event: 'component-click',
      component: {
        type: 'accordion',
        id: el.dataset.cmpId,
        title: el.querySelector('.cmp-accordion__title')?.textContent
      }
    });
  });
});
```

**Author vs. Publish** -- Analytics should only fire on Publish instances. Check the run mode in your Sling Model or use a clientlib category that is only included in Publish-mode templates. The WCM mode can be checked in HTL:

```html
<sly data-sly-test="${!wcmmode.edit && !wcmmode.preview}">
  <!-- Analytics scripts here -->
</sly>
```

**Multisite with Language Copies** -- AEM's MSM (Multi-Site Manager) creates language copies that share structure but differ in content. Ensure your data layer includes the `hreflang` and site section so analytics can segment by locale without cross-contamination.
