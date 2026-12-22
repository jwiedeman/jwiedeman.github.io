---
title: Add scripts and tags
summary: Use Script manager on MVC sites and the layout file on ASP.NET Core or Next.js, then allow the script's domain, or the security policy blocks it.
status: proven
checked: 2026-12-22
sources:
  - url: https://www.progress.com/documentation/sitefinity-cms/script-manager
    quotes:
      - 'navigate to Administration » Settings » Script manager.'
      - 'The scripts are added to the end of the <head> tag.'
      - 'The scripts will be added to the beginning of the <body> tag.'
      - 'You need to enter a fully formed HTML including the <script></script> tags.'
      - 'In Used in sites, select the sites where the script will be served.'
      - 'invalidates the output page cache for all affected sites'
      - 'In Trusted sources, click Edit.'
      - 'In Scripts, enter the domains you want to allow, one domain per line.'
      - 'then select Title & properties.'
      - 'Check or uncheck Enable script manager.'
      - 'When finished, click Done » Save changes.'
  - url: https://www.progress.com/blogs/setup-ga4-in-sitefinity
    quotes:
      - 'Transition your Sitefinity sites to use the Scripts Manager feature, introduced in Sitefinity CMS 14.3.'
      - 'After you upgrade your site to Sitefinity DX 14.3 or higher, you can undo the manual workaround'
      - 'or you can include the script on your page template (MVC and .NET)'
  - url: https://www.progress.com/documentation/sitefinity-cms/insight/google-tag-manager
    quotes:
      - 'Views » Shared » _Layout.cshtml, which is the default ASP.NET Core template.'
      - 'inside the <head> section, after the @* Custom scripts *@ comment.'
      - 'Open the app/layout.tsx file, which is the default layout file for Next.js applications.'
  - url: https://unpkg.com/@progress/sitefinity-nextjs-sdk@15.4.8645/pages/render-page-scripts.js
    quotes:
      - 'layout.Scripts.filter(x => x.Location === scriptLocation)'
  - url: https://www.progress.com/documentation/sitefinity-cms/content-security-policy-(csp)-http-response-header
    quotes:
      - 'This security policy applies only to ASP.NET Core pages.'
      - 'After upgrading Sitefinity ASP.NET Core Renderer to version 15.0 a Trusted sources security policy is automatically applied. This will immediately disable all external resources on your website.'
      - 'default-src ‘self’'
      - 'style-src ‘self’ ‘unsafe-inline’'
  - url: https://www.progress.com/documentation/sitefinity-cms/configure-content-security-policy-header
    quotes:
      - 'expand AspNetCoreRenderer » Security » Content-Security-Policy header.'
      - 'Click Directives » Create new.'
      - 'you do not need to build and deploy your renderer application'
      - 'builder.Services.AddSitefinity(x => x.CspOptions.CspDelegate'
  - url: https://www.progress.com/documentation/sitefinity-cms/next.js-content-security-policy-(csp)-http-response-header
    quotes:
      - 'implements a trusted sources security policy out-of-the-box'
      - 'The default CSP headers are registered in the next.config.js file.'
      - 'This security policy applies exclusively to Next.js pages.'
      - "'unsafe-eval' 'unsafe-inline' 'self';"
  - url: https://www.progress.com/documentation/sitefinity-cms/administration-activate-and-deactivate-the-web-security-module
    quotes:
      - 'By default, new projects have the Web security module turned on.'
      - 'By default, upgraded projects have the Web security module turned off.'
  - url: https://www.progress.com/documentation/sitefinity-cms/web-security-module
    quotes:
      - 'If you have already configured the same HTTP response headers, for example in your web.config file, or have enforced them with code in the response, Sitefinity CMS does not modify them'
      - 'the Web security module configuration for this header is ignored'
      - "You should configure your site in such way that no other role, such as author, content editor, designer, or frontend user is able to add a reference to external resource"
  - url: https://www.progress.com/documentation/sitefinity-cms/javascript-widget-mvc
    quotes:
      - 'You do not need to add <script> tag, since it is automatically added.'
      - 'If you add JavaScript widget in a page template, the JavaScript is applied to all the pages that use this template.'
      - 'Before the closing body tag'
      - 'Where the widget is dropped'
      - 'In the head tag'
  - url: https://www.progress.com/documentation/sitefinity-cms/embed-code-widget-mvc
    quotes:
      - 'the code is always placed inside the <body> section of the page HTML'
  - url: https://www.progress.com/documentation/sitefinity-cms/script-widget-sample
    quotes:
      - 'Use the Script widget sample to create a custom widget that you can use to dynamically insert scripts inside the page.'
      - 'at the beginning of the <body> tag'
      - 'at the end of the <body> tag'
  - url: https://www.progress.com/documentation/sitefinity-cms/nextjs-script-widget
    quotes:
      - 'This custom template configuration is required for every page where the Script widget is placed with BodyTop or BodyBottomlocation.'
      - 'position them at the beginning of the <body> tag'
      - 'position them at the end of the <body> tag'
  - url: https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Content-Security-Policy/default-src
    quotes:
      - 'For each of the following directives that are absent, the user agent looks for the default-src directive and uses this value for it'
