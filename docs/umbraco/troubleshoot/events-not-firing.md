---
title: Events not firing
summary: "Tracking faults that come from Umbraco itself: the wrong layout, encoded values, previews, security headers, cached pages and Umbraco Forms."
status: proven
checked: 2026-12-22
sources:
  - url: https://docs.umbraco.com/umbraco-cms/19.latest/develop-with-umbraco/templating-and-rendering/templates
    quotes:
      - 'Layout = null;'
      - 'When a page that uses a Template with a Layout Template defined is rendered, the HTML of the two templates is merged.'
  - url: https://learn.microsoft.com/en-us/aspnet/core/mvc/views/razor?view=aspnetcore-10.0
    quotes:
      - 'C# expressions that evaluate to a string are HTML encoded.'
      - 'HtmlHelper.Raw output isn''t encoded but rendered as HTML markup.'
  - url: https://docs.umbraco.com/umbraco-cms/19.latest/run-in-production/security/cookies
    quotes:
      - 'Allows a previewed page to act as a published page only on the browser which has initialized previewing.'
  - url: https://docs.umbraco.com/umbraco-cms/19.latest/run-in-production/infrastructure-and-ops/health-check/guides/contentsecuritypolicy
    quotes:
      - 'You can add the header using custom middleware or a third-party library'
      - '$"script-src ''self'' ''nonce-{nonce}''; "'
      - '$"connect-src ''self''; "'
  - url: https://docs.umbraco.com/umbraco-cms/19.latest/develop-with-umbraco/caching/website-output-caching
    quotes:
      - 'the server caches the full rendered HTML response and serves it directly for subsequent requests'
      - 'If personalization is handled client-side via JavaScript, output caching can still be used.'
  - url: https://docs.umbraco.com/umbraco-forms/19.latest/editor/attaching-workflows
    quotes:
      - 'This is implemented via a redirect to the current page, ensuring that the form can''t be accidentally resubmitted.'
      - 'If a value is selected for Go to page, it will be used to redirect to that page once the form has been submitted.'
      - 'This step is labelled Submit message/Go to page'
  - url: https://docs.umbraco.com/umbraco-forms/19.latest/developer/configuration
    quotes:
      - 'a querystring value of formSubmitted=<id of submitted form>, will be used to indicate a form submitted on the previous request'
      - 'AppendQueryStringOnRedirectAfterFormSubmission'
  - url: https://docs.umbraco.com/umbraco-cms/19.latest/run-in-production/security/serverside-sanitizing
    quotes:
      - 'The Rich Text Editor is sanitized on the frontend by default'
  - url: https://github.com/umbraco/Umbraco-CMS/blob/release-19.0.0/src/Umbraco.Web.Common/UmbracoContext/UmbracoContext.cs
    quotes:
      - '_cookieManager.GetCookieValue(Core.Constants.Web.PreviewCookieName)'
      - '_previewing = _previewToken.IsNullOrWhiteSpace() == false;'
order: 2
---

First view the source of the published page while logged out, and search for your tag's domain. That splits the problem in two: the tag is missing, or it is there and something stops it. If an edit to the template never reached the site, see [where to edit and why it may be locked](doc:umbraco/setup/add-scripts#every-page).

## The tag is missing from some pages

Those pages use a different layout. A template gets the shared header only if its `Layout` line names that layout. With `Layout = null` it stands alone.[^1] Open the template of a page that fails, compare that line with one that works, and add the tag to the other layout too.

If somebody pasted the tag into a rich text field, move it to a template. The editor cleans the HTML it is given,[^8] so a script there is not dependable.

## The script stops with an error

Look in the browser console for a syntax error in your data layer. Razor HTML-encodes every value it prints,[^2] which is right for page text and wrong inside a script: a page called `Bob's Bikes` arrives as `Bob&#x27;s Bikes`. Switching to `@Html.Raw` alone turns the encoding off,[^2] and then an apostrophe or a quote mark in a page name ends the string and breaks the script. Let the JSON serializer write the whole object:

```html
@{
    var page = new { pageName = Model.Name, pageType = Model.ContentType.Alias };
}
<script>
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push(@Html.Raw(System.Text.Json.JsonSerializer.Serialize(page)));
</script>
```

We have not run this sample on a live site. Put it above the tag manager snippet.

## It works for visitors but not for you

You are probably still in preview. Umbraco sets a preview cookie in the browser that opened the preview, and the whole site then behaves as a preview for you alone.[^3][^9] A template that [leaves tags out of previews](doc:umbraco/setup/add-scripts#leave-out-previews) will show you no tag. Test in a private window.

## The browser blocks it

A console message that names `Content-Security-Policy` means the project or the host sends that header. It is set in code, not in the backoffice. The policy in Umbraco's documentation allows scripts and connections only from the site itself, plus scripts that carry the page's nonce.[^4] A project that copied it blocks an ordinary outside tag. Allow the vendor's domains in both `script-src` and `connect-src`. If only the first is changed, the script loads but its events are refused. For Google Tag Manager, see [its policy page](doc:google-tag-manager/setup/content-security-policy).

## Everyone reports the same values

With output caching on, the server stores the finished HTML and sends it to the next visitor.[^5] A time, a random ID or a cookie value printed by Razor is then shared by all of them. Read such values in the browser with JavaScript.[^5]

## Umbraco Forms submissions are not counted

A form placed in a page with Umbraco Forms' own rendering reloads that page. (A front end that uses the separate Forms API behaves as its developer wrote it.) After a successful submission it redirects, either to the page chosen under **Submit message/Go to page** or back to the same address with a thank-you message in place of the form.[^6] A script that waits for a background request sees nothing, and one that listens for the submit click also counts entries the server rejects.

Two signals are dependable:

- **A thank-you page.** Choose one in **Go to page** and count views of it.
- **A mark in the address.** Set `Umbraco:Forms:Options:AppendQueryStringOnRedirectAfterFormSubmission` to `true`. After a submission, the page with the thank-you message then carries `formSubmitted=` and the form's ID.[^7] Trigger on that parameter.

Both count again if the visitor reloads the page, so make the tag fire once per session if the number matters.
