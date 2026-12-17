---
title: Kentico Xperience
summary: A .NET content management and marketing platform that exists as two separate products, the older Xperience 13 and the current Xperience by Kentico.
status: imported
---

Kentico sells a .NET platform that combines a CMS with marketing features such as contacts, email and personalization. There are two products with nearly the same name:

| Product | Status |
|---|---|
| Kentico Xperience 13 (before that, Kentico CMS or EMS) | Support ends on 31 December 2026. During 2026 it gets security hotfixes only |
| Xperience by Kentico | The current product, updated monthly. Each release is supported for 12 to 24 months |

Moving from 13 to Xperience by Kentico is a migration to a different product, not an upgrade in place: the content model and much of the API changed.

It suits organizations that already work in .NET and want content and marketing tools from one vendor. Both products need developers.

To add scripts, see [add scripts and tags](doc:kentico/setup/add-scripts).

The examples below use Xperience 13 APIs (`CMS.DocumentEngine`, `IPageDataContextRetriever`, `CMS.Ecommerce`). They do not compile against Xperience by Kentico.

## Data Layer Setup

### Custom TagHelper for Page Context

Create a TagHelper that extracts data from the current Kentico page and renders the data layer automatically:

```csharp
// TagHelpers/DataLayerTagHelper.cs
using Microsoft.AspNetCore.Razor.TagHelpers;
using CMS.DocumentEngine;
using Kentico.Content.Web.Mvc;

[HtmlTargetElement("analytics-datalayer")]
public class DataLayerTagHelper : TagHelper
{
    private readonly IPageDataContextRetriever _pageContext;

    public DataLayerTagHelper(IPageDataContextRetriever pageContext)
    {
        _pageContext = pageContext;
    }

    public override void Process(TagHelperContext context, TagHelperOutput output)
    {
        output.TagName = "script";

        var page = _pageContext.Retrieve<TreeNode>().Page;

        var data = new
        {
            page_title = page.DocumentName,
            page_type = page.ClassName,
            node_id = page.NodeID,
            culture = page.DocumentCulture,
            node_alias_path = page.NodeAliasPath,
            published = page.IsPublished
        };

        var json = System.Text.Json.JsonSerializer.Serialize(data);
        output.Content.SetHtmlContent(
            $"window.dataLayer=window.dataLayer||[];dataLayer.push({json});"
        );
    }
}
```

Use it in your layout, above any script that reads the data layer:

```html
<!-- Views/Shared/_Layout.cshtml -->
<analytics-datalayer />
```

### Page Type-Specific Data

For structured page types (e.g., Article, Product), extract custom fields in the page controller and pass them to the view:

```csharp
// Controllers/ArticleController.cs
using Kentico.Content.Web.Mvc;
using Kentico.Content.Web.Mvc.Routing;

[assembly: RegisterPageRoute(Article.CLASS_NAME, typeof(ArticleController))]

public class ArticleController : Controller
{
    private readonly IPageDataContextRetriever _pageContext;

    public ArticleController(IPageDataContextRetriever pageContext)
    {
        _pageContext = pageContext;
    }

    public IActionResult Index()
    {
        var article = _pageContext.Retrieve<Article>().Page;

        ViewBag.AnalyticsJson = System.Text.Json.JsonSerializer.Serialize(new
        {
            content_type = "article",
            author = article.ArticleAuthor,
            publish_date = article.DocumentPublishFrom?.ToString("yyyy-MM-dd"),
            category = article.ArticleCategory
        });

        return View(article);
    }
}
```

```html
<!-- Views/Article/Index.cshtml -->
<script>
  window.dataLayer = window.dataLayer || [];
  dataLayer.push(@Html.Raw(ViewBag.AnalyticsJson));
</script>
```

## Ecommerce Tracking

Kentico Xperience's E-commerce module provides server-side hooks for cart and checkout events. Track purchases using the order completion event handler:

