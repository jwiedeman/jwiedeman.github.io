---
title: Slow loading (LCP)
summary: Speed up NopCommerce LCP by configuring IIS/Kestrel response compression, enabling output caching, and optimizing product image sizes.
status: imported
order: 3
---

Improve Largest Contentful Paint (LCP) for your NopCommerce store to boost Core Web Vitals scores, enhance user experience, and improve SEO rankings with .NET-specific optimizations.

## Understanding LCP in NopCommerce

### What is LCP?

**Largest Contentful Paint (LCP)** measures how long it takes for the largest visible content element to render. For NopCommerce stores, this is typically:

- **Homepage**: Hero banner, featured product slider
- **Category Pages**: First product image in grid
- **Product Pages**: Main product image
- **Search Results**: First product thumbnail

### LCP Scoring Thresholds

| Score | Range | User Experience |
|-------|-------|----------------|
| Good | ≤ 2.5s | Fast, excellent |
| Needs Improvement | 2.5s - 4.0s | Acceptable |
| Poor | > 4.0s | Slow, needs optimization |

### Common LCP Elements

```javascript
// Identify your LCP element in browser console
new PerformanceObserver((list) => {
  const entries = list.getEntries();
  const lastEntry = entries[entries.length - 1];
  console.log('LCP Element:', lastEntry.element);
  console.log('LCP Time:', lastEntry.renderTime || lastEntry.loadTime);
  console.log('LCP Size:', lastEntry.size);
}).observe({entryTypes: ['largest-contentful-paint']});
```

## Measuring LCP on NopCommerce

### Testing Tools

