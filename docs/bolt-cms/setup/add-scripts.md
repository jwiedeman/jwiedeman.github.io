---
title: Add scripts and tags
summary: Add the script to the theme's _master.twig, or inject it with a small project extension so that it survives a theme change.
status: proven
checked: 2026-12-22
applies_to: Bolt 5 and 6
sources:
  - url: https://github.com/bolt/docs/blob/5.2/docs/templating/building-templates.md
    quotes:
      - "Base layout template, that other templates"
      - "located in the `theme` folder in the public directory of your site"
  - url: https://github.com/bolt/themes/blob/HEAD/base-2021/partials/_master.twig
    quotes:
      - "background: linear-gradient(to right, #314755, #26a0da); } </style> </head> <body"
  - url: https://github.com/bolt/project/blob/HEAD/.env
    quotes:
      - "APP_ENV=dev APP_SECRET=!ChangeMe!"
      - "Real environment variables win over .env files."
  - url: https://github.com/bolt/project/blob/HEAD/config/bolt/config.yaml
    quotes:
      - "Dont edit the provided templates directly, because they _will_ get updated"
      - "copy its folder, and # change the name here accordingly"
  - url: https://github.com/bolt/docs/blob/5.2/docs/extensions/project.md
    quotes:
      - "simply create a new file called `src/Foobar.php`"
      - "The name of the PHP class and the filename should match."
      - "bin/console extensions:list"
  - url: https://github.com/bolt/core/blob/6.1.10/src/Widget/SnippetWidget.php
    quotes:
      - "string $snippet = '<!-- snippet -->', string $name = 'Nameless Snippet', $targets = [Target::NOWHERE], string $zone = RequestZone::NOWHERE"
  - url: https://github.com/bolt/core/blob/6.1.10/src/Widget/Injector/Target.php
    quotes:
      - "public const START_OF_HEAD = 'startofhead';"
      - "public const END_OF_HEAD = 'endofhead';"
      - "public const START_OF_BODY = 'startofbody';"
      - "public const END_OF_BODY = 'endofbody';"
  - url: https://github.com/bolt/core/blob/6.1.10/src/Widget/Injector/QueueProcessor.php
    quotes:
      - "if ($widget->getZone() === $zone || $widget->getZone() === RequestZone::EVERYWHERE) {"
  - url: https://github.com/bolt/core/blob/6.1.10/src/Widget/Injector/HtmlInjector.php
    quotes:
      - "insert some HTML into the head section of an HTML * page, right before the </head> tag."
      - "if ($match === null) { return static::nowhere($injection, $rawHtml); }"
  - url: https://symfony.com/doc/6.4/reference/configuration/twig.html
    quotes:
      - "auto_reload type: boolean default: %kernel.debug%"
  - url: https://github.com/bolt/project/blob/HEAD/config/packages/nelmio_security.yaml
    quotes:
      - "# Prevents framing of the entire site clickjacking: paths: '^/.*': DENY"
  - url: https://github.com/bolt/core/blob/6.1.10/src/Entity/Content.php
    quotes:
      - "public function getContentTypeSlug(): string"
      - "public function getPublishedAt()"
  - url: https://github.com/bolt/core/blob/6.1.10/src/Twig/ContentExtension.php
    quotes:
      - "new TwigFilter('title', $this->getTitle(...), $safe),"
order: 1
---

Both methods need access to the project's files.

## In the theme

Open `public/theme/<your-theme>/partials/_master.twig`, the layout that the supplied themes extend,[^1] and add the tag before `</head>`:

```twig
{% if app.environment == 'prod' %}
  <script async src="https://example.com/tag.js"></script>
{% endif %}
```

The check keeps local and test copies out of your data. It also hides the tag on a live server that nobody switched over: a new project ships with `APP_ENV=dev`.[^3] Set `APP_ENV=prod` in the server's environment or in `.env.local`.

Copy a supplied theme before editing it, and put the new folder name in `config/bolt/config.yaml`. Updates replace the originals.[^4]

The default theme, `base-2021`, has no block in the head.[^2] To add scripts from single templates, create one in `_master.twig`, such as `{% block head_extra %}{% endblock %}`, and fill it in the child template.

## With a project extension

Bolt can insert a snippet into every front-end page, whatever the theme. Create `src/ExampleTag.php`. The file and the class must have the same name.[^5]

```php
<?php

namespace App;

use Bolt\Extension\BaseExtension;
use Bolt\Widget\Injector\RequestZone;
use Bolt\Widget\Injector\Target;
use Bolt\Widget\SnippetWidget;

class ExampleTag extends BaseExtension
{
    public function getName(): string
    {
        return 'Example tag';
    }

    public function initialize(): void
    {
        $this->addWidget(new SnippetWidget(
            '<script async src="https://example.com/tag.js"></script>',
            'Example tag',
            Target::END_OF_HEAD,
            RequestZone::FRONTEND
        ));
    }
}
```

The arguments are the snippet, a name, the position and the zone.[^6] We checked the code against the 6.1.10 source but did not run it. It has no environment check, so it also loads on test copies.

Run `bin/console extensions:list` to confirm that Bolt sees it.[^5] Other positions include `START_OF_HEAD`, `START_OF_BODY` and `END_OF_BODY`.[^7] The snippet only goes to pages in its own zone, so `FRONTEND` keeps it out of the admin.[^8] Bolt places it by looking for the tag in the finished HTML. A custom layout without a `</head>` gets nothing, and no error.[^9]

## Pass page data to the tag

Put this in `_master.twig` above the tag. It gives the tag the content type, title and date of a single item:

```twig
{% if record is defined and record %}
<script>
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({
    content_type: {{ record.contentTypeSlug|json_encode|raw }},
    content_title: {{ record|title|striptags|json_encode|raw }},
    published: {{ (record.publishedAt ? record.publishedAt|date('Y-m-d') : null)|json_encode|raw }}
  });
</script>
{% endif %}
```

The names come from the 6.1.10 source,[^12][^13] but we did not run the sample. `json_encode|raw` matters: without it, Twig escapes the text for HTML and a title with a quotation mark breaks. The `if` skips listings, which have no `record` of their own.

## Caching and headers

- Run `bin/console cache:clear` after changing templates in production. Templates are recompiled by themselves only in debug mode.[^10]
- If a [page cache or CDN](doc:bolt-cms/troubleshoot/slow-loading#cache-whole-pages) sits in front of the site, clear that too, and do not print visitor data in the script.
- New projects send security headers from `config/packages/nelmio_security.yaml`. The supplied file forbids framing on every path, so tools that load your site in an iframe, such as visual editors, fail until you relax it.[^11] It sets no Content Security Policy. If you add one, allow the tag's host.

## Check that it works

Look for `tag.js` in the source of the home page, a listing and a single record.
