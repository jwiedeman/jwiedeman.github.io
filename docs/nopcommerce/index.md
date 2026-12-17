---
title: nopCommerce
summary: Free, source-available ecommerce platform for ASP.NET Core that you host and extend with plugins.
status: imported
---

nopCommerce is a free store platform written in C# on ASP.NET Core. You host it yourself and have the full source code. One installation can run several stores with their own domains and catalogs.

It suits a business that already works with .NET, or needs business-to-business features and deep changes. Without a developer to look after hosting and upgrades, a hosted platform costs less overall.

How it works:

- **Razor views** print the pages. `_Root.Head.cshtml` holds the `<head>`, and `_Root.cshtml` the page frame.
- **Widget zones** are named places in those views, such as `head_html_tag` and `checkout_completed_top`.
- **Plugins** add features and can print into widget zones without editing core files. Google Analytics and Facebook Pixel plugins are included.
- **Themes** replace views and styles.

For outside code, see [Add scripts and tags](doc:nopcommerce/setup/add-scripts). The bundled [Google Analytics](doc:nopcommerce/with/google-analytics) and [Facebook Pixel](doc:nopcommerce/with/meta-ads) plugins have gaps to know about first.

## Data Layer Implementation

### Page-Level Data via ViewComponent

Create a view component that pushes page metadata to `window.dataLayer` before GTM loads. Register it in the `head_html_tag` widget zone with a lower display order than the GTM component:

```csharp
public class DataLayerViewComponent : NopViewComponent
{
    private readonly IWorkContext _workContext;
    private readonly IStoreContext _storeContext;
    private readonly ICategoryService _categoryService;

    public DataLayerViewComponent(
        IWorkContext workContext,
        IStoreContext storeContext,
        ICategoryService categoryService)
    {
        _workContext = workContext;
        _storeContext = storeContext;
        _categoryService = categoryService;
    }

    public async Task<IViewComponentResult> InvokeAsync(string widgetZone)
    {
        var customer = await _workContext.GetCurrentCustomerAsync();
        var store = await _storeContext.GetCurrentStoreAsync();
        var language = await _workContext.GetWorkingLanguageAsync();
        var currency = await _workContext.GetWorkingCurrencyAsync();

        var model = new DataLayerModel
        {
            PageLanguage = language.LanguageCulture,
            StoreName = store.Name,
            CurrencyCode = currency.CurrencyCode,
            CustomerRole = customer.IsGuest()
                ? "guest"
                : string.Join(",", (await customer.GetCustomerRolesAsync()).Select(r => r.Name)),
            IsRegistered = customer.IsRegistered()
        };

        return View("~/Plugins/Widgets.GoogleTagManager/Views/DataLayer.cshtml", model);
    }
}
```

The Razor view renders the push:

```html
<!-- Views/DataLayer.cshtml -->
@model DataLayerModel
<script>
window.dataLayer = window.dataLayer || [];
window.dataLayer.push({
    'pageLanguage': '@Model.PageLanguage',
    'storeName': '@Model.StoreName',
    'currencyCode': '@Model.CurrencyCode',
    'customerRole': '@Model.CustomerRole',
    'isRegistered': @Model.IsRegistered.ToString().ToLower()
});
</script>
```

### Product Page Data Layer

For product detail pages, use an `IConsumer<EntityInsertedEvent<Product>>` pattern or a view component that detects the current route. In nopCommerce, product pages use the `ProductDetails` action. Inject product data using an action filter or by extending the product detail view component:

```csharp
public class ProductDataLayerViewComponent : NopViewComponent
{
    private readonly IProductService _productService;
    private readonly IHttpContextAccessor _httpContextAccessor;

    public ProductDataLayerViewComponent(
        IProductService productService,
        IHttpContextAccessor httpContextAccessor)
    {
        _productService = productService;
        _httpContextAccessor = httpContextAccessor;
    }

    public async Task<IViewComponentResult> InvokeAsync(string widgetZone)
    {
        var routeData = _httpContextAccessor.HttpContext?.GetRouteData();
        if (routeData?.Values["controller"]?.ToString() != "Product" ||
            routeData?.Values["action"]?.ToString() != "ProductDetails")
            return Content(string.Empty);

        var productId = Convert.ToInt32(routeData.Values["productId"]);
        var product = await _productService.GetProductByIdAsync(productId);
        if (product == null)
            return Content(string.Empty);

        var model = new ProductDataLayerModel
        {
            ItemId = product.Sku ?? product.Id.ToString(),
            ItemName = product.Name,
            Price = product.Price,
            Category = "" // resolve via ICategoryService
        };

        return View("~/Plugins/Widgets.GoogleTagManager/Views/ProductDataLayer.cshtml", model);
    }
}
```

```html
<!-- Views/ProductDataLayer.cshtml -->
@model ProductDataLayerModel
<script>
window.dataLayer = window.dataLayer || [];
window.dataLayer.push({
    'event': 'view_item',
    'ecommerce': {
        'currency': '@ViewBag.CurrencyCode',
        'value': @Model.Price,
        'items': [{
            'item_id': '@Model.ItemId',
            'item_name': '@Html.Raw(Model.ItemName.Replace("'", "\\'"))',
            'price': @Model.Price,
            'item_category': '@Model.Category'
        }]
    }
});
</script>
```

## E-commerce Tracking

