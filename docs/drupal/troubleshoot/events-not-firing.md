---
title: Events not firing
summary: "Missing or doubled events on Drupal usually come from scripts that ran before late content arrived, cached values, or lists that rewrite the address."
status: proven
checked: 2026-12-22
sources:
  - url: https://github.com/drupal/drupal/blob/12.0.1/core/modules/big_pipe/src/Render/Placeholder/BigPipeStrategy.php
    quotes:
      - 'BigPipe works for all authenticated users and for anonymous'
      - 'users that have a session (typical example: a shopping cart).'
  - url: https://github.com/drupal/drupal/blob/12.0.1/core/misc/ajax.js
    quotes:
      - 'Drupal.attachBehaviors(element, settings);'
  - url: https://github.com/drupal/drupal/blob/12.0.1/core/misc/drupal.js
    quotes:
      - 'their solutions should also call this function after new page content has'
      - 'attached only once to a given element.'
  - url: https://github.com/drupal/drupal/blob/12.0.1/core/modules/views/src/Plugin/views/display/DisplayPluginBase.php
    quotes:
      - 'Change whether or not this display will use AJAX.'
  - url: https://github.com/drupal/drupal/blob/12.0.1/core/modules/views/js/ajax_view.js
    quotes:
      - 'window.history.replaceState(null, '''', response.url);'
  - url: https://github.com/drupal/drupal/blob/11.3.0/core/modules/views/js/ajax_view.js
    quotes:
      - 'window.history.replaceState(null, '''', response.url);'
  - url: https://github.com/drupal/drupal/blob/11.2.0/core/modules/views/js/ajax_view.js
    quotes:
      - 'Attaches the AJAX behavior to exposed filters forms and key View links.'
  - url: https://developers.google.com/analytics/devguides/collection/ga4/views?hl=en
    quotes:
      - 'Whenever someone loads a page of your website or their browser history state is changed by the active site'
  - url: https://developers.google.com/analytics/devguides/collection/ga4/single-page-applications?hl=en
    quotes:
      - 'pushState() and replaceState() method to update screens'
  - url: https://github.com/drupal/drupal/blob/12.0.1/core/lib/Drupal/Core/PageCache/RequestPolicy/NoSessionOpen.php
    quotes:
      - 'A policy allowing delivery of cached pages when there is no session open.'
  - url: https://github.com/drupal/drupal/blob/12.0.1/core/core.services.yml
    quotes:
      - 'required_cache_contexts: [''languages:language_interface'', ''theme'', ''user.permissions'']'
  - url: https://git.drupalcode.org/project/google_tag/-/raw/2.1.0/src/EventCollector.php
    quotes:
      - '$this->session->set(''google_tag_events'', $delayed_events);'
  - url: https://git.drupalcode.org/project/asset_injector/-/raw/8.x-2.25/src/Form/AssetInjectorJsForm.php
    quotes:
      - 'Not all pages load jQuery by default.'
  - url: https://github.com/drupal/drupal/blob/12.0.1/core/modules/system/src/Form/PerformanceForm.php
    quotes:
      - '''#title'' => $this->t(''Aggregate JavaScript files''),'
order: 2
---

First see who is affected. Compare a private window with a logged-in one, because Drupal serves the two in different ways.

| What you see | Likely cause |
|---|---|
| Works logged out, fails logged in or with a cart | [Content that arrives late](#content-that-arrives-late) |
| Works once, then stops after filtering or submitting | [Content that arrives late](#content-that-arrives-late) |
| Page views too high on listing pages | [Filtered lists](#extra-page-views-from-filtered-lists) |
| Everyone has the same user ID or role | [Values stored in the cache](#values-stored-in-the-cache) |
| `jQuery is not defined` or `$ is not a function` | [jQuery is absent](#jquery-is-absent) |

If an event was promised by a module, check that it exists. [The Google Tag module](doc:drupal/with/google-analytics#events-it-sends) names some it never sends by itself.

## Content that arrives late

For logged-in users, and for visitors with a session such as those with a cart, Drupal's BigPipe module sends the personal parts of a page after the rest.[^1] Ajax forms and lists replace parts of the page later still. A script that looked for a button at page load never sees the new one.

There are two good fixes. In Tag Manager, use a click trigger with a CSS selector instead of a script that is bound to the button. In your own code, use a Drupal behavior. Drupal runs behaviors again on content that Ajax adds,[^2][^3] so wrap the element in `once()`, or the listener is attached twice.[^3] We have not run this sample on a live site:

```js
(function (Drupal, once) {
  Drupal.behaviors.myTagsQuote = {
    attach(context) {
      once('my-tags-quote', '.js-quote-button', context).forEach((button) => {
        button.addEventListener('click', () => {
          window.dataLayer = window.dataLayer || [];
          window.dataLayer.push({ event: 'quote_click' });
        });
      });
    },
  };
})(Drupal, once);
```

The library needs `core/drupal` and `core/once` as dependencies. [Add scripts and tags](doc:drupal/setup/add-scripts) shows how to declare one.

## Extra page views from filtered lists

A Views list with **Use AJAX** on[^4] changes without a page load. In Drupal 12 it also rewrites the address in the browser when someone filters or pages through it.[^5] We found this in the code from 11.3 on,[^6] but not in 11.2.0.[^7]

GA4 enhanced measurement counts a change of browser history as a page view,[^8] and Google names `replaceState()`,[^9] the call Drupal uses. So listing pages can gain page views after an update from 11.2 although nothing in the tracking changed. The same applies to a [History Change trigger](doc:google-tag-manager/setup/single-page-apps#use-a-history-change-trigger) in Tag Manager.

Decide what a filtered list means to you. If it is not a page view, turn off counting by browser history in the GA4 data stream. [Single-page apps in Google Analytics](doc:google-analytics/setup/single-page-apps) explains the setting.

## Values stored in the cache

Visitors without a session get a stored copy of the page.[^10] If a template or hook prints a user ID, a campaign name or a time into the data layer, everyone gets the first visitor's value.

Logged-in pages have a quieter version of the fault. By default Drupal separates stored parts by language, theme and permissions,[^11] not by person. Fetch personal values with a separate request from the browser, or declare the right cache context in the code. Turning the cache off hides the mistake and slows the site.

## Events after a form

A form that redirects leaves no page to run the event on. The Google Tag module keeps such events in the session and sends them with the next page.[^12] In your own setup, trigger on the confirmation page, and give it an address that people reach only by submitting.

## jQuery is absent

Drupal does not load jQuery on every page.[^13] A pasted snippet can therefore work for you as an administrator and fail for visitors. Rewrite it in plain JavaScript, or declare `core/jquery` as a dependency of the library.

If the console shows an error in a file with a long random name, several scripts have been combined. Turn off **Aggregate JavaScript files**[^14] on a test copy to see which one fails.
