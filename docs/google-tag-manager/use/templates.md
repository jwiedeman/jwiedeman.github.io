---
title: "Templates"
summary: "Add a template from the Community Template Gallery or build your own, and understand the permissions that limit what it can do."
status: proven
checked: 2026-12-23
sources:
  - url: https://developers.google.com/tag-platform/tag-manager/templates
    quotes:
      - "a safer and more efficient alternative to custom HTML tags and JavaScript variables"
      - "Custom and Community Templates are only available for web and server-side properties at this time."
      - "click Templates in the left navigation and click the New button under the Tag Templates section"
      - "Click Run Code and look at the Console window for any problems."
      - "In Google Tag Manager, click Tags > New. Your new tag will appear in the Custom section of the New Tag window."
      - "Tag Manager will show relevant permissions in the Permissions tab"
      - "If the URL specified in your code does not match an allowed URL match pattern, the sendPixel call will fail."
      - "A URL match pattern must use HTTPS and specify both host and path patterns."
      - "Tag Manager when the tag has completed or failed its task, and are then used by Google Tag Manager for features such as tag sequencing"
      - "Custom variable templates must return a value."
      - "Click the name of the template you wish to export from the list."
      - "Select the .tpl file that you would like to import."
  - url: https://www.simoahava.com/analytics/introducing-tag-manager-template-gallery/
    quotes:
      - "The red danger and the grey warning icons alert you"
      - "clicking the Search gallery button next to the Tag Templates and Variable Templates listings in the Templates section of the container"
      - "Anybody in the community can submit a template to the gallery"
      - "Here, you can take a final look at the permissions before choosing to add the template to the current workspace."
      - "You can click the author name to access their GitHub profile"
      - "The green checkmark indicates that this organization has been verified in GitHub."
      - "There are direct links to the template repository in GitHub, and to the issues section of the repository"
      - "the template will load potentially hazardous code, and you should only add the template if you trust the author"
  - url: https://developers.google.com/tag-platform/tag-manager/templates/gallery
    quotes:
      - "Your template users will be notified if there is an update to the template and will have the option to update the template to the latest version."
      - "Template repositories must have the files * template.tpl, metadata.yaml, and LICENSE found at the root level of the Git repository."
      - "the contents of the license file must be only Apache 2.0"
      - "typically within 2 to 3 days"
  - url: https://support.google.com/tagmanager/answer/9454109
    quotes:
      - "The content in the gallery is provided by third party developers, not by Google."
      - "To add the template, click Add to workspace."
      - "you will be alerted from within Tag Manager that an update is available via a notification bar"
      - "A page that compares the differences between the current version and new version will appear."
      - "Field values and configurations will be retained between versions."
      - "If a template is modified, it will no longer be updated when the template publisher provides an update."
      - "you can discard changes and re-import the desired template so that it stays up to date"
  - url: https://developers.google.com/tag-platform/tag-manager/templates/permissions
    quotes:
      - "Governs whether a custom template can inject JavaScript, and from what origin it can do so."
      - "Has read, write, and execute checkboxes that govern access."
      - "List of names of cookies permitted for reading."
      - "Set of key match expressions, where a key match can be a leading series of dotted references, with a trailing wildcard."
      - "Allows access to the specified keys in local storage."
      - "Governs whether a custom template can inject an invisible iFrame, and from which origin it can do so."
  - url: https://www.simoahava.com/analytics/custom-templates-guide-for-google-tag-manager/
    quotes:
      - "Custom Templates, in short, are tag, variable, and Client templates that you can create and configure."
      - "This sandboxed JS offers a bunch of template APIs you can use to work with JavaScript outside the scope of the code itself"
  - url: https://developers.google.com/tag-platform/security/guides/csp
    quotes:
      - "They can be used to create custom tags and variables that don't require the use of 'unsafe-eval'."
  - url: https://developers.google.com/tag-platform/tag-manager/templates/tests
    quotes:
      - "Click ▶ Run Tests to run the test."
      - "Permission checks do not happen on mocked APIs in unit tests."
  - url: https://developers.google.com/tag-platform/tag-manager/templates/policies
    quotes:
      - "A policy function rejects a permission request when it returns false or throws an exception."
      - "Ensure that dataLayer and gtag() are defined in your code before gtag('policy', ...) is called"
      - "your Google tag and Tag Manager containers won't send measurement pings unless the permissions required for destination tag measurement are allowed"
      - "to allow the read_event_data, read_container_data, and configure_google_tags permissions"
      - "Tag Assistant outputs the specific permission ID that must be enabled"
  - url: https://developers.google.com/tag-platform/tag-manager/restrict
    quotes:
      - "Sandboxed JavaScript used as part of custom templates is implicitly blocked on any page that blocklists any class of tag or variable."
      - "explicitly add sandboxedScripts to your allowlist"
  - url: https://developers.google.com/tag-platform/tag-manager/templates/api
    quotes:
      - "Mocks are reset before each test is run."
      - "mock('sendPixel', function(url, onSuccess, onFailure)"
      - "runCode(data)"
      - "isEqualTo(expected)"
order: 5
---