```csharp
// EventHandlers/OrderAnalyticsHandler.cs
using CMS;
using CMS.Ecommerce;
using CMS.DataEngine;

[assembly: RegisterModule(typeof(OrderAnalyticsModule))]

public class OrderAnalyticsModule : Module
{
    public OrderAnalyticsModule() : base("OrderAnalytics") { }

    protected override void OnInit()
    {
        EcommerceEvents.OrderPaid.Execute += OnOrderPaid;
    }

    private void OnOrderPaid(object sender, OrderPaidEventArgs e)
    {
        var order = e.Order;
        var items = OrderItemInfoProvider
            .GetOrderItems(order.OrderID)
            .Select(item => new
            {
                item_id = item.OrderItemSKUID.ToString(),
                item_name = item.OrderItemSKUName,
                price = item.OrderItemUnitPrice,
                quantity = item.OrderItemUnitCount
            })
            .ToList();

        var analyticsPayload = System.Text.Json.JsonSerializer.Serialize(new
        {
            transaction_id = order.OrderID.ToString(),
            value = order.OrderGrandTotal,
            currency = order.OrderCurrencyID.ToString(),
            items
        });

        // Store in session for retrieval on confirmation page
        CMS.Helpers.SessionHelper.SetValue(
            "PurchaseAnalytics", analyticsPayload);
    }
}
```

On the order confirmation view, retrieve and push the stored event:

```html
<!-- Views/Checkout/Confirmation.cshtml -->
@{
    var purchaseJson = CMS.Helpers.SessionHelper
        .GetValue("PurchaseAnalytics") as string;
    CMS.Helpers.SessionHelper.Remove("PurchaseAnalytics");
}
@if (!string.IsNullOrEmpty(purchaseJson))
{
    <script>
      window.dataLayer = window.dataLayer || [];
      dataLayer.push({
        'event': 'purchase',
        'ecommerce': @Html.Raw(purchaseJson)
      });
    </script>
}
```

For add-to-cart tracking, subscribe to the `ShoppingCartItemAdded` event:

```csharp
// In OnInit()
EcommerceEvents.ShoppingCartItemAdded.Execute += (sender, args) =>
{
    var item = args.Item;
    var eventData = System.Text.Json.JsonSerializer.Serialize(new
    {
        item_id = item.SKUID.ToString(),
        item_name = item.SKU.SKUName,
        price = item.SKU.SKUPrice,
        quantity = item.CartItemUnits
    });

    CMS.Helpers.SessionHelper.SetValue("AddToCartEvent", eventData);
};
```

## Marketing Automation Event Tracking

Kentico Xperience includes a marketing automation engine. You can fire custom activities that feed into both Kentico's internal reporting and your external analytics:

```csharp
// Services/CustomActivityLogger.cs
using CMS.Activities;
using CMS.Core;

public class CustomActivityLogger
{
    public void LogContentDownload(string documentName, string fileType)
    {
        var activityLogger = Service.Resolve<IActivityLogService>();

        activityLogger.Log(new ActivityInitializationData
        {
            ActivityType = "content_download",
            ActivityTitle = $"Downloaded: {documentName}",
            ActivityValue = fileType
        });
    }
}
```

Surface these activities in GTM by pushing a corresponding event client-side whenever the activity is logged.

## Common Errors

| Error | Cause | Fix |
|---|---|---|
| Data layer missing on cached pages | Kentico output cache serves static HTML that includes the baked-in data layer | Use cache dependencies on `TreeNode` or add `VaryByUser`/`VaryByQueryString` to the output cache profile |
| TagHelper not rendering | TagHelper assembly not registered in `_ViewImports.cshtml` | Add `@addTagHelper *, YourAssemblyName` to `Views/_ViewImports.cshtml` |
| Purchase event fires on every page | Session value for `PurchaseAnalytics` not cleared after first read | Call `SessionHelper.Remove("PurchaseAnalytics")` immediately after reading the value |
| E-commerce events not triggering | Event handler module not registered with the `[assembly: RegisterModule]` attribute | Verify the assembly attribute is present and the project builds without errors |
| Page type fields return null | Retrieve generic `TreeNode` instead of the typed page class | Use `_pageContext.Retrieve<YourPageType>().Page` with the correct generated class |
| Content tree reorder breaks analytics | `NodeAliasPath` changes when content editors move pages in the tree | Use `NodeGUID` or `NodeID` as the stable page identifier in your data layer instead of the alias path |
| Custom activity not appearing in reports | Activity type not registered in Kentico admin | Register the custom activity type under **Online marketing > Activity types** in the admin interface |
