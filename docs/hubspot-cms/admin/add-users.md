---
title: Add and remove users
summary: Add people under Settings > Users & Teams. To remove someone, deactivate them first, and check scheduling pages and private apps before you do.
status: proven
checked: 2026-12-22
sources:
  - url: https://knowledge.hubspot.com/settings/add-and-remove-users
    quotes:
      - "Super Admin permissions are required to create new users and customize their permissions."
      - "In the left sidebar menu, navigate to Users & Teams."
      - "In the upper right, click Add users > Create new."
      - "Select seats, permissions and teams."
      - "select the Send email invites to these users checkbox"
      - "Users will be marked as Pending until they've accepted it."
      - "Import or update up to 2,000 users per spreadsheet."
      - "click Send an invite link to expand the section, then click Copy invite link"
      - "In your Users & Teams settings, open the Bounced invites page."
      - "Click Add users > Import."
      - "accounts created on or after March 5, 2024, that use the seats-based pricing model can follow the process below"
  - url: https://knowledge.hubspot.com/user-management/hubspot-user-permissions-guide
    quotes:
      - "toggle the Add and edit users switch on to let a user add new users, deactivate, or remove existing users from your account. You need Modify billing permissions to assign paid seats. You won't be able to assign permissions you don't have."
  - url: https://knowledge.hubspot.com/user-management/remove-hubspot-users
    quotes:
      - "Super Admin permissions are required to deactivate and remove other users."
      - "Hover over the name of the user, then click Actions, and select Deactivate user."
      - "The user must be deactivated before you can fully remove them from your account."
      - "In the top right, click Actions, then select Remove from account."
      - "The user can be reactivated later with their current assets."
      - "When you remove a user, you cannot restore that user."
      - "HubSpot won't delete any assets or activities that they created. This includes assets such as blog posts, pages"
      - "The user will remain as a blog author."
      - "any association calls in the private app will fail with the error: USER_DOES_NOT_HAVE_PERMISSIONS"
      - "If you remove a user who created a private app or remove their Super Admin permissions"
      - "Rotate the access token."
      - "meetings will continue to be scheduled for the user"
      - "Scheduling pages created by the removed user will be deleted."
      - "it is not possible to delete or transfer ownership of a user's default meeting link"
      - "Deactivations can take up to five minutes to take effect"
      - "HubSpot Support can not deactivate or remove users in an account"
      - "The user will keep their paid seat, but the seat won't count against the account's seat total."
      - "If the user owns any assets or is included as criteria for a filter (e.g., workflows), you should manually remove them from those tools."
  - url: https://knowledge.hubspot.com/account-management/manage-seats
    quotes:
      - "Removing a seat from a user unassigns the seat, but you'll continue to be billed for it."
      - "Once seats are purchased, the total count can't be reduced until your next renewal date."
      - "Seat removals are scheduled for your next billing period."
      - "If the user's account is deactivated, you can reactivate the user to unassign their paid seat, then deactivate the user again."
      - "In the center, below the seat type you'd like to remove seats for, click Remove unassigned seats."
order: 2
---

Users are managed under **[[fact:hubspot-cms#users_path]]**.[^1] HubSpot's articles disagree about who may do it. The how-to articles say Super Admin,[^1][^3] while the permissions guide says that the **Add and edit users** permission is enough to add, deactivate and remove people, though such a user cannot grant permissions they lack and needs **Modify billing** to assign paid seats.[^2]

For an agency, use a [partner access link](doc:hubspot-cms/admin/access-overview#give-an-agency-access) instead of the steps below.

## Add someone

1. Go to **[[fact:hubspot-cms#users_path]]** and click **Add users > Create new**.
2. Enter one or more email addresses.
3. Choose the seat, permissions and teams. For what a website editor needs, see [roles and permissions](doc:hubspot-cms/admin/roles#website-permissions).
4. Tick **Send email invites to these users** and click **Add user**.[^1]

The person is marked **Pending** until they accept.[^1] For a long list, **Add users > Import** takes a CSV file of up to 2,000 people, in accounts on seat-based pricing.[^1]

If the email never arrives, look at the **Bounced invites** page in the same settings, where you can clear the bounce and send again. You can also copy the invite link after creating the user and send it some other way.[^1]

## Remove someone

Removal takes two steps, and the first is often enough.

| | Deactivate | Remove |
|---|---|---|
| Can sign in | No | No |
| Can be undone | Yes, with their assets | No. You have to add them again and reassign their records |
| Where | Hover over the name, **Actions > Deactivate user** | Filter by **Deactivated**, open the user, **Actions > Remove from account** |

Both take place in **[[fact:hubspot-cms#users_path]]**, and a user has to be deactivated before they can be removed.[^3] Deactivation can take five minutes to work everywhere.[^3] HubSpot's support team will not do either for you.[^3]

### Before you deactivate

- **Scheduling pages.** If the person is still in a round-robin or group page, visitors can go on booking meetings with someone who is never told. Reassign or delete those pages first. The person's default meeting link cannot be deleted or handed over, so have them switch it off before you deactivate them.[^3]
- **Private apps.** If they created one, some of its API calls fail once they are removed or stop being Super Admin. Rotate the app's token or create it again under another user.[^3] Check this for developers in particular, because the site may depend on the app.
- **Workflows and filters** that name the person have to be edited by hand.[^3]

### What stays behind

Pages, posts, forms and workflows they made remain. So does their public blog author profile, which you delete separately if you want the name off the site. Scheduling pages they created are deleted on removal.[^3]

## Stop paying for the seat

Neither step lowers the bill by itself. Unassign the seat, then go to the **Seats** tab and click **Remove unassigned seats**. The number of seats cannot go down until your next renewal date, so on a yearly contract the saving may be months away.[^4] A deactivated user keeps the seat, although it no longer counts toward your total.[^3] Unassign it before you deactivate the person, because afterwards you have to reactivate them to do it.[^4]
