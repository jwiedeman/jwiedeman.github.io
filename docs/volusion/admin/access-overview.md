---
title: How access works
summary: The store admin and the MyVolusion account have separate users, plans limit staff accounts, and the API borrows an administrator's login.
status: proven
checked: 2026-12-22
sources:
  - url: https://help.volusion.com/s/administratoraccountmanagement
    quotes:
      - 'An Administrator is essentially a customer account that has been granted special privileges.'
      - 'these are essentially the same table'
  - url: https://help.volusion.com/s/meetmyvolusion
    quotes:
      - 'Keep in mind that your MyVolusion login is different from your Admin login'
      - 'Create and manage Volusion-hosted email accounts and FTP account logins'
      - 'Manage your DNS records'
      - 'View your billing and order histories'
      - 'Note that new users have permission to manage all aspects of your account by default.'
      - 'you must create that user for each hosting plan separately'
  - url: https://www.volusion.com/pricing
    quotes:
      - 'Staff Accounts 1 5 15 Unlimited'
  - url: https://help.volusion.com/s/securing-your-account-with-multi-factor-authentication-mfa
    quotes:
      - 'Navigate to Settings > Multi-Factor (/admin/SecuritySettings.php).'
      - 'Check the box labeled Require multi-factor authentication for all administrators of this store.'
      - 'Your personal MFA settings apply to every Volusion store you administer.'
      - 'If you are a Super Admin, you can mandate that all staff members use MFA'
  - url: https://help.volusion.com/s/adminareapassword
    quotes:
      - 'administrator passwords must be changed at least every 90 days'
      - 'visiting your domain /admin (www.yourdomain.com/admin)'
  - url: https://help.volusion.com/s/thevolusionapi
    quotes:
      - 'allows merchants on Business, and Prime monthly hosting plans to connect with third-party applications'
      - 'requires both an administrator username and encrypted password string to create a connection to the API'
      - 'Any time your administrator account password is updated, any URL string used to access your store through the Volusion API must be updated.'
      - 'you will be automatically prompted to update your store''s administrator account password every 90 days'
      - 'Go to Inventory > Volusion API.'
  - url: https://help.volusion.com/s/reviewingyouradminhistory
    quotes:
      - 'go to Customers > Admin History'
      - 'lists the last 1,000 instances of access granted to the Admin Area over the course of the past 7 days'
      - 'lists the URL extension of the pages visited by the admin'
  - url: https://help.volusion.com/s/allabouttheipfirewall
    quotes:
      - 'To access the IP Firewall page, go to Settings > IP Firewall.'
      - 'will block all incoming traffic to your Admin Area, except from the specific IP addresses you allow by creating IP Security Rules (be sure to include your own)'
  - url: https://help.volusion.com/s/transferringstoreownership
    quotes:
      - 'Go to the Volusion pricing page and place a new store order.'
      - 'All email accounts and aliases hosted with Volusion for the current store will be deleted in the transfer process.'
      - 'merchant accounts cannot be transferred'
      - 'saved credit card info on customer accounts cannot be transferred'
      - 'Unprocessed orders from the original store cannot be processed on the new store.'
order: 1
---

Volusion has two places to give someone access, and they do not share users:

| | Store admin | MyVolusion |
|---|---|---|
| Address | `yourstore.com/admin`[^5] | `my.volusion.com` |
| Covers | Products, orders, design, settings | Billing, plan, DNS, FTP and Volusion email accounts[^2] |
| Who gets in | Administrators, with [Access Keys](doc:volusion/admin/roles) | Users added per hosting plan[^2] |

A designer who works over FTP needs MyVolusion, or a login someone made there. A person who only edits products or tags needs the admin. New MyVolusion users can manage the whole account by default,[^2] billing and DNS included, so clear the boxes they do not need before you save.

## Administrators are customer accounts

The admin has no separate list of staff. An administrator is a customer account with extra rights, and both views show essentially the same table.[^1] The email address a colleague shops with may therefore already exist as a customer. It also means a careless change to the wrong customer record can hand a shopper access to your store.

Plans include 1, 5, 15 or unlimited staff accounts, from Personal to Prime.[^3] On Personal there is no room for a second person.

## The API uses an administrator's login

The API is for Business and Prime plans. A connection signs in with an administrator's email address and an encrypted form of the password, which you find under **Inventory → Volusion API**.[^6]

Volusion prompts administrators to change their password every 90 days, following PCI rules.[^5] When the password changes, every API address made with it has to be updated.[^6] An integration that stops every three months has this cause. Give each integration its own administrator account, so that a colleague's new password or departure does not break it.

## Protect the admin

- **Multi-factor sign-in.** Each person turns it on at **Settings → Multi-Factor**, and it then applies to every store they administer. A Super Admin can demand it from everyone there, under **Store policy**.[^4]
- **IP allow list.** **Settings → IP Firewall** can block the admin for every address you have not allowed. Add your own address first, or you lock yourself out.[^8]
- **Admin History.** **Customers → Admin History** lists the last 1,000 admin page visits from the past seven days, with the person, address and page.[^7] It shows where someone went, not what they changed, and older visits are gone.

## Handing over the store

Ownership is not a role you can reassign. The new owner orders a new store and Volusion copies the old one into it. Volusion email accounts are deleted, and saved cards and the Volusion Payments account do not move. Orders not yet processed cannot be finished in the new store.[^9] Process open orders and back up the mailboxes first.