nopCommerce fires domain events throughout the order lifecycle. Use `IConsumer<T>` to subscribe to these events and push ecommerce data.

### Order Confirmation (Purchase Event)

Create a view component for the `checkout_completed_top` widget zone on the checkout completed page:

```csharp
public class PurchaseDataLayerViewComponent : NopViewComponent
{
    private readonly IOrderService _orderService;
    private readonly IWorkContext _workContext;

    public PurchaseDataLayerViewComponent(
        IOrderService orderService,
        IWorkContext workContext)
    {
        _orderService = orderService;
        _workContext = workContext;
    }

    public async Task<IViewComponentResult> InvokeAsync(string widgetZone)
    {
        var customer = await _workContext.GetCurrentCustomerAsync();
        var orders = await _orderService.SearchOrdersAsync(
            customerId: customer.Id,
            pageSize: 1);

        var order = orders.FirstOrDefault();
        if (order == null)
            return Content(string.Empty);

        var orderItems = await _orderService.GetOrderItemsAsync(order.Id);
        var items = new List<OrderItemDataModel>();

        foreach (var item in orderItems)
        {
            var product = await _productService.GetProductByIdAsync(item.ProductId);
            items.Add(new OrderItemDataModel
            {
                ItemId = product.Sku ?? product.Id.ToString(),
                ItemName = product.Name,
                Price = item.UnitPriceExclTax,
                Quantity = item.Quantity
            });
        }

        var model = new PurchaseDataLayerModel
        {
            TransactionId = order.CustomOrderNumber,
            Value = order.OrderTotal,
            Tax = order.OrderTax,
            Shipping = order.OrderShippingExclTax,
            Currency = order.CustomerCurrencyCode,
            Items = items
        };

        return View("~/Plugins/Widgets.GoogleTagManager/Views/PurchaseDataLayer.cshtml", model);
    }
}
```

```html
<!-- Views/PurchaseDataLayer.cshtml -->
@model PurchaseDataLayerModel
<script>
window.dataLayer = window.dataLayer || [];
window.dataLayer.push({
    'event': 'purchase',
    'ecommerce': {
        'transaction_id': '@Model.TransactionId',
        'value': @Model.Value,
        'tax': @Model.Tax,
        'shipping': @Model.Shipping,
        'currency': '@Model.Currency',
        'items': [
            @for (int i = 0; i < Model.Items.Count; i++)
            {
                var item = Model.Items[i];
                <text>{
                    'item_id': '@item.ItemId',
                    'item_name': '@Html.Raw(item.ItemName.Replace("'", "\\'"))',
                    'price': @item.Price,
                    'quantity': @item.Quantity
                }@(i < Model.Items.Count - 1 ? "," : "")</text>
            }
        ]
    }
});
</script>
```

## Common Issues

| Issue | Cause | Fix |
|-------|-------|-----|
| GTM container not loading on certain pages | Widget zone `head_html_tag` is missing from a custom theme's `_Root.Head.cshtml` | Verify your theme layout includes the `PublicWidgetZones.HeadHtmlTag` widget call inside `<head>` |
| Data layer values are stale or identical across pages | nopCommerce response caching serves the same HTML for different page states | Add `VaryByQueryKeys` or custom cache profiles that account for product/category context; consider client-side data layer population via AJAX |
| Purchase event fires twice | Customer refreshes the order confirmation page | Add a check using `localStorage` or a session flag: only push the `purchase` event once per order ID |
| Plugin widget zone scripts render after GTM | Widget zone display order is not set; default ordering places your data layer after the GTM container | Set `DisplayOrder` in your widget registration to ensure data layer components render before GTM |
| Multi-store tracking sends all data to one GA4 property | Plugin settings are not store-scoped | Use `ISettingService.SaveSettingOverridablePerStore()` to store different container IDs per store |

## Platform-Specific Considerations

**Multi-store architecture.** nopCommerce supports multiple stores from a single installation. Each store can have its own domain, theme, and catalog. Analytics plugins must be store-aware: use `ISettingService` with store scope to configure separate tracking IDs per store. The `IStoreContext.GetCurrentStoreAsync()` method identifies which store the current request belongs to.

**Plugin installation and updates.** Plugins live in `Presentation/Nop.Web/Plugins/` and are discovered at startup. After installing a new analytics plugin, restart the application. In production, this means redeploying the application or restarting the IIS app pool / Kestrel process. Hot-reloading plugins is not supported.

**NopCommerce admin configuration panel.** Build a configuration page for your analytics plugin by creating a controller that inherits from `BasePluginController` and a model class. Register the configuration URL in your plugin's `GetConfigurationPageUrl()` override. This lets store administrators manage tracking IDs without touching code.

**Scheduled tasks.** nopCommerce has a built-in task scheduler (`IScheduleTaskService`). For server-side analytics (sending Measurement Protocol hits), register a scheduled task that batches and sends events. This avoids blocking the request pipeline.

**Razor view engine caching.** Compiled Razor views are cached in memory. Changes to `.cshtml` files in plugin directories require an application restart to take effect. During development, set `"RazorCompileOnPublish": false` in your plugin's project file.

**Hosting on IIS vs Kestrel.** IIS deployments use an application pool with recycling. Pool recycling clears in-memory state, including any analytics event queues. If you buffer events server-side, persist them to the database before the pool recycles. Kestrel deployments behind a reverse proxy (Nginx, Caddy) do not have this issue unless the process is restarted.