**1. Google PageSpeed Insights**
- URL: [pagespeed.web.dev](https://pagespeed.web.dev)
- Enter your NopCommerce URL
- Check "Largest Contentful Paint" metric
- Review specific recommendations

**2. Chrome DevTools**
- Open DevTools (F12)
- Go to **Lighthouse** tab
- Run Performance audit
- Analyze LCP metric and opportunities

**3. Application Insights (Azure)**
- Real user monitoring for .NET applications
- Track actual LCP from real users
- Correlate with server performance

## NopCommerce-Specific LCP Issues

### 1. Unoptimized Product Images

**Problem:** Large product images slow LCP significantly.

**NopCommerce Default Behavior:**
- Stores multiple image sizes in `/images/thumbs/`
- Original uploads often uncompressed
- No automatic modern format conversion
- Limited lazy loading implementation

**Solution A: Configure Image Settings**

```
Administration > Configuration > Settings > Media settings
```

**Recommended Settings:**

```
Product thumb picture size: 415x415
Product details picture size: 550x550
Category thumb picture size: 450x450
Maximum image size: 2048
Default image quality: 85
Multiple thumb directories: Enabled
Use WebP: Enabled (plugin required)
```

**Solution B: Image Optimization Plugin**

Popular NopCommerce image optimization plugins:
- **Nop.Plugin.Misc.WebP** - WebP conversion
- **ImageResizer.Plugins.NopCommerce** - Advanced image optimization
- **TinyPNG NopCommerce** - Compression service integration

**Solution C: Manual Optimization Before Upload**

```powershell
# PowerShell script for batch image optimization
$images = Get-ChildItem "C:\ProductImages\" -Filter *.jpg

foreach ($img in $images) {
    # Using ImageMagick
    & magick convert $img.FullName -quality 85 -strip -resize "2048x2048>" $img.FullName
}
```

**Solution D: Implement WebP with Picture Element**

Modify `/Themes/YourTheme/Views/Catalog/_ProductBox.cshtml`:

```cshtml
@model ProductOverviewModel

<div class="product-item">
    <div class="picture">
        <a href="@Url.RouteUrl("Product", new { SeName = Model.SeName })">
            <picture>
                @{
                    var webpUrl = Model.DefaultPictureModel.ImageUrl.Replace(".jpg", ".webp").Replace(".png", ".webp");
                }
                <source srcset="@webpUrl" type="image/webp">
                <source srcset="@Model.DefaultPictureModel.ImageUrl" type="image/jpeg">
                <img src="@Model.DefaultPictureModel.ImageUrl"
                     alt="@Model.DefaultPictureModel.AlternateText"
                     title="@Model.DefaultPictureModel.Title"
                     loading="lazy"
                     width="@Model.DefaultPictureModel.ThumbImageWidth"
                     height="@Model.DefaultPictureModel.ThumbImageHeight" />
            </picture>
        </a>
    </div>
</div>
```

### 2. Slow Server Response Time (TTFB)

**Problem:** NopCommerce page generation takes too long.

**Measure TTFB:**

```powershell
# PowerShell
Measure-Command { Invoke-WebRequest "https://yourstore.com" }

# Should be < 600ms
```

**Solution A: Upgrade to .NET 6/7/8**

NopCommerce 4.60+ supports .NET 6/7 with significant performance improvements:

```bash
# Check current .NET version
dotnet --version

# Update to latest .NET SDK
# Download from https://dotnet.microsoft.com/download
```

**Benefits of newer .NET:**
- 30-40% faster request processing
- Improved garbage collection
- Better async/await performance
- Enhanced JIT compilation

**Solution B: Enable Output Caching**

```csharp
// Startup.cs or Program.cs (NopCommerce 4.60+)
public void ConfigureServices(IServiceCollection services)
{
    services.AddResponseCaching();
    services.AddMemoryCache();
}

public void Configure(IApplicationBuilder app)
{
    app.UseResponseCaching();
}
```

**Solution C: Configure NopCommerce Caching**

```
Administration > Configuration > Settings > App settings (advanced)
```

**Enable these settings:**

```json
{
  "CacheConfig": {
    "DefaultCacheTime": 60,
    "ShortTermCacheTime": 3,
    "BundledFilesCacheTime": 120
  },
  "CommonConfig": {
    "UseResponseCompression": true,
    "StaticFilesCacheControl": "public,max-age=31536000",
    "UseSessionStateTempDataProvider": false
  },
  "HostingConfig": {
    "UseProxy": false,
    "ForwardedHttpHeader": "X-FORWARDED-FOR"
  }
}
```

**Solution D: Database Optimization**

```sql
-- SQL Server optimization for NopCommerce
-- Update statistics
UPDATE STATISTICS [dbo].[Product] WITH FULLSCAN;
UPDATE STATISTICS [dbo].[Category] WITH FULLSCAN;
UPDATE STATISTICS [dbo].[Product_Category_Mapping] WITH FULLSCAN;
UPDATE STATISTICS [dbo].[UrlRecord] WITH FULLSCAN;

-- Add missing indexes
CREATE NONCLUSTERED INDEX [IX_Product_Published_Deleted]
ON [dbo].[Product] ([Published], [Deleted])
INCLUDE ([Id], [Name], [Price], [CreatedOnUtc]);

CREATE NONCLUSTERED INDEX [IX_UrlRecord_Slug_Active]
ON [dbo].[UrlRecord] ([Slug], [IsActive])
INCLUDE ([EntityId], [EntityName]);

-- Rebuild fragmented indexes
ALTER INDEX ALL ON [dbo].[Product] REBUILD;
ALTER INDEX ALL ON [dbo].[Category] REBUILD;
```

**Solution E: Implement Redis Cache**

**Install Redis:**

```powershell
# Install Redis for Windows
choco install redis-64

# Or use Docker
docker run -d -p 6379:6379 --name redis redis:latest
```

**Configure NopCommerce for Redis:**

Install NuGet package:

```bash
dotnet add package Nop.Plugin.Misc.RedisCache
```

Configure in `appsettings.json`:

```json
{
  "Redis": {
    "Enabled": true,
    "ConnectionString": "127.0.0.1:6379,ssl=False",
    "DatabaseId": 1,
    "UseLuaScripts": true
  }
}
```

### 3. Render-Blocking Resources

**Problem:** CSS and JavaScript files block page rendering.

**Solution A: Defer Non-Critical CSS**

Modify `/Themes/YourTheme/Views/Shared/_Root.Head.cshtml`:

```cshtml
@* Critical CSS inline *@
<style>
    /* Above-the-fold critical styles */
    body { margin: 0; font-family: Arial, sans-serif; }
    .header { background: #fff; padding: 20px; }
    .product-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(250px, 1fr)); gap: 20px; }
</style>

@* Defer non-critical CSS *@
<link rel="preload" href="~/css/styles.css" as="style" onload="this.onload=null;this.rel='stylesheet'">
<noscript><link rel="stylesheet" href="~/css/styles.css"></noscript>
```

**Solution B: Bundle and Minify**

Configure in `Startup.cs`:

```csharp
public void ConfigureServices(IServiceCollection services)
{
    services.AddWebOptimizer(pipeline =>
    {
        // Minify CSS
        pipeline.MinifyCssFiles("css/**/*.css");

        // Minify JavaScript
        pipeline.MinifyJsFiles("scripts/**/*.js");

        // Bundle critical CSS
        pipeline.AddCssBundle("/css/critical.css",
            "css/base.css",
            "css/layout.css",
            "css/header.css"
        ).UseContentRoot();
    });
}
```

**Solution C: Async/Defer JavaScript**

```cshtml
@* Defer all scripts *@
<script src="~/scripts/site.js" defer></script>

@* Or async for independent scripts *@
<script src="~/scripts/analytics.js" async></script>
```

### 4. Large Hero Images/Sliders

**Problem:** Homepage sliders with large images slow LCP.

**Solution A: Optimize Slider Images**

Target sizes:
- **Desktop hero**: 200-300KB max (1920x800)
- **Mobile hero**: 100-150KB max (768x400)
- **Format**: WebP with JPG fallback

**Solution B: Responsive Images in Slider**

Modify slider plugin view (`/Plugins/Widgets.NivoSlider/Views/PublicInfo.cshtml`):

```cshtml
@foreach (var slide in Model.Slides)
{
    <picture>
        <source media="(max-width: 768px)"
                srcset="@slide.PictureUrl.Replace(".jpg", "-mobile.webp")"
                type="image/webp">
        <source media="(max-width: 768px)"
                srcset="@slide.PictureUrl.Replace(".jpg", "-mobile.jpg")"
                type="image/jpeg">
        <source srcset="@slide.PictureUrl.Replace(".jpg", ".webp")"
                type="image/webp">
        <img src="@slide.PictureUrl"
             alt="@slide.Text"
             width="1920"
             height="800"
             fetchpriority="high" />
    </picture>
}
```

**Solution C: Preload Hero Image**

```cshtml
@* In head section *@
<link rel="preload"
      as="image"
      href="~/images/hero-banner.webp"
      type="image/webp"
      fetchpriority="high">
```

## IIS Configuration for LCP

### Enable Compression

Edit `web.config`:

```xml
<configuration>
  <system.webServer>
    <!-- Enable dynamic compression -->
    <urlCompression doStaticCompression="true" doDynamicCompression="true" />

    <!-- Configure compression -->
    <httpCompression directory="%SystemDrive%\inetpub\temp\IIS Temporary Compressed Files">
      <scheme name="gzip" dll="%Windir%\system32\inetsrv\gzip.dll" />
      <dynamicTypes>
        <add mimeType="text/*" enabled="true" />
        <add mimeType="message/*" enabled="true" />
        <add mimeType="application/javascript" enabled="true" />
        <add mimeType="application/json" enabled="true" />
        <add encoding="*" enabled="false" />
      </dynamicTypes>
      <staticTypes>
        <add mimeType="text/*" enabled="true" />
        <add mimeType="message/*" enabled="true" />
        <add mimeType="application/javascript" enabled="true" />
        <add mimeType="application/json" enabled="true" />
        <add mimeType="*/*" enabled="false" />
      </staticTypes>
    </httpCompression>

    <!-- Static content caching -->
    <staticContent>
      <clientCache cacheControlMode="UseMaxAge" cacheControlMaxAge="365.00:00:00" />

      <!-- Add WebP MIME type -->
      <remove fileExtension=".webp" />
      <mimeMap fileExtension=".webp" mimeType="image/webp" />
    </staticContent>

    <!-- Add headers for performance -->
    <httpProtocol>
      <customHeaders>
        <add name="Cache-Control" value="public, max-age=31536000" />
      </customHeaders>
    </httpProtocol>
  </system.webServer>
</configuration>
```

### Application Pool Optimization

```
IIS Manager > Application Pools > NopCommerceAppPool > Advanced Settings
```

**Recommended settings:**

```
.NET CLR Version: No Managed Code (for .NET Core)
Managed Pipeline Mode: Integrated
Start Mode: AlwaysRunning
Idle Time-out: 0 (never timeout)
Regular Time Interval: 0 (disable recycling)
Maximum Worker Processes: 4 (adjust based on CPU cores)
```

## Kestrel Configuration (Linux/Docker)

If running NopCommerce on Kestrel:

```json
// appsettings.json
{
  "Kestrel": {
    "Limits": {
      "MaxConcurrentConnections": 100,
      "MaxConcurrentUpgradedConnections": 100,
      "MaxRequestBodySize": 10485760,
      "KeepAliveTimeout": "00:02:00",
      "RequestHeadersTimeout": "00:00:30"
    },
    "AddServerHeader": false
  }
}
```

## CDN Integration

### Configure CDN in NopCommerce

```
Administration > Configuration > Settings > App settings (advanced)
```

```json
{
  "CommonConfig": {
    "StaticFilesCacheControl": "public,max-age=31536000",
    "UseStaticFileMiddleware": true
  }
}
```

**Popular CDN Options:**
- **Azure CDN** - Integrated with Azure hosting
- **Cloudflare** - Free tier with image optimization
- **BunnyCDN** - Cost-effective for ecommerce
- **KeyCDN** - Pull zone configuration

**Cloudflare Setup:**

1. Add domain to Cloudflare
2. Update DNS nameservers
3. Enable:
   - Auto Minify (CSS, JS, HTML)
   - Brotli compression
   - Polish (image optimization)
   - Early Hints
4. Create page rules for `/images/*` and `/themes/*`

## Monitoring LCP in Production

### Application Insights

```csharp
// Startup.cs
services.AddApplicationInsightsTelemetry(Configuration["ApplicationInsights:ConnectionString"]);
```

Track custom LCP metric:

```javascript
<script>
    new PerformanceObserver((list) => {
        const entries = list.getEntries();
        const lastEntry = entries[entries.length - 1];

        // Send to Application Insights
        appInsights.trackMetric({
            name: "LCP",
            average: lastEntry.renderTime || lastEntry.loadTime
        });
    }).observe({entryTypes: ['largest-contentful-paint']});
</script>
```

## Quick Wins Checklist

Implement these for immediate LCP improvement:

- [ ] Enable response compression in IIS/Kestrel
- [ ] Configure NopCommerce caching settings
- [ ] Optimize product images (WebP format)
- [ ] Add width/height attributes to images
- [ ] Preload LCP image with `<link rel="preload">`
- [ ] Defer non-critical JavaScript
- [ ] Upgrade to latest .NET version
- [ ] Optimize SQL Server indexes
- [ ] Implement Redis caching
- [ ] Enable browser caching headers
- [ ] Configure CDN for static assets

## Next Steps

- **[CLS Optimization](doc:nopcommerce/troubleshoot/layout-shift)** - Fix layout shift issues
- **[Events Not Firing](doc:nopcommerce/troubleshoot/events-not-firing)** - Debug tracking
- **[GTM Setup](doc:google-tag-manager/setup/install)** - Optimize tracking implementations
