---
title: Layout shift (CLS)
summary: Reserve server-side space for a banner or footer extension, and give your own web parts a height before their data arrives.
status: proven
checked: 2026-12-22
sources:
  - url: https://learn.microsoft.com/en-us/sharepoint/dev/spfx/extensions/basics/preallocated-space-placeholders
    quotes:
      - "As the extensions will be loaded quite late on the page loading life cycle, there might be additional page movement when the extensions are added."
      - "This feature is only supported in SharePoint Online."
      - "preAllocatedApplicationCustomizerTopHeight: Pre-allocated height for the top placeholder"
      - "Height is being defined in pixels."
      - "Pre-allocation can be defined either in the elements.xml or in the ClientSideInstance.xml files"
      - "by using the Host Properties column in the Tenant Wide Extensions list at the app catalog site"
      - "it can be also applied to extensions which have been built using older SharePoint Framework versions"
      - "server side allocated space will remain on the page"
      - "If the height is less than the application customizers then the application customizers will get compressed into the placeholder."
  - url: https://github.com/SharePoint/sp-dev-docs/issues/10642
    quotes:
      - "the container that's returned is NOT the one with a fixed height"
      - "By putting lots of logging in I can see that the onInit function is firing multiple times as long as I code around that so all the code that gets the placeholder only runs once then things are fine"
      - "closed this as completed"
  - url: https://learn.microsoft.com/en-us/microsoft-365/enterprise/modern-web-part-optimization
    quotes:
      - "Reserve corresponding space for asynchronously rendering media or visual elements"
  - url: https://learn.microsoft.com/en-us/sharepoint/dev/spfx/extensions/get-started/build-a-hello-world-extension
    quotes:
      - "The SharePoint page HTML DOM is not an API. You should avoid taking any dependencies on the page DOM structure or CSS styles, which are subject to change and potentially break your solutions."
order: 4
---

The shift you are most likely to cause yourself comes from an application customizer that adds a banner or footer. Extensions load late, so the banner appears after the page and pushes everything down.[^1] SharePoint Online has a setting for this. For what counts as a shift, see [CLS](doc:concepts/web-performance/cls).

## Reserve space for a banner

The server can leave a gap of a fixed height, which the extension then fills. The two properties are `preAllocatedApplicationCustomizerTopHeight` and `preAllocatedApplicationCustomizerBottomHeight`, in pixels.[^1]

For an extension that is already deployed to the whole tenant, no new build is needed:

1. Open the **Tenant Wide Extensions** list in the app catalog site.
2. Edit the extension's row and put this in **Host Properties**:

```json
{"preAllocatedApplicationCustomizerTopHeight":"50"}
```

This works for extensions built with older SPFx versions too. To make it part of the package, set the `HostProperties` attribute in `ClientSideInstance.xml` for a tenant-wide extension, or in `elements.xml` for one installed site by site.[^1]

Two things go wrong:

- **The gap stays when there is no banner.** The server reserves the space whether or not your code fills it. A banner that shows only on some days leaves an empty strip on the others. A height that is too small squeezes the banner.[^1]
- **The banner appears below an empty strip.** In 2026 a developer reported that SharePoint returned a second container in place of the reserved one. The report was closed in October 2026 without a stated fix.[^2] The reporter got around it by letting the start-up code run only once per page.

SharePoint Server does not have this setting.[^1]

## Your own web parts

Reserve room for content that arrives later, as Microsoft advises.[^3] Set a minimum height close to the finished one before you request the data. We have not run this sample in a live tenant:

```typescript
public render(): void {
  this.domElement.style.minHeight = '320px';
  // Request the data, then fill this.domElement.
}
```

## Microsoft's web parts

You cannot fix these with CSS in a way that lasts. Microsoft says that the page's HTML structure and styles are not an API, may change, and can break solutions that depend on them.[^4] Rules that target its class names or attributes may stop working at any update. Move a web part that shifts further down the page, or replace it with a static one.
