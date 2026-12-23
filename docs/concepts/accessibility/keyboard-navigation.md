---
title: "Keyboard navigation"
group: "Seeing and moving"
order: 3
terms: ["keyboard navigation"]
summary: "How to test a page with only the keyboard, and how to fix controls that cannot be reached, used or left."
status: proven
checked: 2026-12-22
sources:
  - url: https://www.w3.org/TR/WCAG22/
    quotes:
      - "All functionality of the content is operable through a keyboard interface without requiring specific timings"
      - "focus can be moved away from that component using only a keyboard interface"
      - "focusable components receive focus in an order that preserves meaning and operability"
      - "When any user interface component receives focus, it does not initiate a change of context."
      - "If a keyboard shortcut is implemented in content using only letter (including upper- and lower-case letters), punctuation, number, or symbol characters"
  - url: https://www.w3.org/WAI/WCAG22/Understanding/keyboard.html
    quotes:
      - "Keyboard emulators include speech input software, sip-and-puff software, on-screen keyboards, scanning software"
      - "buttons that have focus can generally be activated using both the Enter key and the Space bar"
      - "drag and drop also supports cut and paste or form controls to move objects"
  - url: https://www.w3.org/WAI/ARIA/apg/practices/keyboard-interface/
    quotes:
      - "the tab and shift + tab keys move focus from one UI component to another while other keys, primarily the arrow keys, move focus inside of components"
      - "In HTML, only form controls and anchors with an HREF attribute are included in the tab sequence."
      - "The element is not included in the tab sequence but is focusable with element.focus()."
      - "Authors are strongly advised NOT to use these values."
      - "Elements with a tabindex value of 0 and elements that are focusable by default will be in the sequence after elements with a tabindex value of 1 or greater."
  - url: https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/dialog
    quotes:
      - "Modal dialog boxes block interaction with other UI elements, making the rest of the page inert"
      - "Modal dialogs can also be closed by pressing the Esc key."
      - "You can use the showModal() method to display a modal dialog"
  - url: https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/
    quotes:
      - "When a dialog closes, focus returns to the element that invoked the dialog"
      - "When a dialog opens, focus moves to an element inside the dialog."
  - url: https://www.w3.org/WAI/WCAG22/Understanding/no-keyboard-trap.html
    quotes:
      - "There may be times when it's appropriate for a web page to restrict focus to a subsection of the content"
  - url: https://www.w3.org/WAI/WCAG22/Understanding/focus-order.html
    quotes:
      - "If no scripting or tabindex attributes are used, the navigation order is the order that components appear in the content stream."
  - url: https://www.a11yproject.com/posts/macos-browser-keyboard-navigation/
    quotes:
      - "By default, Apple computers have an operating system (OS) level setting that limits the Tab key to Text boxes and lists only"
      - "Check Press Tab to highlight each item on a webpage (checkbox)"
  - url: https://support.apple.com/guide/mac-help/mchlc06d1059/mac
    quotes:
      - "Choose Apple menu > System Settings, click Keyboard in the sidebar, then turn on Keyboard navigation."
  - url: https://github.com/dequelabs/axe-core/blob/develop/doc/rule-descriptions.md
    quotes:
      - "Ensure tabindex attribute values are not greater than 0"
  - url: https://www.w3.org/WAI/ARIA/apg/patterns/link/
    quotes:
      - "Enter: Executes the link and moves focus to the link target."
  - url: https://www.w3.org/WAI/ARIA/apg/patterns/checkbox/
    quotes:
      - "When the checkbox has focus, pressing the Space key changes the state of the checkbox."
  - url: https://www.w3.org/WAI/WCAG22/Understanding/character-key-shortcuts.html
    quotes:
      - "leading to potential unintentional single key presses"
  - url: https://www.w3.org/WAI/ARIA/apg/patterns/disclosure/examples/disclosure-navigation/
    quotes:
      - "If a dropdown is open, closes it and sets focus on the button that controls that dropdown."
