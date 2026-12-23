---
title: Events not firing
summary: "On Xperience by Kentico the usual reasons are a consent or cookie level that stops tracking, a tag limited to other pages, and an activity script that was never added."
status: proven
checked: 2026-12-22
sources:
  - url: https://raw.githubusercontent.com/Kentico/xperience-by-kentico-tag-manager/v6.2.0/README.md
    quotes:
      - 'If no content types are selected, the tag will render on all pages.'
      - "Check 'Enable tag rendering' to activate the tag or uncheck to deactivate"
      - 'removes any Tag Manager scripts that exist on the target instance, but are not included in the CD data'
      - 'By default, the Tag Manager adds a `data-snippet-id` attribute to each top-level HTML element of the code, which `updateCodeSnippets()` uses to find the snippet in the page.'
  - url: https://raw.githubusercontent.com/Kentico/xperience-by-kentico-tag-manager/v6.2.0/src/Kentico.Xperience.TagManager/Rendering/DefaultChannelCodeSnippetsService.cs
    quotes:
      - 'r.consent is null || (contact is not null && consentAgreementService.IsAgreed(contact, r.consent))'
      - '.WhereEquals(nameof(WebsiteChannelInfo.WebsiteChannelID), channelContext.WebsiteChannelID)'
      - 'if (snippetSettings.TagTypeName != CustomSnippetFactory.TAG_TYPE_NAME)'
      - 'Code = code is not null && !renderExact ? AddSnippetIds(id, code) : code'
  - url: https://raw.githubusercontent.com/Kentico/xperience-by-kentico-tag-manager/v6.2.0/src/Kentico.Xperience.TagManager/Admin/FrontEnd/src/index.js
    quotes:
      - '!initializedCodeSnippetsIds.has(s.id)'
      - 'document.querySelectorAll("[data-snippet-id]")'
      - 'toRemove.remove();'
  - url: https://docs.kentico.com/documentation/developers-and-admins/digital-marketing-setup/contact-configuration
    quotes:
      - 'contacts are only tracked for website channels with the Default cookie level set to Visitor or All, or if visitors give tracking consent and increase their cookie level'
  - url: https://docs.kentico.com/documentation/developers-and-admins/data-protection/cookies
    quotes:
      - 'Unregistered cookies are processed with the Visitor level by default.'
      - "the system automatically clears all cookies of a level higher than consented from the visitor's browser"
      - 'You may also encounter problems with custom or third-party cookies not being stored'
      - 'If a user signs in to the Xperience administration, cookies are automatically enabled'
      - 'The options object exposes a CookieConfigurations dictionary where you can add your cookies.'
      - 'Open the Channel management application in Xperience.'
  - url: https://docs.kentico.com/documentation/developers-and-admins/data-protection/consent-development
    quotes:
      - "Sets the visitor's cookie level to 'All' (enables contact tracking)"
      - 'Since consent agreements are directly connected to contacts, you need to enable contact tracking'
  - url: https://docs.kentico.com/documentation/developers-and-admins/digital-marketing-setup/set-up-activities
    quotes:
      - 'To log Landing page and Page visit activities, you need to enable the activity tracking feature for your application.'
      - 'even for visitors who have not given tracking consent'
      - 'batch processed from the memory into the database every 10 seconds by default'
      - 'Switch to the Activity types tab.'
      - 'features.UseActivityTracking();'
      - '@Html.Kentico().ActivityLoggingScriptV2()'
  - url: https://docs.kentico.com/documentation/developers-and-admins/digital-marketing-setup/set-up-activities/custom-activities
    quotes:
      - 'If you encounter script conflicts with the kxt function'
      - "you can rename the function by setting a custom name in the loggingFunctionName parameter"
      - 'the Code name of the activity type'
  - url: https://docs.kentico.com/documentation/developers-and-admins/deployment/read-only-deployments
    quotes:
      - 'Activity logging endpoints return HTTP 503'
  - url: https://docs.kentico.com/13/on-line-marketing-features/configuring-and-customizing-your-on-line-marketing-features/configuring-web-analytics/enabling-web-analytics
    quotes:
      - 'Select the Enable web analytics checkbox.'
      - 'features.UseWebAnalytics();'
      - '@Html.Kentico().WebAnalyticsLoggingScript()'
      - 'By default, the following web analytics statistics from the Technology category are not functional and do not log any data'
  - url: https://docs.kentico.com/guides/digital-marketing/activity-tracking/verify-if-contact-tracking-is-enabled-advanced
    quotes:
      - 'check if your list of cookies includes CurrentContact and CMSCookieLevel cookies'
