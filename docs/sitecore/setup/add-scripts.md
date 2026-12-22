---
title: Add scripts and tags
summary: "Where a third-party script goes depends on who renders the page, whether SXA, your own MVC layout, or a separate front end."
status: proven
checked: 2026-12-22
sources:
  - url: https://doc.sitecore.com/xp/en/developers/sxa/105/sitecore-experience-accelerator/the-metadata-partial-design.html
    quotes:
      - 'In the Experience Editor, navigate to <site collection>/<site>/Presentation/Partial Designs/Metadata to add or edit metadata components.'
      - 'body-top body-bottom'
      - 'Lets you add custom HTML to the section, directly after the tag or before the closing tag of each page.'
      - 'Each of your page designs must have at least one metadata partial design'
      - 'Lets you add integration with Google Analytics by providing the Google tracking code.'
  - url: https://github.com/Sitecore/Habitat/blob/master/src/Project/Habitat/code/Views/Website/Layouts/Default.cshtml
    quotes:
      - '@if (!Sitecore.Context.PageMode.IsExperienceEditor) { @Html.Sitecore().Placeholder("head") }'
      - 'Sitecore.Context.PageMode.IsNormal ? "" : (Sitecore.Context.PageMode.IsExperienceEditor ? "pagemode-edit" : "pagemode-preview")'
  - url: https://github.com/Sitecore/Habitat/blob/master/src/Foundation/Assets/code/Services/RenderAssetsService.cs
    quotes:
      - 'Context.Site.Name.Equals(siteWildcard, StringComparison.InvariantCultureIgnoreCase)'
  - url: https://github.com/Sitecore/xmcloud-starter-js/blob/97a710e5015fd304571372c0fff8a8b7b83d6c20/examples/basic-nextjs/src/Layout.tsx
    quotes:
      - 'import Scripts from "src/Scripts";'
      - '<Scripts /> <SitecoreStyles layoutData={layout} />'
  - url: https://github.com/Sitecore/xmcloud-starter-js/blob/97a710e5015fd304571372c0fff8a8b7b83d6c20/examples/basic-nextjs/src/components/content-sdk/CdpPageView.tsx
    quotes:
      - 'Do not create events in editing or preview mode or if missing route data'
      - 'if (!mode.isNormal || !route?.itemId) {'
  - url: https://nextjs.org/docs/app/guides/scripts
    quotes:
      - 'Next.js will ensure the script will only load once, even if a user navigates between multiple pages.'
  - url: https://doc.sitecore.com/sai/en/users/sitecoreai/design-components/components/wrapping-code-in-a-component/add-html-and-javascript-to-a-component.html
    quotes:
      - 'You can use HTML blocks to call a JavaScript function by using a <script> tag inside its content.'
      - 'From URL - enter the URL where the JavaScript is hosted'
      - 'ensuring that the script file is present on the page and is loaded only once'
order: 1
---

## Self-hosted with SXA

SXA has a place for this, and no code change is needed.[^1]

1. In the Experience Editor, open `<site collection>/<site>/Presentation/Partial Designs/Metadata`.
2. Add an **HTML Snippet** component to the `head`, `body-top` or `body-bottom` placeholder.
3. Enter the script, save and publish.

```html
<script async src="https://example.com/tag.js"></script>
```

The metadata partial design affects only pages whose page design includes it. Every page design needs at least one, but not necessarily the same one,[^1] so if a script is missing from some pages, check their page design. The same partial also offers a **Google Analytics** component.[^1]

## Self-hosted MVC without SXA

Edit the site's main layout view in the solution and deploy it. The same layout is also used in the Experience Editor and in preview, so load tags only in normal mode. Sitecore's own Habitat example site leaves the `head` placeholder out of the Experience Editor, and tells the three modes apart with `Sitecore.Context.PageMode`.[^2]

Sites that share a layout share the script. Test `Sitecore.Context.Site.Name`[^3] if only one of them should load it. This sample has not been run on a live installation:

```cshtml
@if (Sitecore.Context.PageMode.IsNormal && Sitecore.Context.Site.Name == "website")
{
    <script async src="https://example.com/tag.js"></script>
}
```

## SitecoreAI and other headless sites

Sitecore stores the content; your front end renders the page. In Sitecore's Next.js starter, the page layout includes `src/Scripts.tsx`,[^4] which is a good home for shared scripts. The site also runs inside Sitecore's page editor, so load tags only in normal mode, as the starter does for its own page views.[^5] Save a component like this as its own file, then import it in `Scripts.tsx` and render `<ThirdPartyTag />` next to what is there. It follows the starter's code but has not been run against a live site:

```tsx
'use client';
import Script from 'next/script';
import { useSitecore } from '@sitecore-content-sdk/nextjs';

export default function ThirdPartyTag() {
  const { page } = useSitecore();
  if (!page.mode.isNormal) return null;
  return <Script src="https://example.com/tag.js" strategy="afterInteractive" />;
}
```

Without that check, editors' work is counted as visits. Next.js loads the script once, even when the visitor moves between pages,[^6] so [page views need their own trigger](doc:sitecore/troubleshoot/events-not-firing#sitecoreai-only-the-first-page-is-counted).

Marketers can also place a script through the Component builder, by adding an HTML block or linking a hosted JavaScript file.[^7] It then runs only on pages that use that component.

## Check that it is live

Publish the item or deploy the front end, then open the public address in a private window rather than the editor. If the script is in the source but does not run, look in the browser console for a [Content-Security-Policy](doc:concepts/security/csp-violations) error.
