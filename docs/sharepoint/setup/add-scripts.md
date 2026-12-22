---
title: Add scripts and tags
summary: Modern SharePoint pages accept scripts only through a SharePoint Framework package, and since 2026 an outside script also needs an administrator to approve its address.
status: proven
checked: 2026-12-22
sources:
  - url: https://learn.microsoft.com/en-us/sharepoint/dev/spfx/content-securty-policy-trusted-script-sources
    quotes:
      - "The temporary deferral period ended on June 1, 2026."
      - "SharePoint Online Admin Center > Advanced > Script sources"
      - "Add a new entry by selecting Add source"
      - "The maximum number of entries in the Trusted Script Sources is 300."
      - "CSP expressions that are too permissive such as *, *.domain, 'unsafe-inline', 'wasm-unsafe-eval' and 'strict-dynamic' are not allowed."
      - "Note that https://cdn.jsdelivr.net/* is not working."
      - "If you want to allow all scripts in a specific domain + folder"
      - "Note the trailing slash!"
      - "This includes scripts from custom SPFx solutions that include scripts in the *.sppkg deployment packages."
      - "Dynamically Created Inline Scripts:"
      - "the recommended approach is to move the inline script into a script file, as inline script will be blocked"
      - "No, the nonce value is not available for use."
      - "CSP is only enforced for scripts on non-classic pages"
      - "Added script will not execute, added HTML will still work."
      - "search for the Activity - friendly names value Violated Content Security Policy"
      - "it will display a message in the browser's console and log it to Microsoft Purview"
      - "CSP violations are only being logged at this time."
  - url: https://mc.merill.net/message/MC1193419
    quotes:
      - "This will be implemented starting March 1, 2026 and should complete by March 20, 2026."
      - "an option to postpone CSP enforcement by 90 days"
  - url: https://learn.microsoft.com/en-us/sharepoint/dev/spfx/extensions/get-started/build-a-hello-world-extension
    quotes:
      - "yo @microsoft/sharepoint"
      - "Which type of client-side extension to create?: Application Customizer"
      - "The logic for your Application Customizer is contained in the onInit() method"
  - url: https://learn.microsoft.com/en-us/sharepoint/dev/spfx/release-1.22.0
    quotes:
      - "Starting with SPFx v1.22.0, new projects use Heft as the build task orchestrator instead of the gulp-based toolchain"
  - url: https://learn.microsoft.com/en-us/sharepoint/dev/spfx/compatibility
    quotes:
      - "Use SPFx 1.24+ for new projects."
      - "For a new SPFx 1.24 development environment, use Node.js 26 LTS."
      - "SPFx client-side web parts in classic and modern pages, and extensions in modern pages."
      - "SPFx client-side web parts hosted in classic SharePoint pages."
      - "SharePoint Server 2019 v1.0 - v1.4.1"
      - "SharePoint Server Subscription Edition v1.0 - v1.5"
  - url: https://github.com/SharePoint/sp-dev-docs/issues/10642
    quotes:
      - "the OnInit method seems to be firing multiple times"
  - url: https://learn.microsoft.com/en-us/sharepoint/use-app-catalog
    quotes:
      - "Go to More features in the SharePoint admin center, and sign in with an account that has admin permissions for your organization."
      - "Under Apps, select Open."
      - "On the Manage apps page, select Upload"
      - "select Enable this app and add it to all sites"
  - url: https://learn.microsoft.com/en-us/sharepoint/dev/spfx/extensions/basics/tenant-wide-deployment-extensions
    quotes:
      - "the skipFeatureDeployment attribute in the package-solution.json will need to be set as true"
      - "ClientSideComponentInstance element instructs SharePoint to add automatically an entry to the Tenant Wide Deployment list"
      - "This list can be accessed from the site contents page of the app catalog site."
      - "Can be used to target extension only to specific web template."
      - "It may take up to 20 minutes before the functionality will be enabled after first entry added"
      - "it doesn't support tenant-wide deployment (added in SharePoint Framework v1.6"
      - "app-only automation that adds or updates entries in the Tenant Wide Extensions list will require the SharePointTenantSettings.ReadWrite.All application permission"
      - "The planned cutoff date for Sites.ReadWrite.All is January 31, 2027."
  - url: https://learn.microsoft.com/en-us/sharepoint/dev/spfx/tenant-scoped-deployment
    quotes:
      - "When updating existing solution packages, selecting the check box during deployment may create duplicate entries in the Tenant Wide Extension list."
      - "By default, the Enable this app and add it to all sites check box is selected"
      - "app-only automation that adds or updates packages in the tenant App Catalog will require the SharePointTenantSettings.ReadWrite.All application permission"
  - url: https://learn.microsoft.com/en-us/javascript/api/sp-application-base/applicationaccessor?view=sp-typescript-latest
    quotes:
      - "This event fires after the top-level PageContext has navigated to a new page."
  - url: https://github.com/SharePoint/sp-dev-docs/issues/3210
    quotes:
      - "document.location.pathname returns the previous page URL where the link was clicked"
      - "a better way to find out what is rendering is to use the current context. That will be updated."
      - "it looks like the event duplication occurs while debugging but not once the SPFx extension is deployed"
      - "this.context.pageContext.site.serverRequestPath looks to be reliable here"
      - "Moving between 3 libraries will allow the /_vti_bin/client.svc/ to be seen multiple times"
      - "but still occasionally seeing some data come through where the hit is showing data for the previous page"
  - url: https://learn.microsoft.com/en-us/answers/questions/294844/document-title-value-for-modern-sharepoint-pages
    quotes:
      - "In some cases the document.title isn't updated correctly when I need it, it still the old value."
  - url: https://learn.microsoft.com/en-us/sharepoint/allow-or-prevent-custom-script
    quotes:
      - "users can operate with some classic features, like using the script editor web part"
      - "By default, any changes to custom script settings for a specific site last for a maximum of 24 hours."
      - "Under Settings > Custom scripts, specify whether to allow or block custom scripts."
  - url: https://learn.microsoft.com/en-us/sharepoint/dev/general-development/how-to-apply-a-master-page-to-a-site-in-sharepoint
    quotes:
      - "You cannot use this option with modern experiences in SharePoint Online"
      - "a master page defines the shared framing elements such as the chrome for all pages in your site"
  - url: https://learn.microsoft.com/en-us/javascript/api/sp-page-context/spuser?view=sp-typescript-latest
    quotes:
      - "The email address for the current user."
      - "The display name for the current user."
  - url: https://learn.microsoft.com/en-us/sharepoint/sharepoint-admin-role
    quotes:
      - "Site admins have permission to manage sites, but they don't need to have an admin role in Microsoft 365, and don't have access to the SharePoint admin center."
