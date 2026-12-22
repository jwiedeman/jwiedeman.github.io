---
title: Webnode
summary: Hosted builder for websites and small stores, with language versions built in. What it suits, how it works, and what you cannot take apart or change later.
status: proven
checked: 2026-12-22
sources:
  - url: https://www.webnode.com/about-us/
    quotes:
      - "Launched in 2008, it has already helped users create over 50 million websites."
      - "Webnode AG Badenerstrasse 47, 8004 Zurich"
      - "Development and Operations Hlinky 70, 603 00 Brno"
  - url: https://en.wikipedia.org/wiki/Webnode
    quotes:
      - "In 2020, Webnode became part of team.blue, a digital service provider headquartered in Ghent, Belgium."
  - url: https://webnode.freshdesk.com/en/support/solutions/articles/101000430801-how-to-add-the-multi-language-feature
    quotes:
      - "The Standard plan offers one additional language version, for a total of two languages on the website. With the Profi and Business plans, the number of language versions is unlimited."
      - "Only the predefined texts in the template are automatically changed in the newly created language version."
      - "Check the Copy all pages and content box to copy all of the site's content."
      - "For translating texts you can use artificial intelligence"
      - "It is not possible to change or remove this language later"
      - "So Czech is set via webnode.cz, English via webnode.com and so on."
      - "the default language of the project is set according to the language version of the Webnode page on which you are creating the project"
  - url: https://webnode.freshdesk.com/en/support/solutions/articles/101000430754-how-to-change-a-layout-of-a-template
    quotes:
      - "Here you can set one of the template layout styles"
      - "Generally, you cannot change the selected template itself, but most parts can be adjusted"
  - url: https://webnode.freshdesk.com/en/support/solutions/articles/101000555079-the-different-types-of-sections-and-what-they-re-useful-for
    quotes:
      - "A single section can contain multiple content blocks."
  - url: https://webnode.freshdesk.com/en/support/solutions/articles/101000430730-how-to-publish-your-changes
    quotes:
      - "All published changes will be instantly available to your visitors."
  - url: https://webnode.freshdesk.com/en/support/solutions/articles/101000430790-how-to-add-html-code-into-the-site-header
    quotes:
      - "Adding HTML code to the header is possible only with the premium plan Standard, Profi or Business packages"
  - url: https://webnode.freshdesk.com/en/support/solutions/articles/101000430973-add-a-google-analytics-code
    quotes:
      - "This article is about the original Webnode editor."
  - url: https://webnode.freshdesk.com/en/support/solutions/articles/101000431014-edit-css-of-the-template
    quotes:
      - "Select \"Edit CSS\" in the new window."
  - url: https://www.tooltester.com/en/reviews/webnode-review/
    quotes:
      - "be aware that you won't be able to tweak their HTML or CSS"
      - "The additional languages will be put in a subdirectory, e.g. /es/"
  - url: https://webnode.freshdesk.com/en/support/solutions/articles/101000601912-what-is-webnode-build-and-what-can-it-be-used-for-
    quotes:
      - "It is not a traditional website editor, but rather a second tool for creating applications or widgets for your website."
  - url: https://webnode.freshdesk.com/en/support/solutions/articles/101000430811-how-to-create-a-backup-of-your-website
    quotes:
      - "it is not possible to backup or restore only one page from the entire website"
  - url: https://webnode.freshdesk.com/en/support/solutions/articles/101000430915-how-to-open-and-close-online-stores
    quotes:
      - "all online store content, including orders and customer lists, will be permanently deleted"
---

Webnode is a hosted builder for websites and small stores. It launched in 2008, has its headquarters in Zurich, and is developed in Brno in the Czech Republic.[^1] It has been part of the Belgian group team.blue since 2020.[^2]

## Who it suits

It suits a small organization that needs one simple site in more than one language. Standard allows two languages, Profi and Business any number.[^3] Each extra language gets its own folder, such as `/es/`, according to Tooltester.[^10] Webnode can copy your pages into the new language, but the text stays untranslated until you translate it yourself or with its AI tool.[^3]

Choose something else if you need your own templates or unusual integrations. Tooltester's review says you cannot edit the HTML or CSS of the templates.[^10] What you can do is [add your own code](doc:webnode/setup/add-scripts) in the header or footer, on Standard and above.[^7]

## How it works

A page is a stack of sections, and each section holds one or more content blocks.[^5] Visitors see a change as soon as you publish it.[^6]

There are two editors. Articles about the older one open with a note that they cover the "original Webnode editor".[^8] It has things the current one lacks, such as an **Edit CSS** window,[^9][^10] so check which editor an instruction is for before you follow it. This book covers the current editor.

Webnode Build is a separate tool. You describe an application or widget and its AI makes it; it is not for building websites.[^11]

## Decide before you start

- **Default language.** It is set by the Webnode address you create the site from (webnode.cz gives Czech, webnode.com English), and cannot be changed or removed later.[^3]
- **Template.** You cannot swap it afterwards, only change its layout style and adjust its parts.[^4]
- **Closing a store.** This deletes its orders and customer list for good.[^13]
- **Backups.** They cover the whole site. You cannot restore a single page.[^12]

Webnode also puts its own [Google tags](doc:webnode/with/google-analytics#the-ids-you-did-not-add) on your site, which matters for a cookie audit.
