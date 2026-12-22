---
title: Common problems
summary: Missing menus, changes that do not show, templates that stop updating, lockouts and 403 errors, with the cause and the fix for each.
status: proven
checked: 2026-12-22
sources:
  - url: https://support.3dcart.com/Knowledgebase/Article/View/1078
    quotes:
      - 'The Lite Version is automatically enabled on new accounts'
      - 'The following areas are not available in the menu via the Lite Version'
      - 'clicking on your username at the top-right, and then selecting Switch to Full Version'
  - url: https://support.3dcart.com/Knowledgebase/Article/View/1106
    quotes:
      - 'Your store must be active for over seven days.'
      - 'A valid credit card must be submitted for billing purposes'
      - 'You must have connected an appropriate payment method'
      - 'Multiple Store Admin Login'
  - url: https://support.3dcart.com/Knowledgebase/Article/View/1074
    quotes:
      - 'you may not see certain tabs (such as Advanced) in areas like the Product page'
      - 'Product: Advanced Settings - General'
  - url: https://support.3dcart.com/Knowledgebase/Article/View/206
    quotes:
      - 'The cached information refreshes automatically after about 2 hours.'
      - 'you will see a button labeled "Clear Cache"'
      - 'Clicking on the "View Store" button at the top of your Shift4Shop Online Store Manager also has the same effect'
  - url: https://support.3dcart.com/Knowledgebase/Article/View/226
    quotes:
      - 'the software will first look in the store''s Theme folder for a template file'
      - 'any updates to a particular HTML template will not apply to your store since the file is no longer coming from the global common folder'
      - 'remove or rename the file to something other than its default name'
      - 'Navigate to web/assets/templates/[theme-folder]'
  - url: https://support.3dcart.com/Knowledgebase/Article/View/243
    quotes:
      - 'This also does not work for the frame.html file'
      - 'click the "Original Version" link at the bottom of the page'
  - url: https://support.3dcart.com/Knowledgebase/Article/View/46
    quotes:
      - 'Your account will get locked after five invalid login attempts.'
      - 'This email contains a link that will unlock the account'
  - url: https://support.3dcart.com/Knowledgebase/Article/View/615
    quotes:
      - 'The default value is 20 minutes'
      - 'look for the "Admin Session Timeout" setting'
      - '2 hours 4 hours 8 hours'
  - url: https://support.3dcart.com/Knowledgebase/Article/View/428
    quotes:
      - 'your connection''s IP address is changing at random intervals'
      - 'please contact our support team and have them open a ticket for you'
  - url: https://support.3dcart.com/Knowledgebase/Article/View/806
    quotes:
      - 'any URL that includes HTML script on it is considered a possible threat and therefore returns a 403 error automatically'
      - 'avoid HTML code in certain other fields such as Checkout Questions or the names of Shipping Methods'
  - url: https://support.3dcart.com/Knowledgebase/Article/View/975
    quotes:
      - 'The above error happens when the domain''s SSL certificate has expired or is otherwise no longer valid.'
      - 'using the temporary *.s4shops.com or *.3dcartstores.com URL for the store''s secure pages'
  - url: https://support.3dcart.com/Knowledgebase/Article/View/63
    quotes:
      - 'The most likely cause of this is the filename of the images have spaces in them.'
      - 'make sure that all of your carousel images are exactly the same size in both height and width'
  - url: https://support.3dcart.com/Knowledgebase/Article/View/1080
    quotes:
      - 'you need to connect to a payment processor by the date listed to avoid your store being deleted'
order: 1
---

For missing or wrong tracking data, see [events not firing](doc:shift4shop/troubleshoot/events-not-firing).

## A menu is missing

New accounts start in the Lite Version of the admin, which has no Marketing, Reports or Modules menu. Click your username at the top right and choose **Switch to Full Version**.[^1] A help article that starts from one of those menus assumes the full version.

If a **tab** is missing, such as Advanced on a product, turn it on in **Modules**. Search for the entries that start with "Settings: Advanced" and "Product: Advanced".[^3]

If the page is **blocked**, the store may be too new. Email templates, the CRM, shipping labels, the REST API and multi-store login open only when the store has been active for more than seven days and has a credit card and a payment method on file.[^2]

## A change does not show

Menus and the page frame are cached for about two hours. Clear the cache with **Clear Cache** at **[[fact:shift4shop#store_settings_path]]**, or click **View Store** in the admin, which does the same.[^4] Do this after editing a logo, a menu, a category or a script.

## A template no longer gets updates

Shift4Shop keeps the standard templates in a shared folder. When you edit one, your theme folder gets its own copy, and the store uses that copy from then on. Later fixes to the shared file no longer reach you.[^5]

To go back, connect by FTP, open `web/assets/templates/[theme-folder]`, download the file and then rename it there. The store uses the shared version again, and you can redo your edits on it.[^5] This does not work for `frame.html`.[^6] For that file, open it in the template editor and click **Original Version**, which discards your edits.[^6]

## You cannot stay signed in

| Symptom | Cause | Fix |
|---|---|---|
| Account locked | Five wrong passwords[^7] | Use the unlock link that is emailed to the user[^7] |
| Signed out after a break | The session limit, 20 minutes by default[^8] | Raise **Admin Session Timeout** in Store Settings, up to 8 hours[^8] |
| Signed out at random while working | Possibly your internet address changing, for example between cable and Wi-Fi[^9] | Ask support to adjust your user record[^9] |

## 403 Forbidden

**On one link**, usually in an email or ad: HTML was copied into the address, such as `?utm_campaign=x</a>`. Shift4Shop refuses any address that contains HTML. Remove `<`, `>` and their encoded forms `%3C` and `%3E`. HTML in checkout questions or shipping method names can cause the same error.[^10]

**On the whole store**, with a certificate you bought yourself: the certificate has expired. Renew and reinstall it, or have Shift4Shop switch the store back to its shared one. Secure pages then use an `s4shops.com` or `3dcartstores.com` address instead of your domain.[^11]

## Home page carousel images are blank or jump

Blank slides usually mean a space in the file name. Use hyphens. Slides that change height need images of exactly the same width and height.[^12]

## A deletion warning on a new store

The banner is real. Connect a payment processor by the date shown, or the store is deleted.[^13]
