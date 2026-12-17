---
title: Add scripts and tags
summary: Modern SharePoint pages accept scripts only through a SharePoint Framework extension, and since 2026 only from domains an administrator has approved.
status: reviewed
checked: 2026-12-16
sources:
  - https://learn.microsoft.com/en-us/sharepoint/dev/spfx/content-securty-policy-trusted-script-sources
  - https://learn.microsoft.com/en-us/sharepoint/dev/spfx/extensions/get-started/build-a-hello-world-extension
  - https://learn.microsoft.com/en-us/sharepoint/dev/spfx/extensions/basics/tenant-wide-deployment-extensions
  - https://learn.microsoft.com/en-us/javascript/api/sp-application-base/applicationaccessor?view=sp-typescript-latest
  - https://learn.microsoft.com/en-us/sharepoint/allow-or-prevent-custom-script
  - https://learn.microsoft.com/en-us/sharepoint/dev/spfx/compatibility
  - https://learn.microsoft.com/en-us/sharepoint/dev/spfx/release-1.22.0
order: 1
---

You cannot edit the page template of a modern SharePoint page. You need two things:

1. A **SharePoint Framework (SPFx) application customizer**: a small package that runs on every page.
2. An entry for the script's domain in **Trusted script sources**.

This takes a developer and a SharePoint administrator. A site owner cannot do it alone.

## 1. Approve the domain

SharePoint Online has blocked scripts from unapproved domains since 1 March 2026. Organizations could postpone this to 1 June 2026.

1. Go to **[[fact:sharepoint#trusted_script_sources_path]]**.
2. Select **Add source** and enter the domain, such as `https://example.com`.

The list holds up to 300 entries. Expressions that are too broad, such as `*`, are refused.

**Inline scripts are always blocked**, and no setting allows them. That includes a `<script>` block created by your own code, `onclick` attributes and `javascript:` links. Code inside your package is not inline and works normally, so move any inline snippet into it.

## 2. Build the extension

Create the project with `yo @microsoft/sharepoint` and choose **Extension → Application Customizer**. New projects (SPFx 1.22 and later) build with Heft; older ones use gulp.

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

The check for an existing tag matters. If the extension is active for the whole tenant and for one site, it runs twice there.

## 3. Deploy it

Upload the `.sppkg` file to the tenant app catalog. To run it everywhere, use tenant-wide deployment: the package adds a row to the **Tenant Wide Extensions** list in the app catalog site. In that list you can also pass settings in **Component Properties**, or limit the extension to one site template. The first entry in a tenant can take up to 20 minutes to work.

## Page changes

Modern pages often change without a reload, so the script loads once. To tell a tool about each new page, listen for the navigation event:

```typescript
this.context.application.navigatedEvent.add(this, () => {
  // Tell the tool about the new page here.
});
```

It can fire before the page title changes. Take the address from `window.location` and do not rely on `document.title`.

## Classic pages and SharePoint Server

| Version | What works |
|---|---|
| SharePoint Online, classic page | Script Editor web part, if custom script is allowed for the site. The setting goes back to blocked within 24 hours. |
| Subscription Edition, Server 2019 | SPFx extensions on modern pages (up to SPFx 1.5 and 1.4.1). Master page edits on classic pages. |
| Server 2016 | No extensions. Use the master page. |

The new script policy does not apply to classic pages. The community "modern script editor" web part no longer runs scripts in SharePoint Online, because what it adds is inline.

## Personal data

Most SharePoint sites are intranets. Page addresses and titles can contain names and project details, and SPFx can read each user's email address. Decide what may leave the company before adding an outside tool.

## Check that it works

Open a modern page with the browser console open. A blocked script shows a message that names `Content Security Policy`. Administrators can find the same violations in the Microsoft Purview audit log by searching for **Violated Content Security Policy**.
