---
title: Decap CMS
summary: A free editor for static sites that saves every change to your Git repository. It was called Netlify CMS until February 2023.
status: proven
checked: 2026-12-22
sources:
  - url: https://decapcms.org/docs/install-decap-cms/
    quotes:
      - "users navigate to yoursite.com/admin/ to access it"
      - "The second file, admin/config.yml, is the heart of your Decap CMS installation"
      - "it's a basic HTML starter page that loads the Decap CMS JavaScript file"
  - url: https://decapcms.org/docs/intro/
    quotes:
      - "You can use it with any static site generator"
      - "Content is stored in your Git repository alongside your code"
  - url: https://decapcms.org/state-of-decap/
    quotes:
      - "Netlify created Netlify CMS in 2016. In February 2023 it became Decap CMS, with PM d.o.o. as its maintainer."
      - "There was a quiet period around that handover, and the impression that Decap CMS is unmaintained comes from those years."
      - "No server or database of its own."
      - "Decap CMS is MIT-licensed and stays free and open source."
  - url: https://github.com/decaporg/decap-cms/releases/tag/decap-cms%403.20.0
    quotes:
      - "released this 16 Dec"
  - url: https://decapcms.org/docs/editorial-workflows/
    quotes:
      - "By default, saving a post in the CMS interface pushes a commit directly to the publication branch"
      - "Commits to a new branch (named according to the pattern cms/collectionName/entrySlug), and opens a pull request"
      - "Merges pull request and deletes branch"
      - "The gitea backend doesn't support it."
  - url: https://decapcms.org/docs/turbo-how-it-works/
    quotes:
      - "A thousand entries is a thousand requests, on every new device."
      - "no Git host accounts for editors, no repo collaborator list to maintain"
  - url: https://decapcms.org/docs/backends-overview/
    quotes:
      - "Decap ships backends for GitHub, GitLab, Gitea, Forgejo, Bitbucket, Azure and Git Gateway, plus the hosted Decap Turbo backends (turbo-github and turbo-gitlab)"
  - url: https://docs.netlify.com/manage/security/secure-access-to-sites/git-gateway/
    quotes:
      - "new Git Gateway configurations are not recommended"
  - url: https://decapcms.org/blog/decap-turbo-new-plans/
    quotes:
      - "Free, €0: 1 site and 1 seat, with 100 CMS saves and 5 GB of content and media a month."
      - "Starter, €6.90 a month: 2 sites and 1 seat, 500 saves and 20 GB a month"
      - "Pro, €24 a month: 3 sites and 5 seats, no limit on saves, and 50 GB a month. Custom roles are now included"
      - "Agency, from €129 a month"
      - "20 sites and 30 seats shared across your client organizations"
      - "Prices are in EUR, billed monthly, tax included."
      - "moved to Free Legacy, which keeps the conditions Free had"
      - "saving pauses after that until the next monthly period or until the organization upgrades"
  - url: https://decapcms.org/docs/turbo-troubleshooting-faq/
    quotes:
      - "your content is already in Git, so switching to the plain GitHub or GitLab backend is a config.yml change"
  - url: https://decapcms.org/docs/turbo-billing/
    quotes:
      - "CMS saves a month 100 500 No limit No limit"
      - "Sites 1 2 3, plus €10 a site 20, plus €10 a site"
      - "Seats 1 1 5, plus €6 a seat 30, plus €6 a seat"
---

Decap CMS is an admin page, usually at `/admin/`, that lets people edit a static site through forms.[^1] It works with any static site generator, and the content stays in your Git repository next to the code.[^2] It has no server or database of its own, and it is free under the MIT license.[^3]

Netlify created it in 2016 as Netlify CMS. In February 2023 it was renamed, and PM d.o.o. became the maintainer. A quiet period around the handover is why older articles call it abandoned.[^3] It is not: version 3.20.0 came out on 16 December 2026.[^4]

## The parts

- **`admin/index.html`** loads the editor, and **`admin/config.yml`** describes your content.[^1]
- **A backend** connects the editor to your Git host. There are backends for GitHub, GitLab, Bitbucket, Azure, Gitea and Forgejo, plus Git Gateway and Decap Turbo.[^7] The choice decides [who can log in and how](doc:decap-cms/admin/access-overview).
- **The editorial workflow** is optional. Without it, saving commits straight to the branch your site publishes from. With it, each draft gets its own branch and pull request, and publishing merges it. The `gitea` backend does not support it.[^5]

There is no content API. Your site generator reads the files when it builds, so a change is public only after the next build.

## When not to use it

With an ordinary backend, opening a folder collection costs one request per entry: a thousand entries is a thousand requests on every new device.[^6] [GraphQL reduces that](doc:decap-cms/troubleshoot/slow-loading#the-editor) on GitHub and GitLab. Choose something else, or Decap Turbo, for collections that size. A headless CMS with an API is the better choice when several applications need the same content, or when editors cannot wait for a build.

Many tutorials pair Decap with Netlify's Git Gateway. Netlify has deprecated it and advises against new setups.[^8]

## Decap Turbo

Turbo is the maintainers' optional hosted backend for repositories on GitHub and GitLab.[^7] Editors need no Git account, and nobody has to manage repository collaborators.[^6] Since 7 December 2026 the plans are:[^9][^11]

| Plan | Price a month, tax included | Sites | Seats | Saves a month |
|---|---|---|---|---|
| Free | €0 | 1 | 1 | 100 |
| Starter | €6.90 | 2 | 1 | 500 |
| Pro | €24 | 3 | 5 | No limit |
| Agency | from €129 | 20 | 30 | No limit |

Extra sites cost €10 a month and extra seats €6, on Pro and Agency.[^11] Free, Starter and Pro also limit the size of what you save each month: 5, 20 and 50 GB. At a limit, saving pauses until the next period or an upgrade. Organizations that were on Free before the change keep the old terms, without monthly limits.[^9] Leaving is easy: the content is already in your repository, so moving to the plain GitHub or GitLab backend is a change to `config.yml`.[^10] Your editors then need accounts there.
