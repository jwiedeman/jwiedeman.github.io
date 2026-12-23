---
title: Add and remove users
summary: The owner invites staff from My Profile → Staff Accounts. Business includes two staff accounts and Unlimited has no limit.
status: proven
checked: 2026-12-22
sources:
  - url: https://www.ecwid.com/blog/how-to-manage-staff-accounts.html
    quotes:
      - "go to your Ecwid admin, My Profile → Staff Accounts → Add Staff Member"
      - "as the store owner, only you can view, add, and remove staff members"
  - url: https://www.ecwid.com/pricing
    quotes:
      - "Add staff (2 accounts)"
      - "Unlimited Staff accounts"
  - url: https://help.elfsight.com/article/889-how-to-provide-access-to-your-ecwid-website
    quotes:
      - "the Staff Account feature is not available for users on Free and Venture plans"
      - "remove access by clicking on Remove Staff Member"
      - "Find the elfsight user and click on Edit Member"
  - url: https://shop.netcash.co.za/blog/docs/running-your-store/security/adding-and-removing-staff-accounts/
    quotes:
      - "You have been invited to manage [your store name]"
      - "Join your store team with their existing Netcash Shop account"
      - "they will each time be asked to choose the store they want to manage upon login"
      - "the staff member will get an email notifying them about their new access scope"
      - "you will need to re-invite them to manage your store"
      - "Only staff members with all the permissions can use Netcash Shop’s mobile store management app."
      - "click Actions → Remove user"
  - url: https://docs.ecwid.com/api-reference/rest-api/staff-accounts/create-staff-account
    quotes:
      - "If empty, the account has all permissions."
      - "create_staff, invite_staff"
  - url: https://retail-support.lightspeedhq.com/hc/en-us/articles/8808591335579-Managing-employee-access-for-Retail-POS-R-Series-and-eCom-E-Series
    quotes:
      - "Navigate to My Profile > Staff Accounts."
      - "Use the Permissions checkboxes to enable or disable permissions for the staff member."
      - "Click Send Invite."
  - url: https://netcash.co.za/?p=4773
    quotes:
      - "Powered by Ecwid eCommerce, Netcash Shop allows merchants to create an eCommerce shop"
order: 2
---

Only the store owner can do this.[^1]

1. Go to **[[fact:ecwid#staff_path]]** and click **Add Staff Member**.[^6]
2. Enter the person's email address.
3. Tick the [permissions](doc:ecwid/admin/roles) they need.
4. Click **Send Invite**.[^6]

They receive an email with the subject "You have been invited to manage [your store name]". They can join with an Ecwid login they already have or create a new one. Somebody who works on several stores uses one login and picks the store after signing in.[^4]

The details of the invitation come from the help pages of Netcash Shop, a South African store service that runs on Ecwid.[^7] So does everything below marked[^4]. Ecwid's own help center refused our reader, so wording in your admin may differ.

## How many people

Business includes two staff accounts and Unlimited has no limit.[^2] Starter and Venture have none. Elfsight, whose support staff ask for access to customers' stores, says that the feature is missing on Venture and on the old Free plan.[^3]

On those plans, do not hand over the owner's password if you can avoid it. The owner login also controls [billing and staff](doc:ecwid/admin/access-overview). If a contractor must have access for a week, moving up to Business for a month is the safer choice. If you do share a password, change it the day the work ends.

## Change someone's access

In **Staff Accounts**, click **Edit Member** on the person's card, change the ticks and save. They are told by email.[^4]

The mobile store app works only for staff who have every permission.[^4] Someone who packs orders on a phone therefore needs either full access or a browser.

## Remove someone

Open **Staff Accounts** and find the person. Elfsight describes clicking **Edit Member**, then **Remove Staff Member** at the end of the permissions list.[^3] The Netcash version has **Actions → Remove user** on the card.[^4] To bring a person back, you have to invite them again.[^4]

If they had the store settings permission, [replace the API tokens](doc:ecwid/admin/access-overview#tokens-outlive-people) too.

## Through the API

An app with the `create_staff` and `invite_staff` scopes can send invitations. Always fill in `staffScopes`: if it is empty, the new account gets every permission.[^5]
