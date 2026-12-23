---
title: Google Analytics on Optimizely CMS
summary: Optimizely's own add-on places the GA4 tag in the footer, can track links and visitor groups, and shows reports to editors; commerce events still need code.
status: proven
checked: 2026-12-22
sources:
  - url: https://docs.optimizely.com/cms-12/docs/google-analytics-for-optimizely
    quotes:
      - 'No additional license fee.'
      - 'editors and marketers can follow the statistics on the dashboard for the entire website and in edit view for each page'
      - 'selecting Addons > Google Analytics > Admin'
      - 'Select the Configure Tracking tab.'
      - 'All websites in an enterprise installation will use the same Measurement ID.'
      - 'With this option, you cannot modify the generated tracking script added to the page''s footer.'
      - 'You can also add a custom script to support Google Tag Manager instead.'
      - 'Remove existing tracking scripts on your website to avoid duplicated tracking scripts running on your website'
      - 'If you use MVC, make sure you have the following code somewhere in your body tag: @Html.RequiredClientResources("Footer")'
      - 'If you do not use the RequiredClientResources registration, you need to render the script yourself'
      - 'use the "Custom Tracking Script" setting for the add-on, or you will get two tracking scripts on your page'
      - 'Track everything except for selected roles - Renders tracking for all visits except for visits by users with the selected roles.'
      - 'you can track external links and convert them to virtual links as page views on the site, starting with "/external/"'
      - 'the Statistics check box must be selected for your website''s visitor groups'
      - 'Track form postings - Tracks form postings as an event (XForms).'
      - 'Track authors - Tracks a user creating a page as a custom property.'
      - 'You must manually declare these required roles and assign them to the appropriate accounts for websites (such as QuickSilver) with a claims security provider'
      - 'the Google Analytics for Optimizely add-on cannot add ecommerce tracking script automatically to the page'
      - 'context.AddAnalyticsCustom("view_item", true, dict);'
      - 'If you set it to false, the interaction is added to the session, and rendered on subsequent requests to all pages.'
      - 'return new AnalyticsInteraction("add_to_cart", dict) {'
      - 'var ai = GetAddProduct(item, ((IPurchaseOrder) order).Currency); context.AddAnalyticsInteraction(ai);'
      - 'item.GetExtendedPrice(new Mediachase.Commerce.Currency(currency)).Amount'
      - 'You can extend the generated script by adding AnalyticsInteraction objects or using a class implementing the IPluginScript class registered with the service locator.'
      - 'using EPiServer.GoogleAnalytics.Commerce.Helpers;'
      - 'will render the correct script for Classic and Universal Analytics using the Ecommerce plugin'
  - url: https://nuget.optimizely.com/packages/episerver.googleanalytics/
    quotes:
      - 'EPiServer.GoogleAnalytics 13.0.0 - Optimizely Nuget'
      - 'EPiServer.CMS.UI.Core (>= 13.5.0 && < 14.0.0)'
  - url: https://nuget.optimizely.com/packages/episerver.googleanalytics/4.2.0
    quotes:
      - 'EPiServer.CMS.UI.Core (>= 12.10.0 && < 13.0.0)'
  - url: https://docs.optimizely.com/cms-13/docs/audiences
    quotes:
      - 'Select Enable statistics to track audience performance.'
  - url: https://docs.optimizely.com/cms-12/docs/xforms-legacy-functionality
    quotes:
      - 'XForms are deprecated. Use Optimizely Forms instead.'
      - 'XForms applies to Optimizely Content Management System (CMS) versions 10 and 11'
  - url: https://nuget.optimizely.com/packages/episerver.googleanalytics.commerce/
    quotes:
      - 'EPiServer.GoogleAnalytics.Commerce 13.0.0 - Optimizely Nuget'
  - url: https://developers.google.com/analytics/devguides/collection/ga4/reference/events
    quotes:
      - 'The monetary unit price of the item, in units of the specified currency'
      - 'If you set value then currency is required for revenue metrics to be computed accurately.'
