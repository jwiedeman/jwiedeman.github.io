---
title: Install
summary: Put the JavaScript snippet from your site settings high in the head of every page, check that your key's script loads instead of returning 403, then watch Live.
status: proven
checked: 2026-12-22
sources:
  - url: https://support.kissmetrics.io/docs/how-to-verify-that-kissmetrics-is-working-1
    quotes:
      - "if you create a new product, you will receive an additional API key so that you can reserve it for testing purposes"
      - "In the top navigation, click on the name of your product in the top-left corner"
      - "Click on Create New Product."
      - "You need to be the Owner of the account to be able to create a new site"
      - "Does the API key match the one for the Kissmetrics site you're using?"
  - url: https://support.kissmetrics.io/docs/installing-the-javascript-library-quickstart
    quotes:
      - "install your tracking script (found in your site settings) after the opening <head> tag on every page of your site"
      - "We will send you an email notification when data starts becoming available."
  - url: https://github.com/kissmetrics/km-installer/blob/main/skills/SKILL.md
    quotes:
      - "var _kmq = _kmq || []; var _kmk = _kmk || 'THE_USERS_KM_KEY';"
      - "_kms('//i.kissmetrics.io/i.js');"
      - "_kms('//scripts.kissmetrics.io/' + _kmk + '.2.js');"
      - "the key is valid but the product's script was never published"
      - "queue forever and no events are ever sent"
      - "This is a known trap with newly-created products."
      - "A valid product key is a ~40-character hex string"
  - url: https://support.kissmetrics.io/reference/introduction-1
    quotes:
      - "to let our script load as soon as possible, to be able to send events before the visitor leaves"
      - "This also lets you queue events to be triggered when the library finishes loading."
  - url: https://support.kissmetrics.io/docs/installing-kissmetrics-through-google-tag-manager
    quotes:
      - "you would need to create a \"Custom HTML Tag\""
      - "This is necessary because Google Tag Manager doesn't let you control the order in which your tags are loaded."
  - url: https://support.kissmetrics.io/docs/how-to-test-kissmetrics-is-tracking-by-using-your-browsers-developer-tools
    quotes:
      - "trk.kissmetrics.io/e: for recording an event"
      - "trk.kissmetrics.io/s: for setting properties without an event"
      - "trk.kissmetrics.io/a: for alias"
      - "_k: the API key"
  - url: https://support.kissmetrics.io/docs/implementing-kissmetrics-on-single-page-apps
    quotes:
      - "you will not see a second page view"
      - "Kissmetrics will believe it is still on the page that was initially loaded"
      - "_kmq.push(['record', \"Viewed Pricing Page\" ]);"
      - "There may also be issues tracking clicks or other events with the Event Library"
  - url: https://support.kissmetrics.io/docs/hosting-the-javascript-library-yourself
    quotes:
      - "https://scripts.kissmetrics.io/REPLACE_WITH_YOUR_API_KEY.2.js"
      - "The Event Manager will not work since it will update only your hosted JavaScript file."
      - "You would not receive code updates to the JavaScript Library"
  - url: https://kissmetrics.io/product/agents
    quotes:
      - "$ npx @kissmetrics/install --api-key YOUR_KEY"
      - "shows you the change and asks before it writes the snippet"
  - url: https://support.kissmetrics.io/docs/troubleshooting-kissmetrics-live
    quotes:
      - "Live does not show you what happened before you opened the tab."
  - url: https://support.kissmetrics.io/docs/how-recent-is-my-data-1
    quotes:
      - "As up-to-date as the last time we've processed data (about 30 minutes)."
  - url: https://scripts.kissmetrics.io/68e287cb2aee6731962a534de77239262a73deac.2.js
    quotes:
      - 'window.navigator.sendBeacon(e,d.query)'
order: 2
---

Each Kissmetrics **site** (also called a product) has its own API key. Make two before you start, one for production and one for testing. Only an account owner can create them: click the product name at the top left, then **Create New Product**.[^1]

## 1. Add the snippet

Copy the snippet from your site settings and paste it into the `<head>` of every page, right after the opening tag.[^2] Early placement lets events go out before a quick visitor leaves.[^4]

It creates a queue, `_kmq`, and loads two scripts. This is the version in Kissmetrics' public installer:[^3]

```html
<script type="text/javascript">
  var _kmq = _kmq || [];
  var _kmk = _kmk || 'YOUR_API_KEY';
  function _kms(u) {
    setTimeout(function () {
      var d = document, f = d.getElementsByTagName('script')[0], s = d.createElement('script');
      s.type = 'text/javascript'; s.async = true; s.src = u;
      f.parentNode.insertBefore(s, f);
    }, 1);
  }
  _kms('//i.kissmetrics.io/i.js');
  _kms('//scripts.kissmetrics.io/' + _kmk + '.2.js');
</script>
```

Use the copy from your account rather than this one; we have not run it with a live account. Later calls are pushed onto the queue, for example `_kmq.push(['record', 'Signed Up'])`, so they work whether or not the library has loaded.[^4]

**From a terminal:** `npx @kissmetrics/install --api-key YOUR_KEY` finds your framework, shows the change and asks before writing it.[^9]

**With Google Tag Manager:** put the snippet in a Custom HTML tag on all pages. Start every other Kissmetrics tag with `var _kmq = _kmq || [];`, because the order in which tags load is not guaranteed.[^5]

## 2. Check that your script exists

Open `https://scripts.kissmetrics.io/YOUR_API_KEY.2.js` in a browser. You should see JavaScript. A **403** error means the script for your site was never published: calls queue forever and nothing is sent. Kissmetrics' installer calls this a known trap with new products.[^3] Your page is not at fault; ask support to publish the script, or create the product again.

Also check the key. It is about 40 characters long, digits and the letters a to f only.[^3]

## 3. Check that events arrive

1. Open **Live** first, then load your site. Live does not show anything that happened before you opened it.[^10]
2. In the browser's Network tab, look for requests to [[fact:kissmetrics#tracking_host]]: `/e` for events, `/s` for properties, `/a` for aliases. The `_k` parameter is the API key;[^6] make sure it belongs to the site you are looking at.[^1] The help center shows the parameters in the address, but the library now sends them with `sendBeacon`,[^12] so look under **Payload** for a request of type `ping`.

Reports take [[fact:kissmetrics#processing_delay]] to catch up.[^11] Kissmetrics emails you when the first data is available.[^2]

## Single-page apps

The library sees one page load, so automatic page views and URL-based rules stop working after the first screen, and click rules may miss elements that are swapped in later.[^7] Record an event from your router for each view you care about, such as `_kmq.push(['record', 'Viewed Pricing Page'])`, and attach click tracking in code.

## Hosting the script yourself

You can save the `.2.js` file and serve it from your own server. You then lose library updates and the Event Manager, whose rules are written only into the hosted file.[^8]

Next: [Identify people](doc:kissmetrics/setup/identify-users) and [Track events](doc:kissmetrics/setup/track-events).
