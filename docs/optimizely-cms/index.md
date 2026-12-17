---
title: Optimizely CMS
summary: An enterprise content management system for .NET teams, known as Episerver until 2021. Developers define content types in C# and editors work on the live page.
status: imported
---

Optimizely CMS is the former Episerver CMS. Episerver bought the testing company Optimizely in 2020 and took its name in January 2021. Package names still start with `EPiServer`, and older guides use the old name for the same product. It is not the same thing as Optimizely's A/B testing tools.

It suits larger companies with .NET developers, often those that also use Optimizely Commerce. It is a poor choice without a development team, because every template and content type is code.

## Versions

| Version | Built on | Notes |
|---|---|---|
| CMS 13 | .NET 10 | Current |
| CMS 12 | ASP.NET Core | Still supported |
| CMS 11 and earlier | .NET Framework | Code samples for it often fail on 12 |
| CMS (SaaS) | Hosted by Optimizely | Headless. Your front end draws the pages |

## How a page is built

- **Content types** are C# classes. Their properties become fields for editors.
- **Razor views** draw the HTML. A shared layout wraps every page, which is where [scripts go](doc:optimizely-cms/setup/add-scripts).
- **Content areas** hold blocks that editors arrange.
- **Visitor groups** (called audiences in newer documentation) show different content to different visitors.

## Data Layer with Content Properties

Optimizely CMS pages are strongly typed content models. Push page properties to the data layer from the Razor view:

```cshtml
@* Views/StandardPage/Index.cshtml *@
@model StandardPageViewModel

<script>
    window.dataLayer = window.dataLayer || [];
    dataLayer.push({
        'page_type': '@Model.CurrentPage.GetOriginalType().Name',
        'content_id': '@Model.CurrentPage.ContentLink.ID',
        'content_name': '@Html.Raw(Model.CurrentPage.Name.Replace("'", "\\'"))',
        'language': '@Model.CurrentPage.Language.Name',
        'published_date': '@Model.CurrentPage.StartPublish?.ToString("yyyy-MM-dd")',
        'content_area_count': @(Model.CurrentPage.MainContentArea?.FilteredItems?.Count() ?? 0)
    });
</script>
```

### Data Layer from a View Component

For a reusable analytics component across all page types:

```csharp
// ViewComponents/AnalyticsDataLayerViewComponent.cs
public class AnalyticsDataLayerViewComponent : ViewComponent
{
    private readonly IContentLoader _contentLoader;
    private readonly IPageRouteHelper _pageRouteHelper;

    public AnalyticsDataLayerViewComponent(
        IContentLoader contentLoader,
        IPageRouteHelper pageRouteHelper)
    {
        _contentLoader = contentLoader;
        _pageRouteHelper = pageRouteHelper;
    }

    public IViewComponentResult Invoke()
    {
        var currentPage = _pageRouteHelper.Page;
        if (currentPage == null) return Content(string.Empty);

        var model = new AnalyticsModel
        {
            PageType = currentPage.GetOriginalType().Name,
            ContentId = currentPage.ContentLink.ID,
            PageName = currentPage.Name,
            Language = currentPage.Language.Name,
            PublishDate = (currentPage as IVersionable)?.StartPublish?.ToString("yyyy-MM-dd")
        };

        return View(model);
    }
}
```

Use it in the layout:

```cshtml
@* _Layout.cshtml *@
@await Component.InvokeAsync("AnalyticsDataLayer")
```

---

## Content Area Block Tracking

Optimizely's Content Areas render editor-configured blocks. Track which blocks are displayed and their position:

```cshtml
@* Views/Shared/Blocks/_BlockWrapper.cshtml *@
@model IContent

<div class="block-wrapper"
     data-block-type="@Model.GetOriginalType().Name"
     data-block-id="@Model.ContentLink.ID"
     data-block-name="@Model.Name">
    @Html.PropertyFor(m => m)
</div>

<script>
    window.dataLayer = window.dataLayer || [];
    dataLayer.push({
        'event': 'block_impression',
        'block_type': '@Model.GetOriginalType().Name',
        'block_id': '@Model.ContentLink.ID',
        'block_name': '@Html.Raw(Model.Name.Replace("'", "\\'"))'
    });
</script>
```

For visibility-based tracking, use an IntersectionObserver on block wrappers rather than firing events on render. This prevents inflating impression counts for blocks below the fold.

---

## Visitor group analytics

The [Google Analytics add-on](doc:optimizely-cms/with/google-analytics) can send an event when a visitor matches a group, with no code. Tick **Statistics** on each group you want to see.

## Optimizely Commerce Tracking

For sites using Optimizely Commerce (B2C or B2B Commerce), track ecommerce events through the Commerce API events:

```csharp
// Services/CommerceAnalyticsService.cs
[ServiceConfiguration(typeof(ICommerceAnalyticsService))]
public class CommerceAnalyticsService : ICommerceAnalyticsService
{
    public string GeneratePurchaseDataLayer(IPurchaseOrder order)
    {
        var items = order.GetAllLineItems().Select(li => new {
            item_id = li.Code,
            item_name = li.DisplayName,
            price = li.PlacedPrice,
            quantity = (int)li.Quantity
        });

        var data = new {
            @event = "purchase",
            ecommerce = new {
                transaction_id = order.OrderNumber,
                value = order.GetTotal().Amount,
                currency = order.Currency.CurrencyCode,
                tax = order.GetTaxTotal().Amount,
                shipping = order.GetShippingTotal().Amount,
                items
            }
        };

        return System.Text.Json.JsonSerializer.Serialize(data);
    }
}
```

Output on the order confirmation page:

```cshtml
@* Views/Checkout/OrderConfirmation.cshtml *@
@inject ICommerceAnalyticsService AnalyticsService

<script>
    window.dataLayer = window.dataLayer || [];
    dataLayer.push(@Html.Raw(AnalyticsService.GeneratePurchaseDataLayer(Model.Order)));
</script>
```

---

## Common Errors

| Error | Cause | Fix |
|---|---|---|
| Data layer values HTML-encoded | Razor auto-escapes output with `@` syntax | Use `@Html.Raw()` for JSON output, but sanitize input to prevent XSS |
| Scripts missing in edit mode | Layout conditional skips analytics in CMS preview | Intended. Use `IContextModeResolver` to check the mode on CMS 12 and later |
| Content Area blocks fire events on every render | No deduplication for blocks rendered multiple times | Track block impressions with IntersectionObserver, not inline scripts |
| Commerce events fire for test orders | Development orders trigger purchase events | Check environment configuration or order status before pushing events |
| Localized content sends wrong language | Using browser language instead of content language | Use `currentPage.Language.Name` from the content model, not `Request.Headers` |
| GTM not loading on specific page types | Custom page controllers do not use the shared layout | Ensure all controllers return views that reference `_Layout.cshtml` |
| Slow page load from inline scripts | Multiple data layer pushes in synchronous script blocks | Combine all pushes into a single script block at the end of `<body>` |
| Block tracking counts hidden blocks | Collapsed or conditionally hidden Content Area blocks still render | Check `offsetParent !== null` or use `display` CSS property before tracking |

---

## Caching

Output caching stores the finished HTML. Values printed into a cached page are those of the first visitor. Load anything personal from the browser instead.
