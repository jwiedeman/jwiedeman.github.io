---
title: Add and remove users
summary: Add people through the Microsoft 365 group on a team site or Share site on a communication site, and clean up the traces a deleted account leaves.
status: proven
checked: 2026-12-22
sources:
  - url: https://support.microsoft.com/en-us/sharepoint/sharepoint-sharing-and-permissions/share-a-site
    quotes:
      - "Select Settings and then Site Permissions."
      - "Select Share site."
      - "Select Add members then Add members to group."
      - "Select Add members then Share site only."
      - "This will give users access to the site, but not other group resources such as calendars and conversations."
      - "select their level of control (Read, Edit, Full Control)"
      - "your invitation will generate an access request that can be either approved or declined by a site owner"
      - "uncheck Send email to skip the email"
  - url: https://learn.microsoft.com/en-us/sharepoint/modern-experience-sharing-permissions
    quotes:
      - "we recommend doing all permission management through Teams"
      - "The visitors group is a good place to use security groups."
      - "Nested security groups can cause performance issues and are not recommended."
  - url: https://learn.microsoft.com/en-us/powershell/module/sharepoint-online/add-spouser
    quotes:
      - "Adds an existing Office 365 user or an Office 365 security group to a SharePoint group."
      - "you must have the SharePoint Admin role and be a site collection administrator to use the Add-SPOUser cmdlet"
  - url: https://learn.microsoft.com/en-us/microsoft-365/solutions/collaborate-in-site
    quotes:
      - "If guest sharing is disabled or restricted in Microsoft Entra External ID, this setting overrides any sharing settings that you configure in Microsoft 365."
      - "Site settings can't be more permissive than the organization-level settings."
      - "Guests can't be added to the Microsoft 365 group from the site."
      - "Let group owners add people outside your organization to Microsoft 365 Groups as guests"
      - "in the left navigation pane, under Policies, select Sharing"
      - "On the Settings tab, select More sharing settings."
  - url: https://learn.microsoft.com/en-us/sharepoint/manage-site-collection-administrators
    quotes:
      - "Select Membership on the command bar to open the details panel."
      - "In the details panel, you can add or remove the owners, members, site admins, site owners, site members, and site visitors."
  - url: https://learn.microsoft.com/en-us/powershell/module/sharepoint-online/remove-spouser
    quotes:
      - "If not specified, the cmdlet removes the user from all groups."
  - url: https://learn.microsoft.com/en-us/entra/identity/conditional-access/concept-continuous-access-evaluation
    quotes:
      - "User Account is deleted or disabled"
      - "within minutes after a critical event"
      - "CAE doesn't support Guest user accounts."
      - "group membership made by administrators could take up to one day to be effective"
  - url: https://learn.microsoft.com/en-us/sharepoint/retention-and-deletion
    quotes:
      - "The default retention period for OneDrive is also 30 days"
      - "By default, when a user is deleted, the user's manager is automatically given access to the user's OneDrive."
      - "moved to the site collection recycle bin, where it's kept for 93 days"
      - "No other action causes the cleanup process to occur, including blocking the user from signing in or removing the user's license."
      - "All OneDrive accounts that don't have a valid OneDrive license are automatically archived on their 93rd unlicensed day."
      - "After 12 month of Unpaid storage/archive the OneDrive Data might be deleted"
  - url: https://learn.microsoft.com/en-us/microsoft-365/admin/add-users/delete-a-user
    quotes:
      - "You don't need to move their SharePoint files; you'll still have access to them."
      - "You have 30 days to restore the account before the user's data is permanently deleted."
  - url: https://learn.microsoft.com/en-us/sharepoint/remove-users
    quotes:
      - "When the user or guest is deleted, their related UserInfo information isn't removed."
      - "/_layouts/15/people.aspx?MembershipGroupId=0"
      - "on the Actions menu, select Delete Users from Site Collection"
      - "This issue most frequently occurs when a user is deleted and the account is then re-created with the same user name."
      - "which may cause confusion when people view the people picker"
      - "the user has an incorrect ID"
      - "only as advised by Microsoft Customer Support Services"
