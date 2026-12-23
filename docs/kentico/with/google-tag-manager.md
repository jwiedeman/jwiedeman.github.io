---
title: Google Tag Manager on Kentico
summary: "Kentico's official package has a ready-made container type, but it sends no page data and is not built for Consent Mode."
status: proven
checked: 2026-12-22
sources:
  - url: https://raw.githubusercontent.com/Kentico/xperience-by-kentico-tag-manager/v6.2.0/docs/Google-Tag-Manager.md
    quotes:
      - 'simply copy and paste your Container ID into the Tag Manager application'
      - 'This integration does not send any additional data to Google Tag Manager.'
      - 'If you want to leverage the Google Consent Mode, we recommend a fully custom integration of the Google Tag Manager script.'
  - url: https://raw.githubusercontent.com/Kentico/xperience-by-kentico-tag-manager/v6.2.0/src/Kentico.Xperience.TagManager/Snippets/GoogleTagManagerSnippetFactory.cs
    quotes:
      - 'new (GenerateGtmHeadScript(thirdPartyIdentifier), CodeSnippetLocations.HeadBottom)'
      - 'new (GenerateGtmBodyScript(thirdPartyIdentifier), CodeSnippetLocations.BodyTop)'
      - "n && j.setAttribute('nonce', n.nonce || n.getAttribute('nonce'));"
  - url: https://raw.githubusercontent.com/Kentico/xperience-by-kentico-tag-manager/v6.2.0/src/Kentico.Xperience.TagManager/Rendering/DefaultChannelCodeSnippetsService.cs
    quotes:
      - 'r.consent is null || (contact is not null && consentAgreementService.IsAgreed(contact, r.consent))'
  - url: https://raw.githubusercontent.com/Kentico/xperience-by-kentico-tag-manager/v6.2.0/src/Kentico.Xperience.TagManager/Rendering/CodeSnippetTagHelperComponent.cs
    quotes:
      - 'webPageDataContextRetriever.TryRetrieve(out var webPageDataContext)'
      - 'webPageDataContext.WebPage.ContentTypeName'
      - 'output.PostContent.AppendHtml(codeSnippet.Code);'
  - url: https://raw.githubusercontent.com/Kentico/xperience-by-kentico-tag-manager/v6.2.0/docs/Google-Analytics-4.md
    quotes:
      - 'The default installation enables pageview tracking and basic events.'
---

The [Tag Management application](doc:kentico/setup/add-scripts) for Xperience by Kentico has a **Google Tag Manager** type. You enter the container ID,[^1] and the package writes the script at the bottom of the head and the `noscript` part at the top of the body.[^2] You cannot choose other positions for this type.

## Send page data yourself

The package sends nothing extra to the container:[^1] no content type, no language, no order. The container script is added after everything your layout puts in the head,[^4] so a push from the layout's head always arrives first. This example uses the same service as the package to read the page's content type.[^4] We have not run it against a live project:

```cshtml
@using System.Text.Json
@using Kentico.Content.Web.Mvc
@inject IWebPageDataContextRetriever PageContext

@if (PageContext.TryRetrieve(out var page))
{
    <script>
        window.dataLayer = window.dataLayer || [];
        dataLayer.push({
            content_type: @Html.Raw(JsonSerializer.Serialize(page.WebPage.ContentTypeName))
        });
    </script>
}
```

Do not wrap it in a `<cache>` tag that several pages share, or they will all report the first page's values.

## A consent blocks the whole container

You can attach one Kentico consent to the tag. Without that consent the server leaves the snippet out,[^3] so no tag in the container runs and Google receives no consent signals. For Google Consent Mode, Kentico recommends a fully custom integration.[^1] In practice, put the consent defaults and the container in your layout view, and leave this type unused.

## Content Security Policy

The script copies a nonce from the page to the file it loads from Google,[^2] but the package writes its own inline script without one. A policy that allows inline scripts only by nonce therefore blocks the container. We read this in the code of version 6.2.0. Such a site needs the container in the layout view, where you can add the nonce.

## Load it once

- The package also has a **Google Analytics 4** type, which tracks page views and basic events.[^5] Use it only if you have no container. If the container sends page views to the same property, each one is counted twice.
- After a consent banner calls `updateCodeSnippets()`, a container that was already on the page [can load again](doc:kentico/troubleshoot/events-not-firing#tags-that-run-twice).

The package does not cover Xperience 13. There, the container goes in the [layout view](doc:kentico/setup/add-scripts#xperience-13).
