---
title: "Install"
summary: "Create a container, add its snippet to every page, and confirm it loads. Covers the new one-part snippet, the older two-part one, and AMP."
status: proven
checked: 2026-12-23
sources:
  - url: https://support.google.com/tagmanager/answer/14842164
    quotes:
      - "In Tag Manager, click the Accounts tab (top left), then select Create Account (top right)."
      - "Select the country location for the account."
      - "the container name should be the top-most URL for your website (for example, www.example.com)"
      - "Web (most common) for a website or web app"
      - "Server for a website that uses server-side Tag Manager"
      - "Click Create and agree to the Terms of Service."
      - "next to the account name, clicking > Create Container"
  - url: https://support.google.com/tagmanager/answer/14847097
    quotes:
      - "by clicking on your container ID, which starts with \"GTM\""
      - "Copy the first block of code and paste it as high in the <head> tag as possible."
      - "window.dataLayer = window.dataLayer || [];function gtag(){dataLayer.push(arguments);}gtag('js', new Date());"
      - "The previous version of the code snippet had two parts and looked differently."
      - "you do not need to retag your website and your Google Tag Manager container will continue to work as is"
      - "The second part of the snippet to be installed as high in the <body> tag as possible."
  - url: https://developers.google.com/tag-platform/tag-manager/datalayer
    quotes:
      - "If you want these data layer variables to be available to Tag Manager when the container is loaded, add a dataLayer.push() call above the Tag Manager container code"
  - url: https://developers.google.com/tag-platform/security/guides/consent
    quotes:
      - "If your consent code is called out of order, consent defaults won't work."
  - url: https://www.simoahava.com/analytics/100-google-tag-manager-learnings/
    quotes:
      - "The HTML will contain the image elements you have configured to fire for JavaScript-disabled visitors."
      - "only the Page View trigger is at your disposal"
  - url: https://html.spec.whatwg.org/multipage/scripting.html
    quotes:
      - "The noscript element must contain only link, style, and meta elements."
  - url: https://support.google.com/tagmanager/answer/4620708
    quotes:
      - "June 9, 2021"
      - "New containers will create an initial version automatically"
      - "all Google Tag Manager (gtm.js) container snippets will initialize on container load, regardless of any gtag('config') commands"
  - url: https://www.analyticsmania.com/post/google-tag-manager-404-error/
    quotes:
      - "Your browser is requesting data from Google's servers although that container is still not published yet"
      - "The solution here is to publish the Google Tag Manager container once you create it."
  - url: https://www.analyticsmania.com/post/google-tag-manager-firing-twice/
    quotes:
      - "When Preview and debug mode is enabled, it sends two requests to Google Tag Manager"
  - url: https://support.google.com/tagmanager/answer/17070049
    quotes:
      - "While Google provides a single, unified Google tag snippet, you can manage your website's data collection and functionality based on the container ID prefix you deploy."
      - "If your container ID begins with GTM- (for example, GTM-ABCDEFG), it indicates that your container allows all tag types."
      - "your container is limited to Google tags"
  - url: https://developers.google.com/tag-platform/gtagjs/install
    quotes:
      - "The gtag('config') command is deprecated and no longer included in default installation snippets."
      - "Existing snippets containing gtag('config') will continue to work for backward compatibility."
  - url: https://support.google.com/tagmanager/answer/9205783
    quotes:
      - "This code is placed at the end of your page's <head> section, and should only appear once on the page."
      - "Place this code immediately after the opening <body> element."
      - "Create a new AMP container for your project"
  - url: https://support.google.com/tagmanager/answer/6107056
    quotes:
      - "AMP containers (It is still possible to preview your site.)"
  - url: https://support.google.com/webmasters/answer/9008080
    quotes:
      - "The <noscript> portion of the Tag Manager code must be placed immediately after the opening <body> tag of your page. If it is not, verification will fail."
order: 2
---

## Create the container

These are Google's steps:[^1]

