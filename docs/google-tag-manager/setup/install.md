---
title: "Install"
summary: "Create a container, add its snippet to every page, and confirm it loads. Covers the new one-part snippet, the older two-part one, and AMP."
status: reviewed
checked: 2026-12-16
sources:
  - https://support.google.com/tagmanager/answer/6106924
  - https://support.google.com/tagmanager/answer/14842164
  - https://support.google.com/tagmanager/answer/14847097
  - https://developers.google.com/tag-platform/tag-manager/datalayer
  - https://support.google.com/tagmanager/answer/17231523
  - https://support.google.com/tagmanager/answer/4620708
  - https://support.google.com/tagmanager/answer/9205783
order: 2
---

## Create the container

1. Go to tagmanager.google.com and sign in.
2. Open **Accounts → Create Account**. Enter the company name and country. If the company already has an account, use its menu and choose **Create Container** instead.
3. Name the container after the site, such as `www.example.com`.
4. Choose **Web**. The other types are iOS, Android, AMP and [Server](doc:google-tag-manager/setup/server-side).
5. Click **Create** and accept the terms.

To find the code again later, open [[fact:google-tag-manager#install_path]] or click the container ID at the top of the workspace.

## Add the snippet

Paste this as high in `<head>` as possible on every page, with your own ID:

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

Anything GTM needs from the start, such as consent defaults and page data, must be in the page above this code.

## The older snippet

Until 2026 the code had two parts. Sites that have it do not need to change, and some plugins still use it.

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

The `<noscript>` part only does something for browsers with JavaScript off, and only for tags that work without it, such as image pixels. Google's current instructions leave it out. If your builder has only a head field, skip it: an iframe is not valid there.

## Check that it loads

1. Open your site with the browser's developer tools on the **Network** tab and filter for `gtm.js`. It should appear once, with status 200. New containers start with an empty published version, so this works before you add any tags.
2. Click **Preview** in GTM and connect to the site. See [preview](doc:google-tag-manager/use/preview).

| Result | Meaning |
|---|---|
| No `gtm.js` request | The snippet is missing, or a consent tool or ad blocker is holding it back |
| 404 | Wrong container ID. An older container that was never published may also do this; we could not confirm it. Publish once and retry |
| Two requests with the same ID | Installed twice, for example by a plugin and by hand. Remove one |
| Blocked, with a console message about policy | [Content Security Policy](doc:google-tag-manager/setup/content-security-policy) |

## Which ID goes in the snippet

Google now gives out the same snippet for every product; only the ID differs. With a `G-`, `AW-` or `DC-` ID it loads the [Google tag by itself](doc:google-analytics/setup/install), and nothing but Google's own tags can run. Use the `GTM-` ID if you want any other tag. Then connect Google products [inside the container](doc:google-tag-manager/setup/google-tag) and leave their snippets off the page.

Do not add `gtag('config', ...)` to this snippet. Google has deprecated the command, and since October 2026 `gtm.js` starts without waiting for it. Old pages that load `gtag/js` with a config line keep working.

## AMP pages

AMP needs its own AMP container and two pieces of code, which GTM shows after you create it: the `amp-analytics` component script in `<head>` and an `<amp-analytics>` element right after `<body>`. AMP containers have no Custom HTML tag, and Tag Assistant cannot debug them.
