---
title: Common problems
summary: "Visitors get a 404, changes do not show, a custom domain fails, embeds stay blank, or an old link is dead: the cause and fix for each."
status: proven
checked: 2026-12-22
sources:
  - url: https://newsitesguide.pjrprojects.co.uk/published-vs-unpublished
    quotes:
      - "the most likely explanation is that your Site is not 'published' or that who may view your Site has been restricted"
      - "If your Site is published but you are still getting a 404 error, try unpublishing and re-publishing it."
      - "Custom domain URLs are ONLY available for PUBLIC SItes"
      - "in a G Suite domain where the domain administrator has disabled this option"
  - url: https://newsitesguide.pjrprojects.co.uk/access-control
    quotes:
      - "If a user has zero logged-in accounts and visits either a non-existent site or a site that is not public they will be redirected to a login page."
      - "If users are signed in to an account from a Google Workspace domain for which the Sites service has been turned off they will not be able to access ANY Google Site."
      - "The sharing settings for files in Drive are separate from the Site sharing settings"
  - url: https://www.steegle.com/google-sites/how-to/publish-sites
    quotes:
      - "Work on site does not affect published version"
  - url: https://knowledge.workspace.google.com/admin/getting-started/map-a-new-url-to-a-site-in-google-sites
    quotes:
      - "After setup, delete the custom URL from the Custom domains section in your personal Gmail account."
      - "If the site is shared with specific people or only with your organization, everyone sees the original URL"
      - "Ensure your domain's DNS is configured so the custom URL points to ghs.googlehosted.com."
      - "Delete and re-create the address mapping to supply the domain-validated SSL certificates."
      - "it might be in use or left over from another account, such as a personal Gmail account"
      - "Reconfigure a CAA record if it was explicitly configured to prevent issuance by Let's Encrypt."
      - "Changes can take up to 24 hours but typically happen more quickly."
  - url: https://www.steegle.com/google-sites/how-to/assign-custom-url-domain-personal
    quotes:
      - "You must verify DOMAIN ownership (e.g. example.com) NOT your sites.google.com URL"
      - "Choose the Custom Domain option and use the Start setup button"
      - "You cannot use the top-level (naked) domain (e.g. example.com)"
      - "NOTE for Cloudflare users: use the 'DNS only' option, not 'proxied'"
      - "your published site's sharing settings are not set to public"
  - url: https://newsitesguide.pjrprojects.co.uk/issues/missing-certificate
    quotes:
      - "Remove the A records linked to www.mydomainname.com (if any) and only retain the CNAME record"
      - "If the Google Site is actually working at the custom URL, this message can be ignored."
  - url: https://alicekeeler.com/2022/11/02/google-sites-do-not-move-pages/
    quotes:
      - "Moving pages breaks the page link."
      - "Do not move or rename pages on your site to avoid broken links."
  - url: https://www.steegle.com/google-sites/how-to/version-history
    quotes:
      - "Use the three-dot More menu and choose Version history."
      - "Version history retains all the revisions of the site after the version you restored to"
  - url: https://newsitesguide.pjrprojects.co.uk/i-cant-see-my-site
    quotes:
      - "Deleted Sites will ONLY appear in the Google Drive Trash/Bin of the owner account of the Site."
      - "which happens automatically 30 days after it is deleted"
  - url: https://workspaceupdates.googleblog.com/2017/05/improving-publication-experience-in-new.html
    quotes:
      - "you’ll see an option to “Request public search engines not to index my site.”"
      - "This option will not be selected by default"
  - url: https://newsitesguide.pjrprojects.co.uk/issues/fonts-issues
    quotes:
      - "These fonts are licensed to Google for use on Google’s domains, but do not work with custom URLs."
  - url: https://newsitesguide.pjrprojects.co.uk/home
    quotes:
      - "The content of this site is owned and maintained by Google Product Expert 'Perjury' and is not owned, created, maintained or endorsed by Google."
  - url: https://www.steegle.com/google-sites/how-to/set-page-url
    quotes:
      - "Choose the Properties option then ADVANCED"
      - "Enter the page URL you want in the Custom path"
order: 1
---

Much of the detail here comes from two long-running guides by Google Sites specialists, Steegle and a Google Product Expert who writes independently.[^12] We say where Google itself documents it.

## Visitors get a 404

Either the site is not published, or the visitor is not allowed to see it.[^1] Sites shows a signed-in visitor the same "not found" page for both, and sends anyone who is not signed in to the sign-in page.[^2]

1. In the editor, look for a small arrow beside **Publish**. No arrow means the site is not live.[^1]
2. Click the share button and check **Published site**. Set it to **Public** for an open site.
3. If **Public** is missing, a Workspace administrator has turned it off.[^1]
4. If all of that is right, unpublish the site and publish it again.[^1]

If only some people get the error, ask which account they are signed in to. An account from an organization that has turned Sites off cannot open any Google Site, public ones included.[^2] A private window settles it.

## Changes do not show

Edits stay in the draft until you click **Publish**.[^3] That goes for the [Analytics setting](doc:google-sites/with/google-analytics) too.

## The custom domain does not work

Personal accounts connect a domain in the site under **Settings → Custom domains**, after verifying in Google Search Console that they own the domain.[^5] In Workspace, an administrator does it in the Admin console under **Sites**.[^4] In both cases, the name you choose needs a CNAME record that points to `ghs.googlehosted.com`.

| Symptom | Cause and fix |
|---|---|
| The address turns into `sites.google.com/…` or asks for a sign-in | The published site is not public. The custom address is shown only for public sites[^4] |
| `example.com` fails and `www.example.com` works | A bare domain cannot be connected. Redirect it to `www` at your domain provider[^5] |
| It fails only behind Cloudflare | Set the record to **DNS only**, not **Proxied**[^5] |
| "Missing certificate" | Delete the mapping and create it again.[^4] Remove any A record for the same name, because it conflicts with the CNAME.[^6] If the site already works at that address, ignore the message[^6] |
| "Invalid DNS" although the CNAME is right | A CAA record on the domain may forbid Let's Encrypt. Allow it[^4] |
| "Custom URL already taken" | Another site has it, or it is left over from another account, such as a personal Gmail account. Google's fix: connect it to a blank site in a personal account, delete it there, then try again in the Admin console[^4] |

Allow up to 24 hours after a change.[^4]

## A font looks wrong on the custom domain

Some fonts in the editor are licensed only for Google's own addresses and do not load on yours.[^11] Choose one that is in Google Fonts.

## An embedded document is blank or asks for access

The file has its own sharing settings.[^2] Share it with the same people as the site. For other embeds, see [if the embed stays empty](doc:google-sites/setup/add-scripts#if-the-embed-stays-empty).

## An old link stopped working

The page was moved or renamed. Both change its address.[^7] If it was moved, put it back. If it was renamed, enter the old name in the **Pages** panel under the page's three-dot menu → **Properties → Advanced → Custom path**.[^13] Or leave a page with the old name in the old place that links to the new one. You can hide it from the menu.

## The site is not in Google Search

When publishing to the web, check that **Request public search engines not to index my site** is off. Google said when it added the option that it is off by default.[^10] A site that is not public cannot be indexed at all.

## Someone broke or deleted the site

For a bad edit, open the three-dot menu and choose **Version history**. Restoring an old version does not throw away the later ones, so you can change your mind.[^8] Publish afterward.

For a deleted site, look in the Drive trash of the account that owned it. It appears in nobody else's, and after 30 days it is deleted automatically, usually for good.[^9]
