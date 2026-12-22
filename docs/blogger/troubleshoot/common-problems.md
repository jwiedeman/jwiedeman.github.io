---
title: Common problems
summary: "Theme that will not save, code missing on phones, ?m=1 addresses, vanished images, and custom domains or HTTPS that do not work."
status: proven
checked: 2026-12-22
sources:
  - url: https://discourse.softpress.com/t/blogger-error/7863
    quotes:
      - "Your template could not be parsed as it is not well-formed. Please make sure all XML elements are closed properly."
      - "must be terminated by the matching end-tag"
  - url: https://www.w3.org/TR/xml/
    quotes:
      - "The ampersand character (&) and the left angle bracket (<) MUST NOT appear in their literal form"
      - "The Name in an element's end-tag MUST match the element type in the start-tag."
  - url: https://blogger-developers.googleblog.com/2011/11/
    quotes:
      - "The widgets that display on mobile by default are the following:"
      - "it's a BlogArchive widget"
      - "Setting mobile to 'no' makes a widget not display in mobile view"
  - url: https://too-clever-by-half.blogspot.com/2020/12/a-brief-history-of-blogger-time.html
    quotes:
      - "Responsive themes do not need one."
  - url: https://too-clever-by-half.blogspot.com/2025/07/blogger-mobile-theme-improvements.html
    quotes:
      - "A better choice for many is the Custom option"
      - "the sidebar is hidden and completely inaccessible"
  - url: https://too-clever-by-half.blogspot.com/2026/10/redirect-error-search-console-blogger.html
    quotes:
      - "Blogger still uses redirects for mobile compatibility."
      - "a web address on your blog that ends with \"m=1,\" the mobile-device parameter"
      - "You can't fix Search Console, and there is nothing to fix in your blog."
  - url: https://too-clever-by-half.blogspot.com/2025/02/search-console-struggles.html
    quotes:
      - "This includes a built-in specification of canonical tag."
  - url: https://too-clever-by-half.blogspot.com/2023/09/stayin-alive.html
    quotes:
      - "any images they uploaded into the blog will be deleted too"
  - url: https://too-clever-by-half.blogspot.com/2021/08/photos-in-blogger-url-web-address.html
    quotes:
      - "can put the image on an \"lh\" subdomain at googleusercontent.com"
      - "These are often unstable, in some cases vanishing after a short period."
      - "Nonstandard ways of adding images, such as copy and paste and drag and drop"
  - url: https://help.hostafrica.com/article/how-to-connect-your-hostafrica-domain-to-blogger
    quotes:
      - "A unique verification CNAME generated specifically for your Blogger account."
      - "DNS changes usually begin propagating within a few minutes but may take up to 24 hours to complete."
      - "Verify that all four Google A records have been added for the root (@) domain."
      - "SSL certificates are issued automatically by Blogger and may take several hours to become active."
      - "Under Publishing, click Custom domain."
      - "Ensure there are no conflicting CNAME or A records."
      - "Redirect yourdomain.com to www.yourdomain.com"
      - "HTTPS Availability"
      - "216.239.32.21"
  - url: https://blogger.googleblog.com/2016/05/bringing-https-to-all-blogspot-domain.html
    quotes:
      - "Mixed content is often caused by incompatible templates, gadgets, or post content."
      - "opt-in to redirect HTTP requests to HTTPS"
  - url: https://too-clever-by-half.blogspot.com/2025/12/could-google-delete-your-blog.html
    quotes:
      - "You can also request this review from your Blogger dashboard"
      - "If you miss this notice, you can miss your chance, and the suspension will become a permanent deletion."
      - "Remote-hosted scripts that power some third-party widgets can be rewritten to redirect your readers to scam websites."
      - "For suspensions, the notice will instruct you on how to appeal to a human being"
  - url: https://too-clever-by-half.blogspot.com/2025/12/fifty-ways-to-lose-your-blog.html
    quotes:
      - "anyone who is a blog administrator can delete the blog"
  - url: https://atfreecode.blogspot.com/2025/11/remove-m1-from-blogger.html
    quotes:
      - "Updates the browser address bar instantly using history.replaceState()."
