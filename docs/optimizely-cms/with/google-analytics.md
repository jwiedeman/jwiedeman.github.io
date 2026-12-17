---
title: Google Analytics on Optimizely CMS
summary: Optimizely's free add-on places the GA4 tag in the footer, tracks links and visitor groups, and shows reports to editors; commerce events still need code.
status: reviewed
checked: 2026-12-16
sources:
  - https://docs.developers.optimizely.com/content-management-system/docs/google-analytics-for-optimizely
  - https://nuget.optimizely.com/packages/episerver.googleanalytics/
---

Optimizely has its own add-on, **Google Analytics for Optimizely** (`EPiServer.GoogleAnalytics`), at no extra license fee. Match the version to the CMS: 4.2.0 for CMS 12, 13.0.0 for CMS 13.

Choose it when editors should see page statistics inside the CMS, or when you want to report on visitor groups. Choose a plain tag in the layout when you need control over the tag's configuration.

## Set it up

1. Install the NuGet package and deploy.
2. Go to **Addons → Google Analytics → Admin → Configure Tracking**.
3. Enter the measurement ID for all sites, or one per site.
4. Choose **Google Analytics 4** or **Custom Tracking Script**, and save.
5. Remove any Google tag from the layout, or every page counts twice.

The layout must contain `@Html.RequiredClientResources("Footer")`. Without it the add-on prints nothing and shows no error.

## What the standard mode does

- Prints the tag in the **footer**. Visitors who leave before the page finishes loading may be missed.
- Can record external, email and download links, logins, the page's author, and visitor group matches. Visitor groups also need **Statistics** ticked on each group.
- Can leave out chosen roles, which keeps editors' visits out of the data.
- Cannot be edited. To change the snippet you must switch to custom mode, and then you maintain the whole script.

Its "Track form postings" option refers to XForms, the old form system. Do not expect it to record Optimizely Forms.

## Commerce

The add-on does **not** send store events by itself. Optimizely's documentation says so plainly: carts and checkouts differ too much between projects. The `EPiServer.GoogleAnalytics.Commerce` package gives developers helpers, and they call them from your own controllers:

```csharp
HttpContext.AddAnalyticsCustom("view_item", true, data);
```

The second argument clears the event after one page. Set it to `false` and the event repeats on every later page of the session.

## Two tags on one page

This happens when the layout still has a hand-placed tag, or when you print the add-on's script yourself while the Footer area also renders. In the second case, set the add-on to **Custom Tracking Script**.
