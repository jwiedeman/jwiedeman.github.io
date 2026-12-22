---
title: Common problems
summary: Why a Webnode site goes offline, a setting is missing, a change does not show, a restore loses orders, or two visitor counts disagree.
status: proven
checked: 2026-12-22
sources:
  - url: https://webnode.freshdesk.com/en/support/solutions/articles/101000430727-i-m-struggling-with-technical-issues
    quotes:
      - "when you move a domain from one project to another, but the DNS records still point to the original project"
      - "Another option may be the expiration or absence of a premium package for projects with your own domain"
      - "A relatively common reason can also be entering the address in the wrong form"
      - "The reason for blocking may be a breach of our terms and conditions, very long inactivity of the project owner, a request from the project owner or a certain setting of your own domain."
      - "If you click Edit site in the project detail and you are returned to the My Projects page, or the editor behaves in a similar way, we recommend clearing your browser's cache"
      - "before refreshing the page, please copy larger unpublished texts, they could disappear after refreshing"
      - "in this case, you typically need to wait 24 hours after moving the domain"
  - url: https://webnode.freshdesk.com/en/support/solutions/articles/101000518975-bandwidth
    quotes:
      - "the site may be blocked if the limit is repeatedly exceeded"
      - "it is necessary to wait until the beginning of the next month, or to purchase a higher Premium Plan"
  - url: https://webnode.freshdesk.com/en/support/solutions/articles/101000430775-how-to-add-html-code
    quotes:
      - "You will only be able to see the HTML added in the published version of your website, not directly in the editor."
  - url: https://webnode.freshdesk.com/en/support/solutions/articles/101000430812-how-to-restore-your-website-from-a-backup
    quotes:
      - "The restoration is always for the entire project, including e-shop orders, and stock or data in forms."
      - "orders newer than the date the backup was created will be deleted"
  - url: https://webnode.freshdesk.com/en/support/solutions/articles/101000430809-about-your-website-s-statistics
    quotes:
      - "If someone visits your site ten times today and five times tomorrow, one unique visit is counted per day. For both days together, there will be 2 visits."
      - "Reports for the last 30 days are available in the free version."
  - url: https://webnode.freshdesk.com/en/support/solutions/articles/101000430804-how-to-add-membership-registration-to-your-website
    quotes:
      - "If you restrict access to only the home page, all pages of the site will be locked."
  - url: https://webnode.freshdesk.com/en/support/solutions/articles/101000430801-how-to-add-the-multi-language-feature
    quotes:
      - "Webnode always responds to the browser's default language."
      - "the language will default to the primary language of the site"
      - "To use multiple language variants, purchase a Standard, Profi or Business premium plan."
  - url: https://webnode.freshdesk.com/en/support/solutions/articles/101000430777-how-to-add-a-contact-form
    quotes:
      - "public publication of a form is only possible with an active premium services package"
      - "With the Limited package, it is possible to add one form field; the Mini package allows five fields"
  - url: https://webnode.freshdesk.com/en/support/solutions/articles/101000430811-how-to-create-a-backup-of-your-website
    quotes:
      - "Manual backup is a premium feature, and you will need to purchase a Standard or Profi premium plan."
  - url: https://webnode.freshdesk.com/en/support/solutions/articles/101000430790-how-to-add-html-code-into-the-site-header
    quotes:
      - "Adding HTML code to the header is possible only with the premium plan Standard, Profi or Business packages"
  - url: https://webnode.freshdesk.com/en/support/solutions/articles/101000430911-how-to-connect-web-to-conversion-tracking-services
    quotes:
      - "The function is available with the premium Profi package."
  - url: https://webnode.freshdesk.com/en/support/solutions/articles/101000518969-storage
    quotes:
      - "If your site's storage reaches 100% or more, it will not be possible to add more files to the website"
      - "The data is recalculated every following midnight."
      - "but also data from contact forms or mail in email inboxes"
  - url: https://webnode.freshdesk.com/en/support/solutions/articles/101000578093-benefits-and-features-of-business-premium-package
    quotes:
      - "Conversion tracking"
      - "Unlimited website backups"
  - url: https://webnode.freshdesk.com/en/support/solutions/articles/101000430806-how-to-disable-membership-registration
    quotes:
      - "To turn off the password, switch off the Restrict access to page button."
order: 1
---

## The site is offline

What visitors see tells you where to look:

- **A 404 page on your own domain.** Check the address for a typing error first. Otherwise the paid plan may have expired, since an own domain needs one, or the domain was moved to another project and DNS still points to the old one. After a move, wait 24 hours.[^1]
- **"The Website has been suspended."** Webnode's reasons include a breach of its terms and a long time without any activity by the owner. Contact support.[^1]
- **Blocked near the end of a month.** The site has repeatedly used more than its bandwidth. It returns at the start of the next month, or when you buy a higher plan.[^2] See [bandwidth](doc:webnode/troubleshoot/slow-loading#check-the-bandwidth-limit-first).

## A setting is missing

It is usually the plan:

| You want | You need |
|---|---|
| A form that visitors can use | Any paid plan. Limited allows one field, Mini five[^8] |
| Code in the header of every page | Standard or higher[^10] |
| A second language | Standard or higher[^7] |
| Manual backups | Standard,[^9] Profi[^9] or Business[^13] |
| Conversion tracking in a store | Profi[^11] or Business[^13] |

If the menus look nothing like the instructions, your site may be in Webnode's [older editor](doc:webnode#how-it-works).

## A change does not show

Code you add never appears in the editor, only on the published site.[^3] For anything else, publish first, then reload with Ctrl + F5. Copy long unpublished texts somewhere safe before you reload the editor, because they can be lost.[^1]

If **Edit site** keeps sending you back to **My Projects**, clear the browser's cache.[^1]

If you cannot upload a file, check the storage. A full site accepts no more files, and mailboxes and form messages count towards the total. Space you free up is only counted after midnight.[^12]

## Orders vanished after a restore

A restore replaces the whole project, not only the pages. Orders, stock and form messages go back to the date of the backup, and newer orders are deleted.[^4] Save the details of recent orders before you restore a store. To repair one page, rebuild it by hand.

## Every page asks for a login

Someone has restricted access to the home page, which locks the whole site.[^6] Click **Pages**, select the home page and switch off **Restrict access to page**.[^14] Lock inner pages one by one.

## Visitors land in the wrong language

Webnode picks the language from the visitor's browser. If you do not offer that language, it shows the site's primary language.[^7] So you may see a different version from your customer. To see what a customer sees, test with a browser set to their language.

## Webnode and Google Analytics disagree

They count different things. Webnode counts one unique visit per person per day and adds the days up, so someone who comes on two days counts as two.[^5] A month of "unique visits" is therefore not a number of people. Compare page views instead, and see [why tools disagree](doc:concepts/tracking/data-discrepancies).

The free plan shows only the last 30 days of Webnode's statistics.[^5]
