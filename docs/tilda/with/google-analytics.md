---
title: Google Analytics on Tilda
summary: Tilda's GA4 field reports forms, buttons and pop-ups as virtual page addresses. Cart actions and orders arrive as real GA4 events, but an order can count before it is paid.
status: proven
checked: 2026-12-22
sources:
  - url: https://help.tilda.cc/statistic/google-analytics
    quotes:
      - "Open Site Settings → Analytics → Enter the Google tag ID (GA4) and save changes."
      - "select the \"Enable gtag.js\" checkbox → save the changes → publish all pages of the website"
      - "you can enable cross-domain tracking and IP masking in the settings"
      - "If you have added Google Tag Manager and enabled Google Analytics page tracking in it, do not add the counter in the Site Settings as data will be counted twice."
  - url: https://help.tilda.cc/statistics-goal
    quotes:
      - "Form completion and submission data is sent to the analytics system automatically."
      - "/tilda/form31751802/submitted"
      - "/tilda/click/rec31742916/button1"
      - "/tilda/popup/rec31654896/opened"
      - "If there are two buttons in one block, enable data submission for each button."
      - "Check the \"Send data to analytics systems when pop-up is opened\" checkbox in the Settings panel of the pop-up block."
      - "under \"Number of Events by Event Name\" click on the counter ID → click on the event parameter key \"page_path\""
      - "in the \"Parameter\" field, set page_path → in the \"Operator\" field, select the \"Contains\" condition"
      - "Interactions → Pages and Screens → set the display to \"Path to page + query string and screen class\""
      - "Make sure that you have added a counter in the Site Settings as it is pre-configured to submit the goal data."
  - url: https://static.tildacdn.com/js/tilda-events-1.0.min.js
    quotes:
      - 'gtag("event",window.gtagTrackerID,{page_title:t,page_path:e,send_to:window.gtagTrackerID})'
      - 'if(window.gtagTrackerID&&"gtag"===window.mainTracker)'
      - 'gtag("event","add_to_cart",{items:r.ecommerce.add.products})'
      - 'gtag("event","remove_from_cart",{items:r.ecommerce.remove.products})'
      - 'gtag("event","view_item",{items:r.ecommerce.detail.products})'
      - 'gtag("event","purchase",{transaction_id:r.ecommerce.purchase.actionField.id,value:parseFloat(a).toFixed(2),currency:u'
      - 'var p={name:d.name,price:d.price,variant:c,quantity:1}'
      - 'p.getAttribute("data-project-currency-code"):"RUB"'
  - url: https://static.tildacdn.com/js/tilda-forms-1.0.min.js
    quotes:
      - '"function"!==objData.next.type||objData.next.value&&("stripev3"===objData.next.value.sysname'
      - '||!objData.next)?"/tilda/"+formId+"/payment/":"/tilda/"+formId+"/submitted/")'
      - 'window.Tilda.sendEventToStatistics(dataEventName,title,product,price)'
      - 'if(objData&&objData.next&&objData.next.type)return window.tildaForm.payment(form,objData.next),!1'
  - url: https://developers.google.com/analytics/devguides/collection/ga4/reference/events?client_type=gtag
    quotes:
      - "*One of item_id or item_name is required."
---

1. Open **Site Settings → Analytics** and enter the GA4 Measurement ID.
2. Click **Settings** beside it, select **Enable gtag.js** and save. IP masking and cross-domain tracking are in the same place.
3. Republish every page.[^1]

If a [Tag Manager](doc:google-tag-manager) container already tracks pages in the same property, leave this field empty, or visits count twice.[^1] But without the field, Tilda does not send the actions below to GA4 by itself.[^3] You then have to [pick them up in Tag Manager](doc:tilda/troubleshoot/events-not-firing#read-tildas-events-in-tag-manager).

## Forms, buttons and pop-ups

Tilda reports these as addresses that do not exist on your site:[^2]

| Action | Address sent | On by default |
|---|---|---|
| Form submitted | `/tilda/form31751802/submitted` | Yes |
| Button clicked | `/tilda/click/rec31742916/button1` | No. Turn it on in the block's settings, for each button |
| Pop-up opened | `/tilda/popup/rec31654896/opened` | No. Turn it on in the block's settings |

The numbers belong to the block. Copy the exact address from its **Settings** panel.

In GA4 the event is not called `page_view`. Tilda's script uses your Measurement ID as the event name and puts the address in `page_path`.[^3] So in the Realtime report, look for an event called `G-XXXXXXX` and open its `page_path`.[^2]

To get a lead event you can mark as a key event, create one in GA4 with the condition `page_path` **contains** the address.[^2] To cover every form, use two conditions: contains `/tilda/form` and contains `/submitted`. Do not set a condition on `event_name` equals `page_view`, because it will never match.

According to Tilda, these addresses also show up in the Pages and screens report.[^2] Filter out paths that contain `/tilda/` when you want real pages only.

## Shop events

Tilda's documentation does not cover these. We read them in the script that published pages load, on the date above. We did not test them in a live shop, and Tilda can change the script without notice.

| Action | GA4 event |
|---|---|
| Product viewed | `view_item` |
| Added to cart | `add_to_cart` |
| Removed from cart | `remove_from_cart` |
| Order with a price placed | `purchase` |

Check three things in DebugView before you trust the revenue:[^3]

- **Item names.** Cart events send items with `name`, `price` and `quantity`. GA4 expects `item_name` or `item_id`.[^5]
- **Currency.** If the page does not state a currency, the script sends `RUB` with the purchase. The other three events carry no currency or value.
- **Unpaid orders.** `purchase` goes out when the order form is accepted, before the script hands the customer to the payment step.[^4] Orders without online payment count too. With some payment widgets that open on the page, the script reports the form as `/submitted/` at this point and not as `purchase`.[^4] Compare with the paid orders in Tilda's leads list.
