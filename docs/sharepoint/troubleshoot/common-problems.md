---
title: Common problems
summary: Why a script, extension or page view goes missing on SharePoint, matched to the cause and the fix.
status: proven
checked: 2026-12-22
sources:
  - url: https://learn.microsoft.com/en-us/sharepoint/dev/spfx/content-securty-policy-trusted-script-sources
    quotes:
      - "BlockedUrl: This indicates the URL of the script that violated the CSP configuration or contains “inline” when the violation came from loading an inline script."
      - "DocumentUrl: This indicates the page in the SharePoint Online site where the CSP violation occurred."
      - "if you want to \"force\" the reload refresh the page using SHIFT-F5 or CTRL-F5"
      - "When you've configured the cdnBasePath without a trailing slash, then the added entry in Trusted script sources needs to be updated by adding the trailing slash."
      - "Also note that https://cdn.jsdelivr.net/npm/* is not working."
      - "If a browser extension rewrites the page HTML by adding CSP incompliant script then that will get blocked"
      - "CSP is only enforced for scripts on non-classic pages"
      - "The maximum number of entries in the Trusted Script Sources is 300."
      - "uploading new solutions to your app catalog can be impacted"
  - url: https://learn.microsoft.com/en-us/sharepoint/allow-or-prevent-custom-script
    quotes:
      - "After that time, the setting resets to Blocked for that specific site."
      - "When custom scripts are blocked, the following web parts and features are unavailable to SharePoint site administrators and owners"
      - "Every instance of a web part that was added to a page when custom scripts were previously allowed no longer surfaces in those pages."
      - "SharePoint Framework web parts that have the requiresCustomScript value set to true"
  - url: https://learn.microsoft.com/en-us/sharepoint/dev/spfx/extensions/basics/tenant-wide-deployment-extensions
    quotes:
      - "It may take up to 20 minutes before the functionality will be enabled after first entry added"
      - "Is the entry enabled or disabled."
      - "Can be used to target extension only to specific web template."
      - "If you select another target environment, while the the ClientSideInstance.xml file is added to the project, it isn't included in the package-solution.json file."
  - url: https://learn.microsoft.com/en-us/sharepoint/dev/spfx/tenant-scoped-deployment
    quotes:
      - "selecting the check box during deployment may create duplicate entries in the Tenant Wide Extension list"
  - url: https://github.com/SharePoint/sp-dev-docs/issues/10642
    quotes:
      - "the OnInit method seems to be firing multiple times"
  - url: https://learn.microsoft.com/en-us/answers/questions/294844/document-title-value-for-modern-sharepoint-pages
    quotes:
      - "my external system (very) often receives the title of previous page"
      - "my issue is due to the partial page loading mechanism of Modern SharePoint pages"
      - "If you wait few moment, it will be updated with the new version."
  - url: https://eliostruyf.com/things-to-check-in-your-spfx-application-customizer-after-page-transitions
    quotes:
      - "Adding a setTimeout event to ensure that the navigation event is processed. Having a timeout lower than one second for this one is already enough."
  - url: https://learn.microsoft.com/en-us/sharepoint/use-app-catalog
    quotes:
      - "Starting April 2, 2026, SharePoint add-ins will be retired for SharePoint in Microsoft 365 and users will no longer be able to use SharePoint add-ins."
  - url: https://learn.microsoft.com/en-us/sharepoint/dev/spfx/compatibility
    quotes:
      - "Using incompatible React versions can cause silent runtime failures without clear error messages during the build process."
order: 1
---

Start with the browser console on the page that fails. If it shows a `Content Security Policy` message, the script was blocked. If it shows nothing, the extension probably never ran.

## The script is blocked

The script's address is not on the approved list, or the script is inline. The Purview audit entry tells you which: **BlockedUrl** holds the address, or the word "inline", and **DocumentUrl** the page.[^1] Approve the address, or move inline code into the package. Both are covered in [Add scripts and tags](doc:sharepoint/setup/add-scripts).

If the address is already on the list:[^1]

- Remove a trailing `/*`. It does not match anything. A folder ends in `/`.
- Check an entry that was added automatically from a package. If the package's `cdnBasePath` had no trailing slash, add it to the entry by hand.
- On list and library pages, reload with Ctrl+F5. They are cached heavily and can keep the old policy.

An inline violation on a page with no custom code may come from a browser extension on that one computer.[^1] Try another browser profile before you look further.

## It works on one page and not on another

The policy covers modern pages only.[^1] A tag that works on a classic page proves nothing about a modern one. Test on both kinds if the site has both.

## The extension never runs

Open the **Tenant Wide Extensions** list in the app catalog site and check:[^3]

1. The row exists. If the project was created for a target other than SharePoint Online, the file that adds the row is left out of the package.
2. **Disabled** is not set, and **Web Template** does not exclude the site.
3. Up to 20 minutes have passed, if this is the first entry in the tenant.

## Everything is counted twice

Look for two rows for the same extension in that list. Selecting "add it to all sites" again when you update a package can create a second one.[^4] Delete it.

With a single row, the cause may be `onInit` running more than once, as a developer reported in 2026.[^5] Check for an existing script tag before adding one, and [compare each page with the last](doc:sharepoint/setup/add-scripts#page-changes) before sending a view.

## Only the first page is counted

Modern pages often load only in part, without a full reload.[^6] Send a view from [the navigation event](doc:sharepoint/setup/add-scripts#page-changes).

## Every title belongs to the page before

SharePoint loads only part of the page when someone follows a link, and `document.title` can change after your code has run. A short wait fixes it.[^6] A SharePoint developer wrote in 2019 that a delay of less than a second is enough.[^7] Microsoft documents no exact figure, so prefer the address to the title as the key in reports.

## It worked yesterday

| Symptom | Cause |
|---|---|
| The Script Editor web part disappears from a classic site's options | Custom script was allowed by hand. The setting goes back to blocked within 24 hours.[^2] |
| An SPFx web part vanished from its pages | It is marked `requiresCustomScript`, and custom script is now blocked.[^2] |
| An older add-in stopped | Microsoft set 2 April 2026 as the end of SharePoint add-ins in Microsoft 365.[^8] Replace it with an SPFx solution. |
| New packages cause trouble in the app catalog | The list of script sources may be full at 300 entries.[^1] Combine entries. |
| A web part fails after a rebuild with no clear error | The React version does not match the SPFx version. Install the exact one from Microsoft's table.[^9] |

For speed and movement on the page, see [Slow loading](doc:sharepoint/troubleshoot/slow-loading) and [Layout shift](doc:sharepoint/troubleshoot/layout-shift).
