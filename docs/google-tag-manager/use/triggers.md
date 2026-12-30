---
title: "Triggers"
summary: "How triggers decide when a tag fires, how to filter and block them, and which type to choose."
status: proven
checked: 2026-12-23
sources:
  - url: https://support.google.com/tagmanager/answer/7679316
    quotes:
      - "a trigger listens to your web page or mobile app for certain types of events"
      - "look for \"This trigger fires on\" at the bottom of a trigger configuration page, and select \"Some"
      - "Each filter is made up of a Variable, an Operator, and a Value"
  - url: https://support.google.com/tagmanager/answer/7679319
    quotes:
      - "Designed to fire before all other triggers except Consent Initialization triggers."
      - "Fires immediately when the web browser begins to load a page."
      - "Pageview-based tags that interact with the DOM to populate variables should use this trigger type"
      - "Fires after the page has fully loaded, including any embedded resources such as images and scripts."
  - url: https://support.google.com/tagmanager/answer/7679320
    quotes:
      - "Track clicks on any element on a page"
      - "Track clicks only on HTML links that use the <a> element"
      - "Only fire tags when the link click is considered a valid action."
      - "Select this option to wait until all tags have fired, or the specified timeout has elapsed."
  - url: https://support.google.com/tagmanager/answer/7679410
    quotes:
      - "fires when a selected element becomes visible in the web browser's viewport"
  - url: https://www.simoahava.com/analytics/trigger-guide-google-tag-manager/
    quotes:
      - "every single one of these conditions must pass for your tag to fire"
      - "multiple triggers on the tag are in an either-or relationship"
      - "the blocking trigger can only block a trigger which fires on the same 'event'"
      - "if some script on your site hijacks the form event and proceeds with some proprietary Ajax function"
      - "it's possible that \"Wait For Tags\" causes links to redirect when they shouldn't"
      - "the redirect (or whatever is the action) is programmatically halted long enough for all dependent tags to complete execution, after which the action is resumed"
  - url: https://www.simoahava.com/analytics/100-google-tag-manager-learnings/
    quotes:
      - "You can't use a variable as the condition value itself."
      - "you can always use a Custom JavaScript variable"
      - "matches CSS selector only works against an HTML element"
      - "the trigger will only fire if the event's default action is not cancelled"
  - url: https://www.analyticsmania.com/post/regular-expressions-in-google-tag-manager/
    quotes:
      - "it will match /shoes/ anywhere in the string"
      - "Regular expressions are case-sensitive."
      - "is used to treat the character following it as a literal text character"
      - "You may see a variation of \"Matches regex (ignore case)\" available"
  - url: https://support.google.com/tagmanager/answer/7679318
    quotes:
      - "is a kind of trigger that can be used to block another trigger's ability to fire under certain conditions"
      - "To add a trigger exception, click Add in the Exceptions section."
  - url: https://www.simoahava.com/gtm-tips/block-your-tags-with-trigger-exceptions/
    quotes:
      - "an Exception always wins against the corresponding Trigger"
      - "the Exception Event must match the Trigger Event"
      - "all you need to do is set the Event name field to .* in the Exception Trigger"
  - url: https://support.google.com/tagmanager/answer/9164222
    quotes:
      - "The trigger group will only fire after all of the selected triggers have fired at least once."
      - "it will need to fire the corresponding number of times before this trigger group will fire"
  - url: https://support.google.com/tagmanager/answer/7679217
    quotes:
      - "delay the form submission until all the tags that depend upon this trigger have fired or the specified timeout has elapsed, whichever comes first"
  - url: https://support.google.com/tagmanager/answer/7679102
    quotes:
      - "Limit the scope of form and link triggers to tested pages"
  - url: https://support.google.com/tagmanager/answer/4620708
    quotes:
      - "October 8, 2026"
      - "config commands will now surface in the dataLayer as visible gtag.config events"
      - "If your Google Tag Manager containers use wildcard custom event triggers, this change may cause those tags to fire."
order: 2
---

A trigger listens for one kind of event and then checks conditions.[^1] If the event happens and every condition is true, its tags fire. Every type and option is in the [trigger list](doc:google-tag-manager/reference/trigger-types).

## Which type

| You want to fire on | Use |
|---|---|
| Something your site's code can report | **Custom Event**. First choice, because it does not depend on how the page is built |
| Every page, before other tags | **Initialization**[^2] |
| Every page, normal tags | **Page View**[^2] |
| A page where the tag reads something from the HTML | **DOM Ready**[^2] |
| A page where the tag can wait for everything else, such as a survey or chat | **Window Loaded**[^2] |
| A link | **Click - Just Links**[^3] |
| Any other element | **Click - All Elements**[^3] |
| A section coming into view | **Element Visibility**[^4] |
| A form success | Custom Event or a thank-you page. **Form Submission** misses forms that a script sends in its own way[^5] |

## Conditions

Under "This trigger fires on", choose **Some** instead of **All** and add rows of variable, operator, value.[^1]

- Rows in one trigger are combined with **and**. Several triggers on one tag mean **or**.[^5] A regular expression is another way to say "or".
- The value must be fixed text. To compare two variables, make a Custom JavaScript variable that returns `true` or `false` and test that.[^6]
- `Page Path equals /products` does not match `/products/`. Use `matches RegEx` with `^/products/?$`.
- `contains` matches parts of words: `/cart` also matches `/cartoons`.
- `matches RegEx` finds the pattern anywhere unless you add `^` and `$`. It is case-sensitive unless you pick the "ignore case" version. Put a backslash before a dot: `example\.com`.[^7]
- `matches CSS selector` works only with Click Element and Form Element, which are elements. Click ID and Click URL are text.[^6]

### Match two paths on one host

Suppose a page view tag should run only on the production shop's cart and checkout pages. Create one Page View trigger with both conditions.[^5][^7]

| Variable | Operator | Value |
|---|---|---|
| Page Hostname | equals | `shop.example.com` |
| Page Path | matches RegEx | `^/(cart\|checkout)/?$` |

The pattern accepts a trailing slash and rejects longer paths such as `/cartoons` and `/checkout/complete`. The hostname condition keeps `staging.example.com/cart` out. If you split these rows into two firing triggers, every page on the shop could qualify through the first trigger and staging could qualify through the second.[^5]

## Exceptions

An exception, also called a blocking trigger, stops a tag when it matches.[^8] It always wins over the firing trigger.[^9] Add it under **Triggering → Exceptions**.[^8]

An exception works only on the same event as the firing trigger. Google's page on exceptions does not say so; Simo Ahava's guides do.[^9] A Page View exception cannot stop a tag that fires on a click, because the two never happen in the same event. To block on certain pages for any event, make the exception a Custom Event trigger with the regex `.*`, which matches every event,[^9] and put the page condition on it.

Keep `.*` for exceptions. As a firing trigger it also matches [GTM's own events](doc:google-tag-manager/reference/data-layer-events) and, since October 2026, a `gtag.config` event for each `gtag('config')` command on the page.[^13]

## Wait for several things

A **Trigger Group** fires once all the triggers in it have fired at least once, such as "scrolled 50% and stayed 30 seconds". Add a trigger twice to require it twice.[^10]

## Links, forms and Wait for Tags

Link and form triggers have two extra options.

**Wait for Tags** holds the click or submit until the tags have fired or a time limit passes,[^3][^11] so the page does not close too early. GTM does this by pausing the browser's own action and then resuming it. In a single-page app that can send visitors to a new page when the app meant to handle the link itself.[^5]

**Check Validation** ignores clicks and submits whose normal action another script canceled.[^6]

Google advises limiting link and form triggers to pages you have tested.[^12]
