---
title: Common problems
summary: Changes that do not show, old images after an FTP upload, a slow admin, shoppers or staff locked out, an API that stops every three months, and a broken theme.
status: proven
checked: 2026-12-22
sources:
  - url: https://help.volusion.com/s/thepublishbutton
    quotes:
      - 'By default, all stores are set to immediately publish changes automatically.'
      - 'This usually means you''ve made changes under the Design menu that are not yet displayed on your storefront.'
      - 'Go to Settings > Config Variables. Select the Enable Immediate Publish checkbox.'
  - url: https://help.volusion.com/s/maintenancefeatures
    quotes:
      - 'if you FTP product images to your store you should click on this link afterward to refresh the cache immediately'
      - 'Your store''s product image cache is refreshed every night'
      - 'Click Reset next to Photo Cache.'
      - 'From the Maintenance Toolbox list, click Refresh next to CDN Image Cache.'
      - 'otherwise it could be 24 hours before these images can be seen'
      - 'The store will be temporarily inaccessible while the re-indexing takes place.'
      - 'Rebuilding the search index can take a few seconds to a minute'
      - 'The Rebuild Search Index option should be used after you update the category table using one of the system''s import options.'
      - 'Visitors to your storefront will be greeted with a default message stating that the site is temporarily down for maintenance'
      - 'your Add to Cart buttons are disabled when your store is in maintenance mode'
      - 'To re-open the store when your changes have been made, click Open My Store.'
      - 'You will need to restart your browser and log back into your Volusion store after using this function.'
  - url: https://help.volusion.com/s/troubleshootingwebsiteslowness
    quotes:
      - 'Click Rebuild beside Search Index'
      - 'Click Refresh beside Store Admin Session'
      - 'if you leave the columns open, it can ultimately slow everything down'
  - url: https://help.volusion.com/s/allabouttheipfirewall
    quotes:
      - 'will automatically block the IP address from accessing the storefront for 24 hours when the limit to the number of failed transactions has been reached. By default, the value is set to 20'
      - 'Max Orders Per Day Per IP'
      - 'click the three-dot actions menu icon, and select IP Firewall Settings'
      - 'Visitors attempting to log in to this portion of the site will see an Access Denied message.'
  - url: https://help.volusion.com/s/customersettings
    quotes:
      - 'If the number of failed login attempts exceeds 15, the customer account will be locked'
      - 'Merchants can unlock an account by clicking on the link available next to this field.'
  - url: https://help.volusion.com/s/thevolusionapi
    quotes:
      - 'you will be automatically prompted to update your store''s administrator account password every 90 days'
      - 'any URL string used to access your store through the Volusion API must be updated'
  - url: https://help.volusion.com/s/howtorestoreorreinstallatheme
    quotes:
      - 'you must either request a costly site restore with a support ticket, or else reinstall your store''s original theme'
      - 'Find the backed-up theme to reinstall in your Saved Themes.'
      - 'Click Activate in that theme''s Action column.'
  - url: https://help.volusion.com/s/howtoarchiveyourcurrenttheme
    quotes:
      - 'Go to Design > Theme and click on the Saved Themes tab'
      - 'Click Duplicate'
  - url: https://help.volusion.com/s/creatingpage-specificcssstyleorhtmlcode
    quotes:
      - 'you must ensure that the div ID of "content_area" is not inside either of the "if_homepage" or ''if_not_homepage" tags, or you will experience 500 errors on multiple pages of your site'
      - 'Volusion does not provide support or troubleshooting of custom code'
  - url: https://help.volusion.com/s/500internalservererror
    quotes:
      - 'Most likely, you''ve entered a character in a field that doesn''t accept it'
      - 'Currency symbols in price fields (for example, $5.99)'
  - url: https://help.volusion.com/s/site-designer-themes
    quotes:
      - 'a Theme is not live on your store until you click the Publish button'
order: 1
---

For tags that do not work, go to [events not firing](doc:volusion/troubleshoot/events-not-firing). For speed, go to [slow pages](doc:volusion/troubleshoot/slow-loading).

## A design change does not show

Classic stores publish design changes at once by default. If someone turned that off, a **Publish** button appears in the admin menu and your change waits behind it. Click it, or turn **Enable Immediate Publish** back on under **Settings → Config Variables**.[^1] Site Designer always needs its own **Publish**.[^11]

## New images do not show after an FTP upload

Images you upload in the admin update by themselves. With FTP, two stored copies stay behind, both under **Settings → Maintenance**:[^2]

1. Click **Reset** next to **Photo Cache**. Otherwise the store refreshes it at night.
2. Click **Refresh** next to **CDN Image Cache** and select the files. Otherwise the old ones can stay for 24 hours.

## Categories are wrong after an import

Rebuild the search index: **Settings → Maintenance → Search Index → Rebuild**.[^3] Volusion says to do it whenever you import categories.[^2] The store cannot be reached while it runs, from a few seconds to a minute,[^2] so choose a quiet hour.

## The admin is slow or behaves oddly

Click **Refresh** beside **Store Admin Session** under **Settings → Maintenance**,[^3] then restart the browser and sign in again.[^2] In long tables, close columns you opened for editing. Open ones slow the page down.[^3]

## The Add to Cart buttons are off

If shoppers get a message that the site is down for maintenance, while you can still browse the store but not add to the cart, the store is in maintenance mode.[^2] It also stops phone orders.[^2] Go to **Settings → Maintenance** and click **Open My Store**.[^2]

## Someone is locked out

| Who | Likely cause | Fix |
|---|---|---|
| A shopper, from the whole store | Too many failed payments from one address. The default limit is 20, and the block lasts 24 hours[^4] | **Settings → IP Firewall**, three-dot menu, **IP Firewall Settings**, **Max Orders Per Day Per IP**[^4] |
| A customer who cannot sign in | More than 15 failed attempts in 24 hours | Open the account and click the unlock link next to **Login Attempts**[^5] |
| Staff who see **Access Denied** at the admin | The admin accepts listed addresses only, and theirs is new | Add it to the IP Firewall[^4] |

The payment limit exists to stop criminals testing stolen cards.[^4] It counts by address, so people in one office can use it up together. Raise it only as far as you need.

## The API stops working every three months

The connection uses an administrator's password, and Volusion asks for a new one every 90 days. Each change breaks every address made with the old one.[^6] [Use a separate account](doc:volusion/admin/access-overview#the-api-uses-an-administrators-login) and put the date in a calendar.

## An edit broke the theme

If you duplicated the theme first, go to **Design → Theme**, find the copy under **Saved Themes** and click **Activate**. Without a copy, you can reinstall the original theme and lose every edit, or pay for a restore.[^7] Volusion does not support custom code.[^9]

Before the next edit, open **Saved Themes** and click **Duplicate**.[^8]

## Error 500

- **On several store pages, such as checkout, after a template edit.** Look for `if_homepage` or `if_not_homepage`. These special `div` IDs must not wrap the `content_area` element.[^9]
- **In the admin when you save.** A field contains something it does not accept, for example a currency sign in a price. Go back and correct it. Your entries are still there.[^10]
