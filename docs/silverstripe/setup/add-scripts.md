---
title: Add scripts and tags
summary: Put site-wide scripts in the theme's Page.ss, or load them with the Requirements class; there is no code box in the CMS by default.
status: proven
checked: 2026-12-22
sources:
  - url: https://docs.silverstripe.org/en/6/developer_guides/templates/requirements/
    quotes:
      - 'By default, Silverstripe CMS includes all JavaScript files at the bottom of the page body, unless there''s another script already loaded, then, it''s inserted before the first <script> tag.'
      - 'If the JavaScript files are preferred to be placed in the <head> tag rather than in the <body> tag, Requirements.write_js_to_body should be set to false.'
      - 'The CMS also uses the Requirements system, and its operation can be affected by block() calls.'
  - url: https://docs.silverstripe.org/en/6/developer_guides/configuration/siteconfig/
    quotes:
      - 'Out of the box, this includes setting the site name and site-wide access.'
      - 'make sure to rebuild your database and flush the cache by running sake db:build --flush'
  - url: https://github.com/silverstripe/silverstripe-framework/blob/6.3.22/src/View/Requirements.php
    quotes:
      - 'Add the following custom HTML code to the `<head>` section of the page'
      - 'A unique ID that ensures a piece of code is only added once'
  - url: https://github.com/silverstripe/silverstripe-framework/blob/6.3.22/src/View/Requirements_Backend.php
    quotes:
      - '$this->javascript[$file] = $options;'
      - '$tagsAvailable = preg_match(''#</head\b#'', $content ?? '''');'
  - url: https://github.com/silverstripe/silverstripe-cms/blob/6.3.5/code/Model/SiteTree.php
    quotes:
      - '"ExtraMeta" => "HTMLFragment([''whitelist'' => [''meta'', ''link'']])",'
      - 'Custom Meta Tags'
  - url: https://github.com/silverstripe/silverstripe-framework/blob/6.3.22/src/Forms/HTMLEditor/HTMLEditorSanitiser.php
    quotes:
      - 'If it''s a script or style, we don''t keep contents'
  - url: https://github.com/silverstripe/silverstripe-framework/blob/6.3.22/src/Core/BaseKernel.php
    quotes:
      - 'if ($env = Environment::getEnv(''SS_ENVIRONMENT_TYPE'')) { return $env; } return BaseKernel::LIVE;'
  - url: https://docs.silverstripe.org/en/6/developer_guides/templates/template_inheritance/
    quotes:
      - 'So, your Page class will be rendered with the templates/Page.ss template.'
      - 'Silverstripe CMS will look through all of the relevant templates until it finds a match'
  - url: https://docs.silverstripe.org/en/6/changelogs/6.0.0/
    quotes:
      - 'Removed deprecated class SilverStripe\ORM\DataExtension - subclass SilverStripe\Core\Extension instead'
      - 'sake dev/build flush=1 will still work'
  - url: https://docs.silverstripe.org/en/6/developer_guides/templates/casting/
    quotes:
      - 'outputs the raw value into the template with no escaping'
  - url: https://github.com/silverstripe/silverstripe-template-engine/blob/1.0.3/src/SSTemplateEngine.php
    quotes:
      - 'filemtime($cacheFile ?? '''') < $lastEdited'
  - url: https://docs.silverstripe.org/en/6/developer_guides/debugging/url_variable_tools/
    quotes:
      - 'Used mainly during development, e.g. when adding new classes or templates. Requires "dev" mode or ADMIN login'
  - url: https://docs.silverstripe.org/en/6/developer_guides/debugging/environment_types/
    quotes:
      - 'The three environment types you can set are dev, test and live.'
      - 'if (Director::isLive()) {'
order: 1
---

Both methods need access to the code. **Settings** covers the site name and access rules,[^2] and has no header-code field unless a developer adds one.

| Use | When |
|---|---|
| The theme template | The script must be in the `<head>`, or must load in a fixed position |
| The `Requirements` class | The script depends on the page type, or a module adds it |

