---
title: Roles and permissions
summary: Seven fixed roles. An Admin cannot open Code Injection, and cannot publish when Site Versioning is on. An Owner can do both.
status: proven
checked: 2026-12-22
sources:
  - url: https://support.ucraft.com/hc/ucraft-knowledge-base/articles/1701732716-team-app
    quotes:
      - "there are seven primary roles your teammates can fulfill: Owner, Admin, Billing Admin, Marketer, Editor, Designer and Store Manager"
      - "The Owner has access to all the Apps, Effects, Elements, and tools on the website and can delete the site."
      - "The Admin has complete control over the website, except for deleting the website or the domain connected to it."
      - "the Admin will need the Owner of the website to publish the latest version of the website after changes"
      - "the code injection section is not available for the Admin"
      - "The Billing Admin is responsible for making payments on the website and add or remove payment methods."
      - "Pages, Designer Tools, Media, SEO, Domain, Logo Maker, Site Settings, Articles, Integrations, Languages, Fonts, eCommerce."
      - "They have access to the Team app but with a restriction of inviting new members to the team."
      - "Pages, Media, SEO, Logo Maker, Articles, Integrations, Languages, Fonts, eCommerce, Pop-Ups app."
      - "Pages, Designer Tools, Media, SEO, Logo Maker, Site settings, Languages, Fonts, eCommerce, Pop-Ups app."
      - "The store manager has full access to the eCommerce App and its features."
      - "set up new payment and shipping methods, change store settings"
      - "The access automatically expires after 30 days."
      - "You can grant access by heading to your Profile > Account Access."
      - "The Team App is not available on a Free Website Plan"
  - url: https://support.ucraft.com/hc/ucraft-knowledge-base/articles/account-settings
    quotes:
      - "The access expires automatically after 30 days, and you can revoke it at any time."
  - url: https://support.ucraft.com/hc/ucraft-knowledge-base/articles/how-to-set-up-event-tracking-codes
    quotes:
      - "Dashboard → eCommerce App → Settings→ General → Tracking & Analytics"
      - "find the Integrations. Go to Google Analytics and paste the Tracking ID"
order: 3
---

Each person on a site gets one of seven roles.[^1] Ucraft's help describes them as fixed sets and mentions no way to change what a role includes. Team members need a paid plan.[^1]

| Role[^1] | What it can do |
|---|---|
| Owner | Everything, including deleting the site |
| Admin | Everything except deleting the site or its domain, turning Site Versioning or Site Caching on or off, and opening Code Injection |
| Billing Admin | Pays, and adds or removes payment methods |
| Marketer | Pages, Designer Tools, Media, SEO, Domain, Logo Maker, Site Settings, Articles, Integrations, Languages, Fonts, eCommerce. Can open the Team app but not invite |
| Editor | Pages, Media, SEO, Logo Maker, Articles, Integrations, Languages, Fonts, eCommerce, Pop-Ups |
| Designer | Pages, Designer Tools, Media, SEO, Logo Maker, Site Settings, Languages, Fonts, eCommerce, Pop-Ups |
| Store Manager | The whole eCommerce App, including payment methods and store settings |

## Admin is weaker than it sounds

If the owner has turned on Site Versioning, an Admin can edit the site but needs an Owner to publish it.[^1] An agency with the Admin role will therefore get stuck at the last step. Either give it the Owner role for the length of the project, or agree on who publishes.

Making somebody an Owner also lets them delete the site,[^1] so take the role back when the work is done.

## Who can install tracking

- **Site-wide code:** an Owner. An Admin is shut out by name. The Marketer and Designer roles list the Site Settings app, but the help does not say whether they see its Code Injection section.[^1] Check with the account in question.
- **A Google Analytics ID under Integrations:**[^3] Marketer and Editor have that app.[^1]
- **The store's tracking fields:** these are inside the eCommerce App,[^3] which every role with store access can open.[^1]

[Add scripts and tags](doc:ucraft/setup/add-scripts) covers what goes where.

## Every content role can open the store

Marketer, Editor and Designer all include eCommerce.[^1] Ucraft does not say how much of the store each of them sees. If your orders contain data that a designer should not have, look at the site with that person's account before you rely on the role.

## Support access

Ucraft's support team is not on the team list. Grant access under **Profile → Account Access**.[^1] It ends by itself after 30 days, and you can revoke it sooner.[^2]
