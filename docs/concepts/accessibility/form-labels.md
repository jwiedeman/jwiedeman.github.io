---
title: "Form labels"
group: "Media and forms"
order: 3
summary: "How to label fields, groups, required fields and errors so that everyone knows what to enter."
status: proven
checked: 2026-12-22
sources:
  - url: https://www.w3.org/TR/WCAG22/
    quotes:
      - "Labels or instructions are provided when content requires user input."
      - "The purpose of each input field collecting information about the user can be programmatically determined when:"
      - "If an input error is automatically detected, the item that is in error is identified and the error is described to the user in text."
  - url: https://www.w3.org/WAI/WCAG22/Understanding/labels-or-instructions.html
    quotes:
      - "It is possible for content to pass this success criterion (providing relevant labels and instructions) while failing Success Criterion 1.3.1"
      - "because the labels or instructions are not presented to all users, but only to those using assistive technologies"
  - url: https://www.w3.org/WAI/ARIA/apg/practices/names-and-descriptions/
    quotes:
      - "The one that provides the broadest browser and assistive technology support is to set the for attribute on the label element to the id of the control."
      - "Some combinations of assistive technologies and browsers fail to treat the element as having an accessible name that is specified by using implicit association."
      - "browsers automatically make clicking the label equivalent to clicking the form control"
  - url: https://html.spec.whatwg.org/multipage/input.html
    quotes:
      - "The placeholder attribute should not be used as an alternative to a label."
      - "the short hint given in the placeholder attribute is shown before the user enters a value"
  - url: https://www.w3.org/WAI/WCAG22/Techniques/html/H71
    quotes:
      - "Grouping controls is most important for related radio buttons and checkboxes."
      - "The first element inside the fieldset must be a legend element, which provides a label or description for the group."
  - url: https://www.w3.org/WAI/WCAG22/Techniques/html/H90
    quotes:
      - "If a symbol is used, the user is advised of its meaning before the first use."
  - url: https://www.w3.org/WAI/WCAG22/Techniques/html/H98
    quotes:
      - "This technique should only be used when asking for data about the user who is filling the form in, not for other people."
  - url: https://www.w3.org/WAI/WCAG22/Understanding/error-identification.html
    quotes:
      - "While this meets the requirements of this success criterion, it should be noted that there are several disadvantages related to this approach"
      - "the error messages will not appear magnified"
      - "If several errors are present, only the first error message is exposed"
  - url: https://www.w3.org/WAI/WCAG22/Techniques/aria/ARIA21
    quotes:
      - 'The aria-invalid attribute should not be set to "true" before input validation is performed.'
  - url: https://www.w3.org/WAI/WCAG22/Techniques/failures/F68
    quotes:
      - "visually presents labels for form controls, but does not use the label element to associate them with their controls. The code example below is a failure"
  - url: https://github.com/dequelabs/axe-core/blob/develop/doc/rule-descriptions.md
    quotes:
      - "Ensure every form element has a label"
      - "Ensure that every form element has a visible label and is not solely labeled using hidden labels, or the title or aria-describedby attributes"
  - url: https://webaim.org/projects/million/
    quotes:
      - "One third (33.1%) of those form inputs were not properly labeled"
  - url: https://www.w3.org/WAI/WCAG22/Techniques/general/G167
    quotes:
      - "The button is positioned right after the text field so that it is clear to the user that the text field is where to enter the search term."
  - url: https://html.spec.whatwg.org/multipage/form-control-infrastructure.html
    quotes:
      - "If present, they indicate that the form is not to be validated during submission."
---

Give every field a visible `<label>`, and connect the two with `for` and `id`:

```html
<label for="email">Email</label>
<input id="email" name="email" type="email" autocomplete="email">
```

The connection does two things. A screen reader announces "Email" when the field gets focus, and a click on the word puts the cursor in the field.[^3] Wrapping the input in the label is valid too, but some combinations of browser and assistive technology miss it, so `for` is the safer choice.[^3]

## Visible and connected are two requirements

A label can satisfy one rule and break another.[^2] 4.1.2 asks for a name that software can read:[^10]

| What you did | 3.3.2 Labels (A) | 4.1.2 Name (A) |
|---|---|---|
| Text next to the field, no `for` | Pass | Fail, and 1.3.1 as well |
| `aria-label` and nothing visible | Can fail | Pass |
| `<label for>` | Pass | Pass |

A placeholder is not a label. It disappears when someone starts to type, and the HTML standard says not to use it as a replacement.[^4] Put format hints in text under the label and connect them with `aria-describedby`, as in the error example below.

A lone search box can manage without visible words if the button right after it says "Search".[^13] Give the input an `aria-label`.

## Groups need a question

"Yes" and "No" mean nothing without the question. Put related radio buttons and checkboxes in a `<fieldset>`, with the question in a `<legend>` as its first element:[^5]

```html
<fieldset>
  <legend>Do you want updates by text message?</legend>
  <input type="radio" id="sms-yes" name="sms" value="yes"> <label for="sms-yes">Yes</label>
  <input type="radio" id="sms-no" name="sms" value="no"> <label for="sms-no">No</label>
</fieldset>
```

## Required fields

Write "(required)" in the label and add the `required` attribute. If you use an asterisk, explain it before the first field that has one.[^6] If most fields are required, mark the optional ones and say so at the top.

## Tell the browser what the field is for

Fields that ask for the visitor's own details need the matching `autocomplete` value. This is WCAG 1.3.5, Level AA.[^1] Common values are `name`, `email`, `tel`, `street-address`, `postal-code` and `cc-number`. Leave it off fields about someone else, such as a gift recipient.[^7]

## Errors

Say in text which field is wrong and what is wrong with it (3.3.1, Level A).[^1] A red border is not enough.

```html
<label for="zip">ZIP code (required)</label>
<input id="zip" name="zip" autocomplete="postal-code" required
       aria-describedby="zip-hint zip-error" aria-invalid="true">
<p id="zip-hint">Five digits</p>
<p id="zip-error">Enter a ZIP code with five digits, such as 97211.</p>
```

Set `aria-invalid` only after you have checked the value, not on an empty form.[^9] After a failed submit, move focus to the first field with an error, or to a summary at the top that links to each one.

The browser's built-in messages do pass 3.3.1. The W3C lists their drawbacks: they may not grow when the page is zoomed, and they show one error at a time.[^8] If you write your own, add `novalidate` to the form, which turns the browser's check on submit off, so that you do not get both.[^14]

## Test it

axe reports fields without a name, and as best practice those whose label is hidden.[^11] It cannot tell whether a label is right. Click each label: the cursor should land in its field. Then submit the form empty and find your way to each error with only the keyboard.

WebAIM's 2026 scan of a million home pages found that 33.1% of form fields had no proper label.[^12] Search boxes and newsletter sign-ups are the first places to look.
