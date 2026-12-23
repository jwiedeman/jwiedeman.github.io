---
title: Common problems
summary: "Start with System → Warnings and System → Log. The usual causes are a plugin for the wrong version, a missing restart, or a setting saved for another store."
status: proven
checked: 2026-12-22
sources:
  - url: https://github.com/nopSolutions/nopCommerce-Docs/blob/master/en/running-your-store/system-administration/warnings.md
    quotes:
      - 'To view store warnings, go to **System → Warnings**.'
  - url: https://github.com/nopSolutions/nopCommerce-Docs/blob/master/en/running-your-store/system-administration/log.md
    quotes:
      - 'To view the log, go to **System → Log**.'
  - url: https://github.com/nopSolutions/nopCommerce/blob/release-5.00.2/src/Presentation/Nop.Web/App_Data/Localization/defaultResources.nopres.xml
    quotes:
      - '{0}: The plugin isn''t compatible with the current version. Hence this plugin can''t be loaded.'
      - '{0}: The main assembly isn''t found. Hence this plugin can''t be loaded.'
      - 'Specified store URL ({0}) doesn''t match this store URL ({1})'
      - 'it could take up to two minutes for changes to existing files to be applied (when enabled)'
      - 'Do not enable if you''re running nopCommerce in IIS virtual directory.'
  - url: https://github.com/nopSolutions/nopCommerce-Docs/blob/master/en/getting-started/advanced-configuration/plugins-in-nopcommerce.md
    quotes:
      - 'Click the **Restart application to apply changes** button in the top panel to finish the installation process.'
  - url: https://github.com/nopSolutions/nopCommerce-Docs/blob/master/en/installation-and-upgrading/installing-nopcommerce/web-farms.md
    quotes:
      - 'require manual restarting of all application pools related to the web farm'
  - url: https://github.com/nopSolutions/nopCommerce-Docs/blob/master/en/getting-started/advanced-configuration/multi-store.md
    quotes:
      - 'Filling this field is only required when you have a multi-store solution to determine the current store.'
      - 'Only select this option after you have installed the SSL certificate on your server. Otherwise, you won''t be able to access your site and will have to manually edit the appropriate record in your database ([Store] table).'
      - 'you can override any setting value per store'
  - url: https://github.com/nopSolutions/nopCommerce-Docs/blob/master/en/installation-and-upgrading/upgrading-nopcommerce.md
    quotes:
      - 'please ensure that your connection string contains one of the following parameters: `Encrypt=false` or `TrustServerCertificate=True`'
      - 'changed the default value of the `Encrypt` option from `false` to'
  - url: https://github.com/nopSolutions/nopCommerce-Docs/blob/master/en/getting-started/design-your-store/media-settings.md
    quotes:
      - 'Once changed you have to manually delete all already generated thumbs.'
  - url: https://github.com/nopSolutions/nopCommerce-Docs/blob/master/en/running-your-store/system-administration/maintenance.md
    quotes:
      - 'Delete image thumbs'
  - url: https://github.com/nopSolutions/nopCommerce/blob/release-5.00.2/src/Libraries/Nop.Services/Installation/InstallRequiredData.cs
    quotes:
      - 'Type = "Nop.Services.Logging.ClearLogTask, Nop.Services", Enabled = false,'
      - 'Log404Errors = true'
  - url: https://github.com/nopSolutions/nopCommerce-Docs/blob/master/en/running-your-store/system-administration/schedule-tasks.md
    quotes:
      - 'in the **System** menu, select **Schedule tasks**'
order: 1
---

Open **System → Warnings**[^1] and **System → Log**[^2] before anything else. The first lists faults in the setup, the second the errors as they happened.

| What you see | Likely cause | Section |
|---|---|---|
| A plugin is missing | Wrong version or incomplete upload | [Plugins](#plugins) |
| A setting has no effect | Saved for another store | [Several stores](#several-stores) |
| The site cannot be reached after a settings change | SSL switched on without a certificate | [SSL](#ssl) |
| No database connection after an upgrade | SQL Server connection string | [Upgrades](#upgrades) |
| Old styles, scripts or images | Bundles or stored thumbnails | [Old files](#old-files) |
| Slow admin area, large database | Log table | [Log size](#log-size) |

## Plugins

A plugin that is on the server but not in the list has a line on the Warnings page. "The plugin isn't compatible with the current version" means it was built for another release. "The main assembly isn't found" means its DLL is missing.[^3] Get the right release from the author. Developers find more under [plugin development errors](doc:nopcommerce/troubleshoot/plugin-development).

Installing and uninstalling only take effect after you click **Restart application to apply changes**.[^4] On a web farm, you have to restart the other servers' application pools yourself.[^5]

## Several stores

Any setting can have its own value per store.[^6] Before you change one, look at the store selector at the top of the page. A value saved for "All stores" does not reach a store that has an override.

If the wrong store appears on a domain, check **HOST values** in the store's settings. nopCommerce uses that field to tell which store a visitor wants.[^6] Include both `www.example.com` and `example.com`. A store URL that does not match the address in use also appears on the Warnings page.[^3]

## SSL

Select **SSL enabled** for a store only after the certificate works. Otherwise you cannot reach the site, the admin area included, and have to correct the record in the `Store` table of the database by hand.[^6]

## Upgrades

After moving from an old release to 4.50 or later on SQL Server, the connection can fail because it is now encrypted by default. nopCommerce's upgrade guide gives two additions to the connection string: `Encrypt=false` or `TrustServerCertificate=True`.[^7] The first turns encryption off, the second accepts any certificate. That is acceptable for a database on the same machine; across a network, install a proper certificate.

## Old files

- **CSS and JavaScript**: with bundling on, a changed file can take up to two minutes to appear.[^3] Wait before you look for another cause. In an IIS virtual directory, turn CSS bundling off.[^3]
- **Images**: after a change to the image quality setting, existing thumbnails stay as they were until you delete them.[^8] Use **Delete image thumbs** under **System → Maintenance**.[^9] The first visits afterwards are slow, because the images are made again.

## Log size

The scheduled task **Clear log** exists but is off by default, while pages not found are logged by default.[^10] On a site that bots visit, the table keeps growing. Turn the task on under **System → Schedule tasks**,[^11] after you have dealt with the errors in it.
