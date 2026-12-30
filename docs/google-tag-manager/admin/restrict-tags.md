---
title: "Restrict what can run"
summary: "Use the page itself to forbid custom scripts or whole classes of tags, whatever someone publishes in the container."
status: proven
checked: 2026-12-23
sources:
  - url: https://developers.google.com/tag-platform/tag-manager/restrict
    quotes:
      - "These keys will override any and all configuration in the container."
      - "These values should be pushed to the data layer before any tags fire"
      - "tag installations should upgrade to custom templates and implement template policies instead of the allowlist and blocklist guidance presented here"
      - "Sandboxed JavaScript used as part of custom templates is implicitly blocked on any page that blocklists any class of tag or variable."
      - "you must explicitly add sandboxedScripts to your allowlist, and then implement policy checks if you want to control custom template actions"
      - "the sandboxedScripts class does not apply allowlist conditions to any other classes of tags or variables"
      - "will only execute if they are in the allowlist, either explicitly (by type ID), or implicitly (by having all of their classes in the list)"
      - "You can use an allowlist for a class of tags and a blocklist for a specific tag in that class, but the reverse is not true."
      - "Custom HTML Tag html customScripts Custom Image Tag img customPixels"
      - "Custom JavaScript Variable jsm customScripts"
      - "Floodlight Counter Tag flc Floodlight Sales Tag fls Dstillery Universal Pixel Tag"
      - "Zones zone Trigger ID Classes"
      - "Link Click Listener/Trigger lcl Scroll Depth Listener/Trigger"
      - "Form Submit Listener/Trigger fsl History Listener/Trigger"
      - "Capable of sending pixels to URLs defined by the user. nonGooglePixels customScripts html"
      - "Capable of running JavaScript code provided by the user. html customPixels nonGooglePixels nonGoogleScripts nonGoogleIframes html"
      - "Capable of sending pixels to non-Google domains. customPixels customScripts html nonGoogleScripts nonGoogleIframes"
      - "Capable of running scripts not provided by Google. nonGooglePixels customScripts html"
      - "Capable of injecting iframes from non-Google domains. nonGooglePixels customScripts html nonGoogleScripts"
      - "Only capable of running Google hosted scripts and sending pixels to Google."
  - url: https://support.google.com/tagmanager/answer/17070049
    quotes:
      - "If your container ID starts with product-specific prefixes like G- or AW-, your container is limited to Google tags."
      - "It prevents loading or executing other tag types"
  - url: https://developers.google.com/tag-platform/tag-manager/templates/policies
    quotes:
      - "Policies are implemented on a web page. When a container runs on the page, policies are applied to Tag Manager's custom template definitions to control how certain features and functionality can be used."
      - "your Google tag and Tag Manager containers won't send measurement pings unless the permissions required for destination tag measurement are allowed"
      - "to allow the read_event_data, read_container_data, and configure_google_tags permissions"
  - url: https://support.google.com/tagmanager/answer/7647043
    quotes:
      - "This feature is only available in Google Tag Manager 360"
      - "You can configure zone boundaries that define the pages on which the zone is active, and restrict the types of tags that a zone can fire."
order: 5
---

[Permissions](doc:google-tag-manager/admin/roles) control who can publish. The controls here decide what a published container may do. All except zones are set in your site's code or server, so nobody can switch them off in GTM's interface.

