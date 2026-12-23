---
title: Tag Manager and the data layer
summary: Matomo Tag Manager is built into Matomo; you put one container snippet on the site, push values into the _mtm data layer, and publish versions of tags, triggers and variables to an environment.
status: proven
checked: 2026-12-22
sources:
  - url: https://github.com/matomo-org/matomo/blob/6.0.1/.gitmodules
    quotes:
      - 'url = https://github.com/matomo-org/tag-manager.git'
  - url: https://developer.matomo.org/guides/tagmanager/embedding
    quotes:
      - 'Select a container and click on "Install code".'
      - 'We recommend embedding this HTML block as early as possible within the <head> element of your website.'
      - "_mtm.push({'mtm.startTime': (new Date().getTime()), 'event': 'mtm.Start'});"
      - 'a Matomo URL may be blocked for example by privacy or ad blockers causing the container to not load'
      - "the debug/preview feature won't work out of the box and you always need to update the JavaScript file whenever you publish a new version"
      - 'TagManager.getContainerEmbedCode($idSite, $idContainer, $environment)'
  - url: https://developer.matomo.org/guides/tagmanager/datalayer
    quotes:
      - "window._mtm.push({'event': 'purchase', 'orderTotal': 4545.45});"
      - 'create a new variable of type Data Layer and configure as Data Layer Variable Name for example orderTotal'
      - 'create a new trigger of type Custom Event and configure as Event Name the value purchase'
      - 'this does not send an event to Matomo'
      - 'the data layer is case-sensitive'
      - 'It is only able to pick up the initial data layer content.'
  - url: https://github.com/matomo-org/tag-manager/blob/537b43a67a796dc52cae60593da585a39c3e18c7/lang/en.json
    quotes:
      - 'This tag lets you track pageviews and events into your Matomo.'
      - 'The Custom HTML tag allows you to embed any tag which is not supported yet.'
      - 'in order for a container to be functional for a specific environment, you have to publish a version to that environment'
      - 'a user with Super User access can configure the available environments'
      - '"AllElementsClickTriggerName": "All Elements Click"'
      - '"AllLinksClickTriggerName": "All Links Click"'
      - '"AllDownloadsClickTriggerName": "All Downloads Click"'
      - '"ElementVisibilityTriggerName": "Element Visibility"'
      - '"HistoryChangeTriggerName": "History Change"'
      - '"ScrollReachTriggerName": "Scroll Reach"'
      - '"FormSubmitTriggerName": "Form Submit"'
      - '"CustomEventTriggerName": "Custom Event"'
      - 'Assign a Matomo configuration in order to track data into a specific site.'
      - 'Create new version and publish release'
      - 'Disable cookies'
      - 'Enable Cross Domain Linking'
      - 'Grants the ability to publish a container to the live environment.'
      - 'Grants the ability to write HTML/JavaScript that will be executed on the website.'
      - 'Grants the ability to use the Tag Manager.'
  - url: https://github.com/matomo-org/tag-manager/blob/537b43a67a796dc52cae60593da585a39c3e18c7/Template/Trigger/CustomEventTrigger.web.js
    quotes:
      - 'we are catching all events that have been triggered before the container has been set up'
      - 'replay missed events'
  - url: https://github.com/matomo-org/tag-manager/blob/537b43a67a796dc52cae60593da585a39c3e18c7/Access/Capability/TagManagerWrite.php
    quotes:
      - "public const ID = 'tagmanager_write';"
      - 'return array( Write::ID, Admin::ID );'
  - url: https://github.com/matomo-org/tag-manager/blob/537b43a67a796dc52cae60593da585a39c3e18c7/Access/Capability/PublishLiveContainer.php
    quotes:
      - "public const ID = 'tagmanager_publish_live_container';"
      - 'return array( Admin::ID );'
  - url: https://github.com/matomo-org/tag-manager/blob/537b43a67a796dc52cae60593da585a39c3e18c7/Access/Capability/UseCustomTemplates.php
    quotes:
      - "public const ID = 'tagmanager_use_custom_templates';"
      - 'return array( Admin::ID );'
  - url: https://wordpress.org/plugins/matomo/
    quotes:
      - 'The Tag Manager does currently not work in WP Multisite mode.'
  - url: https://developer.matomo.org/guides/tagmanager/debugging
    quotes:
      - 'The debug toolbar only appears by default for the person that enabled the debug / preview mode in the Tag Manager (a cookie is set when you enable the debug mode).'
      - 'append the URL parameter ?mtmPreviewMode=$containerId'
