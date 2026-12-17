---
title: Add scripts and tags
summary: Put site-wide scripts in the theme's Page.ss, or load them with the Requirements class; there is no code box in the CMS by default.
status: reviewed
checked: 2026-12-16
sources:
  - https://docs.silverstripe.org/en/6/developer_guides/templates/requirements/
  - https://docs.silverstripe.org/en/6/developer_guides/configuration/siteconfig/
  - https://github.com/silverstripe/silverstripe-framework/blob/6/src/View/Requirements.php
order: 1
---

Both methods need access to the code. The CMS has no header-code field unless a developer adds one.

| Use | When |
|---|---|
| The theme template | The script must be in the `<head>`, or must load in a fixed position |
| The `Requirements` class | The script depends on the page type, or a module adds it |

## In the template

Open `themes/<your-theme>/templates/Page.ss`. It wraps every page.

```html
<head>
    $MetaTags
    <% if $IsLive %>
        <script async src="https://example.com/tag.js"></script>
    <% end_if %>
</head>
```

`$IsLive` is not built in. Add it to your `PageController` so that development and test copies stay out of your data:

```php
use SilverStripe\Control\Director;

public function getIsLive(): bool
{
    return Director::isLive();
}
```

Page types can have their own top-level template. If a script is missing on one type, look for a file such as `templates/HomePage.ss` that does not include the shared head.

## With Requirements

```php
namespace App\PageType;

use SilverStripe\CMS\Controllers\ContentController;
use SilverStripe\View\Requirements;

class PageController extends ContentController
{
    protected function init()
    {
        parent::init();
        Requirements::javascript('https://example.com/tag.js', ['async' => true]);
    }
}
```

Keep the namespace your project already uses. Put the call in one page type's controller to load the script there only.

- **Scripts go to the end of the body**, or before the first `<script>` already in the body. To move them all to the `<head>`, call `Requirements::set_write_js_to_body(false)`. That affects every script on the page.
- `Requirements::customScript()` adds inline code, and `Requirements::insertHeadTags()` adds raw HTML to the head.
- Requesting the same file twice prints it once. A copy pasted in the template is not detected.
- A controller that overrides `init()` without calling `parent::init()` loses the script.
- The CMS uses the same class. Calling `Requirements::block()` or `clear()` outside a page controller can break the admin.

## Let editors set the ID

Add a field to **Settings** with an extension on `SiteConfig`, and print it in the template. The classes changed in version 6: extend `SilverStripe\Core\Extension`, not `DataExtension`.

```php
namespace App\Extension;

use SilverStripe\Core\Extension;
use SilverStripe\Forms\FieldList;
use SilverStripe\Forms\TextField;

class TagSettings extends Extension
{
    private static $db = ['ExampleTagID' => 'Varchar(30)'];

    protected function updateCMSFields(FieldList $fields)
    {
        $fields->addFieldToTab('Root.Main', TextField::create('ExampleTagID', 'Tag ID'));
    }
}
```

```yaml
SilverStripe\SiteConfig\SiteConfig:
  extensions:
    - App\Extension\TagSettings
```

Run `sake db:build --flush` on version 6, or `sake dev/build flush=1` on version 5. Use `$SiteConfig.ExampleTagID` in the template. Store an ID, not a block of script, since anyone who can open Settings could otherwise run code for every visitor.

## Caching and page loads

Every click loads a full page. After changing a template, add `?flush=1` to an address while logged in as an administrator. Content inside a `<% cached %>` block keeps its old output until its key changes. Purge any CDN separately.

Silverstripe sends no Content-Security-Policy unless your project adds one.

## Check that it is live

Open a **published** page in a private window and search the source for the address. If it is there for you but not for visitors, you are looking at the draft site.