Editors cannot get around this. By default, the rich text editor removes scripts when a page is saved.[^6] The **Custom Meta Tags** field on a page keeps only `<meta>` and `<link>` tags.[^5] That field does work for a site verification tag on the home page.

## In the template

Open `themes/<your-theme>/templates/Page.ss`. It wraps every page that has no top-level template of its own.[^8] We have not run the samples on this page on a live site.

```html
<head>
    $MetaTags
    <% if $IsLive %>
        <script async src="https://example.com/tag.js"></script>
    <% end_if %>
</head>
```

`$IsLive` is not built in. Add it to your `PageController` so that development and test copies stay out of your data.[^13]

```php
public function getIsLive(): bool
{
    return \SilverStripe\Control\Director::isLive();
}
```

Set `SS_ENVIRONMENT_TYPE` to `dev` or `test` in the `.env` file of every copy.[^13] A site without that line counts as live,[^7] so it would send data.

If a script is missing on one page type, look for a file such as `templates/HomePage.ss` that does not include the shared head.

## With Requirements

In `app/src/PageController.php`:

```php
namespace {

    use SilverStripe\CMS\Controllers\ContentController;
    use SilverStripe\Control\Director;
    use SilverStripe\View\Requirements;

    class PageController extends ContentController
    {
        protected function init()
        {
            parent::init();
            if (Director::isLive()) {
                Requirements::javascript('https://example.com/tag.js', ['async' => true]);
            }
        }
    }
}
```

Put the call in one page type's controller to load the script there only.

- **Scripts go to the end of the body**, or before the first `<script>` already in the body.[^1] To move them all to the `<head>`, call `Requirements::set_write_js_to_body(false)`.[^1] That affects every script on the page.
- `Requirements::customScript()` adds inline code. Give it an ID as the second argument, so that the code is added only once.[^3] `Requirements::insertHeadTags()` adds raw HTML to the head.[^3]
- Requesting the same file twice prints it once, because files are stored by address.[^4] A copy pasted in the template is not detected.
- Nothing is added if the template has no `</head>`.[^4]
- A controller that overrides `init()` without calling `parent::init()` loses the script.
- The CMS uses the same class. Calling `Requirements::block()` outside a page controller can break the admin.[^1]

## Pass page details to your tags

Build the values in PHP and print them above the tag. Add this to `PageController`:

```php
public function getDataLayerJson(): string
{
    return json_encode([
        'page_type' => $this->data()->ClassName,
        'page_id' => $this->data()->ID,
    ], JSON_HEX_TAG);
}
```

```html
<script>
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push($DataLayerJson.RAW);
</script>
```

`.RAW` prints the value without escaping,[^10] which JSON needs here. `JSON_HEX_TAG` stops a value that contains `</script>` from ending the block. Leave out names, emails and anything else about the visitor. [Data layers](doc:concepts/tracking/data-layers) covers what to put in.

## Let editors set the ID

Add a field to **Settings** with an extension on `SiteConfig`, and print it in the template. The class goes in `app/src/Extension/TagSettings.php` and the YAML in a file under `app/_config/`. On version 6, extend `SilverStripe\Core\Extension`, because `DataExtension` was removed.[^9]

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

Run `vendor/bin/sake db:build --flush`.[^2] The version 5 command is `vendor/bin/sake dev/build flush=1`, which version 6 still accepts.[^9] Use `$SiteConfig.ExampleTagID` in the template. Store an ID, not a block of script, since anyone who can open Settings could otherwise run code for every visitor.

## When a change needs a flush

An edited template is picked up by itself, because the CMS compares file dates.[^11] A new template, class or YAML setting needs a flush: add `?flush=1` to an address while logged in as an administrator.[^12] Purge any CDN separately, and rebuild [static copies of pages](doc:silverstripe/troubleshoot/events-not-firing#static-copies-keep-the-old-tag) if the site makes them.

Do not call `Requirements` or `<% require %>` inside a `<% cached %>` block. See [scripts that vanish after the first view](doc:silverstripe/troubleshoot/events-not-firing#scripts-that-vanish-after-the-first-view).

## Check that it is live

Open a **published** page in a private window and search the source for the address. If it is there for you but not for visitors, you are probably looking at the draft site.
