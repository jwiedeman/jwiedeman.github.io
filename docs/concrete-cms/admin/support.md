---
title: Support, developers and upgrades
summary: "Where to get Concrete CMS (concrete5) support, how to find a developer or designer, and how to keep the site up to date."
status: proven
checked: 2026-12-30
sources:
  - url: https://www.concretecms.com/support
    quotes:
      - "You can find webshops and developers who can help with building and extending your site in our member directory."
      - "You can find full service marketing firms and individuals who can help in our member directory."
      - "You can share your questions and answers in our Forums."
      - "you want the team behind Concrete CMS to help personally manage success"
  - url: https://market.concretecms.com/services
    quotes:
      - "Browse Service Partners"
      - "Whether you need a bespoke website or a robust intranet, our partners are here to guide your journey to success."
  - url: https://www.concretecms.com
    quotes:
      - "Unlimited support questions"
      - "Upgrades managed for you"
      - "Co-managed upgrades & development"
      - "NO ACCESS to source code"
  - url: https://www.concretecms.org/security
    quotes:
      - "Patches come out monthly."
      - "Updates, including security updates, are only guaranteed to be included in the next version of the Concrete core."
      - "Want to get an email whenever we do a security focused release?"
      - "we currently do not create and manage CVEs for them"
      - "Version 8 does not work with PHP 8+"
  - url: https://www.concretecms.org/about/project-news/security
    quotes:
      - "resolving 35 vulnerabilities across core CMS functionality"
      - "There will be no further security fixes backported to version 8."
  - url: https://documentation.concretecms.org/9-x/developers/introduction/upgrading-concrete
    quotes:
      - "Navigate to Dashboard > System and Settings > Update Concrete."
      - "Upgrades should be tested on a copy of a website before updating the production website."
      - "Ensure add-ons, themes, and custom code are compatible with the new version."
      - "update availability using this method may be delayed compared to downloading directly"
      - "this method is recommended when the upgrade process might take a long time or memory"
      - "Run ./concrete/bin/concrete5 c5:update."
      - "If the upgrade process breaks a site, restore from a backup made prior to upgrading."
---

For Concrete CMS support, ask in the project's free forums, or hire a developer from the member directory that Concrete's own support page points to.[^1] Support from PortlandLabs, the company behind Concrete, comes with its hosting plans.[^3] Older sites may call the software concrete5, its former name; it is the same product.

## Who to ask

| You need | Go to |
|---|---|
| An answer to a question | The [forums](https://forums.concretecms.org)[^1] |
| A developer to build or extend a site | The member directory, linked from the [support page](https://www.concretecms.com/support),[^1] or the [service partners](https://market.concretecms.com/services) in the marketplace[^2] |
| Copy, images and marketing | The same member directory[^1] |
| Hosting with support questions and upgrades included | [Concrete's own hosting](doc:concrete-cms#hosted-or-self-hosted)[^3] |
| The makers to manage a large custom project | Concrete's sales team[^1] |

The directory and the partner list tell you who works with Concrete, not how good they are. Ask for a version 9 site they maintain, and who installs its updates.

## What to ask a developer or designer

- **Which version will you build on?** The answer should be 9. Version 8 gets no more security fixes.[^5]
- **Will the theme be ours, in version control?** Changes made to a marketplace theme [are lost when it updates](doc:concrete-cms/troubleshoot/common-problems#theme-edits-are-gone-after-an-update).
- **Where will it be hosted?** On Concrete's two cheaper plans nobody gets at the source code,[^3] so a custom theme is out.
- **Which add-ons does it need?** Concrete does not issue security notices for marketplace add-ons.[^4] Each one depends on its author.
- **Can editors change everything they need to?** Have them try, with an editor's account, before you pay the last invoice.

## Keep it updated

Concrete publishes patches monthly, and security fixes are only promised in the next version of the core,[^4] so staying secure means staying on the latest release. Version 9.5.1 alone closed 35 vulnerabilities.[^5] You can sign up for security emails on [Concrete's security page](https://www.concretecms.org/security).[^4]

1. Back up the files and the database. If the update breaks the site, that backup is the way back.[^6]
2. Try the update on a copy, and check that the add-ons, the theme and any custom code work with the new version.[^6]
3. On the live site, open **Dashboard → System & Settings → Update Concrete**, then download and apply the update.[^6] A new release may take a while to appear there.[^6]
4. Log out and test the forms and the main pages.

For a large site or a jump to a new major version, Concrete recommends the command line, because the update can run for a long time or need much memory. A developer replaces the `concrete` folder and runs:[^6]

```bash
./concrete/bin/concrete5 c5:update
```

## If you inherit an old concrete5 site

Find the version first. Version 8 does not work with PHP 8,[^4] so a routine PHP change by the host can take the site down. Treat the move to version 9 as a project with its own budget: the theme and each add-on may need work. [Which version a site runs](doc:concrete-cms#which-version-a-site-runs) lists the PHP version each release needs.