order: 1
---

There are two steps: add the script, then allow its domain. People often do the first and miss the second. Both depend on [how the site is built](doc:sitefinity).

## 1. Add the script

### MVC sites: Script manager

This needs Sitefinity 14.3 or later.[^2]

1. Go to **[[fact:sitefinity#script_manager_path]]** and add an entry.[^1]
2. In **Used in sites**, choose **All** or **Selected**.
3. Next to **Scripts**, click **Edit**. **Script in `<head>` tag** prints at the end of the head. **Script in `<body>` tag** prints at the start of the body.
4. Enter complete HTML, including the `<script>` tags, then click **Done** and **Save changes**.

```html
<script src="https://example.com/tag.js" async></script>
```

Adding, editing or deleting an entry clears the output cache of every affected site.[^1] On a busy site, do it at a quiet time.

### ASP.NET Core and Next.js sites: the layout file

Progress's Tag Manager instructions have a developer edit the renderer's layout: `Views/Shared/_Layout.cshtml` on ASP.NET Core, or `app/layout.tsx` on Next.js.[^3] Either way the change needs a build and a deployment.

The Script manager documentation does not say whether its entries reach these pages.[^1] They may: the Next.js SDK prints a list of scripts that the CMS sends with each page.[^4] Test one entry and look at the page source before you rely on it.

## 2. Allow its domain

Sitefinity sends a Content-Security-Policy that blocks almost every outside source. Each front end has its own copy, and changing one does not change the others.

| Pages built with | Where to allow a domain | Default |
|---|---|---|
| MVC | **[[fact:sitefinity#trusted_sources_path]]**, then **Edit**. Under **Scripts**, enter one domain per line, such as `*.example.com`[^1] | On for new projects, off for upgraded ones[^8] |
| ASP.NET Core | **Administration → Settings → Advanced → AspNetCoreRenderer → Security → Content-Security-Policy header → Directives**, or `Program.cs`[^6] | On from renderer 15.0, including after an upgrade[^5] |
| Next.js | `cspHeader` in `next.config.js`, then deploy[^7] | On[^7] |

Three traps:

- **Inline code on ASP.NET Core.** The default policy is `default-src 'self'` with an inline exception for styles only.[^5] Allowing a domain does not allow inline code, such as the part of a snippet that sets up a queue. That needs a `script-src` with a nonce, a hash or `'unsafe-inline'`. Include `'self'` and your allowed domains in it too, because scripts stop using `default-src` once `script-src` exists.[^14] The Next.js default already permits inline scripts.[^7]
- **More than one domain.** Tags usually call others once they load. Look for [policy errors](doc:concepts/security/csp-violations) in the browser console, and add those domains under the matching type, such as images or connections.
- **Another setting wins.** If the same header is already set in `web.config` or in code, the **Web Security** screen is ignored for it.[^9]

## One page or one template

To keep Script manager's scripts off a page, open **Actions → Title & properties** in **Pages** and clear **Enable script manager**. Use this for pages with sensitive data.[^1]

To add a script to one page or template, use a widget. Placed on a page template, the JavaScript widget applies to every page that uses the template.[^10]

| Front end | Widget | Where it prints |
|---|---|---|
| MVC | **JavaScript** | Head, in place, or before `</body>`. Leave out the `<script>` tag, which is added for you[^10] |
| MVC | **Embed code** | Body only[^11] |
| ASP.NET Core | **Script**, a code sample your developers add | Start of body, end of body, or in place[^12] |
| Next.js | **Script**, also a code sample | The same. Start and end of body also need a change to the page template[^13] |

## Coming from a version before 14.3

Older sites put the script in a JavaScript widget or in the page template. Progress says you can undo that after the upgrade and use Script manager.[^2] Do not leave both in place, or the script loads twice.

## Who can do this

Progress advises that only administrators should be able to allow outside sources.[^9] Agree who does it before a marketing team starts adding tags.

## Check it is live

Sign out and open the published page, because signed-in administrators [skip the page cache](doc:sitefinity/troubleshoot/common-problems#a-change-does-not-show). Check that the script is in the page source, that its request succeeds in the Network tab, and that the console shows no policy errors.
