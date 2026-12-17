---
title: Tag Manager and the data layer
summary: Matomo Tag Manager is built into Matomo; you put one container snippet on the site, push values into the _mtm data layer, and publish versions of tags, triggers and variables to an environment.
status: reviewed
checked: 2026-12-16
sources:
  - https://developer.matomo.org/guides/tagmanager/embedding
  - https://github.com/matomo-org/tag-manager
  - https://github.com/matomo-org/matomo/blob/6.x-dev/.gitmodules
  - https://matomo.org/faq/general/faq_157/
order: 5
---

Matomo Tag Manager (MTM) ships with Matomo, on Cloud and On-Premise, at no extra cost. It works like other tag managers: a **container** holds **tags** (what to run), **triggers** (when) and **variables** (values to read). Tools without a ready-made template can be loaded with a Custom HTML tag.

## Put the container on the site

1. Open **Tag Manager** in Matomo, create a container for the website, and click **Install code**.
2. Paste the snippet as high in the `<head>` as you can, on every page. It has this shape:

   ```html
   <!-- Matomo Tag Manager -->
   <script>
     var _mtm = window._mtm = window._mtm || [];
     _mtm.push({'mtm.startTime': (new Date().getTime()), 'event': 'mtm.Start'});
     (function() {
       var d=document, g=d.createElement('script'), s=d.getElementsByTagName('script')[0];
       g.async=true; g.src='https://matomo.example.com/js/container_XXXXXXXX.js'; s.parentNode.insertBefore(g,s);
     })();
   </script>
   <!-- End Matomo Tag Manager -->
   ```

3. Inside the container, add a **Matomo Analytics** tag with **Tracking type: Pageview** and a **Pageview** trigger. The tag asks for a **Matomo Configuration** variable, which holds the site ID, tracker address and options such as **Disable cookies** or cross-domain linking. Create one and reuse it in every Matomo tag.
4. Publish a version (below). Nothing reaches the site until you do.

Do not keep the plain `_paq` tracking code on the page as well, or every page view counts twice.

## The data layer

The page talks to the container through the `_mtm` array. Push an object with an `event` key to fire a **Custom Event** trigger, and any other keys to make values available:

```js
window._mtm = window._mtm || [];
_mtm.push({'event': 'purchase', 'orderId': 'A-1001', 'orderTotal': 59.90});
```

To read `orderTotal` in a tag, create a variable of type **Data-Layer** with the key `orderTotal`. Pushes that happen before the container has loaded are not lost: the Custom Event trigger replays events it missed once it starts.

The `_mtm` layer is separate from `_paq`. Code that pushes to `_paq` still talks to the tracker directly and bypasses the container, which is a common source of double counting on sites that moved to MTM.

## Triggers available

Built-in triggers include Pageview, DOM Ready, Window Loaded, All Elements Click, All Links Click, All Downloads Click, Form Submit, Element Visibility, Scroll Reach, Timer, History Change (for single-page apps), JavaScript Error, Window Leave, Full screen and Custom Event.

## Publish, preview and environments

Edits are made to a draft. **Publish** creates a version and sends it to an **environment**. The **Live** environment is what the snippet loads; other environments, set up by a Super User, have their own snippets for staging sites.

**Preview / Debug** loads the draft for anyone who opens the site with the preview parameter in the URL, and shows a debug panel of triggers and tags. Matomo warns that the draft code really runs for whoever uses that URL, so only preview changes you trust.

## Who can do what

Tag Manager has its own capabilities, separate from the reporting roles:

| Capability | Lets someone | Included in |
|---|---|---|
| `tagmanager_write` | Create and edit containers, tags, triggers and variables | Write, Admin |
| `tagmanager_publish_live_container` | Publish to the Live environment | Admin |
| `tagmanager_use_custom_templates` | Use Custom HTML and other templates that run arbitrary code | Admin |

Give a Write user the first and not the others if someone else should review what goes live. How to grant them is on [Roles](doc:matomo/admin/roles).

## Container served from Matomo

The container file loads from your Matomo address, so ad blockers that block that host also block every tag in it. Matomo's guide suggests you can download the container file and serve it from your own site, but then you must refresh your copy each time you publish.