order: 1
recheck: 2027-01-31
---

You cannot edit the page template of a modern SharePoint page.[^14] To load a script on every page you need two things:

1. A **SharePoint Framework (SPFx) application customizer**: a small package that runs on every page.
2. An entry for the script's address in **Trusted script sources**.

This takes a developer and a SharePoint administrator. A site owner cannot do it alone, because both the script list and the app catalog are reached from the SharePoint admin center, which site admins cannot open.[^16]

## 1. Approve the source

SharePoint Online began to block scripts from unapproved sources on 1 March 2026.[^2] The option to postpone ended on 1 June 2026. One passage of Microsoft's own page still says that violations are only logged. It is out of date.[^1]

1. Go to **[[fact:sharepoint#trusted_script_sources_path]]**.
2. Select **Add source** and enter the address.

You can approve one file, a folder (end it with `/`) or a domain such as `https://example.com`. An address that ends in `/*` does not work. The list holds up to 300 entries, and expressions as broad as `*` are refused.[^1]

**Inline scripts are always blocked**, and no setting allows them. That includes a `<script>` block created by your own code, `onclick` attributes and `javascript:` links. Code inside your package is trusted by default, so move any inline snippet into it.[^1]

## 2. Build the extension

Create the project with `yo @microsoft/sharepoint` and choose **Extension**, then **Application Customizer**.[^3] New projects from SPFx 1.22 on build with Heft, older ones with gulp.[^4] Microsoft recommends SPFx 1.24 or later with Node.js 26 for new projects.[^5]

```typescript
import { BaseApplicationCustomizer } from '@microsoft/sp-application-base';

const SRC = 'https://example.com/tag.js';

export default class ExampleTagApplicationCustomizer
  extends BaseApplicationCustomizer<{}> {

  public onInit(): Promise<void> {
    if (!document.querySelector(`script[src="${SRC}"]`)) {
      const script = document.createElement('script');
      script.async = true;
      script.src = SRC;
      document.head.appendChild(script);
    }
    return Promise.resolve();
  }
}
```

We have not run the samples on this page in a live tenant.

Keep the check for an existing tag. In 2026 a developer reported `onInit` running more than once on a page.[^6] The check also covers an extension that was registered twice by mistake.

## 3. Deploy it

1. In the SharePoint admin center, go to **More features → Apps → Open** and upload the `.sppkg` file.
2. To run it everywhere, select **Enable this app and add it to all sites**.[^7]

For a tenant-wide extension, `skipFeatureDeployment` must be `true` in `package-solution.json`. The package then adds a row to the **Tenant Wide Extensions** list, found in the site contents of the app catalog site. That list also lets you pass settings in **Component Properties** or limit the extension to one site template. The first entry in a tenant can take up to 20 minutes to work.[^8]

When you upload a new version, clear the "add it to all sites" box, which is selected by default. Leaving it on can create a second row in the list.[^9]

If a script or pipeline does the upload, check its permission. Microsoft plans to stop accepting `Sites.ReadWrite.All` alone after 31 January 2027. App-only automation will then need `SharePointTenantSettings.ReadWrite.All` to upload packages[^9] or change that list.[^8]

## Page changes

Modern pages often change without a reload, so the script loads once. Listen for the navigation event to tell a tool about each new page:[^10]

```typescript
let last = '';
const onPage = (): void => {
  const path = this.context.pageContext.site.serverRequestPath;
  if (path === last || path.indexOf('/_vti_bin/') !== -1) return;
  last = path;
  // Tell the tool about `path` here.
};
onPage();
this.context.application.navigatedEvent.add(this, onPage);
```

Do not read the address from `window.location` in this handler. In a 2019 thread, developers found that it can still hold the previous page, and a Microsoft engineer advised using the page context instead. The same thread reports events that fire twice, at least while debugging, service addresses under `/_vti_bin/` showing up as pages, and an occasional late value even with the page context.[^11] `document.title` can also be [one page behind](doc:sharepoint/troubleshoot/common-problems#every-title-belongs-to-the-page-before).[^12]

## Classic pages and SharePoint Server

| Version | What works |
|---|---|
| SharePoint Online, classic page | Script Editor web part, while custom script is allowed for the site. The setting goes back to blocked within 24 hours.[^13] |
| Subscription Edition, Server 2019 | Extensions on modern pages, up to SPFx 1.5 and 1.4.1.[^5] Master page edits on classic pages.[^14] |
| Server 2016 | No extensions, only web parts on classic pages.[^5] Use the master page.[^14] |

An administrator allows custom script under **Sites → Active sites →** the site **→ Settings → Custom scripts**.[^13] Tenant-wide deployment arrived in SPFx 1.6, which neither server version supports, so activate the extension site by site.[^8][^5]

The script policy does not apply to classic pages. On modern pages the community "modern script editor" web part no longer runs scripts, because what it adds is inline.[^1]

## Personal data

Most SharePoint sites are intranets. Page addresses and titles can contain names and project details, and SPFx can read each user's name and email address.[^15] Decide what may leave the company before adding an outside tool.

## Check that it works

Open a modern page with the browser console open. A blocked script leaves a message that names `Content Security Policy`. Administrators can find the same violations in the Microsoft Purview audit log by searching for the activity **Violated Content Security Policy**.[^1]
