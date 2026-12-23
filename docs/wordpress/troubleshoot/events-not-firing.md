---
title: 'Events not firing'
summary: 'Tracking faults that come from WordPress itself: excluded users, delayed scripts, cached pages, filtered script tags, staging copies, and blocks and forms that never load a new page.'
status: proven
checked: 2026-12-22
sources:
  - url: https://github.com/google/site-kit-wp/blob/1.194.0/includes/Core/Tags/Guards/Tag_Environment_Type_Guard.php
    quotes:
      - 'in_array( wp_get_environment_type(), $allowed_environments, true )'
  - url: https://wordpress.org/plugins/insert-headers-and-footers/
    quotes:
      - 'you will lose all custom code functions that you added in your functions.php file'
  - url: https://github.com/WordPress/wordpress-develop/blob/7.2.0/src/wp-includes/kses.php
    quotes:
      - 'if ( ! current_user_can( ''unfiltered_html'' ) ) { kses_init_filters();'
  - url: https://sitekit.withgoogle.com/documentation/supported-services/analytics/
    quotes:
      - 'By default, logged-in users are excluded from Analytics tracking.'
  - url: https://github.com/facebookincubator/Facebook-Pixel-for-Wordpress/blob/v5.2.2/core/class-facebookpluginutils.php
    quotes:
      - 'return current_user_can( ''edit_posts'' ) || current_user_can( ''upload_files'' );'
  - url: https://github.com/duracelltomi/gtm4wp/blob/2.1.2/readme.txt
    quotes:
      - 'You can set which user roles need to be excluded from tracking'
      - 'This will completely disable the container code for that user.'
  - url: https://wp-rocket.me/docs/delay-javascript-execution/
    quotes:
      - 'delaying the loading of all JavaScript files and inline scripts until there is a user interaction'
      - 'a type="text/rocketlazyloadscript" attribute will be added'
  - url: https://github.com/WordPress/wordpress-develop/blob/7.2.0/src/wp-includes/pluggable.php
    quotes:
      - '$nonce_life = apply_filters( ''nonce_life'', DAY_IN_SECONDS, $action );'
      - 'return ceil( time() / ( $nonce_life / 2 ) );'
      - 'if ( wp_doing_ajax() ) { wp_die( -1, 403 );'
  - url: https://github.com/rocklobster-in/contact-form-7/blob/v6.2.6/includes/js/src/submit.js
    quotes:
      - 'triggerEvent(form, `mail${status}`, detail);'
      - 'triggerEvent(form, "submit", detail);'
  - url: https://github.com/rocklobster-in/contact-form-7/blob/v6.2.6/includes/js/src/event.js
    quotes:
      - 'new CustomEvent(`wpcf7${name}`, { bubbles: true,'
  - url: https://wordpress.org/documentation/article/query-loop-block/
    quotes:
      - 'The Reload Full Page setting is enabled by default.'
  - url: https://github.com/WordPress/gutenberg/blob/wp/7.2/packages/interactivity-router/src/index.ts
    quotes:
      - 'window.history[ options.replace ? ''replaceState'' : ''pushState'' ]( { wpInteractivityId: sessionId }, '''', href );'
  - url: https://github.com/WordPress/wordpress-develop/blob/7.2.0/src/wp-includes/speculative-loading.php
    quotes:
      - 'WordPress Core defaults to a mode of ''prefetch'' and an eagerness of ''conservative''.'
      - 'By default, speculative loading is only enabled for sites with pretty permalinks when no user is logged in.'
      - 'Hosting providers can override'
  - url: https://wordpress.org/plugins/speculation-rules/
    quotes:
      - 'Prerendering can affect analytics and personalization.'
      - 'Some solutions (like Google Analytics) already do this automatically'
      - 'was merged into WordPress 6.8, but it only prefetches with conservative eagerness by default'
      - 'this plugin defaults to prerendering with moderate eagerness'
  - url: https://github.com/google/site-kit-wp/blob/1.194.0/includes/Modules/Analytics_4.php
    quotes:
      - 'window["ga-disable-%s"] = true;'
      - '$tag->use_guard( new Tag_Environment_Type_Guard() );'
  - url: https://github.com/WordPress/wordpress-develop/blob/7.2.0/src/wp-includes/rest-api.php
    quotes:
      - '''rest_cookie_invalid_nonce'', __( ''Cookie check failed'' ), array( ''status'' => 403 )'
