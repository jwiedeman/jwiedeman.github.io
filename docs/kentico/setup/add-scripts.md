---
title: Add scripts and tags
summary: "In Xperience by Kentico, install the Tag Manager package and let marketers add scripts; in Xperience 13, edit the layout view."
status: proven
checked: 2026-12-22
recheck: 2027-01-01
sources:
  - url: https://raw.githubusercontent.com/Kentico/xperience-by-kentico-tag-manager/v6.2.0/README.md
    quotes:
      - 'dotnet add package Kentico.Xperience.TagManager'
      - 'builder.Services.AddKenticoTagManager(builder.Configuration);'
      - "In the administration go to UI application 'Tag Management'."
      - 'If no content types are selected, the tag will render on all pages.'
      - "Check 'Enable tag rendering' to activate the tag or uncheck to deactivate"
      - 'This option defaults to None.'
      - 'if a consent is accepted, call javascript function `window.xperience.tagManager.updateCodeSnippets()`'
      - 'removes any Tag Manager scripts that exist on the target instance, but are not included in the CD data'
      - 'can only be managed directly on the target instance'
      - 'giving or revoking it takes effect on the next page load'
      - 'for code that must not be modified, for example site verification tags'
      - 'Top of the head - inserts a script immediately after the opening head tag.'
      - '| >= 31.4.0         | >= 6.1.0        |'
      - '| >= 28.1.0         | >= 1.0.0        |'
  - url: https://raw.githubusercontent.com/Kentico/xperience-by-kentico-tag-manager/v6.2.0/src/Kentico.Xperience.TagManager/Admin/CodeSnippetConfigurationModel.cs
    quotes:
      - 'Label = "Tag type"'
      - 'Label = "Tag location"'
      - 'Label = "Consent", Order = 7, Placeholder = "No consent needed"'
      - 'Label = "Content types", Order = 8, Placeholder = "All content types"'
      - 'Label = "Render exactly as entered"'
      - 'Label = "Kentico administration Display Mode"'
  - url: https://raw.githubusercontent.com/Kentico/xperience-by-kentico-tag-manager/v6.2.0/src/Kentico.Xperience.TagManager/Rendering/TagManagerController.cs
    quotes:
      - 'await channelCodeSnippetsContext.GetConsentedCodeSnippets(ContactManagementContext.CurrentContact);'
  - url: https://raw.githubusercontent.com/Kentico/xperience-by-kentico-tag-manager/v6.2.0/src/Kentico.Xperience.TagManager/Rendering/DefaultChannelCodeSnippetsService.cs
    quotes:
      - 'int? contentTypeId = null'
      - 'if (contentTypeId.HasValue)'
      - 'so the content of scripts and attribute values'
  - url: https://raw.githubusercontent.com/Kentico/xperience-by-kentico-tag-manager/v6.2.0/docs/Upgrades.md
    quotes:
      - 'Installing the v2.0.0 NuGet will not migrate your tag definitions, which will need to be re-created.'
  - url: https://docs.kentico.com/13/on-line-marketing-features/configuring-and-customizing-your-on-line-marketing-features/configuring-web-analytics/enabling-web-analytics
    quotes:
      - "Call the method in your website's main layout (and any other used layouts) to ensure that analytics are logged for every page."
  - url: https://www.kentico.com/services/support/support-lifecycle
    quotes:
      - 'We will cease all support, maintenance, updates, releases, hotfixes, patches, repairs (including security repairs)'
  - url: https://raw.githubusercontent.com/Kentico/xperience-by-kentico-tag-manager/v6.1.1/src/Kentico.Xperience.TagManager/Rendering/DefaultChannelCodeSnippetsService.cs
    quotes:
      - 'Regex.Replace(codeSnippet, '
      - 'Code = codeSnippet.Code != null ? AddSnippetIds(codeSnippet.ID, codeSnippet.Code!) : codeSnippet.Code'
order: 1
---

## Xperience by Kentico

Kentico publishes an open-source package that adds a **Tag Management** application to the administration.[^1] It is not part of a new project, so a developer installs it once:

```bash
dotnet add package Kentico.Xperience.TagManager
```

```csharp
// Program.cs
builder.Services.AddKenticoTagManager(builder.Configuration);
```

Match the package to your version of Xperience. The README has a table; for example, Xperience 31.4.0 and later takes package 6.1.0 and later.[^1]

After that, marketers can add scripts without a deployment:[^2]

1. Open **Tag Management** and create a record.
2. Enter a **Name** and choose the **Channel**.
3. In **Tag type**, choose the custom HTML snippet and paste the code. For the ready-made types, such as [Google Tag Manager](doc:kentico/with/google-tag-manager), enter only the ID.
4. For a custom snippet, choose the **Tag location**: top or bottom of the head, or top or bottom of the body.
5. Optionally choose a **Consent**, so that the script appears only for visitors who agreed, and **Content types** to limit it to certain pages.
6. Leave **Enable tag rendering** on, and save.

Turn on **Render exactly as entered** for site verification tags and other code that must not change.[^1] Otherwise the package adds an attribute to each outer element so that it can find the element later.[^1] The option needs package 6.2.0, because 6.1.1 changes every custom snippet.[^8]

Update to 6.2.0 before you paste long scripts, too. Version 6.1.1 inserts the attribute by a text search that also matches `<` and `>` inside the script itself,[^8] so a condition such as `a < b && c > d` comes out broken. Version 6.2.0 leaves the content of scripts alone.[^4] We ran the old search pattern on a sample to confirm this, not a whole site.

Scripts stay out of the administration's preview and Page Builder unless you change **Kentico administration Display Mode**.[^1] A tag that is missing in preview is normal.

### Consent given during a visit

Have the consent banner call `window.xperience.tagManager.updateCodeSnippets()` after the visitor accepts. Otherwise the script waits for the next page.[^1] If your banner reloads the page, you do not need the call. It has three gaps:

- Snippets with **Render exactly as entered** are skipped. They wait for the next page.[^1]
- The limit to content types is ignored. The function asks the server for all of the channel's consented tags without saying which page it is on,[^3] and the server filters only when it is told.[^4] We read this in the code of version 6.2.0 and did not run it. If a tag must never load on some page, check for that inside the tag too.
- The ready-made types [can be added twice](doc:kentico/troubleshoot/events-not-firing#tags-that-run-twice).

### Deployments and updates can delete scripts

A Continuous Deployment restore in `Full` mode removes every script on the target that is not in the deployed data.[^1] If marketers add scripts directly in production, exclude the package's object types in `repository.config`:

```xml
<ExcludedObjectTypes>
    <ObjectType>kenticotagmanager.channelcodesnippet</ObjectType>
    <ObjectType>kenticotagmanager.channelcodesnippetitem</ObjectType>
    <ObjectType>kenticotagmanager.channelcodesnippetitemcontenttype</ObjectType>
</ExcludedObjectTypes>
```

From then on, scripts are managed only on each environment.[^1] An update from package 1.x to 2.0.0 also loses them: they have to be entered again.[^5]

## Xperience 13

The package does not cover version 13: its version table starts at Xperience by Kentico 28.1.0.[^1] Add the script to the live site's main layout view, and to any other layout in use, then deploy. Kentico gives the same instruction for its own analytics script.[^6] Support for version 13 ends on [[fact:kentico#kx13_support_ends]], including security fixes.[^7]

## Check that it is live

Open the public page in a private window, and accept cookies if the script needs consent. Then look for the script in the page source. If it is missing, go through [events not firing](doc:kentico/troubleshoot/events-not-firing).
