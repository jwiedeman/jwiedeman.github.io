---
title: Add scripts and tags
summary: "In Xperience by Kentico, install the Tag Manager package and let marketers add scripts; in Xperience 13, edit the layout view."
status: reviewed
checked: 2026-12-16
sources:
  - https://github.com/Kentico/xperience-by-kentico-tag-manager
  - https://www.kentico.com/services/support/support-lifecycle
  - https://docs.kentico.com/documentation/developers-and-admins/development/caching/output-caching
order: 1
---

## Xperience by Kentico

Kentico publishes an open-source package that adds a **Tag Management** application to the administration. A developer installs it once:

```bash
dotnet add package Kentico.Xperience.TagManager
```

```csharp
// Program.cs
builder.Services.AddKenticoTagManager(builder.Configuration);
```

After that, marketers can add scripts without a deployment:

1. Open **Tag Management** and create a record.
2. Name it and choose the website channel.
3. Choose **Custom code snippet** and paste the code, for example `<script async src="https://example.com/tag.js"></script>`.
4. Choose the location: top or bottom of the head, or top or bottom of the body.
5. Optionally choose a consent, so the script appears only for visitors who agreed, and limit it to certain content types.
6. Tick **Enable tag rendering**.

Scripts stay out of the administration's preview and Page Builder unless you choose to show them there.

Two things to know:

- **Consent given mid-visit.** Call `window.xperience.tagManager.updateCodeSnippets()` after the visitor accepts. Otherwise the script waits for the next page.
- **Deployments can delete scripts.** A Continuous Deployment restore in `Full` mode removes any script on the target that is not in the deployed data. If marketers add scripts directly in production, exclude the package's three `kenticotagmanager` object types in `repository.config`. Its README lists them.

## Xperience 13

The package supports only Xperience by Kentico. In version 13, add the script to the live site's shared layout view, usually `Views/Shared/_Layout.cshtml`, and deploy. Support for version 13 ends on 31 December 2026.

## Check that it is live

Open the public page in a private window, and accept cookies if the script needs consent. With output caching, an older copy of the page can be served until the cache expires.
