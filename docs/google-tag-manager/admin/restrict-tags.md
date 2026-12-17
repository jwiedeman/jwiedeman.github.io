---
title: "Restrict what can run"
summary: "Use the page itself to forbid custom scripts or whole classes of tags, whatever someone publishes in the container."
status: reviewed
checked: 2026-12-16
sources:
  - https://developers.google.com/tag-platform/tag-manager/restrict
  - https://developers.google.com/tag-platform/tag-manager/templates/policies
  - https://support.google.com/tagmanager/answer/17070049
  - https://support.google.com/tagmanager/answer/7647043
  - https://support.google.com/tagmanager/answer/4525539
order: 5
---

Permissions control who can publish. These controls decide what a published container may do, and they live in your site's code, where a GTM user cannot change them.

| Method | Effect | Good for |
|---|---|---|
| Leave the container off a page | Nothing runs | Payment and account pages |
| Load a `G-` or `AW-` ID instead of `GTM-` | Only Google's own tags run | Sites that need only Google products |
| Blocklist or allowlist | Forbids types or classes of tags | Banning custom scripts |
| Template policies | Approves each template action in your own code | Fine control |
| [Security policy](doc:google-tag-manager/setup/content-security-policy) | The browser blocks unknown hosts | Protection even against a compromised tag |
| Zones (360 only) | Limits linked containers to pages and types | Agencies and teams |

Google now recommends template policies over lists, but lists remain the simplest way to ban Custom HTML.

## Blocklist and allowlist

Push the list **above** the GTM snippet:

```html
<script>
  window.dataLayer = window.dataLayer || [];
  dataLayer.push({
    'gtm.blocklist': ['customScripts']
  });
</script>
```

This stops Custom HTML tags and Custom JavaScript variables. Any blocklist on a class also stops custom templates. To keep them, add `sandboxedScripts` to the allowlist:

```javascript
dataLayer.push({
  'gtm.allowlist': ['google', 'sandboxedScripts'],
  'gtm.blocklist': ['customScripts', 'nonGoogleScripts']
});
```

Rules:

- With an allowlist, anything not on it is stopped.
- A blocklist wins over an allowlist. You can allow a class and block one tag in it, not the other way round.
- Blocking a class also blocks classes that can do the same thing.

| Class | Covers | Blocking it also blocks |
|---|---|---|
| `google` | Tags that only run Google scripts and send to Google | |
| `customScripts` | Custom HTML, Custom JavaScript variables, a few vendor tags | `html` |
| `customPixels` | Custom Image and similar | `customScripts`, `html` |
| `nonGooglePixels` | Sending pixels outside Google | `customPixels`, `customScripts`, `html`, `nonGoogleScripts`, `nonGoogleIframes` |
| `nonGoogleScripts` | Vendor scripts | `customScripts`, `html` |
| `nonGoogleIframes` | Vendor iframes | `customScripts`, `html`, `nonGoogleScripts` |
| `sandboxedScripts` | Custom templates | |

Single types have IDs, such as `html` for Custom HTML, `img` for Custom Image and `jsm` for Custom JavaScript variables. [Google lists them all](https://developers.google.com/tag-platform/tag-manager/restrict).

The rule lives in the page, not in the container, so an editor working in GTM has no setting that shows it. Write it down where they will find it.

[Templates](doc:google-tag-manager/use/templates) shows a policy that limits which scripts templates can load.