| Method | Effect | Good for |
|---|---|---|
| Leave the container off a page | Nothing runs | Payment and account pages |
| Load a `G-` or `AW-` ID instead of `GTM-` | Only Google's own tags run[^2] | Sites that need only Google products |
| Blocklist or allowlist | Overrides the container and stops types or classes of tags[^1] | Banning custom scripts |
| Template policies | Your code approves or refuses what custom templates do[^3] | Fine control |
| [Security policy](doc:google-tag-manager/setup/content-security-policy) | The browser blocks hosts you did not list | Protection even against a compromised tag |
| Zones (360 only) | [Limits linked containers](doc:google-tag-manager/admin/tag-manager-360#zones) to pages and types[^4] | Agencies and teams |

Google recommends custom templates with policies over lists.[^1] Policies apply to templates,[^3] though, not to Custom HTML, so a list is still the direct way to ban that.

## Blocklist and allowlist

Push the lists **above** the GTM snippet, because they must be in the data layer before any tag fires.[^1] This stops Custom HTML tags, Custom JavaScript variables and the few vendor tags in the same class:

```html
<script>
  window.dataLayer = window.dataLayer || [];
  dataLayer.push({
    'gtm.allowlist': ['sandboxedScripts'],
    'gtm.blocklist': ['customScripts']
  });
</script>
```

The allowlist line matters. Blocking any class also stops all [custom templates](doc:google-tag-manager/use/templates), unless `sandboxedScripts` is on the allowlist. That entry is special: it does not restrict other classes.[^1] Leave the line out if you want to ban templates too.

A stricter version allows only the types in the `google` class and custom templates:

```html
<script>
  window.dataLayer = window.dataLayer || [];
  dataLayer.push({
    'gtm.allowlist': ['google', 'sandboxedScripts']
  });
</script>
```

We have not run these two samples against a live container. Test yours in [preview](doc:google-tag-manager/use/preview).

The rules:[^1]

- With an allowlist, a tag, trigger or variable runs only if its own ID or all of its classes are on the list.
- A blocklist wins over an allowlist. You can allow a class and block one tag in it, not the other way round.
- Blocking a class also blocks some related classes. Allowing one can allow others too: `customScripts` on an allowlist lets in every other company's pixels, scripts and iframes.

| Class | Covers | Blocking it also blocks |
|---|---|---|
| `google` | Types that only run Google scripts and send to Google | |
| `customScripts` | JavaScript you write: Custom HTML, Custom JavaScript variables, a few vendor tags | `html` |
| `customPixels` | Pixels to an address you enter: Custom Image and similar | `customScripts`, `html` |
| `nonGooglePixels` | Pixels to other companies | `customPixels`, `customScripts`, `html`, `nonGoogleScripts`, `nonGoogleIframes` |
| `nonGoogleScripts` | Other companies' scripts | `customScripts`, `html` |
| `nonGoogleIframes` | Other companies' iframes | `customScripts`, `html`, `nonGoogleScripts` |
| `sandboxedScripts` | Custom templates | |

The table is Google's.[^1] Single types have IDs, such as `html` for Custom HTML, `img` for Custom Image and `jsm` for Custom JavaScript variables.[^1] [Google lists them all](https://developers.google.com/tag-platform/tag-manager/restrict).

Some of Google's own types have no class in that list, among them the Floodlight tags (`flc`, `fls`), zones (`zone`) and the link click (`lcl`) and form submit (`fsl`) triggers.[^1] If you use an allowlist and need them, add their IDs.

The rule lives in the page, not in the container. Write it down where the people who edit the container will find it, or they will spend hours on a tag that never fires.

### Diagnose a restriction on one page

If a tag works on a product page but fails at checkout, compare the two pages with the same container version and consent choice. Record the tag type, any variables it depends on and the page rule in force. A restriction can affect the variable that supplies a value as well as the tag itself.[^1]

Check the [template permissions](doc:google-tag-manager/reference/template-apis) and the browser's [content security policy](doc:google-tag-manager/setup/content-security-policy#find-what-is-blocked) separately. Keep the rule in place while you identify which operation was refused. A checkout may intentionally permit fewer vendors than the storefront.

## Template policies

A policy is a function in your page that GTM asks before a custom template does something, such as loading a script. [Templates](doc:google-tag-manager/use/templates) has an example.

A policy that refuses everything it does not know also stops Google's own measurement. Allow at least `read_event_data`, `read_container_data` and `configure_google_tags`.[^3]
