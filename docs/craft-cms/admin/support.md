---
title: Support and maintenance
summary: "Where to get help with a Craft CMS site, what maintenance it needs, what updates cost, and how to find a developer to take it over."
status: proven
checked: 2026-12-30
sources:
  - url: https://craftcms.com/contact
    quotes:
      - "Monthly Developer Support"
      - "Launch Support Site Audit Consulting"
      - "You may find the answer in our Knowledge Base or community resources."
  - url: https://craftcms.com/support
    quotes:
      - "Our community is active and eager to help. Join us on Discord or Stack Exchange."
  - url: https://craftcms.com/partners
    quotes:
      - "Whether it’s one-off changes to an existing build or a new Craft project from start to finish all Craft Partners have proven experience with Craft."
      - "Ongoing Maintenance"
      - "Commerce Verified"
      - "243 results."
  - url: https://craftcms.com/docs/5.x/update.html
    quotes:
      - "users with the permission to update Craft will see a badge in the control panel next to"
      - "We generally do not recommend applying updates in a non-development environment"
      - "Urgent messages from changelogs (like security patches) are exposed as a banner in the control panel to all administrators."
      - "you are entitled to use that version (or any version that you update to, during the year of included updates) in perpetuity"
      - "craft update will never update Craft or plugin versions beyond what is permitted by their respective licenses"
      - "Every time you deploy your project, you should run composer install and craft up"
      - "We do not support “skipping” versions"
      - "php craft update all"
  - url: https://craftcms.com/pricing
    quotes:
      - "Includes one year of updates."
      - "$99/year for updates after that."
      - "One user group Developer support"
  - url: https://craftcms.com/knowledge-base/how-craft-license-enforcement-works
    quotes:
      - "the front-end of your website will never be affected"
      - "you may only access Craft’s control panel from a single public domain per Craft license"
      - "Licenses can be associated with a new domain via Craft Console."
  - url: https://craftcms.com/knowledge-base/supported-versions
    quotes:
      - "at least two years of active support and maintenance, following its initial release"
      - "we will continue to fix critical security issues (where possible) for one additional year"
      - "Craft CMS 5 26 Mar 2024 31 Dec 2030 31 Dec 2031"
      - "Craft CMS 4 4 May 2022 30 Apr 2025 30 Apr 2026"
      - "Craft CMS 3 4 Apr 2018 30 Apr 2023 30 Apr 2024"
  - url: https://craftcms.com/docs/5.x/deploy.html
    quotes:
      - "Backups that exist only on the machine that is being backed up aren’t really backups!"
      - "Assets uploaded to a local filesystem via the control panel"
      - "allowAdminChanges should be disabled in all but development environments."
---

For help with a Craft CMS site, ask the developer or agency that built it first, because its templates are custom. If they are gone, look for a replacement in Craft's partner directory, where you can filter by "Ongoing Maintenance".[^3] Pixel & Tonic, the company behind Craft, answers support requests through its contact form and lists monthly developer support, launch support and site audits there.[^1]

| You need | Go to |
|---|---|
| Someone to maintain or rebuild the site | The [partner directory](https://craftcms.com/partners), which had 243 entries on December 30, 2026[^3] |
| Help from the makers of Craft | The [contact form](https://craftcms.com/contact).[^1] Developer support is listed from the Team edition up, not for the free Solo[^5] |
| An answer to a technical question | Craft's Discord or Stack Exchange[^2] |
| A fix for a common fault | [Common problems](doc:craft-cms/troubleshoot/common-problems) |

## What maintenance a Craft site needs

1. **Watch for updates.** People with permission to update see a badge beside **Utilities**. Security warnings appear to every administrator as a banner in the control panel.[^4]
2. **Update a development copy**, not the live site. Craft's documentation advises against updating anywhere else.[^4] Run `php craft update all`, then test forms, search and checkout.
3. **Deploy**, then run `composer install` and `php craft up` on the server.[^4]
4. **Back up the database and the uploaded files**, and keep a copy on another machine.[^8] Files that editors upload are not in the code repository.[^8]
5. **Try restoring** a backup from time to time. An untested one is a guess.

If an update breaks the site, follow [an update failed](doc:craft-cms/troubleshoot/common-problems#an-update-failed).

## What updates cost

Team and Pro include one year of updates, then $99 a year.[^5] If you stop paying, you may keep using the last version you were entitled to for as long as you like, and `php craft update` will not go past it.[^4] The site keeps working for visitors, since license problems show only in the control panel.[^6] The danger is security: a later fix is not yours until you renew. Paid plugins have their own licenses.

A site that moves to a new domain also needs attention. A license is tied to one public domain for the control panel, and you change it in Craft Console.[^6]

## Is the version still supported?

Each major version gets at least two years of support, then a year of critical security fixes.[^7]

| Version | Normal support ends | Security fixes end |
|---|---|---|
| Craft 5 | December 31, 2030 | December 31, 2031 |
| Craft 4 | Ended April 30, 2025 | Ended April 30, 2026 |
| Craft 3 | Ended April 30, 2023 | Ended April 30, 2024 |

You cannot skip a version. A Craft 3 site goes to the latest 3, then 4, then 5.[^4] Ask for a quote that covers every step, and for a list of plugins that have no version for Craft 5.

## Before a new developer takes over

Get these from the old one while they still answer:

- the code repository, including `composer.lock`
- hosting, domain and DNS logins
- the Craft Console account that holds the Craft and plugin licenses
- a database backup, the uploaded files and the `.env` file, sent by a secure route
- an [admin account](doc:craft-cms/admin/access-overview) of your own

Then ask the new developer how they deploy. If they change settings directly on the live site, the next deployment may undo that work, which is why Craft says to turn off `allowAdminChanges` there.[^8]