1. Go to tagmanager.google.com and sign in.
2. Open **Accounts → Create Account**. Enter an account name, usually the company, and the country. If the company already has an account, use its menu and choose **Create Container** instead.
3. Name the container after the site, such as `www.example.com`.
4. Choose **Web**. The other types are iOS, Android, AMP and [Server](doc:google-tag-manager/setup/server-side).
5. Click **Create** and accept the terms.

To find the code again later, open [[fact:google-tag-manager#install_path]] or click the container ID at the top of the workspace.[^2]

## Add the snippet

Paste this as high in `<head>` as possible on every page, with your own ID:[^2]

```html
<!-- Google Tag Manager -->
<script async src="https://www.googletagmanager.com/gtm.js?id=GTM-XXXXXXX"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
</script>
<!-- End Google Tag Manager -->
```

If the site runs on a builder or CMS, put it in the shared head field or template, not in single pages.

Anything GTM needs from the start, such as consent defaults and page data, must be in the page above this code.[^3][^4]

## The older snippet

The code used to have two parts. Sites that have it do not need to change.[^2]

```html
<!-- In <head> -->
<script>(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','GTM-XXXXXXX');</script>

<!-- Right after <body> -->
<noscript><iframe src="https://www.googletagmanager.com/ns.html?id=GTM-XXXXXXX"
height="0" width="0" style="display:none;visibility:hidden"></iframe></noscript>
```

Google's current snippet leaves out the `<noscript>` part.[^2] It has two uses. In browsers with JavaScript off it can fire image pixels on the Page View trigger.[^5] And Search Console needs it, right after `<body>`, if you verify the site through Tag Manager, so check that before you delete it.[^14] If your builder has only a head field, skip it: inside `<head>`, `<noscript>` may hold only link, style and meta elements, so an iframe is not valid there.[^6]

## Check that it loads

1. Start outside Preview. Open the browser's **Network** tab, reload the page and filter for `gtm.js`. Look for a successful request with your exact `GTM-` ID. A request for a different ID does not confirm your installation.[^10] Containers created since June 2021 start with a first version,[^7] so you can check before adding tags.
2. Click **Preview** in GTM and connect to the site. See [preview](doc:google-tag-manager/use/preview).

| Result | Meaning |
|---|---|
| No `gtm.js` request | The snippet is missing, or a consent tool or ad blocker is holding it back |
| 404 | A wrong container ID: a made-up one returned 404 when we tried it in December 2026. In an old container it can also mean that nothing was ever published, as Analytics Mania explained in June 2021.[^8] Publish once and retry |
| Two requests with the same ID | Preview can cause this.[^9] Retest outside Preview. If it persists, check for a plugin and a manual snippet loading the same container. |
| Blocked, with a console message about policy | [Content Security Policy](doc:google-tag-manager/setup/content-security-policy) |

### Check a second template

Test the homepage, a product or article page and the final confirmation screen. For each, record the page address, container ID and the destination that receives the event. If only checkout lacks the container, check its layout or platform integration before changing a trigger shared by every page.

If the script loads on all three pages but the destination receives nothing, move to [event troubleshooting](doc:google-tag-manager/troubleshoot/events-not-firing). Tag coverage alone cannot confirm a purchase.

## Which ID goes in the snippet

Google now gives out the same snippet for every product. Only the ID differs, and it decides what may run.[^10] With a `G-`, `AW-` or `DC-` ID it loads the [Google tag by itself](doc:google-analytics/setup/install), and nothing but Google's own tags can run. Use the `GTM-` ID if you want any other tag.[^10] Then connect Google products [inside the container](doc:google-tag-manager/setup/google-tag) and leave their snippets off the page.

Do not add `gtag('config', ...)` to this snippet. Google has deprecated the command,[^11] and since October 2026 `gtm.js` starts without waiting for it.[^7] Old pages that load `gtag/js` with a config line keep working.[^11]

## AMP pages

AMP needs its own AMP container and two pieces of code, which GTM shows after you create it: the `amp-analytics` component script at the end of `<head>`, once per page, and an `<amp-analytics>` element right after `<body>`.[^12] Custom HTML is not among the [tags AMP supports](doc:google-tag-manager/reference/tag-types#other-containers). You can preview the site, but there is no debug screen for AMP containers.[^13]
