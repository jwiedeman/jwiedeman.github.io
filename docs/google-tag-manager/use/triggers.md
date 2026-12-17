---
title: "Triggers"
summary: "How triggers decide when a tag fires, how to filter and block them, and which type to choose."
status: reviewed
checked: 2026-12-16
sources:
  - https://support.google.com/tagmanager/answer/7679219
  - https://support.google.com/tagmanager/answer/7679320
  - https://support.google.com/tagmanager/answer/7679217
  - https://www.simoahava.com/analytics/trigger-guide-google-tag-manager/
  - https://support.google.com/tagmanager/answer/7679316
  - https://support.google.com/tagmanager/answer/7679318
  - https://support.google.com/tagmanager/answer/7679109
  - https://support.google.com/tagmanager/answer/7679102
  - https://support.google.com/tagmanager/answer/7679319
  - https://support.google.com/tagmanager/answer/9164222
  - https://www.simoahava.com/analytics/100-google-tag-manager-learnings/
order: 2
---

A trigger listens for one kind of event and then checks conditions. If the event happens and every condition is true, its tags fire. Every type and option is in the [trigger list](doc:google-tag-manager/reference/trigger-types).

## Which type

| You want to fire on | Use |
|---|---|
| Something your site's code can report | **Custom Event**. First choice, because it does not depend on how the page is built |
| Every page, as early as possible | **Initialization** |
| Every page, normal tags | **Page View** |
| A page where the tag reads something from the HTML | **DOM Ready** |
| A page where the tag can wait, such as a survey or chat | **Window Loaded** |
| A link | **Click - Just Links** |
| Any other element | **Click - All Elements** |
| A section coming into view | **Element Visibility** |
| A form success | Custom Event or a thank-you page; **Form Submission** only if the form really submits |

## Conditions

Choose **Some** instead of **All** and add rows of variable, operator, value.

- Rows in one trigger are combined with **and**. For **or**, use a regular expression, or attach several triggers to the tag.
- The right-hand side is plain text. To compare two variables, make a Custom JavaScript variable that returns `true` or `false`.
- `Page Path equals /products` does not match `/products/`. Use `matches RegEx` with `^/products/?$`.
- `contains` matches parts of words: `/cart` also matches `/cartoons`.
- `matches RegEx` finds the pattern anywhere unless you add `^` and `$`. Escape dots: `example\.com`.
- `matches CSS selector` works only with Click Element and Form Element, which are elements. Click Classes and Click ID are text.

## Exceptions

An exception, also called a blocking trigger, stops a tag when it matches, whatever other triggers say. Add it under **Triggering → Exceptions**.

An exception works only on the same event as the firing trigger. Google's help does not say so; Simo Ahava's trigger guide does. A Page View exception cannot stop a tag that fires on a click, because the two never happen in the same event. To block on certain pages for any event, make the exception a Custom Event trigger with regex `.*` and put the page condition on it.

## Wait for several things

A **Trigger Group** fires once all the triggers in it have fired at least once, such as "scrolled 50% and stayed 30 seconds". Add a trigger twice to require it twice.

## Links, forms and "Wait for Tags"

**Wait for Tags** holds the click or submit until tags finish or a time limit passes, so the page does not close too early. **Check Validation** ignores clicks that another script canceled. Wait for Tags pauses the browser's own action and then repeats it, which can go wrong on sites that handle links or forms in JavaScript. Google advises limiting these triggers to pages you have tested.
