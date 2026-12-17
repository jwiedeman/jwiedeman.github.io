---
title: Add scripts and tags
summary: Add the script to the theme's _master.twig, or inject it with a small project extension so that it survives a theme change.
status: reviewed
checked: 2026-12-16
applies_to: Bolt 5 and 6
sources:
  - https://github.com/bolt/docs/blob/5.2/docs/templating/building-templates.md
  - https://github.com/bolt/docs/blob/5.2/docs/extensions/project.md
  - https://github.com/bolt/core/blob/HEAD/src/Widget/SnippetWidget.php
  - https://github.com/bolt/core/blob/HEAD/src/Widget/Injector/Target.php
  - https://github.com/bolt/project/blob/HEAD/config/packages/nelmio_security.yaml
order: 1
---

Both methods need access to the project's files.

## In the theme

Open `public/theme/<your-theme>/partials/_master.twig`, the layout that the supplied themes extend, and add the tag before `</head>`:

```twig
{% if app.environment == 'prod' %}
  <script async src="https://example.com/tag.js"></script>
{% endif %}
```

The check keeps local and test copies out of your data. It relies on `APP_ENV` being set to `prod` on the live server.

Copy a supplied theme before editing it, because an update can replace the original. The default themes have no block in the head. To add scripts from single templates, create one in `_master.twig`, such as `{% block head_extra %}{% endblock %}`, and fill it in the child template.

## With a project extension

Bolt can insert a snippet into every front-end page, whatever the theme. Create `src/ExampleTag.php`:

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

Run `bin/console extensions:list` to confirm that Bolt sees it. Other positions include `START_OF_HEAD`, `START_OF_BODY` and `END_OF_BODY`. The front-end zone keeps the tag out of the admin area.

## Caching and headers

- Run `bin/console cache:clear` after changing templates or extensions in production.
- If request caching is on, pages are stored whole for visitors who are not logged in. Do not print visitor data in the script.
- New Bolt projects send security headers from `config/packages/nelmio_security.yaml`. The supplied file sets no Content Security Policy. If yours does, allow the tag's host there. The file does forbid framing, so tools that load your site in an iframe, such as visual editors, fail until you relax it.

## Check that it works

Look for `tag.js` in the source of the home page, a listing and a single record.
