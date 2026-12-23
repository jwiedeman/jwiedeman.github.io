---
title: Add and remove users
summary: Add an administrator, assign Access Keys and tell them yourself, because Volusion sends administrators no invitation. To remove someone, cancel or delete the account and then check FTP, MyVolusion and the API.
status: proven
checked: 2026-12-22
sources:
  - url: https://help.volusion.com/s/howtoaddanewadministratoraccount
    quotes:
      - 'While logged in to the Super Admin account, go to Customers >Administrators.'
      - 'From the Access Key menu, select Administrator.'
      - 'a new link will appear immediately above the Email Address field called Edit Cust# Access Rules'
      - 'they will be unable to do anything more than log into the administration area'
      - 'check the Is Super Admin check box under the Special Privileges section'
      - 'when you create a new administrative account, the email address is not notified automatically'
  - url: https://help.volusion.com/s/administratoraccountmanagement
    quotes:
      - 'click on the CustomerID of the account to which you want to grant administrator access'
      - 'Assigning all page and function access (the Check All box at the top of the Administrative Access Rules screen) to an administrator will effectively make that administrator a Super Admin.'
  - url: https://help.volusion.com/s/adminareapassword
    quotes:
      - 'must be between 8-20 characters in length and it must contain at least one capital letter, one lowercase letter, one number and one special character'
      - 'visiting your domain /admin (www.yourdomain.com/admin) > clicking forgot password'
  - url: https://help.volusion.com/s/howtoaddusersinmyvolusion
    quotes:
      - 'Click Manage users under the My Account header'
      - 'Choose the domain you are adding users for from the Choose a Domain menu'
      - 'Click Add New User'
      - 'the popup will say that the user will receive an email shortly notifying them that they have been granted access'
      - 'Choose the user in the Users drop-down Click Delete at the bottom of the page'
  - url: https://help.volusion.com/s/customeraccountmanagement
    quotes:
      - 'From the the Access Key menu, select Cancelled/No Access.'
      - 'Click Delete near the top of the customer record page.'
      - 'go to Customers > Accounts'
  - url: https://help.volusion.com/s/howtosetupyourvolusionftpsftpaccount
    quotes:
      - 'In your MyVolusion account, click Manage FTP under my Stores.'
  - url: https://help.volusion.com/s/thevolusionapi
    quotes:
      - 'choose the username (which is the email address) of an administrator account from the drop-down menu'
      - 'any URL string used to access your store through the Volusion API must be updated'
order: 2
---

Check the [staff limit of your plan](doc:volusion/admin/access-overview#administrators-are-customer-accounts) first. A Personal store has one account.

## Add an administrator

1. Sign in as the Super Admin and go to **[[fact:volusion#administrators_path]]**. Click **Add**.
2. Set **Access Key** to **Administrator**.
3. Enter the email address, a password and the name fields, then **Save**.
4. Click **Edit Cust # Access Rules**, near the email field, and tick what the person needs. Save.[^1]
5. Tell the person yourself. Volusion does not send a message.[^1]

Until step 4 is done, the person can sign in and do nothing else.[^1] [Roles and permissions](doc:volusion/admin/roles) lists what each key opens.

The password needs 8 to 20 characters with a capital, a lowercase letter, a number and a special character. Ask the new person to replace yours with **Forgot Password** at `yourstore.com/admin`.[^3]

To promote someone who already has a customer account, open it under **Customers → Accounts** and change its Access Key.[^2] Check the email address before you save. You are giving a shopper's login access to the store.

Leave **Is Super Admin** and **Check All** alone unless the person should have everything. Ticking every key has the same effect as making them a Super Admin.[^2]

## Add someone to billing, DNS or FTP

These live in MyVolusion, not in the store admin. Go to `my.volusion.com`, click **Manage Users**, choose the domain, then **Add New User**.[^4] Reduce the permissions before saving, because the default is everything. Here Volusion does send the person an email, and someone without a MyVolusion login has to register from it first.[^4]

## Remove someone

1. If an integration used their administrator account for the [API](doc:volusion/admin/access-overview#the-api-uses-an-administrators-login), create another administrator for it and update the addresses it calls.[^7] Otherwise it may stop at step 3.
2. Go to **Customers → Accounts** and open the person's record.
3. Set **Access Key** to **Cancelled/No Access** and save, or click **Delete**.[^5] Cancelling keeps the record, so it is the safer first step.
4. In MyVolusion, open **Manage Users**, choose the domain and the user, and click **Delete**.[^4]
5. Under **Manage FTP** in MyVolusion, change the password of any FTP account they used.[^6] FTP accounts have their own user names and passwords.

Remove them as well from Google Analytics, Tag Manager and Meta. Volusion has no control over those.