---

Everything a mouse can do on a page must also work with the keyboard. That is WCAG 2.1.1, Level A.[^1] It serves more people than those who type: voice control, switches and on-screen keyboards all act as a keyboard to the browser.[^2]

## Test in five minutes

Put the mouse away and do the page's main task.

| Key | Should do |
|---|---|
| Tab, Shift + Tab | Move to the next or previous control[^3] |
| Enter | Follow a link,[^11] press a button[^2] |
| Space | Press a button,[^2] tick a checkbox[^12] |
| Arrow keys | Move inside a menu, tab list or radio group[^3] |
| Esc | Close a dialog[^4] or an open menu[^14] |

Write down each place where you cannot reach something, cannot use it, cannot leave it, or lose sight of where you are. The last one is about [focus indicators](doc:concepts/accessibility/focus-indicators).

**On a Mac, change two settings first.** By default the Tab key can skip links and buttons, according to the A11Y Project,[^8] and the page looks broken when it is not. Turn on "Keyboard navigation" under System Settings → Keyboard.[^9] In Safari's Advanced settings, also check "Press Tab to highlight each item on a webpage".[^8]

## Cannot reach it

Form controls and links with an `href` are in the Tab order by themselves.[^3] A `<div>` or an `<a>` without `href` is not. Replace it with a `<button>`, as shown under [semantic HTML](doc:concepts/accessibility/semantic-html#a-div-button-is-four-jobs).

Menus that open on hover are the other common case. Open them with a button:

```html
<button type="button" aria-expanded="false" aria-controls="products">Products</button>
<ul id="products" hidden>
  <li><a href="/lamps">Lamps</a></li>
  <li><a href="/chairs">Chairs</a></li>
</ul>
<script>
  const button = document.querySelector('[aria-controls="products"]');
  const menu = document.getElementById('products');
  function toggle(open) {
    button.setAttribute('aria-expanded', String(open));
    menu.hidden = !open;
  }
  button.addEventListener('click', () => toggle(menu.hidden));
  menu.parentElement.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !menu.hidden) { toggle(false); button.focus(); }
  });
</script>
```

Anything done by dragging needs another way, such as "Move up" and "Move down" buttons.[^2]

## Cannot leave it

A component that takes focus and does not let go fails 2.1.2 (Level A).[^1] Embedded players, maps and text editors that use Tab for indenting are worth testing first.

A modal dialog is the exception: it may hold focus while it is open, as long as people know how to leave it.[^6] Use the native element. Opened with `showModal()`, it blocks the rest of the page and closes on Esc without extra code.[^4]

```html
<button type="button" id="open">Delete account</button>
<dialog id="confirm" aria-labelledby="confirm-title">
  <h2 id="confirm-title">Delete your account?</h2>
  <form method="dialog">
    <button value="cancel" autofocus>Keep it</button>
    <button value="delete">Delete</button>
  </form>
</dialog>
<script>
  const dialog = document.getElementById('confirm');
  document.getElementById('open').addEventListener('click', () => dialog.showModal());
</script>
```

If you must keep a custom dialog, move focus into it when it opens and back to the button that opened it when it closes.[^5]

## Order jumps around

Focus follows the order of the HTML,[^7] not of the CSS. If `order`, `row-reverse` or grid placement moves things on screen, Tab appears to jump. An order that confuses the meaning fails 2.4.3 (Level A).[^1] Move the HTML instead.

`tabindex` has two useful values:[^3]

- `0` puts an element in the Tab order at its natural place.
- `-1` keeps it out but lets a script focus it.

Never use 1 or more. Those elements come before everything else on the page.[^3] axe flags them.[^10]

## Two more rules

- Focus alone must not submit a form, open a window or change the page (3.2.1, Level A).[^1]
- A shortcut made of a single letter, number or symbol needs an off switch, a way to remap it, or has to work only while its control has focus (2.1.4, Level A).[^1] Some voice control programs can set these off by accident.[^13]