A template turns a script into a form with labeled fields. Its code runs in a sandbox and can only do what its permissions state, which makes it safer than [Custom HTML](doc:google-tag-manager/use/custom-html).[^1] Templates exist for web and server containers, not for mobile ones.[^1] They define tags and variables, and in server containers also clients.[^6]

## Add one from the gallery

1. **Templates**, then **Search Gallery** beside Tag Templates or Variable Templates.[^2]
2. Open the entry and check who wrote it. Anybody can submit a template, and the author's name links to their GitHub profile.[^2] The gallery's content comes from third parties, not from Google.[^4] A vendor's name in the title does not prove the vendor wrote it. A green check beside the author means that GitHub has verified the organization.[^2]
3. Follow the links to the repository and its issues.[^2] Look at the last update and what is still open.
4. Click **Add to workspace**.[^4] The permissions are shown before you confirm.[^2]
5. **Tags → New**. The template is in the **Custom** section.[^1]

Updates are not automatic. A bar at the top of the container tells you about a new version, shows what changed, and lets you accept or skip it. Your field values are kept.[^4] Read the difference before you accept, because the update is new code from the same third party.

If you edit a gallery template, it stops receiving updates. To get them back, discard your changes and import it again.[^4]

## Read the permissions

Most permissions can be narrowed to named values or addresses.[^5]

| Permission | Ask yourself |
|---|---|
| Injects scripts | From which addresses? The permission limits where a script comes from, not what it does once loaded |
| Accesses global variables | Which ones, and may it write or execute them? |
| Sends pixels | To which hosts? |
| Reads cookies, Reads data layer, Reads URL | Named values only, or any? |
| Accesses local storage | Which keys, and may it write? |
| Injects hidden iframes | To which hosts? |

In the gallery's permission list, a red or gray icon warns that the template loads potentially hazardous code.[^2] A template that asks for everything is Custom HTML with a nicer form. All permissions are listed in the [template reference](doc:google-tag-manager/reference/template-apis).

## Build your own

Worth it when several people configure the same script, or when a [security policy](doc:google-tag-manager/setup/content-security-policy) rules out Custom JavaScript variables: templates do not need `unsafe-eval`.[^7]

These steps follow Google's quick start:[^1]

1. **Templates**, then **New** under Tag Templates.
2. **Info**: name, description, icon.
3. **Fields**: add a text input and name it `accountId`.
4. **Code**: sandboxed JavaScript. To reach anything outside the code itself, `require` an API:[^6]

   ```javascript
   const sendPixel = require('sendPixel');
   const encodeUriComponent = require('encodeUriComponent');

   const url = 'https://endpoint.example.com/?account=' + encodeUriComponent(data.accountId);
   sendPixel(url, data.gtmOnSuccess, data.gtmOnFailure);
   ```

5. **Permissions**: GTM detects what the code needs. For Sends pixels, enter the allowed address, here `https://endpoint.example.com/`. It must be HTTPS with a host and a path, and a call to any other address fails.
6. **Run Code**, then save.

Add automated checks on the **Tests** tab and start them with **Run Tests**.[^8]

A tag should call `data.gtmOnSuccess()` or `data.gtmOnFailure()`, because sequencing uses them to learn that it has finished. A variable template returns its value instead.[^1]

To move a template, open it and export it from the **More Actions** menu, then import the `.tpl` file into a new template in the other container.[^1] To publish one in the gallery, put `template.tpl`, `metadata.yaml` and an Apache 2.0 `LICENSE` in the root of a GitHub repository. Later versions typically appear within two to three days.[^3]

### Test an account ID containing an ampersand

In the **Tests** tab, replace `sendPixel` with a mock that records the destination. Keep the real encoding step in the template. An account ID of `a&b` should stay in one query parameter. This example uses the template test APIs.[^8][^11]

```javascript
let sentUrl;
mock('sendPixel', function(url, onSuccess, onFailure) {
  sentUrl = url;
  onSuccess();
});
runCode({accountId: 'a&b'});
assertThat(sentUrl).isEqualTo('https://endpoint.example.com/?account=a%26b');
```

We tested the URL construction locally with substitutes for the template APIs. We have not run the example inside the GTM editor. Mocked APIs skip permission checks,[^8] so a passing test cannot confirm that the destination is allowed. Review [the web template permissions](doc:google-tag-manager/reference/template-apis#web-permissions) and test in Preview with your own endpoint.

## Let the site overrule templates

Code on the page can refuse something a template asks to do, even if the container allows it. Returning `false` or throwing an error refuses the request.[^9] This example refuses every script that is not from one address:

```html
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('policy', 'inject_script', function (containerId, permissionId, data) {
    return (data.url || '').indexOf('https://scripts.example.com/') === 0;
  });
</script>
```

Put it above the GTM snippet, so that it is in place before any tag runs.

A policy that denies everything by default also stops Google's own tags from measuring. Allow `read_event_data`, `read_container_data` and `configure_google_tags`. Tag Assistant names the permission that was refused.[^9]

A [blocklist](doc:google-tag-manager/admin/restrict-tags) has a side effect here: if it names any class of tag or variable, all custom templates are blocked on that page until you add `sandboxedScripts` to the allowlist.[^10]
