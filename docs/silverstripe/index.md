---
title: Silverstripe CMS
summary: An open-source PHP content management system built on its own framework. Developers define page types as classes; editors get a simple tree of pages.
status: imported
---

Silverstripe CMS joins a content editor to a full PHP framework. Every page type is a class, and its fields appear in the editor.

Choose it for a custom site that a PHP developer will build and maintain. It is a poor fit if you want to assemble a site from ready-made themes and plugins without code.

Versions 5 and 6 are both in use. Version 6 renamed common classes and commands: `DataExtension` became `Extension`, and `dev/build` became `db:build`. Check which version a guide was written for.

Templates are `.ss` files with their own syntax. To load a script, see [add scripts and tags](doc:silverstripe/setup/add-scripts).

## A data layer from an extension

Extensions attach methods to page types without subclassing. Create an extension that exposes analytics data to templates.

**The extension** (on version 5, extend `SilverStripe\ORM\DataExtension`):

```php
// app/src/Extensions/AnalyticsExtension.php
use SilverStripe\Core\Extension;

class AnalyticsExtension extends Extension
{
    public function getAnalyticsData()
    {
        return json_encode([
            'page_type' => $this->owner->ClassName,
            'page_title' => $this->owner->Title,
            'page_id' => $this->owner->ID,
            'url_segment' => $this->owner->URLSegment,
            'last_edited' => $this->owner->LastEdited,
            'parent_title' => $this->owner->Parent()->exists()
                ? $this->owner->Parent()->Title
                : 'none'
        ], JSON_HEX_TAG);
    }
}
```

**Register the extension:**

```yaml
# app/_config/extensions.yml
SilverStripe\CMS\Model\SiteTree:
  extensions:
    - AnalyticsExtension
```

**Use it in the template:**

```html
<%-- themes/mytheme/templates/Includes/AnalyticsDataLayer.ss --%>
<script>
  window.dataLayer = window.dataLayer || [];
  dataLayer.push($AnalyticsData.RAW);
</script>
```

`.RAW` stops the template from escaping the quotes, which would break the JavaScript. Include the file in `Page.ss` above any tag that reads the data:

```html
<head>
    <% include AnalyticsDataLayer %>
    <%-- tags go below --%>
</head>
```

The `$AnalyticsData` variable calls `getAnalyticsData()` on the current page object. SilverStripe's template engine automatically calls getter methods when you reference `$PropertyName`.

---

## Custom Page Type Tracking

SilverStripe's page type system lets you add type-specific tracking. Each page type can define its own data layer fields through its controller.

**Product page with ecommerce data layer:**

```php
// app/src/Controllers/ProductPageController.php
use SilverStripe\View\Requirements;

class ProductPageController extends PageController
{
    protected function init()
    {
        parent::init();

        $product = $this->data();
        Requirements::customScript(
            "dataLayer.push({
               'event': 'view_item',
               'ecommerce': {
                 'items': [{
                   'item_id': '" . addslashes($product->SKU) . "',
                   'item_name': '" . addslashes($product->Title) . "',
                   'price': " . (float)$product->Price . ",
                   'item_category': '" . addslashes($product->Category()->Title) . "'
                 }]
               }
             });"
        );
    }
}
```

The `$this->data()` call returns the underlying `ProductPage` DataObject, giving access to all custom fields defined on the page type. This pattern works for any SilverStripe page type: BlogPost, EventPage, or custom types.

For pages that use `Elemental` blocks (SilverStripe's content block system), inject block-level tracking through the block's controller rather than the page controller, since each block renders independently.

---

## Common Errors

| Symptom | Cause | Fix |
|---------|-------|-----|
| Data layer outputs empty JSON | `getAnalyticsData()` method not found on page object | Verify the DataExtension is registered in `_config/*.yml` and flush the config cache |
| Duplicate scripts on every page load | `Requirements::customScript()` called in both `init()` and template include | Use one injection method per script; remove the template include if using Requirements |
| Scripts missing on specific page types | Controller does not extend `PageController` | Ensure custom page type controllers call `parent::init()` which contains the tracking injection |
| `$AnalyticsData` renders as escaped HTML | Template auto-escaping the JSON output | Use `$AnalyticsData.RAW` in the template to prevent HTML encoding of the JSON string |
| Page hierarchy data missing from data layer | `Parent()` returns null for top-level pages | Add an `exists()` check before accessing parent fields to avoid null reference errors |
