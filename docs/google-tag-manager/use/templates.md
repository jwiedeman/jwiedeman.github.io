---
title: "Templates"
summary: "Add a template from the Community Template Gallery or build your own, and understand the permissions that limit what it can do."
status: reviewed
checked: 2026-12-16
sources:
  - https://developers.google.com/tag-platform/tag-manager/templates/tests
  - https://developers.google.com/tag-platform/tag-manager/templates
  - https://developers.google.com/tag-platform/tag-manager/templates/permissions
  - https://developers.google.com/tag-platform/tag-manager/templates/policies
  - https://developers.google.com/tag-platform/tag-manager/templates/gallery
  - https://support.google.com/tagmanager/answer/9334084
  - https://support.google.com/tagmanager/answer/9454109
  - https://support.google.com/tagmanager/answer/9502761
order: 5
---

A template turns a script into a form with labeled fields. Its code runs in a sandbox and can only do what its permissions state, which makes it safer than [Custom HTML](doc:google-tag-manager/use/custom-html). Templates exist for tags and variables in web containers, and for tags, variables and clients in server containers. Mobile containers do not support them.

## Add one from the gallery

1. **Templates → Tag Templates** (or Variable Templates) **→ Search Gallery**.
2. Open the entry. Check who wrote it: gallery templates come from third parties, not Google. A vendor's name in the title does not prove the vendor wrote it, so look at who owns the GitHub repository.
3. Follow the GitHub link and look at the last update and open issues.
4. **Add to workspace**, read the permissions, then **Add**.
5. Create a tag; the template is in the list under Custom.

Updates are not automatic. GTM shows a notice, you compare the code and accept. If you edit a gallery template, it stops receiving updates.

## Read the permissions

| Permission | Ask yourself |
|---|---|
| Injects scripts | From which addresses? Scripts loaded this way are **not** sandboxed and can do anything |
| Accesses global variables | Which ones, and may it write or execute them? |
| Sends pixels | To which hosts? |
| Reads cookies, Reads data layer, Reads URL | Named values only, or any? |
| Sets a cookie, Accesses local storage, Writes data layer | Does its job require it? |
| Injects hidden iframes | To which hosts? |

A template that asks for everything is Custom HTML with a nicer form. All permissions are listed in the [template reference](doc:google-tag-manager/reference/template-apis).

## Build your own

Worth it when several people configure the same script, or when a [security policy](doc:google-tag-manager/setup/content-security-policy) rules out Custom JavaScript variables.

1. **Templates → New**.
2. **Info**: name, description, icon.
3. **Fields**: add a text input and name it `accountId`.
4. **Code**: sandboxed JavaScript. There is no `window` or `document`; each ability is an API you `require`:

   ```javascript
   const sendPixel = require('sendPixel');
   const encodeUriComponent = require('encodeUriComponent');

   const url = 'https://endpoint.example.com/?account=' + encodeUriComponent(data.accountId);
   sendPixel(url, data.gtmOnSuccess, data.gtmOnFailure);
   ```

5. **Permissions**: GTM detects what the code needs. Narrow each one, here to `https://endpoint.example.com/`.
6. **Run Code**, add tests on the **Tests** tab, save.

A tag should call `data.gtmOnSuccess()` or `data.gtmOnFailure()`. Sequencing and preview use them to learn that it has finished. A variable template returns its value instead.

To move a template, open it and use **More Actions → Export**, then Import in the other container. To publish one in the gallery it must live in a public GitHub repository with `template.tpl`, `metadata.yaml` and an Apache 2.0 `LICENSE`.

## Let the site overrule templates

A page can approve or refuse what templates do, whatever the container says:

```html
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('policy', 'inject_script', function (containerId, permissionId, data) {
    return (data.url || '').indexOf('https://scripts.example.com/') === 0;
  });
</script>
```

Put it above the GTM snippet. Returning `false` or throwing an error refuses the request. If you use a policy that denies everything by default, allow `read_event_data`, `read_container_data` and `configure_google_tags`, or Google's own tags stop measuring.
