---
title: Add scripts and tags
summary: Use Script manager for site-wide code and allow the script's domain in Web Security, or Sitefinity's default security policy blocks it.
status: reviewed
checked: 2026-12-16
sources:
  - https://www.progress.com/documentation/sitefinity-cms/script-manager
  - https://www.progress.com/documentation/sitefinity-cms/predefined-security-policies-and-http-response-headers
  - https://www.progress.com/documentation/sitefinity-cms/javascript-widget-mvc
  - https://www.progress.com/documentation/sitefinity-cms/embed-code-widget-mvc
  - https://www.progress.com/documentation/sitefinity-cms/script-widget-sample
  - https://www.progress.com/documentation/sitefinity-cms/nextjs-script-widget
  - https://www.progress.com/blogs/setup-ga4-in-sitefinity
order: 1
---

There are two steps. People often do the first and miss the second.

## 1. Add the script

Script manager exists from Sitefinity 14.3.

1. Go to **[[fact:sitefinity#script_manager_path]]** and add an entry.
2. In **Used in sites**, choose all sites or selected ones.
3. Edit **Scripts**. **Script in `<head>` tag** prints at the end of the head. **Script in `<body>` tag** prints at the start of the body.
4. Enter complete HTML, including the `<script>` tags, then click **Done** and **Save changes**.

```html
<script src="https://example.com/tag.js" async></script>
```

Saving clears the output cache for every affected site. On a busy site, do it at a quiet time.

## 2. Allow its domain

Sitefinity sends a Content-Security-Policy that blocks almost every outside source by default. Go to **[[fact:sitefinity#trusted_sources_path]]**, click **Edit**, and add the domain under **Scripts**, one per line, for example `*.example.com`.

Tags usually call other domains once they load. Watch the browser console for "Content Security Policy" errors and add those domains under the matching type, such as images or connections.

Headers set in `web.config` or in code win over this screen. If your changes have no effect, look there.

## One page

- **Leave the site-wide scripts off a page:** open its **Title & properties** and clear **Enable script manager**. Use this for pages with sensitive data.
- **Add a script to one page or template:** use a widget. The choice depends on how the site is built.

| Site type | Widget | Can print in the head |
|---|---|---|
| MVC | **JavaScript** | Yes: head, in place, or before `</body>`. Do not type the `<script>` tag |
| MVC | **Embed code** | No, body only |
| ASP.NET Core or Next.js renderer | **Script**, a code sample your developers add | No: start of body, end of body, or in place |

Placed on a page template, a widget applies to every page that uses the template.

## Before version 14.3

Put a JavaScript widget on the page template, or add the script to the template file. Remove it when you move to Script manager, or it loads twice.

## Who can do this

Script manager and Web Security are administration settings. Progress advises that only administrators should be able to allow outside sources.

## Check it is live

Sign out and open the published page, because the page editor can behave differently. Check three things: the script is in the page source, the request succeeds in the Network tab, and the console shows no policy errors. Navigation is a normal page load on MVC and ASP.NET Core sites.
