---
title: Common problems
summary: "Sites that will not start, pages that return 404, builds that fail on an image license, and images that return 503, with the setting behind each."
status: proven
checked: 2026-12-22
sources:
  - url: https://docs.umbraco.com/umbraco-cms/19.latest/run-in-production/runtime-modes
    quotes:
      - 'incorrect configuration can result in your application not starting (by throwing a BootFailedException)'
      - 'The application is built/published in Release mode'
      - 'Umbraco:CMS:WebRouting:UmbracoApplicationUrl is set to a valid URL'
      - 'Umbraco:CMS:Global:UseHttps is enabled'
      - 'Umbraco:CMS:ModelsBuilder:ModelsMode is set to Nothing'
      - 'Production mode requires you to compile your views at build/publish time'
      - 'If you don''t, Umbraco can''t find the templates and will return 404 (Page Not Found) errors.'
  - url: https://docs.umbraco.com/umbraco-cms/19.latest/develop-with-umbraco/testing-and-debugging/logging
    quotes:
      - 'The default location of this file is written to umbraco/Logs'
  - url: https://docs.umbraco.com/umbraco-cms/19.latest/model-your-content/content-types-and-structure/backoffice/logviewer
    quotes:
      - 'You can find the Log viewer in the Settings section of the Umbraco backoffice.'
  - url: https://docs.umbraco.com/umbraco-cms/19.latest/get-started/upgrading-and-migrating/version-specific
    quotes:
      - 'Umbraco 19 can only upgrade from Umbraco 16.4 or later'
      - 'Once the Umbraco 19 upgrade has started, Umbraco 18 can no longer open the database.'
      - 'Restoring the backup is the only way back.'
      - 'A non-canonical key stops the site from starting.'
      - 'Without the package, setting InMemoryAuto explicitly now stops the site at startup with a clear error.'
      - 'so the command timeout drops to the provider default of 30 seconds'
      - 'Umbraco 19 runs on .NET 11.'
  - url: https://github.com/umbraco/Umbraco-CMS/blob/release-19.0.0/src/Umbraco.Web.Common/ActionsResults/PublishedContentNotFoundResult.cs
    quotes:
      - 'reason = "No umbraco document matches the URL ''{0}''.";'
      - 'reason = "No template exists to render the document at URL ''{0}''.";'
  - url: https://github.com/umbraco/Umbraco-CMS/blob/release-19.0.0/src/Umbraco.Cms.StaticAssets/umbraco/UmbracoWebsite/NotFound.cshtml
    quotes:
      - '@if (HostingEnvironment.IsDebugMode)'
  - url: https://docs.umbraco.com/umbraco-cms/19.latest/develop-with-umbraco/application-code/backend-and-custom-logic/image-processing
    quotes:
      - 'Release builds fail with "No Six Labors license found". Debug builds only show a warning'
      - 'ImageSharp comes in only through Umbraco or another package: No license key is needed.'
      - 'Remove the direct reference if it only exists to pin a version.'
      - 'The ImageSharp 2 package does not support the HMACSecretKey setting.'
      - 'Under this license, some organizations need a commercial license from Six Labors.'
  - url: https://docs.umbraco.com/umbraco-cms/19.latest/develop-with-umbraco/configuration/imagingsettings
    quotes:
      - 'The response is 503 Service Unavailable with a Retry-After header, and a warning is logged.'
      - 'Image processing decodes the full-resolution source image into memory before resizing it.'
      - 'A request that waits for 30 seconds without getting one is turned away.'
      - 'The derived bounds apply only when less than 4 GB is available.'
      - 'A larger host, or a Content Delivery Network (CDN) in front of the site, is the remedy.'
  - url: https://docs.umbraco.com/umbraco-cms/19.latest/develop-with-umbraco/templating-and-rendering/templates
    quotes:
      - 'Templates are registered in the Umbraco database, so adding a .cshtml file to the Views folder does not create one on its own.'
      - 'create the Template using the file name as the alias'
order: 1
---

Read the log first. Umbraco writes it to `umbraco/Logs` in the project, which you can open even when the site is down.[^2] When the backoffice works, the same entries are in **Settings** under **Log Viewer**.[^3]

Three problems have their own pages: [events not firing](doc:umbraco/troubleshoot/events-not-firing), [slow loading](doc:umbraco/troubleshoot/slow-loading) and [layout shift](doc:umbraco/troubleshoot/layout-shift). For lost logins and failed invitations, see [Add and remove users](doc:umbraco/admin/add-users).

## The site does not start in Production mode

The log shows `BootFailedException`. With the runtime mode set to `Production`, Umbraco checks four things and stops if one is wrong:[^1]

| Must be true | Setting |
|---|---|
| Built in Release mode | `dotnet publish --configuration Release` |
| The site's address is set | `Umbraco:CMS:WebRouting:UmbracoApplicationUrl` |
| HTTPS is on | `Umbraco:CMS:Global:UseHttps` is `true` |
| Models are not generated on the server | `Umbraco:CMS:ModelsBuilder:ModelsMode` is `Nothing` |

## Every page returns 404 after a deployment

The templates were not compiled. Production mode does not compile them on the server, so they must be compiled in the build. Remove `<RazorCompileOnBuild>` and `<RazorCompileOnPublish>` from the project file and publish again. While they are there, Umbraco cannot find the templates and answers 404.[^1]

## One page returns 404

Either no published page has that address, or the page has no template. The 404 page looks the same for both. On a test site with `Umbraco:CMS:Hosting:Debug` on, it prints the reason:[^5][^6]

- `No umbraco document matches the URL`: check that the page is published and that the address is right.
- `No template exists to render the document`: choose a template for the page.

If the template file exists but is not offered, it was only copied into `Views`. Umbraco keeps its own list of templates in the database. Create one in the backoffice with the file's name as its alias, and it picks up the file as it is.[^9]

## The site does not start after an upgrade to 19

Restore a copy and work through these.[^4] Once the upgrade has begun, the old version cannot open the database, and **a backup is the only way back**.

- The old site was older than 16.4. Upgrade to 17 first.
- The server lacks .NET 11.
- `ModelsMode` is `InMemoryAuto`, but the `Umbraco.Cms.DevelopmentMode.Backoffice` package is not installed.
- The imaging `HMACSecretKey` was typed or pasted by hand and is not in strict Base64 form. Keys that Umbraco made are fine.

If the site starts but long database jobs now fail, set `Command Timeout` in the connection string. Version 19 no longer borrows the connection timeout and falls back to 30 seconds.[^4]

## The build fails with "No Six Labors license found"

Umbraco 19 uses ImageSharp 4 for images, which checks for a license when you build. A project that gets it only through Umbraco needs no key. One that names `SixLabors.ImageSharp` in its own project file does, and only Release builds fail, so it often appears first on the build server.[^7]

Remove that line if it was only there to fix a version. If your own code needs it, get a key, or switch to Umbraco's ImageSharp 2 package. That package cannot sign image addresses, so anyone can request any size from your server.[^7] Whether your organization has to pay is a matter for the Six Labors license, not Umbraco's.

## Images return 503

The server is short of memory for resizing. On hosts with less than 4 GB available, Umbraco limits how many images it processes at once. A request that waits 30 seconds is turned away with a 503 and a warning in the log. The remedy is a larger host or a CDN in front.[^8] Smaller uploads help too, because the full original is opened each time a new size is made.[^8]
