---
title: Events not firing
summary: Publish first, because embeds do nothing in the builder. Then check the plan, script errors, section changes and forms.
status: proven
checked: 2026-12-22
sources:
  - url: https://carrd.com/docs/building/embedding-custom-code
    quotes:
      - "Requires Pro Standard or higher"
      - "the embed element will not actually output anything in the builder so you'll need to publish the site to see it in action"
      - "Set Type to Code."
  - url: https://carrd.com/docs/general/terms
    quotes:
      - "If you have insufficient funds in your account balance to perform an automatic renewal and you do not have a saved payment method"
      - "automatically downgraded to the free Basic plan and your sites will lose access to any Pro features they may be using"
  - url: https://carrd.com/docs/building/troubleshooting
    quotes:
      - "even a simple syntax error will break the site and prevent it from loading"
      - "opening your browser console (Ctrl + Shift + J on Windows, Cmd + Shift + J on macOS) and reloading the site"
      - "simply doing a hard refresh on your published site"
  - url: https://carrd.com/docs/sites/changing-update-frequency
    quotes:
      - "Requires Pro Plus or higher"
      - "it may take a few days for those changes to actually show up for some visitors"
      - "Set Update Frequency to your preferred frequency for this site."
  - url: https://developers.google.com/analytics/devguides/collection/ga4/views?hl=en
    quotes:
      - "Note: The default value excludes the fragment portion of the URL."
  - url: https://carrd.com/docs/building/using-advanced-settings
    quotes:
      - "Requires Pro Plus or higher"
      - "Triggered when the form is submitted and results in success."
      - "Triggered when the form is submitted and results in failure."
      - "Assign fixed IDs to elements in place of automatically generated IDs"
  - url: https://plausible.io/docs/carrd-integration
    quotes:
      - "Usually they're assigned IDs based on the order you've added them. So first button or link has an ID of buttons01/links01"
      - "turn on Form submissions under Default tracking"
  - url: https://carrd.com/docs/building/using-sections
    quotes:
      - "adding modal-style confirmations to forms"
order: 2
---

Test on the published address, never in the builder. An embed outputs nothing until you publish.[^1] Then find your symptom here.

| What you see | Likely cause | Fix |
|---|---|---|
| The script is not in the page source | Not published, or you have an old copy | Publish, then hard refresh |
| Tracking worked and then stopped everywhere | The Pro plan ended | Renew the plan |
| The page is blank | A syntax error in an embed or event | Correct or remove the last code you added |
| The first view arrives, later sections do not | Sections are not page loads | Send an event per section |
| Clicks on one button stopped | Its ID changed | Select it another way, or fix the ID |
| Two of everything | Built-in analytics and an embed of the same tool | Remove one |

## The plan ended

Embeds and analytics need Pro Standard.[^1] If an automatic renewal finds too little account balance and no saved payment method, the account drops to Basic and its sites lose the Pro features they use.[^2] Check the owner's account first when several sites go quiet on the same day.

## One mistake blanks the page

Carrd warns that a simple syntax error in an embed or an event can stop the whole site from loading. Open the browser console on the published page (Ctrl + Shift + J on Windows, Cmd + Shift + J on a Mac) and reload.[^3] Check that the whole snippet was pasted, and that its quotation marks are straight, not curly.

## Some visitors still run the old version

You may only be seeing your own cached copy, which a hard refresh fixes.[^3] Visitors keep one too, and a change can take a few days to reach all of them. On Pro Plus you can shorten that: click **Publish**, open **Settings**, and set **Update Frequency** to **Daily** or **Hourly**, then click **Publish Changes**.[^4] Do this before a campaign, not on the day.

## Section changes are missing

Opening a section changes only the part of the address after the `#`. GA4 leaves that part out of the page address,[^5] so its reports show one page however far people go. [Send an event for each section](doc:carrd/setup/add-scripts#count-sections-and-forms) instead.

## Form conversions are missing

Some analytics tools can count form submissions without help from Carrd: Plausible has a **Form submissions** switch in its site settings.[^7] If yours has none, or you want only the forms Carrd accepted, send the event yourself. On Pro Plus, use the form's **On Success** event. **On Failure** is separate,[^6] and worth recording as well. On Pro Standard, show a section as the form's confirmation, which Carrd lists as a use for sections,[^8] and [track that section](doc:carrd/setup/add-scripts#count-sections-and-forms).

## Click tracking broke after an edit

Elements get automatic IDs, usually numbered in the order you added them, such as `buttons01`.[^7] A tag that selects `#buttons01` can stop matching after you delete and rebuild the element. Pro Plus can assign a fixed ID.[^6] On other plans, select the link by its address instead.