---

Optimizely has its own add-on, **Google Analytics for Optimizely**, at no extra license fee.[^1] The package is `EPiServer.GoogleAnalytics`. Version 4.2.0 is for CMS 12[^3] and 13.0.0 is for CMS 13. The latter needs version 13.5 or later of the `EPiServer.CMS.UI.Core` package.[^2]

Choose it when editors should see page statistics inside the CMS,[^1] or when you want to report on visitor groups. Choose a plain tag in [the layout](doc:optimizely-cms/setup/add-scripts) when you need control over the tag's configuration, or when it has to load early.

Optimizely's guide to the add-on is written for CMS 12. In December 2026 we found no separate one for CMS 13, so menu names there may differ.

## Set it up

1. Install the NuGet package and deploy.
2. Check that the layout contains `@Html.RequiredClientResources("Footer")` inside the body, or its [newer form](doc:optimizely-cms/setup/add-scripts#as-a-client-resource). This is where the add-on prints its script.[^1]
3. Go to **Addons → Google Analytics → Admin** and open the **Configure Tracking** tab.[^1]
4. Enter the measurement ID, either for all sites at once or one per site.[^1]
5. Under **Script options**, choose **Google Analytics 4** or **Custom Tracking Script**, and save.[^1]
6. Remove any Google tag from the layout, or every page counts twice.[^1]

If the **Admin** screen is closed to you, the site may use a claims-based login such as ASP.NET Identity. The add-on's own roles then have to be declared by hand.[^1]

## What the standard mode does

From Optimizely's guide:[^1]

- It prints the tag in the **footer**. Visitors who leave before the page has loaded that far are not counted.
- It can record clicks on external, email and download links, logins, and the author of the page.
- It can turn clicks on external links into page views that start with `/external/`. This raises your page view total, so leave it off unless you need it.
- It can send an event when a visitor matches a visitor group. Each group also needs **Statistics** ticked. In CMS 13, where groups are called audiences, the box is **Enable statistics**.[^4]
- It can leave out visits by chosen roles. Use this to keep your editors out of the data.
- The script cannot be edited in the settings. A developer can add to it in code with an `IPluginScript` class. To replace it you switch to custom mode, and then you maintain the whole script yourself. That mode also accepts a Tag Manager container.

**Track form postings** refers to XForms,[^1] the deprecated form system of CMS 10 and 11.[^5] Do not expect it to record Optimizely Forms. For those, [listen for the form's own event](doc:optimizely-cms/troubleshoot/events-not-firing#optimizely-forms-submissions).

The guide does not mention consent. If you need [consent mode](doc:concepts/consent-and-privacy/consent-mode-v2), print the default consent command in the head yourself, above everything the add-on adds.

## Commerce events need code

The add-on does **not** send store events by itself, because carts and checkouts differ between projects. Developers add each one from their own controllers with a helper:[^1]

```csharp
HttpContext.AddAnalyticsCustom("view_item", true, data);
```

The second argument matters. With `true` the event is printed once. With `false` it is kept in the session and printed again on every later page.[^1]

For orders there is also `AddAnalyticsTransaction`, in the separate `EPiServer.GoogleAnalytics.Commerce` package.[^6] The guide describes its output only for Classic and Universal Analytics,[^1] so do not count on it for GA4.

The guide includes a purchase sample for GA4. Read it critically before you copy it, because as printed in December 2026:

- It adds an `add_to_cart` event for every line of the order, next to the `purchase` event.[^1] Your cart additions would rise with each sale. Leave that call out.
- It sends each line's *extended* price as the item's `price`.[^1] Google wants the price of one unit,[^7] so check an order with a quantity above one.

Send the currency with every event that has a value. Google needs it to compute revenue correctly.[^7]

## Two tags on one page

There are two usual causes. Either the layout still has a tag placed by hand, or your code prints the add-on's script itself while the `Footer` area prints it too. In the second case, set the add-on to **Custom Tracking Script**.[^1]
