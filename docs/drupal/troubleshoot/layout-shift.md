---
title: Layout shift (CLS)
summary: "On Drupal, shifts come from blocks that BigPipe fills in late, images in hand-written templates, and lists that change by Ajax. Your test tool may see none of them."
status: proven
checked: 2026-12-22
sources:
  - url: https://github.com/drupal/drupal/blob/12.0.1/core/modules/big_pipe/src/Render/Placeholder/BigPipeStrategy.php
    quotes:
      - 'BigPipe works for all authenticated users and for anonymous'
      - 'users that have a session (typical example: a shopping cart).'
  - url: https://github.com/drupal/drupal/blob/12.0.1/core/modules/big_pipe/templates/big-pipe-interface-preview.html.twig
    quotes:
      - '{{ preview }}'
  - url: https://github.com/drupal/drupal/blob/12.0.1/core/lib/Drupal/Core/Render/PlaceholderGenerator.php
    quotes:
      - '$placeholder_render_array[''#preview''] = $element[''#lazy_builder_preview''];'
  - url: https://github.com/drupal/drupal/blob/12.0.1/core/modules/block/src/Hook/BlockHooks.php
    quotes:
      - '$build[''#lazy_builder_preview''] = ['
      - '#[Hook(''block_build_local_actions_block_alter'')]'
  - url: https://github.com/drupal/drupal/blob/12.0.1/core/lib/Drupal/Core/Render/Element/StatusMessages.php
    quotes:
      - 'Prevent this placeholder being handled by big pipe.'
  - url: https://github.com/drupal/drupal/blob/12.0.1/core/modules/editor/src/Plugin/Filter/EditorFileReference.php
    quotes:
      - 'Set dimensions to avoid content layout shift (CLS).'
      - '//*[@data-entity-type="file" and @data-entity-uuid]'
  - url: https://github.com/drupal/drupal/blob/12.0.1/core/lib/Drupal/Core/Theme/ImagePreprocess.php
    quotes:
      - 'As a result, only mark images as lazy load that have dimensions.'
  - url: https://github.com/drupal/drupal/blob/12.0.1/core/modules/media/src/Plugin/Field/FieldFormatter/OEmbedFormatter.php
    quotes:
      - '''max_height'' => 0,'
      - '''width'' => $resource->getWidth() ?: $max_width,'
      - '''height'' => $resource->getHeight() ?: $max_height,'
  - url: https://github.com/drupal/drupal/blob/12.0.1/core/modules/views/src/Plugin/views/display/DisplayPluginBase.php
    quotes:
      - 'Change whether or not this display will use AJAX.'
  - url: https://web.dev/articles/cls?hl=en
    quotes:
      - 'Layout shifts that occur within 500 milliseconds of user input will have the hadRecentInput flag set, so they can be excluded from calculations.'
order: 4
---

[Cumulative Layout Shift](doc:concepts/web-performance/cls) explains the metric. This page covers what Drupal 12.0.1 does that causes it, or prevents it.

## Blocks that arrive late

Drupal's BigPipe module sends the page first and the personal parts after it. It works only for logged-in users and for visitors with a session, such as shoppers with a cart.[^1] Until such a part arrives, its place is empty unless the developer supplied a preview.[^2][^3] A cart block in the header that goes from nothing to a line of text pushes the page down.

**A test tool does not see this,** because it visits without a session. Real-user data does. If the two disagree, add something to the cart or log in, then record a trace in the browser's Performance panel.

Two ways to fix it:

- Give the block's wrapper a `min-height` in the theme's CSS. This is enough for most sites.
- Supply a preview of the same size in code, with `#lazy_builder_preview`. Core does it for the block with the "Add" buttons, using an invisible button.[^4]

Status messages such as "Your message has been sent" are not sent this way. Core keeps them out of BigPipe on purpose.[^5]

## Images

Drupal is careful with images it knows. Those uploaded through the text editor get a width and height when the page is shown,[^6] and themed images are loaded lazily only if they have both.[^7] That leaves these cases:

- **Hand-written templates.** A Twig file that prints only the file's address in an `<img>` tag loses the size. Print the whole field instead, or add `width` and `height`.
- **Pasted or imported HTML.** The editor's filter handles only images that carry Drupal's file reference.[^6] An `<img>` tag from an old site has none. Insert the image again with the editor's button.
- **Theme CSS** that sets a width without `height: auto`, or crops with a fixed height on one screen size only.

## Videos and embeds

For a remote video, Drupal takes the frame's size from what the provider reports, and otherwise from the maximum width and height in the field's display settings.[^8] The maximum height starts at 0,[^8] so if the provider reports no height, nothing holds the space. Set a maximum height, or reserve the space in CSS with `aspect-ratio` or `min-height`.

## Lists that filter in place

A Views list with **Use AJAX** on[^9] replaces its content after the server answers. If the new list is shorter or longer, whatever is below it moves. Only shifts within half a second of the click are left out of the score,[^10] so a slow server makes this one count. Give the list a `min-height`, or turn off **Use AJAX** so that filtering loads a new page.

## Consent banners and tags

A banner that the consent tool inserts at the top of the page pushes everything down for every new visitor. Choose a layout that lies over the page. Ads and review widgets need a wrapper with a fixed `min-height`. Place it in the block or the template, so that it is there before the script runs.
