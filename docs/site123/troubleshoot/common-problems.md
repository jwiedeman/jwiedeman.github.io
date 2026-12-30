---
title: Common problems
summary: "Publishing is blocked, a domain does not connect, a page address gains a number, or form messages go missing: causes and fixes."
status: proven
checked: 2026-12-30
sources:
  - url: https://www.site123.com/support/7210798-publish-the-website
    quotes:
      - "updates saved in the Editor will not appear online until you do so"
      - "Published changes cannot be unpublished; changes can only be reverted to the last published point."
  - url: https://www.site123.com/support/5686001-i-see-a-banner-saying-i-reached-my-bandwidth-limitation-what-does-that-mean
    quotes:
      - "it temporarily disables your ability to publish new content"
      - "you can wait until the limit resets at the beginning of next month"
      - "may even prevent access to your website"
  - url: https://www.site123.com/support/8944971-check-the-technical-data-usage
    quotes:
      - "Select Technical Data from the settings list."
  - url: https://www.site123.com/support/8060525-reset-changes-to-last-published-version
    quotes:
      - "Click the down-arrow next to the Publish button."
      - "every unpublished modification is permanently removed and cannot be recovered"
  - url: https://www.site123.com/support/7660063-why-am-i-seeing-this-domain-does-not-point-to-an-a-record-or-a-cname-on-our-servers-when-checking-my-domain
    quotes:
      - "First, check your domain expiration date"
      - "If the domain was purchased through us, make sure the domain is verified"
      - "this action will remove any external records that were added to the DNS settings"
  - url: https://www.site123.com/support/5969988-connect-your-domain
    quotes:
      - "You must have an active Premium Package to connect or transfer a custom domain."
      - "editing your CNAME (pointing to global-v1.loadweb.com) and A records (pointing to 166.117.120.15)"
      - "can take up to 48 to 72 hours"
      - "your existing external email services will be deactivated until you reconfigure your MX records"
      - "you will need to log into that other account and disconnect the domain"
  - url: https://www.site123.com/support/6025836-why-does-my-page-url-include-a-number-in-it
    quotes:
      - "since two pages with the same exact URL cannot exist"
      - "The same applies to page thar are hidden from users"
  - url: https://www.site123.com/support/5480532-the-301-redirect-tool
    quotes:
      - "Select Adviser from the side menu"
      - "Click 301 Redirects."
      - "A redirect must point from an inactive page"
      - "301 redirects are only applicable to pages within the same domain"
  - url: https://www.site123.com/support/5611783-check-your-form-messages
    quotes:
      - "Click the Messages card to enter the full message center."
      - "it may mean that the message has been blocked"
      - "Change the status of the message list to blocked messages and check there."
      - "With the free plan, you can access the message content only from your site's dashboard."
  - url: https://www.site123.com/support/7278318-when-does-the-order-limit-reset
    quotes:
      - "Each package has its own monthly order limit."
      - "you will need to wait until the limit resets at the beginning of each month before managing new orders"
  - url: https://www.site123.com/support/1565984-can-i-add-more-than-200-pages-to-the-website
    quotes:
      - "multi-section pages and the pages they contain also count toward the overall limit of 200 pages"
  - url: https://www.site123.com/support/6043890-can-i-backup-my-website-to-an-external-service-or-download-it-to-my-computer
    quotes:
      - "the website cannot be downloaded locally"
  - url: https://www.site123.com/support/6137125-duplicate-the-website
    quotes:
      - "click Manage and select Duplicate from the list"
  - url: https://www.site123.com/support/4648129-how-do-i-save-changes-to-my-website
    quotes:
      - "When editing an individual page, be sure to click Save"
      - "For everything else, your changes are saved automatically while you work."
  - url: https://www.site123.com/support/8267671-what-is-bandwidth
    quotes:
      - "the more content your pages include (like high-resolution images, videos, and downloadable files), the more bandwidth your website may require"
  - url: https://www.site123.com/support/6826855-how-to-edit-and-customize-your-website-with-the-ai-builder
    quotes:
      - "Next to the Publish button, you will find the History (clock) icon, which opens Version History."
      - "click Restore on the version you want to use"
order: 1
---

For missing analytics, see [events not firing](doc:site123/troubleshoot/events-not-firing).

## Changes do not show on the live site

Click **Save** when you edit a single page. Everything else saves by itself.[^14] Either way, visitors see nothing new until you click **Publish**.[^1] If you do not want to keep the unpublished changes, click the arrow next to **Publish** and choose **Reset Website Changes**. That discards every unpublished edit for good.[^4]

In the classic editor there is no way back past the last publish.[^1] The AI builder keeps recent versions: click the **History** (clock) icon next to **Publish**, then **Restore**.[^16] SITE123 also has no download of the site.[^12] Before a large change, make a copy: in the site's **Settings**, click **Manage > Duplicate**.[^13]

## Publishing is blocked by a bandwidth message

The site has used its bandwidth for the month. You can upgrade, or wait for the reset at the start of the next month. Until then you cannot publish, and visitors may find the site slow or unreachable.[^2] Usage is under **Settings > Technical Data** in the dashboard.[^3] Large images, videos and downloads use up the most,[^15] so start there: see [slow loading](doc:site123/troubleshoot/slow-loading).

## The domain does not point to SITE123

The message reads "This domain does not point to an A record or a CNAME on our servers."

Connecting your own domain needs a paid package.[^6] If you have one:

- **Domain bought elsewhere:** at the registrar, point the CNAME to `global-v1.loadweb.com` and the A record to `166.117.120.15`. The change can take up to 72 hours.[^6] Compare these values with SITE123's help page before you use them, because addresses change.
- **Domain bought from SITE123:** make sure it has been verified and has not expired. If that does not help, reset its DNS to the default. This deletes any records you added.[^5]

Change only those two records if you use email on the domain. Moving the name servers instead stops outside email until you add the MX records again.[^6]

If SITE123 says the domain is already in a different account, log in to that account and disconnect it there.[^6]

## A page address ends in a number

`/services-1` means that another page has the same name, possibly a hidden one. Rename one of them.[^7] If the old address was already shared, go to **Adviser > 301 Redirects** in the dashboard and send it to the new one. The old address must no longer show a page, and both must be on the same domain.[^8]

## Form messages do not arrive

In the dashboard, click the **Messages** card and change the list's status to blocked messages, because SITE123 may have blocked them. On the free plan you can read a message only in the dashboard, not in the notification email.[^9]

## New orders cannot be managed

Each package has a monthly order limit. Once it is reached, you cannot manage new orders until the start of the next month.[^10]

## No more pages can be added

The limit is 200 per site. A multi-section page counts, and so does every page inside it.[^11] Move content into items such as blog posts or articles.