order: 1
---

## The theme will not save

Blogger refuses a theme that is not valid XML. One user's error from 2010 read "could not be parsed as it is not well-formed", with the detail that a `meta` element "must be terminated by the matching end-tag".[^1] The wording may have changed since. Snippets written for normal HTML often cause it:[^2]

| In the snippet | Write |
|---|---|
| `<meta ...>`, `<img ...>`, `<link ...>` | `<meta ... />` and so on |
| `async` with no value | `async='async'` |
| `&` in an address | `&amp;` |
| `<` or `&&` in JavaScript | Wrap the script in [CDATA](doc:blogger/setup/add-scripts#in-the-head-on-every-page) |

Undo your last paste, confirm that the theme saves, then add the code back in pieces.

## A gadget or tag is missing on phones

This affects themes with a separate mobile version. Responsive themes do not have one.[^4] The mobile version hides the sidebar,[^5] and only a few gadget types appear by default. The rest, including HTML/JavaScript and the blog archive, need a `mobile` attribute in the theme code:[^3]

```xml
<b:widget id='HTML1' mobile='yes' title='' type='HTML'>
```

`yes` shows it, `no` hides it and `only` limits it to phones.[^3] If your changes to the theme itself do not show, open the mobile options on the Theme page and choose **Custom**, which carries over your own colors and fonts.[^5]

## Addresses end in ?m=1

Blogger redirects phones to the same address with `?m=1` added.[^6] We requested posts from three blogs with a phone's browser name on December 22, 2026, and got that redirect each time. The page behind it named the address without `?m=1` as canonical, a tag Blogger adds by itself.[^7]

Leave it alone. Search Console may report a "Redirect error" because of it, but there is nothing in the blog to fix.[^6] The scripts people share to remove `?m=1` only rewrite the address bar, after the redirect has already happened.[^14] In analytics, combine the two versions if your reports show full addresses with parameters.

## Images disappeared from old posts

- **The account that uploaded them was deleted.** The images go with it, even if that person left the blog years ago.[^8] See [images belong to the account](doc:blogger/admin/access-overview#images-belong-to-the-account-that-uploaded-them).
- **They were pasted or dragged into the editor.** In 2021 such images could land on an unstable address that later stopped working. An address that starts with `lh`, such as `lh3.googleusercontent.com`, is the sign.[^9] Upload the file again with the editor's image button.

## The custom domain does not verify

Blogger shows two CNAME records under **Settings > Publishing > Custom domain**: one for `www` and one that is unique to your account. Both must match exactly, and no other record may use the same names. Changes can take up to 24 hours.[^10]

If the blog opens with `www` but not without it, check that the bare domain has all four Google A records (`216.239.32.21`, `216.239.34.21`, `216.239.36.21` and `216.239.38.21`), and that its redirect to `www` is on in the Publishing settings. For HTTPS, turn on **HTTPS Availability** and wait: Blogger issues the certificate itself, and that can take several hours.[^10] These details come from a domain host's guide.

## HTTPS is on but parts of the page are broken

The theme, a gadget or a post loads something over `http://`, which browsers may block as [mixed content](doc:concepts/security/mixed-content).[^11] Open the browser console, find the address and change it to `https://`. Then turn on **HTTPS Redirect**, a separate setting that sends `http://` visitors to the secure address.[^11]

## The blog is gone

Look for an email from Google first. If Google suspended the blog, the message explains how to appeal, and you can also ask for a review from the dashboard. Do it soon, because a missed notice can end in permanent deletion.[^12] If there is no message, someone with [admin access](doc:blogger/admin/roles) may have deleted it.[^13]

Old third-party widgets can be the cause. A script hosted elsewhere can be rewritten to send your readers to a scam site.[^12] Remove the ones you no longer use.
