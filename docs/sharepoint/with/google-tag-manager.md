---
title: Google Tag Manager on SharePoint
summary: A container can load on modern SharePoint pages, but the security policy blocks Custom HTML tags and every vendor script you have not approved.
status: reviewed
checked: 2026-12-16
sources:
  - https://learn.microsoft.com/en-us/sharepoint/dev/spfx/content-securty-policy-trusted-script-sources
  - https://learn.microsoft.com/en-us/javascript/api/sp-application-base/applicationaccessor?view=sp-typescript-latest
---

The reason to use Tag Manager is usually to add tags without a developer. On SharePoint Online that advantage is mostly gone. The site's Content Security Policy decides what may run, and only a SharePoint administrator can change it.

| In the container | On a modern page |
|---|---|
| The container itself | Works after `https://www.googletagmanager.com` is added to **Trusted script sources** |
| A tag that loads a vendor's script file | Works only after that vendor's domain is added too |
| **Custom HTML tag with a script block** | Blocked. Inline scripts cannot be allowed. |
| Preview mode | Test it; any domain it loads scripts from has to be on the list |

If you need one tool, load it directly with [an extension](doc:sharepoint/setup/add-scripts) and skip the container.

## Load the container

Google's standard snippet is inline, so it cannot be pasted or injected as text. Run the same steps as code inside an application customizer:

```typescript
const w = window as unknown as { dataLayer: object[] };
w.dataLayer = w.dataLayer || [];
w.dataLayer.push({ 'gtm.start': new Date().getTime(), event: 'gtm.js' });

const script = document.createElement('script');
script.async = true;
script.src = 'https://www.googletagmanager.com/gtm.js?id=GTM-XXXXXXX';
document.head.appendChild(script);
```

The `<noscript>` part has no use here. The extension needs JavaScript to run at all.

## Page views

Modern pages change without a reload, and the container's page view trigger fires once. Push an event from `navigatedEvent` and trigger your tags on it:

```typescript
this.context.application.navigatedEvent.add(this, () => {
  w.dataLayer.push({ event: 'sp_page_view', page_path: window.location.pathname });
});
```

Do not combine this with a History Change trigger for the same tag, or pages are counted twice.

## Failures are silent

A blocked tag can still show as *fired* in Tag Manager, because the container did its part and the browser stopped the script afterwards. Trust the browser console or the Purview audit log, where the violation is recorded.

Classic pages are not covered by the policy. A container tested there can fail on modern pages.
