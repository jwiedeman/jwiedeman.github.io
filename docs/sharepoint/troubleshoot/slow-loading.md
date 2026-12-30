---
title: Slow loading (LCP)
summary: Run Microsoft's Page Diagnostics extension, then work through images, web parts, extensions and the CDN in that order.
status: proven
checked: 2026-12-30
sources:
  - url: https://learn.microsoft.com/en-us/microsoft-365/enterprise/page-diagnostics-for-spo
    quotes:
      - "Page Diagnostics for SharePoint tool is a browser extension for the new Microsoft Edge"
      - "and Chrome browsers that analyzes both SharePoint in Microsoft 365 modern portal and classic publishing site pages"
      - "not system pages such as allitems.aspx"
      - "This tool only works for SharePoint in Microsoft 365, and can't be used on a SharePoint system page or on a SharePoint App page."
      - "SPRequestDuration is the time taken for SharePoint to process the page."
      - "Page load time is the total time recorded by the page from the time of the request to the time the response was received and rendered in the browser."
      - "Make sure that the page load has completed before you stop data collection"
      - "clear browser cache, and then click Start as that will force a \"cold\" page load"
  - url: https://learn.microsoft.com/en-us/microsoft-365/enterprise/modern-image-optimization
    quotes:
      - "Attention required (red): The page contains one or more images over 300 KB in size"
      - "renditions of images are automatically provided and sized depending on the size of the browser window and the resolution of the client monitor"
      - "You should always optimize images for web use prior to upload to SharePoint."
  - url: https://learn.microsoft.com/en-us/microsoft-365/enterprise/modern-web-part-optimization
    quotes:
      - "Any custom web part that is visible in the viewport (screen visible portion of the page, which is loaded first) that takes longer than two seconds to load."
      - "Any custom web parts outside of the viewport that take longer than four seconds to load."
      - "Made by shows whether the web part is custom or Microsoft OOTB."
      - "separate chunks using the import() statement"
      - "Use of the Office 365 CDN is required for optimal static resource download."
      - "Use the React and Fluent UI package versions compatible with your SharePoint Framework (SPFx) version, and avoid unnecessary duplicate dependencies."
  - url: https://learn.microsoft.com/en-us/microsoft-365/enterprise/modern-custom-extensions
    quotes:
      - "Any custom extension that takes longer than one second to load."
      - "seven or more extensions are used on the page"
      - "Application customizers may be executed in the early stage during the lifecycle of a page and it may influence the performance of other extensions on the page."
  - url: https://learn.microsoft.com/en-us/microsoft-365/enterprise/modern-page-weight-optimization
    quotes:
      - "Attention required (red): Page weight exceeds 500KB"
      - "Page weight is a measurement of this HTML code"
  - url: https://learn.microsoft.com/en-us/microsoft-365/enterprise/modern-page-call-optimization
    quotes:
      - "Modern site pages should contain no more than 25 calls"
  - url: https://learn.microsoft.com/en-us/microsoft-365/enterprise/modern-portal-limits
    quotes:
      - "We recommend using 20 or fewer total web parts per page"
      - "should be limited to 4 per page"
      - "The News web part is an example of a dynamic web part."
      - "If you must use iFrames, limit their number to 2 or fewer per page."
      - "edit permissions download additional controls and will therefore perform slower for those users"
  - url: https://learn.microsoft.com/en-us/microsoft-365/enterprise/use-microsoft-365-cdn-with-spo
    quotes:
      - "Tenants in the US Government and China clouds don't currently support the Office 365 CDN."
      - "Set-SPOTenantCdnEnabled -CdnType Public -Enable $true"
      - "Get-SPOTenantCdnEnabled -CdnType Public"
      - "This origin must be present in order for SharePoint Framework solutions in the CDN to work."
      - "Assets exposed in a public origin are accessible by everyone anonymously."
      - "the asset might continue to be available for up to 30 days from the cache"
      - "you shouldn't hard code it to the current value"
order: 3
---

Microsoft builds the page, so you control only what is on it: images, web parts, extensions and embedded frames. Its own browser extension, **Page Diagnostics for SharePoint**, shows which of them is slow. It works on SharePoint Online site pages in Edge and Chrome, but not on library pages or SharePoint Server.[^1]

The extension's headline figure is total page load time,[^1] not Largest Contentful Paint. For [LCP](doc:concepts/web-performance/lcp) use the browser's own performance tools while signed in, because an outside testing service sees only the sign-in page.

## Run the test

1. Open the page, clear the browser cache and select **Start** in the extension, so that you measure a first visit.
2. Wait until the page has finished, then select **Stop**.
3. Compare **SPRequestDuration**, the time SharePoint needed to process the page, with **Page load time**.[^1] If the first is small, the delay is in the browser or the network, and the sections below apply.

Test with a visitor's account as well. People with edit rights download extra controls and get a slower page.[^7]

## What the extension marks red

| Check | Red when |
|---|---|
| Image size | An image is over 300 KB[^2] |
| Custom web part in the visible area | It takes longer than 2 seconds[^3] |
| Custom web part further down | It takes longer than 4 seconds[^3] |
| One custom extension | It takes longer than 1 second[^4] |
| Extensions on the page | There are 7 or more[^4] |
| Page weight (the HTML alone) | Over 500 KB[^5] |
| Requests to SharePoint, modern page | More than 25[^6] |

## Fix the largest cause first

**Images.** SharePoint makes smaller versions to fit the window, but Microsoft still tells you to optimize files before upload.[^2] Start with the banner image, which is often the largest element on screen.

**Web parts.** For portal sites, Microsoft recommends at most 20 on a page, and at most 4 that fetch fresh data, such as News. Keep outside iframes to 2.[^7] The report's **Made by** column separates Microsoft's web parts from your own, and you can fix only your own. Load edit-mode code separately with `import()`, and use the React version that your SharePoint Framework (SPFx) version supports, without adding a second copy.[^3]

**Extensions.** An application customizer may start before the other extensions on the page and slow them down.[^4] Do little in `onInit`, and load outside scripts with `async`.

## Turn on the CDN

Microsoft says its content delivery network is needed for the best download times of SPFx files.[^3] Check whether it is on, and enable it if not.[^8] We have not run these commands on a live tenant:

```powershell
Connect-SPOService -Url https://contoso-admin.sharepoint.com
Get-SPOTenantCdnEnabled -CdnType Public
Set-SPOTenantCdnEnabled -CdnType Public -Enable $true
```

Accept the default origins. One of them, `*/clientsideassets`, is required for SPFx solutions to use the CDN. US Government and China tenants cannot use it.[^8]

Think before you add a library of your own as a public origin. Anyone can open files in it without signing in, and a removed file can stay cached for up to 30 days. Do not write the CDN's address into your code either, because Microsoft may change it.[^8]
