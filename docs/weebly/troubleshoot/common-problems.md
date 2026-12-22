---
title: Common problems
summary: Changes that do not go live, a site that is offline, SSL and security warnings, missing form emails, faulty code or apps, and deleted content.
status: proven
checked: 2026-12-22
sources:
  - url: https://squareup.com/help/us/en/article/7366-publish-your-weebly-site
    quotes:
      - "Whenever you make any changes to and want those changes to appear on your live site, click the Publish button."
  - url: https://www.weebly.com/app/help/api/public/help-center/topics/changes-to-weebly-global-operations
    quotes:
      - "will be unpublished on **2026-09-27**"
      - "you will no longer be able to publish any new pages starting **2026-06-29**"
  - url: https://www.weebly.com/app/help/api/public/help-center/topics/enabling-ssl-for-your-site
    quotes:
      - "you don't have any AAAA records for your domain, as these records aren't supported by Weebly and having them in place will interfere with the SSL set up"
      - "Even if your domain is already pointed to Weebly, you'll need to make these changes before you can set up SSL on your site."
      - "scroll down to SSL in the General section, then click the Enable button"
      - "come back and click the enable button to finish the process, then publish your website"
  - url: https://www.weebly.com/app/help/api/public/help-center/topics/troubleshooting-ssl-issues
    quotes:
      - "being served over SSL, your visitors may see a warning in their browser that your website"
      - "Check the SEO section of the Settings tab in the editor to see if code has been added to the header or footer fields"
      - "Each page has its own header and footer fields"
      - "you can check by temporarily changing to a standard theme and republishing your website"
  - url: https://squareup.com/help/us/en/article/7269-i-m-not-receiving-my-contact-form-submissions-why-not
    quotes:
      - "the best bet is to switch to another address completely"
      - "You can also view and manage form messages from your dashboard under Website > Form Entries."
      - "Check the address shown on the"
      - "First, check your Spam or Junk Mail folders"
  - url: https://squareup.com/help/us/en/article/7341-create-widgets-embed-code-and-add-external-content
    quotes:
      - "Pasting invalid or incomplete code can cause problems with your website."
      - "you can always delete the Embed code element from the page and try publishing again"
  - url: https://squareup.com/help/us/en/article/7346-add-and-manage-apps
    quotes:
      - "Snippets add JavaScript that runs on every published page."
      - "These won't be visible in the Editor; you must publish your site to see them live."
      - "Weebly doesn't provide direct support for third-party apps"
      - "Here you can remove or reconnect an app, get support from the developer"
  - url: https://www.weebly.com/app/help/api/public/help-center/topics/how-can-i-undo-a-change
    quotes:
      - "Accidentally delete a website? We can also bring this back for you if you contact us."
      - "We can restore deleted pages for you."
      - "Blog posts or drafts that were deleted"
      - "Contact Form entries that were deleted"
      - "Uploaded images or files that were deleted"
      - "Elements deleted from a page"
      - "Sections deleted from a page"
      - "What if you deleted your entire Weebly account?"
      - "We can undo that for you, too!"
      - "what we __can not__ restore for you"
      - "Custom themes that have been deleted from the Themes tab"
      - "Items or categories deleted from the Store"
      - "You can go back to a previous theme easily"
  - url: https://squareup.com/help/us/en/article/7249-adding-pictures-to-a-site
    quotes:
      - "If you upload an image with the same file name as a previously uploaded image, the original image will be overwritten"
  - url: https://squareup.com/help/us/en/article/7000-browser-support-faq
    quotes:
      - "Weebly supports the last two versions of these browsers"
  - url: https://www.weebly.com/app/help/api/public/help-center/topics/i-cant-upload-images-or-files
    quotes:
      - "Clearing your browser cache is often a great fix"
      - "some extensions can interfere with programs like ours"
  - url: https://www.weebly.com/app/help/api/public/help-center/topics/how-can-i-change-my-sites-address-or-domain-name
    quotes:
      - "Please note that it can take 24 to 48 hours for the DNS changes to propagate."
order: 1
---

## A change does not show on the live site

Click **Publish**. The editor holds your changes until you do, and that includes settings and code.[^1] If it is still missing, open the page in a private window to rule out your browser's cache.

## The site is offline or cannot be published

First rule out the 2026 withdrawal. In 67 countries, new pages could not be published from 29 June, and sites went offline on 27 September.[^2] No setting brings such a site back. Follow the [steps for leaving](doc:weebly/history/timeline#what-to-do-before-access-ends).

Elsewhere, look at the domain. After a DNS change, allow 24 to 48 hours.[^12]

## SSL will not turn on

The switch is under **Settings → General → SSL**. For a domain bought elsewhere, Weebly shows a specific IP address and you have to point the domain to it, even if the domain already reaches your site. Delete any AAAA records too. Weebly does not support them, and they get in the way of SSL. Then click **Enable** again and publish.[^3]

## The browser says the page is not fully secure

Something on the page still loads over `http://`. Search for that text in this order, change it to `https://` and publish:[^4]

1. Embed Code elements.
2. The site-wide code: [[fact:weebly#header_code_path]], and Footer Code beside it.
3. The header and footer code of the page itself.
4. The theme, if it is a custom one. Switch to a standard theme for a moment and publish. If the warning goes away, the theme is the cause.

## Contact form emails do not arrive

The messages may not be lost. Look in the dashboard under **Website → Form Entries**. Then check the spam folder and the **Email to** address in the form's options. If mail is still blocked, Weebly's advice is to switch to another address, preferably at a provider like Gmail or Yahoo.[^5]

## Something broke after adding code or an app

**Embed code.** Incomplete code can upset the page around it. Delete the Embed Code element and publish. If that cures it, get a fresh copy of the code.[^6]

**Apps.** Some apps add JavaScript to every published page, and you cannot see it in the editor.[^7] Remove apps one at a time and publish after each. Weebly does not support third-party apps, so report the fault to the developer.[^7]

## Something was deleted

Support can restore some things and not others.[^8]

| Ask support | Gone for good |
|---|---|
| A page | Elements and sections on a page |
| A whole website | Images and files |
| The whole Weebly account | Blog posts and drafts |
| | Contact form entries |
| | Store items and categories |
| | Custom themes |

If you only changed theme, you can switch back yourself under **Recently Used**.[^8]

## A picture changed by itself

You uploaded another image with the same file name. Weebly overwrites the first one.[^9] Give every file its own name.

## The editor or an upload misbehaves

Weebly supports the last two versions of Chrome, Edge, Firefox and Safari.[^10] Clear the cache, turn off browser extensions and try another browser.[^11]
