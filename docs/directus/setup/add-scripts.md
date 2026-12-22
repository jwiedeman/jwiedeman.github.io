---
title: Add scripts and tags
summary: "Directus does not render your website, so scripts belong in the front end that reads from it. Keep them out of previews, whose address may carry an access token."
status: proven
checked: 2026-12-22
sources:
  - url: https://directus.com/docs/guides/content/live-preview
    quotes:
      - "Your website will not be able to be rendered in your Directus instance if you do not set CONTENT_SECURITY_POLICY_DIRECTIVES__FRAME_SRC"
      - "Your website must allow Directus to embed it in an iframe."
      - "You may choose to add preview=true to indicate to your client that it needs to treat this as a live preview."
      - "You may also choose to add an access token with the ability to view items as an additional URL query parameter."
      - "allows you to pop the live preview out into a separate window"
      - "Navigate to Settings -> Data Model and select the collection you wish to configure."
  - url: https://directus.com/docs/guides/content/visual-editor/studio-module
    quotes:
      - "The Visual Editor loads your live website in an iframe."
      - "Navigate to Settings → Visual Editor and add the URL of your website"
  - url: https://directus.com/docs/configuration/theming
    quotes:
      - "The Custom CSS input allows you to override the Data Studio's default styling."
      - "may change in any release"
  - url: https://directus.com/docs/cloud/configuration/custom-extensions
    quotes:
      - "Custom Extensions is an Enterprise-tier feature"
      - "submit a support ticket"
  - url: https://directus.com/docs/cloud/configuration/environment-variables
    quotes:
      - "Directus Cloud Enterprise customers are able to customize a wider variety of environment variables."
      - "You can configure your Directus project using a number of environment variable presets"
  - url: https://directus.com/docs/guides/extensions/app-extensions
    quotes:
      - "extend the functionality of the Data Studio"
order: 1
---

Add third-party scripts to the layout of the site that uses the Directus API, such as your Next.js, Nuxt, Astro or SvelteKit project. No setting in Directus puts a script on the public site.

What Directus does affect is how that site behaves when editors look at it.

## Keep editors out of your data

Live Preview and the Visual Editor load your real website in a frame inside the Data Studio.[^1][^2] Every script on the site runs there too, so previews count as visits.

There is a second reason to skip tags. Directus suggests that a preview address may carry an access token in the query string.[^1] A tag that records the full address of the page would send the token to its vendor.

Put `preview=true` in the collection's Preview URL, under **Settings → Data Model**,[^1] and in the Visual Editor's URL, under **Settings → Visual Editor**.[^2] Then load tags only when it is missing and the page is not framed:

```html
<script>
  var preview = new URLSearchParams(location.search).get('preview') === 'true';
  if (!preview && window.self === window.top) {
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://example.com/tag.js';
    document.head.appendChild(s);
  }
</script>
```

Replace `https://example.com/tag.js` with the address of your tag. You need both tests. A preview can be opened in a separate window,[^1] where the page is no longer framed. In the Visual Editor, following a link drops the parameter, but the page stays framed.

## If the preview is blank

Two Content-Security-Policy headers must agree:[^1]

- In Directus, set `CONTENT_SECURITY_POLICY_DIRECTIVES__FRAME_SRC` to your website's address.
- On the website, send `Content-Security-Policy: frame-ancestors 'self' <your-directus-url>`.

A stricter policy added to the website later can break the preview.

On Directus Cloud, the dashboard offers only a set list of variables, and the published list does not include this one. Enterprise customers can ask support for others.[^5] On other plans, ask before you rely on previews.

## Store tag IDs as content

If editors should control an ID, keep it in a collection and read it when the site builds or renders. Store the ID, not a block of script: anyone who can edit a script field can run code on your site.

## The Data Studio itself

The studio's theming settings accept custom CSS, though a release may change the page structure it relies on.[^3] Adding your own JavaScript there takes an [app extension](https://directus.com/docs/guides/extensions/app-extensions).[^6] On Directus Cloud, custom extensions are an Enterprise feature that you request from support.[^4]

## Check that it is live

Open the public site, not the preview, and look for the request in the browser's network panel. Then open a preview and confirm that the request is missing.
