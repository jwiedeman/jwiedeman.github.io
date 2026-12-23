---
title: Plugin development errors
summary: Most failures come from the version list in plugin.json, a DLL in the wrong folder, or a method that was renamed between nopCommerce versions.
status: proven
checked: 2026-12-22
sources:
  - url: https://github.com/nopSolutions/nopCommerce/blob/release-5.00.2/src/Presentation/Nop.Web/App_Data/Localization/defaultResources.nopres.xml
    quotes:
      - '{0}: The plugin isn''t compatible with the current version. Hence this plugin can''t be loaded.'
      - '{0}: The main assembly isn''t found. Hence this plugin can''t be loaded.'
      - 'The ''{0}'' assembly has collision, application loaded the ''{1}'' assembly, but {2}'
  - url: https://github.com/nopSolutions/nopCommerce-Docs/blob/master/en/developer/plugins/plugin.json.md
    quotes:
      - 'otherwise, it will not be loaded in the plugin list'
      - 'We cannot register more than one plugin with the same `SystemName`.'
  - url: https://github.com/nopSolutions/nopCommerce-Docs/blob/master/en/developer/plugins/how-to-write-plugin-5.00.md
    quotes:
      - 'if your DLLs do not exist in the correct folder in `Nop.Web`'
      - 'You need to set this parameter to true if your plugin has a nuget package'
      - '`\App_Data\plugins.json`'
  - url: https://github.com/nopSolutions/nopCommerce/blob/release-4.30/src/Libraries/Nop.Services/Localization/ILocalizationService.cs
    quotes:
      - 'void AddPluginLocaleResource(IDictionary<string, string> resources, int? languageId = null);'
  - url: https://github.com/nopSolutions/nopCommerce/blob/release-4.40.4/src/Libraries/Nop.Services/Localization/ILocalizationService.cs
    quotes:
      - 'Task AddLocaleResourceAsync(IDictionary<string, string> resources, int? languageId = null);'
  - url: https://github.com/nopSolutions/nopCommerce/blob/release-4.50.0/src/Libraries/Nop.Services/Localization/ILocalizationService.cs
    quotes:
      - 'Task AddOrUpdateLocaleResourceAsync(IDictionary<string, string> resources, int? languageId = null);'
  - url: https://github.com/nopSolutions/nopCommerce/blob/release-5.00.2/src/Libraries/Nop.Services/Localization/ILocalizationService.cs
    quotes:
      - 'Task AddOrUpdateLocaleResourceAsync(IDictionary<string, string> resources, int? languageId = null);'
  - url: https://github.com/nopSolutions/nopCommerce/blob/release-4.90.0/src/Libraries/Nop.Services/Localization/ILocalizationService.cs
    quotes:
      - 'void AddOrUpdateLocaleResource(IDictionary<string, string> resources, int? languageId = null);'
  - url: https://github.com/nopSolutions/nopCommerce/blob/release-5.00.2/src/Presentation/Nop.Web.Framework/Extensions/MigrationExtensions.cs
    quotes:
      - 'public static void AddOrUpdateLocaleResource(this IMigration _, Dictionary<string, string> resources)'
  - url: https://github.com/nopSolutions/nopCommerce/blob/release-4.50.0/src/Libraries/Nop.Services/Cms/IWidgetPlugin.cs
    quotes:
      - 'string GetWidgetViewComponentName(string widgetZone);'
  - url: https://github.com/nopSolutions/nopCommerce/blob/release-4.60.0/src/Libraries/Nop.Services/Cms/IWidgetPlugin.cs
    quotes:
      - 'Type GetWidgetViewComponent(string widgetZone);'
  - url: https://github.com/nopSolutions/nopCommerce-Docs/blob/master/en/developer/tutorials/permissions.md
    quotes:
      - 'in nopCommerce 4.80 and above'
      - 'inherited from the `IPermissionConfigManager` interface'
      - 'inherited from the `IPermissionProvider` interface'
  - url: https://github.com/nopSolutions/nopCommerce/blob/release-5.00.2/src/Presentation/Nop.Web.Framework/Menu/IAdminMenuPlugin.cs
    quotes:
      - 'This interface is deprecated and will be removed in a future release.'
      - 'Task ManageSiteMapAsync(AdminMenuItem rootNode);'
  - url: https://github.com/nopSolutions/nopCommerce-Docs/blob/master/en/developer/plugins/menu-item.md
    quotes:
      - 'To add menu items you should use **AdminMenuCreatedEvent** event.'
      - '(for version 4.80 and above)'
  - url: https://github.com/nopSolutions/nopCommerce/blob/release-5.00.2/src/Libraries/Nop.Services/Cms/IWidgetPlugin.cs
    quotes:
      - 'Type GetWidgetViewComponent(string widgetZone);'
  - url: https://github.com/nopSolutions/nopCommerce/blob/release-5.00.2/src/Libraries/Nop.Services/Plugins/PluginService.cs
    quotes:
      - 'InsertPluginData(descriptor.pluginDescriptor.PluginType, MigrationProcessType.Installation);'
      - 'await pluginInstance.InstallAsync();'
      - '_pluginsInfo.PluginNamesToInstall.Remove(pluginToInstall);'
  - url: https://github.com/nopSolutions/nopCommerce-Docs/blob/master/en/developer/tutorials/migrations.md
    quotes:
      - 'In order to run new migrations you have to increase the version in your plugin.json file.'
  - url: https://github.com/nopSolutions/nopCommerce-Docs/blob/master/en/developer/tutorials/inversion-of-control.md
    quotes:
      - 'Note that each class implementing the **INopStartup** interface has an **Order** property.'
      - 'The higher the number the later your objects will be registered.'
  - url: https://github.com/nopSolutions/nopCommerce/blob/release-5.00.2/src/Presentation/Nop.Web.Framework/Infrastructure/NopStartup.cs
    quotes:
      - 'public int Order => 2000;'