order: 2
---

Accounts live in Microsoft 365, not in SharePoint. A site only gives an existing account, or a guest, a [level of access](doc:sharepoint/admin/roles). The steps depend on the kind of site.

## Add people to a team site

1. On the site, select **Settings → Site permissions → Add members**.
2. Choose one:
   - **Add members to group** adds them to the Microsoft 365 group. They also get its calendar, conversations and other services.
   - **Share site only** gives access to the site alone. Pick Read, Edit or Full Control.[^1]

Choose the group for people who belong to the team, and **Share site only** for readers. If the site belongs to a team in Microsoft Teams, Microsoft recommends managing everyone in Teams.[^2]

## Add people to a communication site

1. Select **Settings → Site permissions → Share site**.
2. Enter people, Microsoft 365 groups or security groups, and pick Read, Edit or Full Control.
3. Clear **Send email** if they should not be notified, then select **Add**.[^1]

For a large audience, put a security group in Visitors in place of single names. Avoid groups nested inside other groups, which can slow the site down.[^2]

If someone who is not an owner invites a person, the invitation can turn into an access request for an owner to approve.[^1]

## Add many people

`Add-SPOUser` puts an existing user or security group into a site group. You need the SharePoint Administrator role **and** must be a site collection administrator of that site.[^3] This sample has not been run on a live tenant:

```powershell
Connect-SPOService -Url https://contoso-admin.sharepoint.com
$site = "https://contoso.sharepoint.com/sites/marketing"

# users.csv has the columns Email and Group, for example:
# jane@contoso.com,Marketing Visitors
Import-Csv .\users.csv | ForEach-Object {
  Add-SPOUser -Site $site -LoginName $_.Email -Group $_.Group
}
```

## Guests

An invitation to someone outside the company fails unless each of these allows it:[^4]

1. External collaboration settings in Microsoft Entra, which override the rest.
2. The Microsoft 365 Groups setting that lets owners add guests, for group-connected sites.
3. Sharing for the whole organization: SharePoint admin center → **Policies → Sharing**.
4. Sharing for the site: **Active sites →** the site **→ Settings → More sharing settings**. It cannot be looser than the organization's setting.

A guest cannot be added to the Microsoft 365 group from the site itself.[^4]

## Remove access to one site

In the SharePoint admin center, open **Active sites**, select the site, then **Membership**. Remove the person from every role they hold.[^5] In PowerShell, `Remove-SPOUser` without `-Group` takes them out of all the site's SharePoint groups at once.[^6]

A change of group membership can take up to a day to reach SharePoint.[^7] To cut someone off quickly, act on the account.

## When someone leaves

Disable the account first. SharePoint Online reacts to a disabled or deleted account within minutes in Microsoft 365 apps, but this fast path does not cover guests.[^7]

Before you delete the account, know what happens to the files:

- **Files in SharePoint sites** stay where they are.[^9]
- **OneDrive** is kept for 30 days by default, and the person's manager gets access to it. It then sits in a recycle bin for 93 days. Deleting the account starts that clock. Blocking sign-in or removing the license does not.[^8]
- **Removing only the license** has its own limit: an unlicensed OneDrive is archived on day 93. After 12 months in the archive without payment, its data may be deleted.[^8]
- The account itself can be restored for 30 days.[^9]

## A deleted person still shows up

Each site a person visited keeps a copy of their profile, and deleting the account does not remove it. The name can still appear in the people picker. Microsoft says to use the cleanup below only when its support team advises it. To clear the entry, open `/_layouts/15/people.aspx?MembershipGroupId=0` on each site, select the person and choose **Actions → Delete Users from Site Collection**, or run `Remove-SPOUser` for that site.[^10]

The same cleanup applies when an account is recreated under the same user name. The new account has a different ID, so the person arrives at the site with one that does not match the old copy.[^10]
