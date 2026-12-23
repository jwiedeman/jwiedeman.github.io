---
title: Events not firing
summary: "Custom code waiting for review, a cookie notification that holds tracking back, and events that Strikingly never sends."
status: proven
checked: 2026-12-22
sources:
  - url: https://static-assets.strikinglycdn.com/webpack/1287.e71ffd214aab95e92d1c-site-bundle.js
    quotes:
      - 'Your custom code is under review and will take effect when approved.'
      - 'Custom code only takes effect in live site and preview, not in the editor.'
      - "Custom code isn't available during trial."
      - 'Editor|Form submission is disabled in this preview. Please try on your live site.'
      - 'Editor|Purchase is disabled in this preview. Please try on your live site.'
      - 'EditorSettings|Show European Union Cookie Notification'
  - url: https://www.strikingly.com/content/blog/cookie-notification/
    quotes:
      - 'In [SETTINGS] > [SHOW ADVANCED] > [PRIVACY & LEGAL], you can choose to show a cookie notification.'
      - 'If you included an “App Store & HTML” area on your website, those third-party cookies are outside our control'
  - url: https://static-assets.strikinglycdn.com/webpack/8869.9411b2a7320fedfde043-site-bundle.js
    quotes:
      - 'if(R&&(!L||H)&&!Y){'
      - 'L="eu"===(E.getIsBlog()?F("blogPostData.pageData.cookieNotificationArea")'
      - 'z.cookie("__strk_cookie_notification")?e.apply(x,g):V.push({fn:e,args:g})'
      - '(0,q.default)(V).call(V,(function(o){o.fn.apply(x,o.args)})),V=[]}'
      - 'Y=M.getCookieByName("__strk_cookie_notification")'
      - 'z(".s-button .s-common-button").click('
      - 'if(this.userUniversalAnalyticsEnabled()){if(!window.ga)return;ga("require","ecommerce")'
  - url: https://static-assets.strikinglycdn.com/webpack/2210.dd34a996193089a7de36-site-bundle.js
    quotes:
      - 'K.destroyTracking(),e.setSettingsCookie(!1),e._onRemoveCookie("analytics")'
      - 'R.default.set("__strk_cookie_notification",1,o)'
      - '"function"==typeof C.enableTrackingWhenCookieIsAccepted&&C.enableTrackingWhenCookieIsAccepted()'
  - url: https://static-assets.strikinglycdn.com/webpack/5117.c37bc44e97e5fcbd3891-site-bundle.js
    quotes:
      - 'Pe().pageMounted(),an.init(),this._logPageView()'
      - 'case"Page.didMount":if("function"==typeof e[1])return e[1]()'
  - url: https://static-assets.strikinglycdn.com/webpack/6327.ac82af2b2f16fb5ef5a4-site-bundle.js
    quotes:
      - 'window.open(o,"_blank"):(0,k.default)((function(){return window.location.replace(o)}),1e3)'
      - '!$S.conf.preview_mode){var t'
order: 2
---

Test on the published site, in a private window. Custom code never runs in the editor. In the preview, forms and purchases are switched off,[^1] and the form events are skipped.[^6]

## Your custom code is not live yet

The editor may say that the code is **under review**. That happens on a site without a connected domain. Custom code is also unavailable during a free trial.[^1] [Add scripts](doc:strikingly/setup/add-scripts) explains both.

If the tag works on the home page and not on blog posts, fill in the [blog's own code fields](doc:strikingly/setup/add-scripts#the-blog-has-separate-fields).

## A cookie notification is holding them back

The setting is under **Settings > Show Advanced > Privacy & Legal**.[^2] When the notification is on, Strikingly's own tracking calls, including the Google Analytics events and the Meta pixel, go into a queue. If the visitor accepts, or allows analytics cookies in the notification's settings, the queue is sent. The notification can be set for all visitors or only for those in the EU, and that decides whose events wait.[^3] [^4]

To confirm, open a private window, watch the Network tab, and click accept. If the requests appear then, nothing is broken.

Two gaps to know about:

- **Code you added yourself is not in that queue.** Strikingly says cookies from embedded HTML are outside its control.[^2] You need a separate [consent tool](doc:concepts/consent-and-privacy/cookie-consent) for it.
- **Declining may not last.** A refusal stops tracking on the current page and saves the fact that a choice was made.[^4] On the next page load the code only checks that a choice exists, not which one it was, before it lets the pixel run.[^3] We read this in the code and did not test it on a live site with a pixel. If you rely on the notification for legal consent, test it: decline, reload, and look for requests to `facebook.com/tr`.

## The event does not exist

| You expected | What happens |
|---|---|
| A GA4 `purchase` | Strikingly's order function only speaks to the older versions of Analytics.[^3] See [store purchases](doc:strikingly/with/google-analytics#store-purchases-are-missing) |
| A Meta `ViewContent` | [Not sent](doc:strikingly/with/meta-ads#what-is-missing) |
| A click on a text link or image | `ButtonClick` covers Strikingly buttons only[^3] |
| A page view for each section | Page views are logged when a page opens,[^5] not when a menu link scrolls to a section |

For text links, use the outbound clicks in GA4's enhanced measurement, or your own tag.

## A form tag misses submissions

If a form redirects to another address in the same tab, the visitor leaves about one second after sending it.[^6] A slow custom tag can lose that race. Track the thank-you page instead.

## Your own script finds nothing on the page

A script that looks for a button or form can run before Strikingly has built the page. Wrap it in `_strk.push('Page.didMount', ...)`, which runs after that point.[^5] The [jQuery example](doc:strikingly/setup/add-scripts#jquery-needs-a-wrapper) shows the form.

For causes that apply to any site, see [events not firing](doc:concepts/tracking/events-not-firing).
