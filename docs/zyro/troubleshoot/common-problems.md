---
title: Common problems
summary: What former Zyro customers run into at Hostinger, from missing sites and plans that stopped renewing to edits that do not show.
status: proven
checked: 2026-12-22
sources:
  - url: https://www.hostinger.com/support/8596186-zyro-user-migration-to-hostinger/
    quotes:
      - "you'll be able to log in using your Zyro account's login credentials"
      - "Zyro accounts with no active Zyro subscriptions will not be migrated to Hostinger and will be permanently deleted on February 6, 2024."
      - "you have until February 6, 2024, to get a Zyro plan and connect it to your Zyro website"
      - "All your websites will be connected to a single AI Builder & Web Hosting plan — the one that expires the last"
      - "The rest of the migrated plans will be set to non-renewing at Hostinger"
      - "check their expiration dates and renewal prices in the Billing section of your Hostinger account"
  - url: https://www.hostinger.com/support/6459831-hostinger-ai-builder-manual-mode-why-don-t-the-changes-show-on-the-website/
    quotes:
      - "If changes are not saved and published within the editor, they are not available to your visitors."
      - "When the Coming Soon mode is active, visitors will get a placeholder page instead of your live content."
      - "Opening the Hostinger AI Builder in several browser tabs or on different devices at the same time can cause synchronization errors."
  - url: https://www.hostinger.com/support/6436203-hostinger-ai-builder-manual-mode-how-to-create-and-restore-website-backups/
    quotes:
      - "Backups are stored for 30 days."
      - "You can't download these backups."
      - "backups are created each time you update the website"
      - "click on the ellipsis ⋯ button to access more website settings and select Manage backups"
      - "The selected version is restored within the editor: update the website to make it live."
  - url: https://www.hostinger.com/support/hostinger-ai-builder-manual-mode-how-to-fix-editor-and-display-issues/
    quotes:
      - "features independent editors for desktop and mobile devices"
      - "Avoid moving elements between different sections in mobile view, as this can affect the desktop layout."
      - "Copy your code to a safe place for backup, then remove all snippets from the Custom code field."
      - "Check your pages for Embed code elements and temporarily remove the code within them."
  - url: https://www.hostinger.com/support/8942668-hostinger-ai-builder-manual-mode-website-is-not-working/
    quotes:
      - "Domain owner's contact details are not verified"
      - "Your domain or hosting plan has expired"
      - "The DNSSEC feature is enabled for your domain"
order: 1
---

Zyro itself cannot be repaired or signed in to. These are the problems that outlived it, all of them now handled at Hostinger. The editor steps are for Hostinger AI Builder's manual mode.

## You cannot sign in, or the site is gone

Use your Hostinger login. If you had no Hostinger account at the time of the move, try your old Zyro login there.[^1]

If neither account shows the site, it may never have been moved. Only accounts with an active Zyro plan were, and the rest were scheduled for permanent deletion on 6 February 2024. A site also had to be connected to a plan.[^1] For a lost site, look in the [Wayback Machine](https://web.archive.org/) for its text and images.

## A plan stopped renewing

This was deliberate if you had more than one Zyro plan. Hostinger put all the sites on the plan that expired last and set the others not to renew. Check the date and renewal price of the remaining plan under **Billing**,[^1] because every former Zyro site you own now depends on it.

## Edits do not show on the live site

- **Not published.** Changes stay in the editor until you publish the site.[^2]
- **Coming Soon mode is on.** Visitors see a placeholder page. Switch it off under **Pages**, then publish.[^2]
- **The editor is open twice.** Several open tabs or devices can cause synchronization errors. Close all but one and redo the missing edit.[^2]

If the whole site is down, Hostinger's list of causes includes an expired plan or domain, unverified contact details for the domain, and DNSSEC left on at an outside registrar.[^5]

## You need an older version

Open **⋯ → Manage backups**. A copy is saved each time you update the site, and it is kept for 30 days. Restoring changes the editor only, so update the website afterward to make it live.[^3]

These backups cannot be downloaded.[^3] Keep your own copy of the text and images, since nothing in the builder covers a mistake found after a month.

## The phone layout is wrong

Desktop and mobile have separate layouts, so fixing one does not fix the other. In the mobile view, move elements only within their own section. Moving them to another section can change the desktop page too.[^4]

## The site broke after adding code

Copy your snippets somewhere safe, then clear the **Custom code** field and any embed code elements on the pages. Update the site. If it recovers, add the snippets back one at a time.[^4]

For tags that load but record nothing, see [Events not firing](doc:zyro/troubleshoot/events-not-firing).
