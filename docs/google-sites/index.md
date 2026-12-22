---
title: Google Sites
summary: Google's page builder for simple internal and public sites. It is shared like a Google Doc and has almost no room for custom code.
status: proven
checked: 2026-12-22
sources:
  - url: https://knowledge.workspace.google.com/admin/sites/transfer-ownership-of-sites-files
    quotes:
      - "Sites files are stored in Google Drive so you transfer them just like you do other Drive files."
  - url: https://workspaceupdates.googleblog.com/2023/04/new-collaboration-flexibility-features-google-sites.html
    quotes:
      - "Available to all Google Workspace customers, as well as legacy G Suite Basic and Business customers"
      - "Available to users with personal Google accounts"
  - url: https://www.steegle.com/google-sites/faq
    quotes:
      - "If you're more adventurous and want to add your own HTML code to add a table you can do that also"
      - "New Google Sites offers separate permissions for sharing the draft of the site for editing and permissions for viewing the published site."
      - "New Google Sites does not offer page-level permissions so you can only add editors to the entire site not individual pages."
      - "New Google Sites does not offer an upload or file hosting facility other than for images."
      - "New Google Sites does not offer tables at the moment"
  - url: https://knowledge.workspace.google.com/admin/sites/google-sites-requirements
    quotes:
      - "Sites and the content you embed in sites count toward your Drive storage quota."
      - "Deleting a Sites file also deletes the content within a site."
  - url: https://www.steegle.com/google-sites/how-to/publish-sites
    quotes:
      - "Work on site does not affect published version"
      - "Cannot publish individual pages or a subset of the site"
  - url: https://developers.google.com/workspace/drive/api/guides/manage-revisions
    quotes:
      - "This property can't be set for Google Sites revisions using Drive API."
  - url: https://alicekeeler.com/2022/11/02/google-sites-do-not-move-pages/
    quotes:
      - "Do not move or rename pages on your site to avoid broken links."
      - "be aware this changes the URL structure and breaks your links!!"
  - url: https://workspaceupdates.googleblog.com/2022/11/migrate-classic-google-sites-by-january-30-2023.html
    quotes:
      - "export static archives to Google Takeout"
      - "Note that the timeline for this transition is different for users with personal Google accounts"
      - "We will begin to automatically convert all remaining classic Sites to new Sites drafts for site owners to review and publish"
      - "Your classic Sites will be deleted after they are converted to new Sites."
  - url: https://workspaceupdates.googleblog.com/2026/12/edit-html-files-from-google-drive-in-google-sites.html
    quotes:
      - "You can now open HTML files stored in Google Drive directly in Google Sites on the web."
      - "Gradual rollout (up to 15 days for feature visibility) starting on December 10, 2026"
  - url: https://www.steegle.com/google-sites/how-to/insert-custom-code
    quotes:
      - "Sites displays the embedded code in an iframe"
  - url: https://workspaceupdates.googleblog.com/2026/10/publish-interactive-apps-from-gemini-app-to-Google-Sites.html
    quotes:
      - "You can now export interactive apps built in the Gemini app directly to Google Sites."
      - "your app is added to a new, private site draft"
---

Google Sites is a drag-and-drop page builder. It comes with Google Workspace and also works with a personal Google account.[^2] Use it for quick pages around Docs, Sheets, Calendars and Forms: an intranet, a project page, a class site.

## How it works

A site is a file in Google Drive.[^1] It counts toward the Drive storage quota.[^4] Delete the file and the site is gone.[^4]

Each site has two versions. Editors change the **draft**, and visitors see the **published** version, which stays as it is until someone publishes again.[^5] The two have [separate sharing settings](doc:google-sites/admin/roles).[^3] You always publish the whole site, never a single page.[^5]

## What it cannot do

- **Code on the page.** Custom code runs only inside an embed, which is a frame in the page.[^10] That rules out most tags. See [add scripts and tags](doc:google-sites/setup/add-scripts).
- **Any analytics tool except Google's.** Google Analytics has [a setting of its own](doc:google-sites/with/google-analytics).
- **Private pages in a public site.** Permissions cover the whole site.[^3]
- **Hosted downloads.** You can upload images. Other files have to live somewhere else, usually Drive, and be linked or embedded.[^3]
- **Tables.** There is no table tool. People embed a drawing from Google Drawings or an HTML table instead.[^3]
- **Publishing by script.** The Drive API cannot publish a site.[^6]

Moving a page under another one, or renaming it, changes its address and breaks the links people already have.[^7] Settle the page tree before you share it.

## Classic Sites

The older product, now called classic Sites, is gone. For Workspace customers, Google announced that after January 30, 2023 it would turn what was left into unpublished drafts of the new kind, put static archives in Google Takeout and delete the originals. Personal accounts had a different timeline.[^8] If an old address is dead, look in the owner's Drive for a draft that nobody published.

## New in late 2026

Two routes now put a finished web page into a new private draft. An interactive app made in Gemini can be exported to Sites, since October 2026.[^11] An HTML file in Drive can be opened with Google Sites, announced on December 10, 2026, with a gradual rollout.[^9]

## When to choose something else

Pick another builder if you need advertising pixels, a tag manager, a consent tool or control over the design. Sites has no place to add them, and we found no Workspace plan that does.
