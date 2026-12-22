---
title: "Install the pixel"
summary: "Create a Snap Pixel in Events Manager, add its base code to every page once, replace or remove the email placeholder, and check it with Test Events."
status: proven
checked: 2026-12-22
sources:
  - url: https://forbusiness.snapchat.com/advertising/snap-pixel
    quotes:
      - "Go to Events Manager."
      - "Click New Event Source and then click Web."
      - "If you’ve never created a pixel, select Create New Pixel, name it, and click Confirm."
      - "Click Pixel Setup Tool as your event setup method."
      - "Copy the Snap Pixel code provided and add it to your website’s header section."
      - "you can use the Snap Pixel Helper to check whether your Pixel is firing correctly on your page"
      - "Simply go to Events Manager and click \"Test Events\" to get started."
      - "shows how well your pixel setup matches events to Snapchat Accounts"
  - url: https://developers.snap.com/api/marketing-api/Ads-API/snap-pixel
    quotes:
      - "if(e.snaptr)return;"
      - "'https://sc-static.net/scevent.min.js');"
      - "'user_email': '__INSERT_USER_EMAIL__'"
      - "snaptr('track', 'PAGE_VIEW');"
  - url: https://docs.tealium.com/client-side-tags/snap-pixel-tag/
    quotes:
      - "User Email and Phone Number are converted to SHA256 within the Snap Pixel SDK before being passed to Snap's server."
      - "Only digits with country code, area code, and number."
      - "SHA256 hash of lowercase and whitespace-removed email address."
      - "SHA256 hash of lowercase and whitespace-removed phone number."
  - url: https://github.com/Snapchat/snapchat-google-tag-manager/blob/main/README.MD
    quotes:
      - "which allows you to serve the Snap Pixel script from your own first-party domain"
      - "You must also update the template's Script Injection permissions"
      - "a PURCHASE request reaches `tr.snapchat.com`"
  - url: https://github.com/Snapchat/snapchat-google-tag-manager/blob/main/template.tpl
    quotes:
      - "Init data applies to every later event for the pixel on the page"
      - "// Pixel JS is already on the page, so there is nothing to load."
      - "Warning: without an Event Type, event_tag remains a default for this pixel for the rest of the page"
order: 1
---

## 1. Create the pixel

These steps are Snap's.[^1]

1. In Ads Manager, open **Events Manager**.
2. Click **New Event Source**, then **Web**.
3. If you have no pixel yet, choose **Create New Pixel**, name it and click **Confirm**.
4. For your own code, choose **Pixel Setup Tool** and copy the pixel code. Otherwise you need only the pixel ID.

## 2. Add the base code

Use exactly one method: your shop platform's Snapchat app, a tag manager template, or the code itself in the `<head>` of every page. The code looks like this:[^2]

```html
<script type="text/javascript">
(function(e,t,n){if(e.snaptr)return;var a=e.snaptr=function()
{a.handleRequest?a.handleRequest.apply(a,arguments):a.queue.push(arguments)};
a.queue=[];var s='script';r=t.createElement(s);r.async=!0;
r.src=n;var u=t.getElementsByTagName(s)[0];
u.parentNode.insertBefore(r,u);})(window,document,
'https://sc-static.net/scevent.min.js');

snaptr('init', 'PIXEL_ID', {
  user_email: 'person@example.com'
});

snaptr('track', 'PAGE_VIEW');
</script>
```

This is the snippet Snap's API returns for a pixel, with our own example values. We did not run it against a live pixel.

Snap's copy arrives with `'user_email': '__INSERT_USER_EMAIL__'`.[^2] Fill it with the signed-in visitor's email or delete the line. Left alone, it passes Snap a placeholder instead of an address.

The code does not protect you from installing it twice. The first line skips loading the script again, but `init` and `track` below it still run, so a second copy sends a second `PAGE_VIEW`.

## Pass customer details

The third argument to `init` helps Snap match visitors to accounts. Send only what the visitor gave you and [agreed to share](doc:snapchat-ads/setup/consent). The formats come from Tealium's integration guide, because Snap's own page cannot be read without a browser.[^3]

| Key | Value |
|---|---|
| `user_email` | Plain email; the pixel hashes it with SHA-256 |
| `user_phone_number` | Digits only, with country code, such as `12125551212`; the pixel hashes it |
| `user_hashed_email` | SHA-256 of the lowercased email without spaces |
| `user_hashed_phone_number` | SHA-256 of the phone number, spaces removed |

## If you use Snap's Google Tag Manager template

- **Values in the initialization table stick.** They apply to every later event for that pixel on the page. That includes an `event_tag` entered in the table of a tag with no event type.[^5]
- **The template loads the script only if `snaptr` does not exist yet.**[^5] If other code defines the function but its script was blocked, the template assumes all is well and nothing is sent.
- **Serving the script from your own domain needs a permission change.** Snap's Conversions API Gateway allows it, but you must add your domain to the template's script injection permission or the tag fails.[^4]

## 3. Check it

1. With ad blockers off, use Snap's Pixel Helper extension for Chrome, or **Test Events** in Events Manager.[^1]
2. In the browser's developer tools, look for `scevent.min.js` from `sc-static.net` and an event request to `tr.snapchat.com`.[^4] A [Content Security Policy](doc:concepts/security/csp-violations) must allow both.
3. Later, look at the Event Quality Score, which rates how well your events match Snapchat accounts.[^1]

Next, [add events](doc:snapchat-ads/setup/track-events), then the [Conversions API](doc:snapchat-ads/setup/server-side).