order: 5
---

Matomo Tag Manager (MTM) ships as part of Matomo.[^1] A **container** holds **tags** (what to run), **triggers** (when) and **variables** (values to read). Tools without a ready-made template can be loaded with a Custom HTML tag.[^4] One place it does not work is the Matomo for WordPress plugin on a multisite network.[^9]

## Put the container on the site

1. Open **Tag Manager** in Matomo, create a container for the website, and click **Install code**.[^2]
2. Paste the snippet as high in the `<head>` as you can, on every page. It has this shape:[^2]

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

3. Inside the container, add a **Matomo Analytics** tag with the tracking type Pageview[^4] and a **Pageview** trigger. It needs a **Matomo Configuration** variable, which holds the site ID, the tracker address and options such as **Disable cookies** and cross-domain linking.[^4] Create one and reuse it in every Matomo tag.
4. Publish a version. A container does nothing in an environment until you have published a version to it.[^4]

Do not keep the plain `_paq` tracking code on the page as well, or every page view is sent twice.

## The data layer

The page talks to the container through the `_mtm` array. Push an object with an `event` key to fire a **Custom Event** trigger, and any other keys to make values available:[^3]

```js
window._mtm = window._mtm || [];
_mtm.push({'event': 'purchase', 'orderId': 'A-1001', 'orderTotal': 59.90});
```

This alone records nothing in Matomo; it only gives a tag something to react to. To read `orderTotal` in a tag, create a **Data-Layer** variable with that name. Names are case-sensitive.[^3]

Events pushed before the container has loaded are not lost: the Custom Event trigger collects them and replays them once it starts.[^5]

If you come from Google Tag Manager, Matomo can read the `dataLayer` that exists when the container loads. It does not see anything pushed to it later.[^3]

## Triggers available

Beyond page load, the useful ones are All Elements Click, All Links Click, All Downloads Click, Form Submit, Element Visibility, Scroll Reach, Custom Event, and History Change for single-page apps.[^4]

## Publish, preview and environments

Edits are made to a draft. Publishing turns it into a version and sends it to an **environment**. **Live** is the usual one. A Super User can add others,[^4] such as staging, and each has its own snippet.[^2]

**Preview / Debug** loads the draft in your own browser, through a cookie. Anyone who adds `?mtmPreviewMode=CONTAINER_ID` to a page address gets it too,[^10] and the draft code really runs for them, so only preview changes you trust.

## Who can do what

Tag Manager has its own capabilities, separate from the reporting roles:

| Capability | Lets someone | Included in |
|---|---|---|
| `tagmanager_write` | Create and edit containers, tags, triggers and variables[^4] | Write, Admin[^6] |
| `tagmanager_publish_live_container` | Publish to the Live environment[^4] | Admin[^7] |
| `tagmanager_use_custom_templates` | Use Custom HTML and other templates that run arbitrary code[^4] | Admin[^8] |

By default, then, a Write user can prepare changes and an Admin has to put them live. [Roles](doc:matomo/admin/roles) covers the rest.

## Container served from Matomo

The container loads from your Matomo address, so an ad blocker that blocks that address blocks every tag in it. You can download the file and serve it from your own site. You then lose the built-in preview, and must replace your copy each time you publish.[^2]
