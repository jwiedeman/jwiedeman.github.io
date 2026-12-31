---
title: Craft CMS
summary: "Craft CMS is a PHP content management system for custom websites. What it costs, how a site is built, which versions are supported, and when not to use it."
status: proven
checked: 2026-12-30
sources:
  - url: https://craftcms.com/docs/5.x/
    quotes:
      - "clean-slate approach to content modeling and front-end development that doesn’t make any assumptions about your content or how it should be delivered"
      - "Craft is a self-hosted PHP application, built on Yii 2"
      - "Server-side rendering is powered by Twig, and headless applications have access to content via a GraphQL API."
  - url: https://craftcms.com/pricing
    quotes:
      - "One user account"
      - "$279 per project"
      - "Up to five user accounts"
      - "$399 per project"
      - "Unlimited user accounts"
      - "Includes one year of updates."
      - "$99/year for updates after that."
      - "Free when hosted on Craft Cloud"
      - "First-party SAML SSO"
  - url: https://craftcms.com/hosting
    quotes:
      - "Craft Cloud is a scalable hosting platform, by the team behind Craft."
      - "$120/mo. per project"
      - "$240/mo. per project"
      - "Paid annually—save $10/mo."
      - "Paid annually—save $20/mo."
      - "All Team or Pro features are included with each corresponding project. No license needed."
  - url: https://craftcms.com/knowledge-base/supported-versions
    quotes:
      - "Craft CMS 5 26 Mar 2024 31 Dec 2030 31 Dec 2031"
      - "Craft CMS 4 4 May 2022 30 Apr 2025 30 Apr 2026"
      - "© 2026 Pixel & Tonic, Inc."
  - url: https://craftcms.com/docs/6.x/
    quotes:
      - "You are viewing documentation for an unreleased version of Craft CMS."
      - "Craft is a self-hosted PHP application, built on Laravel"
      - "Welcome to the beta!"
  - url: https://craftcms.com/docs/5.x/requirements.html
    quotes:
      - "PHP 8.2+ MySQL 8.0.17+ using InnoDB, MariaDB 10.4.6+, or PostgreSQL 13+"
      - "Composer 2.0+"
  - url: https://craftcms.com/docs/5.x/development/templates.html
    quotes:
      - "Templates are files that live within your templates/ folder."
      - "PHP code isn’t allowed in your templates"
  - url: https://craftcms.com/docs/5.x/reference/element-types/entries.html
    quotes:
      - "Sections organize and expose entry types for content authors."
      - "Craft uses entry types to define atomic units of content"
  - url: https://craftcms.com/docs/5.x/system/project-config.html
    quotes:
      - "Craft tracks the schema changes as YAML and can apply them automatically"
  - url: https://craftcms.com/docs/5.x/extend/module-guide.html
    quotes:
      - "best suited for project-specific extensions or customizations as opposed to public, distributable packages"
  - url: https://craftcms.com/demo
    quotes:
      - "Explore what it’s like to manage a website with Craft CMS."
      - "Fill out the form below to access to your selected demo site."
      - "A marketing website with repeatable Matrix fields"
---

Craft CMS is a self-hosted PHP content management system for custom-built websites: you define the content fields, and a developer writes the front end in Twig templates.[^1] It costs nothing for one user account and $279 or $399 per project for more.[^2]

It makes no assumptions about your content or how it is delivered.[^1] That suits a custom site with a developer on hand. It is a poor choice if you want to pick a theme and publish the same day, or if nobody will be around to install updates.

## How a site is built

- **Entry types** define the fields of one kind of content. **Sections** offer those entry types to authors.[^8]
- **Templates** are Twig files in the project's `templates/` folder, and PHP code is not allowed in them.[^7] Most projects have one layout that the rest extend, which makes it the place for [site-wide scripts](doc:craft-cms/setup/add-scripts).
- **Modules** add project-specific PHP. A plugin is the form to choose if you want to distribute the code.[^10]
- **Project config** records settings and content structure as YAML files, so they can be deployed with the code.[^9] This is why settings are often locked on the live site.

Craft can also run headless, with a separate front end reading the GraphQL API.[^1] Scripts, tags and page speed are then the front end's business, and the template advice in this book does not apply.

## What it costs

Licenses are per project. Team and Pro include one year of updates, then cost $99 a year to keep updating.[^2]

| Edition | Self-hosted price | User accounts |
|---|---|---|
| Solo | Free | 1 |
| Team | $279 | 5 |
| Pro | $399 | Unlimited |
| Enterprise | By agreement; adds first-party SAML single sign-on | Unlimited |

Craft Cloud, the vendor's own hosting, costs $120 a month for a Team project and $240 for Pro when paid by the year. Paying month by month adds $10 and $20. The license is included.[^3]

To sell products, compare [Craft Commerce and the Shopify plugin](doc:craft-cms/use/commerce). [Support and maintenance](doc:craft-cms/admin/support) covers updates and finding a developer.

The user limit is usually what decides the edition. [How access works](doc:craft-cms/admin/access-overview) covers what each one can do with accounts.

## How development works

A developer usually goes through these steps:

1. Install Craft on a local machine, and plan the entry types and sections with the people who will write the content.
2. Build the fields in the control panel. Craft records them as YAML files.[^9]
3. Write the Twig templates, starting from the site's own HTML and CSS. There is no theme to begin with.
4. Commit the code and the YAML files, and deploy both to the live server, where the same fields appear.[^9]

Agree on step 1 early. Changing a content structure after editors have filled it is the expensive part. To see what editors get, Craft has [demo sites](https://craftcms.com/demo) for a marketing website and a shop, which you request through a form.[^11]

## Versions and hosting

Craft 5 came out on March 26, 2024. It gets active support until the end of 2030 and security fixes until the end of 2031. Security support for Craft 4 ended on April 30, 2026, so a site still on it needs an upgrade.[^4]

Craft 6 is in beta. It moves from the Yii framework to Laravel, so ask about custom modules and plugins before planning that upgrade.[^5]

Craft 5 needs PHP 8.2 or later, Composer 2, and MySQL 8.0.17, MariaDB 10.4.6 or PostgreSQL 13 or later.[^6]
