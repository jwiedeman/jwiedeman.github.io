---
title: How access works
summary: Who can reach a Shift4Shop store through admin users, connected apps, linked stores and FTP, and how to close each one when someone leaves.
status: proven
checked: 2026-12-22
sources:
  - url: https://support.3dcart.com/Knowledgebase/Article/View/69
    quotes:
      - 'Go to Settings >General >Administrator Access'
      - 'The user will be added, but you will still need to assign the access permissions for the user.'
      - 'There are 3 predefined Permissions sets available at the top right of the page.'
      - 'Does not have access to any Sales information or Customers accounts'
      - 'has access only to the store''s orders information.'
      - 'one specific checkbox labeled "Administrator Access" which will grant full access - regardless of which checkboxes are marked or unmarked'
      - 'click on the "Action >Delete" button to remove them'
      - 'needs to be changed every 90 days'
      - 'applying the IP restriction will lock you out of your account'
      - 'will only be available for 7 days'
  - url: https://support.3dcart.com/Knowledgebase/Article/View/967
    quotes:
      - 'If marked, this permission will override all of the admin access permissions as if the user had full access.'
      - 'Will allow the user to go to the Settings >Design >Header & Footer Page.'
      - 'Will give the user access to the Settings >Designs >Themes & Styles page.'
      - 'This will allow the user to access Settings >Design >Titles & Content'
      - 'Allows the user to access the API apps and settings in the Modules page'
      - 'There are several legacy permissions that no longer have any effect'
      - 'Tickets submitted from the Online Store Manager are considered as verified'
  - url: https://support.3dcart.com/Knowledgebase/Article/View/866
    quotes:
      - 'you will only be able to add 2-step verification to your own login'
      - 'you will be able to disable 2-step verification from any of the other user logins as needed'
      - 'Select "Authentication Settings" from the action wheel'
  - url: https://support.3dcart.com/Knowledgebase/Article/View/1094
    quotes:
      - 'At this time Shift4Shop does not offer standard SSO for Administrators on the Online Store Manager.'
      - 'offer an API method for third-party developers to implement SSO by requesting an Admin Login token'
  - url: https://support.3dcart.com/Knowledgebase/Article/View/87
    quotes:
      - 'which will allow you to manage and add your REST API Connected apps'
  - url: https://support.3dcart.com/Knowledgebase/Article/View/976
    quotes:
      - 'If you would like to change your FTP password, please contact support'
      - 'the request will need to be made by the primary account holder'
  - url: https://support.3dcart.com/Knowledgebase/Article/View/921
    quotes:
      - 'click on the trash can icon listed for each store in the drop down'
      - 'Just be sure to repeat the process for each store'
  - url: https://www.shift4shop.com/plans.html
    quotes:
      - 'Unlimited Staff Users'
  - url: https://apps.shift4shop.com/additional-staff-users.html
    quotes:
      - '$10 per user / per month'
  - url: https://apirest.3dcart.com/v2/getting-started/index.html
    quotes:
      - 'the token that was generated when the merchant subscribed to your application'
order: 1
---

People sign in with admin users that you create at **[[fact:shift4shop#admin_users_path]]**. Apps, linked stores and FTP are separate ways in, and deleting a user does not cover them.

## Add a user

Click **+Add New**, fill in the form and click **Add**. The new user has no permissions until you open **Action → Edit** and assign them.[^1] Three sets are ready made:[^1]

| Set | Access |
|---|---|
| Webmaster | Site design and the product catalog. No sales or customer data |
| Sales Staff | Orders only |
| Full Administrator | Everything |

You can also tick single permissions. Watch the one called **Administrator Access**: it grants everything, whatever else is unticked.[^2] To give someone nearly full access, choose the full set, then untick **Administrator Access** and the areas you want to keep back.[^1]

The current plan advertises unlimited staff users.[^8] For a store on a plan with a cap, extra users are sold as an app at $10 each per month.[^9]

## Permissions for someone who manages tags

- **Header and Footer** covers Global Footer.
- **Titles and Content** covers the order confirmation page.
- **Themes** covers the template files.[^2]

Shift4Shop's list also has permissions that no longer do anything, including the one named GoogleAnalytics. It names none for the Google Tools tab,[^2] so sign in as that user and check that they can reach it.

Leave **Support Tickets** off for contractors. A ticket sent from the admin counts as verified, as if it came from the account holder.[^2]

## Protect the logins

- **Two-factor sign-in** is set up per person, under **Action → Authentication Settings**. A full administrator can switch it off for others but cannot switch it on for them,[^3] so you have to ask each person to do it.
- **Passwords** expire every 90 days.[^1]
- **IP restriction** limits a user to one address. Use it only with a fixed address, because a changing one locks the person out.[^1]
- **Single sign-on** is not offered as a standard feature. A developer can build it with login tokens from the API.[^4]
- **The activity log**, opened with the **Log** button on a user's page, goes back only 7 days.[^1] Copy what you need as soon as you suspect a problem.

## When someone leaves

1. Delete the user with **Action → Delete**.[^1]
2. In **Modules**, search for **REST API** and review the connected apps.[^5] An app gets its own token when the store authorizes it,[^10] not from a person's login.
3. If they had the FTP password, have it changed. Only support can do that, at the request of the primary account holder.[^6]
4. If you run several stores, open the store menu at the top left and remove links they set up. Do it in each store, since a link in one is separate from the link back.[^7]