order: 5
---

Read **System → Warnings** and **System → Log** first. Then find your symptom here. The code references are for 5.00.2 unless a version is named.

## The plugin is not in the list

| Warning or symptom | Cause |
|---|---|
| "The plugin isn't compatible with the current version"[^1] | `SupportedVersions` in `plugin.json` does not include the running version, such as `"5.00"`[^2] |
| "The main assembly isn't found"[^1] | `FileName` in `plugin.json` differs from the DLL you built |
| Nothing at all | The build output did not land in the plugin's folder under `Nop.Web`.[^3] Check the output path, and that `plugin.json` is copied |
| Error about the system name | Two plugins use the same `SystemName`, often an old copy of the folder[^2] |

Do not only edit `SupportedVersions` to silence the first one. Rebuild against the new version, or the plugin fails later when it calls something that is gone.

## A method does not exist

The names of the text resource methods changed several times. Code copied from an older plugin then fails with "does not contain a definition for".

| Version | Add several texts from a dictionary |
|---|---|
| 4.30 | `AddPluginLocaleResource`[^4] |
| 4.40 | `AddLocaleResourceAsync`[^5] |
| 4.50 and later | `AddOrUpdateLocaleResourceAsync`[^6] |

`AddOrUpdateLocaleResourceAsync` is still there in 5.00.[^7] Some posts say it was removed; that is wrong. If the compiler cannot find it, check the version of nopCommerce you reference, and whether you pass a dictionary to a 4.40 build. What is gone in 5.00 is the version without `Async` that 4.90 still had on the service.[^8] In a migration, call the extension method `this.AddOrUpdateLocaleResource(...)` instead.[^9]

Other changes that stop a build:

| Old | New |
|---|---|
| `GetWidgetViewComponentName`, returns a name (4.50)[^10] | `GetWidgetViewComponent`, returns a `Type` (from 4.60)[^11] |
| `IPermissionProvider` (up to 4.70) | `IPermissionConfigManager` (from 4.80)[^12] |

For admin menu items, `IAdminMenuPlugin` still exists in 5.00 but is marked obsolete, and its method now gets an `AdminMenuItem`.[^13] The documentation says to handle `AdminMenuCreatedEvent` from 4.80 on.[^14]

For a widget on 5.00, this is the shape the interface asks for:[^15]

```csharp
public Type GetWidgetViewComponent(string widgetZone)
{
    return typeof(MyWidgetViewComponent);
}
```

## "Could not load file or assembly"

If your plugin uses a NuGet package, set `CopyLocalLockFileAssemblies` to `true` in the project file,[^3] or the package's DLL never reaches the plugin folder.

If another plugin brings a different version of the same DLL, only one is loaded. The Warnings page then says that the assembly "has collision".[^1] Move both plugins to the same version of the package.

## Installation fails

Database migrations run before your `InstallAsync` method, and the plugin leaves the waiting list only when all of it succeeds.[^16] Two effects follow:

- The same error comes back at every restart until you fix it or discard the change on the plugin page.
- Tables from the migration can remain after a failed attempt. If the next attempt says that a table exists, remove what the first one left, on a development database.

The list of installed plugins is in `App_Data/plugins.json`.[^3] Editing it by hand is a last resort when the site does not start.

## A migration does not run after an update

Raise `Version` in `plugin.json`. New migrations run only when that number has gone up.[^17]

## Your service is not used

Register services in a class that implements `INopStartup`. To replace one of nopCommerce's own, yours must be registered later, which means a higher `Order`.[^18] The documentation says that anything above 0 will do, but the main services are registered at 2000,[^19] so use a higher number, such as 3000.
