---
title: Layout shift (CLS)
summary: "Three things in a standard Joomla site move the page after it appears: images without a size, system messages drawn by JavaScript, and Cassiopeia's font schemes."
status: proven
checked: 2026-12-22
sources:
  - url: https://github.com/joomla/joomla-cms/blob/6.2.2/layouts/joomla/html/image.php
    quotes:
      - '$img->attributes[''width''] > 0 && $img->attributes[''height''] > 0'
      - '$displayData[''height''] = $img->attributes[''height''];'
  - url: https://github.com/joomla/joomla-cms/blob/6.2.2/libraries/src/HTML/HTMLHelper.php
    quotes:
      - '$width       = (int) $fragmentUri->getVar(''width'', 0);'
  - url: https://github.com/joomla/joomla-cms/blob/6.2.2/media_source/system/js/fields/joomla-field-media.w-c.es6.js
    quotes:
      - '?width=${img.width}&height=${img.height}'
  - url: https://github.com/joomla/joomla-cms/blob/6.2.2/media_source/system/js/fields/joomla-media-select.w-c.es6.js
    quotes:
      - 'if (attribs.getAttribute(''is-lazy'') === ''true'') { isLazy = ` loading="lazy" width='
  - url: https://github.com/joomla/joomla-cms/blob/6.2.2/media_source/plg_editors_tinymce/js/plugins/dragdrop/plugin.es6.js
    quotes:
      - 'const width = dialogData.isLazy ?'
  - url: https://github.com/joomla/joomla-cms/blob/6.2.2/administrator/language/en-GB/joomla.ini
    quotes:
      - 'JFIELD_MEDIA_LAZY_LABEL="Image will be lazyloaded"'
  - url: https://github.com/joomla/joomla-cms/blob/6.2.2/layouts/joomla/system/message.php
    quotes:
      - '$document->addScriptOptions(''joomla.messages'', $messages);'
      - '<div id="system-message-container" aria-live="polite">'
  - url: https://github.com/joomla/joomla-cms/blob/6.2.2/media_source/system/js/messages.es6.js
    quotes:
      - 'document.addEventListener(''DOMContentLoaded'', () => { const messages = Joomla.getOptions(''joomla.messages'');'
      - 'document.createElement(''joomla-alert'')'
  - url: https://github.com/joomla/joomla-cms/blob/6.2.2/templates/cassiopeia/index.php
    quotes:
      - '<jdoc:include type="message" /> <main>'
      - '<jdoc:include type="modules" name="sidebar-left" style="card" />'
      - '<jdoc:include type="modules" name="banner" style="none" />'
      - '[''rel'' => ''lazy-stylesheet'', ''crossorigin'' => ''anonymous'']'
  - url: https://github.com/joomla/joomla-cms/blob/6.2.2/media_source/templates/site/cassiopeia/js/template.es6.js
    quotes:
      - 'document.head.querySelectorAll(''link[rel="lazy-stylesheet"]'').forEach(($link) => { $link.rel = ''stylesheet'';'
  - url: https://github.com/joomla/joomla-cms/blob/6.2.2/templates/cassiopeia/templateDetails.xml
    quotes:
      - 'name="useFontScheme" type="groupedlist" label="TPL_CASSIOPEIA_FONT_LABEL" default="0"'
      - '&amp;display=swap">Fira Sans (web)'
  - url: https://github.com/joomla/joomla-cms/blob/6.2.2/language/en-GB/tpl_cassiopeia.ini
    quotes:
      - 'System fonts are the most performant although there may be small differences between operating systems.'
      - 'TPL_CASSIOPEIA_FONT_LABEL="Fonts Scheme"'
      - 'Loading fonts from external sources might be against privacy regulations in some countries.'
  - url: https://github.com/joomla/joomla-cms/blob/6.2.2/templates/cassiopeia/html/layouts/chromes/card.php
    quotes:
      - '$module->position . '' card '' . htmlspecialchars($params->get(''moduleclass_sfx'', '''')'
  - url: https://github.com/joomla/joomla-cms/blob/6.2.2/administrator/language/en-GB/com_modules.ini
    quotes:
      - 'COM_MODULES_FIELD_MODULECLASS_SFX_LABEL="Module Class"'
      - 'COM_MODULES_FIELD_MODULE_STYLE_LABEL="Module Style"'
  - url: https://github.com/joomla/joomla-cms/blob/6.2.2/templates/cassiopeia/joomla.asset.json
    quotes:
      - 'A file where a user can add their own css.'
      - '"uri": "user.css"'
order: 4
---

[Cumulative Layout Shift](doc:concepts/web-performance/cls) explains the metric. This page covers what Joomla 6.2.2 and its default template, Cassiopeia, do that causes it. Commercial templates and page builders have causes of their own. Switch to Cassiopeia on a test copy to tell which side a shift comes from.

## Images without a size

Joomla writes `width` and `height` on an article's intro and full images only when it knows both.[^1] It does not measure the file when it builds the page. It reads the size from a note that the media picker stores after the file name:[^2][^3]

`images/hero.jpg#joomlaImage://local-images/hero.jpg?width=1200&height=600`

An image whose address was imported, filled in by an extension or carried over from an old site may lack that note. It then loads with no reserved space. Open the article, select the image again with the picker and save.

**In the article text, turning off lazy loading also removes the size.** The editor's image dialog has a box marked "Image will be lazyloaded".[^6] It adds `loading`, `width` and `height` together or not at all,[^4] and dropping a file into TinyMCE works the same way.[^5] If you clear the box to make a top image load sooner, add `width` and `height` back by hand in code view.

## System messages push the content down

Notices such as "Thank you for your email" are not in the page as it arrives. Joomla sends an empty container and the text as data,[^7] and a script draws the message once the page has been parsed.[^8] In Cassiopeia the container sits directly above the main content,[^9] so everything below it jumps.

Only pages with a message are affected, chiefly the one after a contact form, a login or a registration. A synthetic test of the home page will not show it. To fix it, send people to a [thank-you page](doc:joomla/troubleshoot/events-not-firing#contact-form-conversions), or copy Cassiopeia's `index.php` into a [child template](doc:joomla/setup/add-scripts#child-template) and move the `message` line to a place where it pushes nothing important.

## Cassiopeia's font schemes

**Fonts Scheme**, in the template style, is None by default.[^11] If you choose a font from the web or from the local folder, Cassiopeia loads its stylesheet late on purpose,[^9] by switching it on with a script when the page has been parsed.[^10] Text appears in a fallback font and then changes, which can alter line breaks and heights.

Choose **System Fonts** if you can live with small differences between devices. Joomla itself calls them the fastest option, and warns that web fonts may break privacy rules in some countries.[^12] If the brand font has to stay, set a fallback of similar width. [Font loading](doc:concepts/web-performance/font-loading) covers how.

## Modules that load late

Joomla prints modules on the server as part of the page, so an ordinary module does not cause a shift. Ads, review widgets and consent banners do, because their own scripts fill them in later. Give the module a class in its **Module Class** field[^14] and set a `min-height` for that class in `media/templates/site/cassiopeia/css/user.css`, a file Cassiopeia loads if you create it.[^15] By default Cassiopeia prints the class only in its card-style positions, such as the sidebars.[^9][^13] In the others, such as the banner position, choose a card style under the module's **Module Style**[^14] or put the class in the HTML of a Custom module.