order: 2
---

First find out whose event is missing. Google, Meta and other outside tags are loaded by [Kentico's tag package](doc:kentico/setup/add-scripts) or by your layout view. Page visits and activities in **Contact management** are Kentico's own and have a separate setup. For faults inside a tag or container, use [events not firing in general](doc:concepts/tracking/events-not-firing).

Always test in a private window where you are not signed in to the administration. Signing in turns Kentico's cookies on without asking,[^5] so tracking can work for you and for nobody else.

## The tag is not in the page

Open the page source and search for the tag's ID. If it is missing, check its record in **Tag Management**:

1. **Enable tag rendering** is on.[^1]
2. The **Channel** is the website you are looking at.[^2]
3. **Content types** is empty or includes this page's type.[^1]
4. The record still exists. A [full deployment restore](doc:kentico/setup/add-scripts#deployments-and-updates-can-delete-scripts) deletes tags that were added only in production.[^1]

## The visitor agreed, but the tag stays away

A tag with a consent is printed only when the visitor has a contact record and that contact agreed.[^2] Kentico tracks contacts only when the visitor's cookie level is **Visitor** or **All**.[^4] A banner from an outside consent tool sets neither, so the tag never appears.

The code behind your banner has to do both: raise the cookie level, then record the agreement for the contact. Kentico's example sets the level to All first.[^6] To check, look in the browser's developer tools for the cookies `CurrentContact` and `CMSCookieLevel`.[^11]

If you use an outside consent tool, leave **Consent** empty on the tag and let that tool or the container hold tags back.

## Tags that run twice

This concerns `updateCodeSnippets()`, the function a banner calls after consent. It finds the tags on the page by a `data-snippet-id` attribute and adds those it does not find.[^3] The package gives that attribute only to custom snippets, not to its ready-made types such as Google Tag Manager and Google Analytics 4.[^2] So a ready-made tag that was already on the page is added again, and one can also not be removed when consent is withdrawn.

We found this by reading the code of version 6.2.0 and did not run it. To check your site, accept the banner with the Network tab open and count the requests for the tag's file. To avoid it, reload the page after consent instead of calling the function, or paste the vendor's code as a custom snippet.

## Returning visitors count as new

Kentico's cookie levels cover custom and third-party cookies too. A cookie it does not know is treated as **Visitor** level. When a visitor changes their choice, Kentico deletes cookies above the level they allowed, and with a low default level such cookies may not be stored at all.[^5] An analytics cookie that disappears turns the same person into a new user. We take this from Kentico's cookie documentation and have not tested it with a particular tool.

Register such cookies in `Program.cs`, at the level your consent text promises. The sample is Kentico's pattern with Google Analytics cookie names, and we have not run it:

```csharp
using Kentico.Web.Mvc;

builder.Services.Configure<CookieLevelOptions>(options =>
{
    options.CookieConfigurations.Add("_ga", CookieLevel.Essential);
    options.CookieConfigurations.Add("_ga_XXXXXXXXXX", CookieLevel.Essential);
});
```

**Essential** keeps the cookie for people who refused tracking. Use it only if something else, such as your consent tool, controls that cookie.

## Kentico's own page visits are missing

Form submissions are logged without any setup, even for visitors who did not agree.[^7] Page visits are not. If you see forms but no visits, check these:

1. `features.UseActivityTracking()` is in `Program.cs`, and `@Html.Kentico().ActivityLoggingScriptV2()` is in every layout.[^7]
2. The visitor's cookie level is Visitor or All. The default is set per website in **Channel management**, on the **Channel settings** tab.[^5]
3. The type is enabled in **Contact management**, on the **Activity types** tab.[^7]
4. You waited. Activities are written to the database in batches, every 10 seconds by default.[^7]
5. No update is running. During a read-only deployment the logging addresses answer with error 503.[^9]

For a custom activity, the `type` in `kxt('customactivity', …)` must be the code name of the activity type, not its display name. If another library also defines `kxt`, rename Kentico's function with `loggingFunctionName`.[^8]

## Xperience 13

Built-in web analytics needs three things: **Enable web analytics** in the settings, `UseWebAnalytics()` in the live site's startup code, and `WebAnalyticsLoggingScript()` in the layout. Reports on browsers, operating systems and mobile devices stay empty unless a developer adds code for them.[^10]
