---
title: Add and remove users
summary: "Share the site with an email address or a Google Group. When someone leaves, check the draft link and move ownership before the account is deleted."
status: proven
checked: 2026-12-22
sources:
  - url: https://td.usd.edu/TDClient/33/Portal/KB/PrintArticle?ID=7801
    quotes:
      - "Once you click the share button in the toolbar a box will pop up where you can add peoples emails."
      - "If you choose Published Viewer they can only view the site that you have published."
      - "There is also a box under the emails that says Notify people"
  - url: https://newsitesguide.pjrprojects.co.uk/access-control
    quotes:
      - "If a user has zero logged-in accounts and visits either a non-existent site or a site that is not public they will be redirected to a login page."
      - "The sharing settings for files in Drive are separate from the Site sharing settings and need to be set separately"
      - "as the membership of the Google Group updates, the access to the Site updates with those changes"
      - "In New Sites, you can invite a Google Group's email address to your Site as an editor or viewer."
      - "the Site will not appear in your Sites list but you will still have access to it"
  - url: https://newsitesguide.pjrprojects.co.uk/published-vs-unpublished
    quotes:
      - "A menu will be displayed showing who you have specifically given access to and allowing you to change who has access."
      - "users will see the 404 error unless they are signed in with an account that the Site has been shared with"
      - "https://accounts.google.com/AccountChooser?continue=https://SITEADDRESS"
  - url: https://support.lanecc.edu/google-for-faculty/google-sites
    quotes:
      - "Under General Access ensure the \"Draft\" drop-down is set to restricted."
  - url: https://www.steegle.com/google-sites/how-to/transfer-ownership
    quotes:
      - "In the sharing permissions change the newly added user from an editor to Is the owner and then Save changes"
      - "Google Workspace does not allow to choose an owner to someone outside of your Google Workspace domain."
      - "Published sites need republished and the published URL will change to incorporate the new Google Workspace domain."
      - "The user will be the owner of the copy of the site"
  - url: https://knowledge.workspace.google.com/admin/drive/transfer-drive-files-to-a-new-owner-as-an-admin
    quotes:
      - "The previous owner can still edit any transferred files, unless you delete their account or change their permissions."
      - "Transferring files does not affect who has access to the files."
      - "If you plan to delete the current owner's account, you can transfer ownership of their files when you delete the user."
      - "Google doesn't support direct transfer of ownership to or from an external account"
  - url: https://workspaceupdates.googleblog.com/2024/04/release-notes-04-12-2024.html
    quotes:
      - "site editors will now be prompted to address potential access permissions"
  - url: https://support.stedwards.edu/TDClient/96/Portal/KB/ArticleDet?ID=1149
    quotes:
      - "All members with access to the Shared Drive will be able to edit the Site."
  - url: https://knowledge.workspace.google.com/admin/drive/set-up-shared-drives-for-your-organization
    quotes:
      - "Files in shared drives are owned by your organization, rather than an individual."
      - "These users can be added as members of shared drives, but only with Viewer privileges."
order: 2
---

A site has no accounts of its own. You share it with Google accounts, as you would a document.

## Add someone

1. Open the site in the editor and click the share button in the toolbar.
2. Enter the email address.[^1]
3. Choose **Editor**, or **Published viewer** for someone who should only see the finished site.[^1] [Roles](doc:google-sites/admin/roles) explains what each can do.
4. Leave **Notify people** checked to send an email, then confirm.[^1]

For a team, share with a Google Group instead of a list of names. Access then follows the group's membership.[^2] One side effect: people who have access only through a group do not see the site in their own list of sites,[^2] so send them the link.

## Give access to the embedded files too

Sharing a site does not share the Drive files in it. Each document or folder has its own sharing settings.[^2] If you forget, a viewer opens the page and finds that the document will not load. The editor has prompted people about this since 2024.[^7] The easy fix is one folder for all embedded files, shared with the same group as the site.

## When someone sees a 404

Someone signed in to the wrong Google account does not get a request to switch. They get a "not found" page.[^3] Only someone who is not signed in at all is sent to the sign-in page.[^2] For private sites, send a link that makes them pick an account first:[^3]

```text
https://accounts.google.com/AccountChooser?continue=https://sites.google.com/example.com/handbook
```

## Remove someone

Open the same dialog. It lists everyone who has been given access, and you can change each entry.[^3] Then check the other ways in:

- The **Draft** setting under general access. Set it to **Restricted**.[^4] Otherwise a removed editor may still get in with the link.
- Groups the person belongs to.
- The shared drive, if the site is in one. Its members can edit the site[^8] unless their access to the drive is view-only.[^9]
- The embedded files, which have their own lists.

## When the owner leaves

Do this before the account is deleted. A site in a shared drive needs no transfer, because the organization owns it, not a person.[^9]

**Within one organization**, the owner finds the site in Drive, shares it with the new owner, and then changes that person from editor to owner.[^5] If the owner cannot be reached, a Workspace administrator can transfer all of their Drive files, also as a step in deleting the user. Everyone who had access keeps it, the previous owner included, until you remove them or delete the account.[^6]

**To another organization or a personal account**, ownership cannot be transferred directly.[^6] There are two ways around it:[^5]

- Add the new owner as an editor and have them copy the site. They own the copy. The original stays where it is.
- Move the site into a shared drive that belongs to the other organization. The site then has to be published again, and its `sites.google.com` address changes.

Either way, plan for the old links.