order: 2
---

Work through [Events not firing](doc:concepts/tracking/events-not-firing) for causes that any site can have. The ones below are particular to WordPress. Shop events have [their own page](doc:woocommerce/troubleshoot/events-not-firing).

## Find out whether the tag is on the page

Open the page in a private window, logged out, and view the source.

| You see | Likely cause |
|---|---|
| Tag missing only while you are logged in | GTM4WP is set to skip your role [^6] |
| Tag present while you are logged in, next to a line with `ga-disable-` | Site Kit is leaving you out. It keeps the tag and switches Analytics off [^15] |
| Tag missing when logged out, present when logged in | An old page in the cache. Clear it |
| Tag missing for everyone on a staging copy | Site Kit prints tags only where the environment type is production [^1] |
| Tag gone after a theme change | It was in the old theme's `functions.php` or templates [^2] |
| Tag pasted in a post, but not in the source | WordPress [filtered it out](doc:wordpress/admin/roles#who-can-add-a-script) for that author's role [^3] |
| Tag present, with a strange `type` | A plugin is delaying it, see below |

## Your own visits are left out

Site Kit excludes everyone who is logged in unless you change it.[^4] Meta's plugin sends no form or shop events for anyone who can edit posts or upload files.[^5] GTM4WP can skip chosen roles.[^6] Test logged out before you change anything else.

## Scripts that wait for a click or scroll

Optimization plugins can hold back JavaScript until the visitor does something. In WP Rocket the setting is *Delay JavaScript execution*, and a held script has `type="text/rocketlazyloadscript"` in the page source.[^7] Visits without any interaction are then never counted, which looks like a drop in traffic and in bounces on the day the plugin was tuned.

Exclude your tag manager or analytics script from the delay. Exclude the inline code that sets it up as well, or one half runs without the other.

## Cached pages

A page cache stores the finished HTML and gives it to everyone. Anything PHP wrote into the data layer, such as a user ID or a login state, is whatever the first visitor's page contained. Keep those values to facts about the page. [GTM4WP's cache-safe mode](doc:wordpress/with/google-tag-manager#cached-pages-can-leak-visitor-data) covers the rest.

A second fault appears only on old copies. Plugins that report events through the server often put a security token, a nonce, in the page. A nonce lasts 24 hours at most, and can expire after little more than 12.[^8] If the cache keeps pages longer than that, the requests are refused and the events are lost, while a freshly cached page works. Look for 403 responses from `admin-ajax.php` [^8] or `/wp-json/`,[^16] and set the cache lifetime to 10 hours or less.

## Forms that never load a thank-you page

Contact Form 7 sends the form in the background and stays on the page, so there is no address to match. It fires its own browser events instead. Use `wpcf7mailsent`, which fires when the form reports its mail as sent. `wpcf7submit` fires after every attempt, including failed ones.[^9] The events bubble,[^10] so one listener covers every form:

```js
document.addEventListener('wpcf7mailsent', function (e) {
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event: 'form_sent', form_id: e.detail.contactFormId });
});
```

## Lists that change page without a page load

The Query Loop block, which prints lists of posts, has a setting called **Reload Full Page**. It is on by default.[^11] If someone turned it off, moving to the next page of the list swaps the content and updates the address through the browser's history,[^12] and a tag that counts page loads sees nothing. Turn the setting back on, or track history changes as you would for a [single-page app](doc:concepts/tracking/spa-tracking).

## Page views for pages nobody opened

Since version 6.8 WordPress asks the browser to fetch some links early.[^14] By default it only fetches the HTML, for logged-out visitors, and runs no scripts, so tracking is unaffected. A host can change that default,[^13] and the Speculative Loading plugin switches to prerendering, which loads the page fully in the background. Google Analytics waits until the visitor arrives. Other scripts may not.[^14] If a tool counts more page views than Google Analytics on such a site, check this first.
