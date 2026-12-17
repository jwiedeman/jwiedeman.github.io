---
title: TYPO3
summary: An open-source PHP content management system, most used in German-speaking Europe, configured through TypoScript and Fluid templates.
status: imported
---

TYPO3 is an open-source PHP CMS aimed at larger sites: many editors, many languages, several sites in one installation, and fine-grained permissions. It is most widely used in Germany, Austria, Switzerland, the Netherlands and France.

Three parts matter when you change what a page outputs:

- **TypoScript** is configuration, not a programming language. It describes how the page object is assembled, including what goes in the head.
- **Fluid** is the template engine.
- **A site package** is the extension that holds a site's TypoScript, templates and assets, so they can be version-controlled.

TYPO3 caches each rendered page. Content that depends on the visitor must be rendered by an uncached object such as `USER_INT`, or fetched in the browser.

Major versions get about three years of free maintenance, then paid extended support (ELTS). Version 14 LTS is maintained until June 2029 and version 13 until December 2027. Free support for version 12 ended in April 2026.

It is a poor fit for a small site without a developer: the concepts take time to learn and upgrades between major versions need work.

To add scripts, see [add scripts and tags](doc:typo3/setup/add-scripts).

## Data Layer Implementation

### Dynamic Data with USER_INT (Uncached)

For user-specific data that must not be cached, use `USER_INT`:

```typoscript
page.headerData.6 = USER_INT
page.headerData.6 {
    userFunc = TYPO3\CMS\Extbase\Core\Bootstrap->run
    extensionName = SitePackage
    pluginName = DataLayer
}
```

Register the plugin in your extension's `ext_localconf.php`:

```php
<?php
\TYPO3\CMS\Extbase\Utility\ExtensionUtility::configurePlugin(
    'SitePackage',
    'DataLayer',
    [\Vendor\SitePackage\Controller\DataLayerController::class => 'render'],
    [\Vendor\SitePackage\Controller\DataLayerController::class => 'render']
);
```

The controller:

```php
<?php
namespace Vendor\SitePackage\Controller;

use Psr\Http\Message\ResponseInterface;
use TYPO3\CMS\Extbase\Mvc\Controller\ActionController;
use TYPO3\CMS\Core\Context\Context;

class DataLayerController extends ActionController
{
    public function __construct(
        private readonly Context $context
    ) {}

    public function renderAction(): ResponseInterface
    {
        $userAspect = $this->context->getAspect('frontend.user');

        $data = [
            'userLoggedIn' => $userAspect->isLoggedIn(),
            'userGroups' => implode(',', $userAspect->getGroupIds()),
        ];

        $this->view->assign('dataLayerJson', json_encode($data));
        return $this->htmlResponse();
    }
}
```

The Fluid template for the plugin (`Resources/Private/Templates/DataLayer/Render.html`):

```html
<script>
window.dataLayer = window.dataLayer || [];
window.dataLayer.push({f:format.raw(value:"{dataLayerJson}")});
</script>
```

### Data Layer in Fluid Templates with ViewHelpers

For values available in the Fluid rendering context, use inline script blocks in your template:

```html
<f:section name="HeaderAssets">
<script>
window.dataLayer = window.dataLayer || [];
window.dataLayer.push({
    'contentType': '{data.CType}',
    'contentUid': '{data.uid}',
    'sysLanguageUid': '{data.sys_language_uid}'
});
</script>
</f:section>
```

## Common Issues

| Issue | Cause | Fix |
|-------|-------|-----|
| Tracking scripts disappear after clearing cache | TypoScript include was not saved or extension was not activated | Verify the TypoScript include is added to your root template record at `Web > Template > Info/Modify > Edit whole template record > Includes` |
| Extension settings do not take effect | TYPO3's caching of TypoScript and configuration objects | Clear all caches via `Admin Tools > Maintenance > Flush TYPO3 and PHP Cache`, or run `vendor/bin/typo3 cache:flush` |
| Scripts render on pages where they should not | No page or tree condition applied to the TypoScript | Use conditions to restrict: `[tree.rootLineIds hasValue 42]` or `[page["doktype"] == 1]` |
| Multi-site setup sends all hits to one GA4 property | Same TypoScript constants apply to all site roots | Use TypoScript conditions per site root: `[site("identifier") == "site-a"]` to set different container IDs |
| Fluid template variables are HTML-encoded in script blocks | Fluid auto-escapes output by default | Use `{value -> f:format.raw()}` or `<f:format.raw>{value}</f:format.raw>` to prevent escaping inside `<script>` blocks |
