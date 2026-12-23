---
title: Google Tag Manager on SharePoint
summary: A container can load on modern SharePoint pages, but the security policy blocks inline Custom HTML scripts and every vendor script you have not approved.
status: proven
checked: 2026-12-22
sources:
  - url: https://learn.microsoft.com/en-us/sharepoint/dev/spfx/content-securty-policy-trusted-script-sources
    quotes:
      - "However, if CSP rules to not allow the location, the browser doesn't load the script and logs the error in the browser's Console."
      - "SharePoint Online Admin Center > Advanced > Script sources"
      - "Dynamically Created Inline Scripts:"
      - "inline script will be blocked by the Content Security Policy (CSP) in SharePoint Online"
      - "No, the nonce value is not available for use."
      - "the 'unsafe-eval' directive is part of the standard CSP header"
      - "SharePoint Online also logs them to Microsoft Purview"
      - "CSP is only enforced for scripts on non-classic pages"
  - url: https://raw.githubusercontent.com/pnp/sp-dev-fx-extensions/main/samples/js-application-gtm-injector/README.md
    quotes:
      - "must be manually registered as a **Trusted Script Source** in the SharePoint Admin Center before deployment"
      - "Preventing duplicate script injection across component re-renders"
      - "hooks into SharePoint's navigation events to track **Single Page Application (SPA) route changes**"
  - url: https://developers.google.com/tag-platform/security/guides/csp
    quotes:
      - "https://www.googletagmanager.com https://tagmanager.google.com"
      - "unless the 'unsafe-eval' directive is given in the script-src section of the CSP"
      - "The recommended method is to use a nonce"
      - "To use Google Analytics, the CSP must allow the following: Directive Content script-src-elem https://www.googletagmanager.com img-src"
  - url: https://learn.microsoft.com/en-us/sharepoint/sharepoint-admin-role
    quotes:
      - "don't have access to the SharePoint admin center"
  - url: https://github.com/SharePoint/sp-dev-docs/issues/3210
    quotes:
      - "document.location.pathname returns the previous page URL where the link was clicked"
      - "a better way to find out what is rendering is to use the current context."
---

The reason to use Tag Manager is usually to add tags without a developer. On SharePoint Online that advantage is mostly gone. The site's Content Security Policy decides which scripts may run. Sources are added in the SharePoint admin center,[^1] which site admins cannot open.[^4]

| In the container | On a modern page |
|---|---|
| The container itself | Works after `https://www.googletagmanager.com` is added to **Trusted script sources**[^2] |
| A tag that loads a vendor's script file | Works only after that vendor's address is added too.[^1] Google Analytics needs no second entry, because its script comes from the container's own domain.[^3] |
| **Custom HTML tag with inline code** | Blocked. It creates an inline script, and those cannot be allowed.[^1] |
| Custom JavaScript variables | Work. They need `'unsafe-eval'`,[^3] which is in SharePoint's standard policy.[^1] |
| Preview mode | Add `https://tagmanager.google.com` as well. Google lists it as a script source for preview.[^3] |

Google's usual answer to such a policy is a [nonce](doc:google-tag-manager/setup/content-security-policy).[^3] SharePoint does not give you its nonce, so that route is closed.[^1]

If you need one tool, load it directly with [an extension](doc:sharepoint/setup/add-scripts) and skip the container.

## Load the container

Google's standard snippet is inline, so it cannot be pasted or injected as text. Run the same steps as code in the `onInit` method of an application customizer:

```typescript
const w = window as unknown as { dataLayer: object[]; spLastPath?: string };
const SRC = 'https://www.googletagmanager.com/gtm.js?id=GTM-XXXXXXX';

if (!document.querySelector(`script[src="${SRC}"]`)) {
  w.dataLayer = w.dataLayer || [];
  w.dataLayer.push({ 'gtm.start': new Date().getTime(), event: 'gtm.js' });

  const script = document.createElement('script');
  script.async = true;
  script.src = SRC;
  document.head.appendChild(script);
}
```

The `<noscript>` part has no use here, because the extension needs JavaScript to run at all. We have not run this code in a live tenant. Microsoft's community samples include [a similar extension](https://github.com/pnp/sp-dev-fx-extensions/tree/main/samples/js-application-gtm-injector), with its own guard against loading twice.[^2]

## Page views

Modern pages often change without a reload,[^2] so the container's page view trigger fires once. Push your own event for the first page and for each one after it, in the same `onInit` method:

```typescript
const onPage = (): void => {
  const path = this.context.pageContext.site.serverRequestPath;
  if (path === w.spLastPath || path.indexOf('/_vti_bin/') !== -1) return;
  w.spLastPath = path;
  w.dataLayer.push({ event: 'sp_page_view', page_path: path });
};
onPage();
this.context.application.navigatedEvent.add(this, onPage);
```

In the container, trigger page view tags on the custom event `sp_page_view` and read `page_path` from the data layer. Do not use a variable that reads the browser's address, because developers found that it can still be the previous page when SharePoint's event fires.[^5]

Use only this trigger for page views. A History Change or Page View trigger on the same tag can count pages twice, and so can Google Analytics if its own page view settings stay on.

## Test on a modern page

Do not rely on the container's report alone. The browser enforces the policy, and it records a blocked script in its console and in the Purview audit log.[^1] Look there for every tag you add.

Classic pages are not covered by the policy.[^1] A container tested there can fail on modern pages.
