---
title: Change a user's access
summary: How to modify roles and asset permissions for existing Pinterest Business Hub users.
status: imported
order: 3
---

## Update User Access

Use this runbook to modify permissions for existing users in Pinterest Business Hub. This includes changing ad account roles, adding or removing asset access, or adjusting permissions without removing the user entirely.

## When to Update Access

- User's role or responsibilities change (promotion, department transfer, project completion)
- User needs access to additional ad accounts or assets
- User no longer needs access to certain assets but should retain others
- User's role needs to be downgraded (Admin to Limited Advertiser, Limited Advertiser to Analyst)
- User's access was incorrectly configured during initial invite
- Temporary access period has expired and needs renewal or adjustment

## Prerequisites

- **Business Admin** rights on the Pinterest Business Hub account.
- Understanding of the user's current permissions and what needs to change.
- Approval from manager or business owner for the access change.
- Documentation of the reason for the change.

## Update Workflow

### Step 1: Navigate to User Settings

1. Go to **Pinterest Business Hub** (business.pinterest.com) and sign in.
2. Click the **Settings** icon (gear) in the left sidebar.
3. Select **People** under the Business settings section.
4. Find the user you want to update in the People list.

### Step 2: Edit User Permissions

1. Click on the user's name or the **Edit** icon next to their entry.
2. The user's current permissions will be displayed, showing all assigned assets and roles.

### Step 3: Modify Ad Account Roles

To change the user's role on an ad account:

1. In the **Ad accounts** section, locate the ad account you want to modify.
2. Click the role dropdown next to the ad account.
3. Select the new role:
   - **Owner**: Full control including billing, user management, and account deletion.
   - **Admin**: Can manage campaigns, billing, and users. Cannot delete the account.
   - **Limited Advertiser**: Can create and edit campaigns. Cannot access billing or user management.
   - **Analyst**: View-only access to reporting and campaign data.
4. Click **Save** or **Update** to apply the change.

**Common role changes**:
- **Promotion**: Limited Advertiser → Admin (when user takes on team management)
- **Restriction**: Admin → Limited Advertiser (when removing billing access)
- **Reporting only**: Limited Advertiser → Analyst (when user moves to analysis role)

### Step 4: Add or Remove Ad Accounts

To grant access to additional ad accounts:

1. In the **Ad accounts** section, click **Add ad account**.
2. Select the ad account(s) to add.
3. Choose the appropriate role for each new ad account.
4. Click **Save** or **Update**.

To remove access to an ad account:

1. In the **Ad accounts** section, find the ad account to remove.
2. Click the **X** or **Remove** button next to the ad account.
3. Confirm the removal.
4. Click **Save** or **Update**.

### Step 5: Modify Asset Permissions

#### Update Pinterest Tag Access

1. In the **Tags** section, locate the tag to modify.
2. Change the role (Admin or Analyst) or remove the tag entirely.
3. To add new tag access, click **Add tag** and select the tag(s).

#### Update Catalog Access

1. In the **Catalogs** section, locate the catalog to modify.
2. Change the role (Admin, Editor, or Analyst) or remove the catalog.
3. To add new catalog access, click **Add catalog** and select the catalog(s).

#### Update Conversion Event Access

1. In the **Conversion events** section, modify which events the user can access.
2. Add or remove conversion events based on the user's needs.

#### Update Audience Access

1. In the **Audiences** section, modify which audiences the user can access.
2. Add or remove audiences based on the user's campaign responsibilities.

### Step 6: Review and Save Changes

1. Review all changes to ensure they match the intended access update.
2. Add a note (if available) documenting the reason for the change.
3. Click **Save** or **Update** to apply all changes.
4. Verify the user's updated permissions appear correctly in the People list.

## Post-Update Follow-Up

### User Notification

1. Pinterest may send an automated email to the user notifying them of permission changes.
2. Inform the user directly about the changes, especially if access was removed or restricted.
3. Explain the reason for the change and any impact on their work.

### Access Verification

1. Ask the user to log in and confirm they can (or cannot) access the modified assets.
2. Verify the user sees the correct ad accounts and assets in their Pinterest Ads Manager.
3. Test any new permissions to ensure they work as expected.

### Documentation Update

1. **Update your access log** with:
   - Date of permission change.
   - What changed (role upgrade/downgrade, assets added/removed).
   - Reason for the change.
   - Who approved the change.
2. **Capture a screenshot** from Business Hub → People showing the updated permissions.
3. **Adjust review dates** if the change was temporary or requires future re-evaluation.

## Common Scenarios

### Scenario 1: Promoting Media Buyer to Team Lead

**Change**:
- Role: Limited Advertiser → Admin on existing ad accounts
- Assets: Add access to additional ad accounts for team oversight
- Reason: User now manages a team and needs user management capabilities

**Steps**:
1. Edit user in Business Hub → People.
2. Change role from Limited Advertiser to Admin on relevant ad accounts.
3. Add new ad accounts with Admin role.
4. Ensure user has 2FA enabled before granting Admin access.
5. Save changes and document promotion approval.

### Scenario 2: Contractor Project Completion

**Change**:
- Assets: Remove access to specific ad accounts or catalogs
- Keep: Access to other ad accounts still under contract
- Reason: Project completed, but contractor continues on other projects

**Steps**:
1. Edit user in Business Hub → People.
2. Remove completed project's ad accounts and catalogs.
3. Verify remaining ad accounts are still assigned.
4. Save changes and update internal project completion notes.

### Scenario 3: Agency Offboarding from Specific Accounts

**Change**:
- Assets: Remove access to ad accounts no longer managed by agency
- Keep: Access to active client accounts
- Reason: Contract ended for some clients but not others

**Steps**:
1. Edit user in Business Hub → People.
2. Remove ad accounts for clients no longer under contract.
3. Keep remaining active client accounts assigned.
4. Document contract end dates and reasons for removal.
5. Save changes and notify agency of the update.

### Scenario 4: Developer No Longer Needs Tag Access

**Change**:
- Assets: Remove Pinterest Tag access after implementation completion
- Keep: Analyst access to ad account for reporting (if needed)
- Reason: Tracking implementation complete, no ongoing tag management needed

**Steps**:
1. Edit user in Business Hub → People.
2. Remove Pinterest Tag access.
3. Verify ad account access remains (if needed for analytics).
4. Save changes and notify developer.

### Scenario 5: Restricting Billing Access

**Change**:
- Role: Admin → Limited Advertiser
- Reason: Separation of duties or user no longer needs billing access

**Steps**:
1. Edit user in Business Hub → People.
2. Change role from Admin to Limited Advertiser on relevant ad accounts.
3. Verify user can still create and edit campaigns.
4. Confirm user no longer sees billing information.
5. Document reason for restriction and approver.

## Troubleshooting

### Changes Don't Appear for the User

- Wait up to 24 hours for permissions to propagate across Pinterest's systems.
- Ask the user to log out and log back in to refresh their session.
- Verify the changes were saved correctly in Business Hub → People.
- Check if the user is signed in to the correct Pinterest account.

### User Still Sees Removed Assets

- Confirm you clicked **Save** or **Update** after making changes.
- Check for browser caching issues; ask user to clear cache or try incognito mode.
- Verify the correct user was edited (check email address).
- Allow 24 hours for changes to fully propagate.

### User Lost More Access Than Intended

- Review the user's permissions in Business Hub → People immediately.
- Re-add any assets that were accidentally removed.
- Notify the user of the error and the correction timeline.
- Document the incident to prevent future mistakes.

### Role Change Doesn't Reflect Intended Permissions

- Verify you selected the correct role (Owner, Admin, Limited Advertiser, Analyst).
- Review Pinterest's role permission matrix to ensure the role matches your intent.
- If the standard roles don't fit, consider custom asset-level permissions instead.

## Guardrails & Best Practices

- **Document all changes**: Keep a detailed log of permission updates with dates, reasons, and approvers.
- **Communicate proactively**: Inform users before making changes, especially restrictions or removals.
- **Verify before removing**: Double-check that the user truly no longer needs access before removing assets.
- **Use the right role**: Don't use Admin when Limited Advertiser is sufficient; follow least-privilege principles.
- **Review regularly**: Set calendar reminders to review user access quarterly or after major organizational changes.
- **Separate duties**: Keep billing, user management, and campaign execution roles separate when possible.
- **Test after changes**: Ask users to verify their new permissions work as expected.

## Checklist

- [ ] Business Admin access confirmed.
- [ ] Current user permissions reviewed and documented.
- [ ] Reason for access change documented and approved.
- [ ] User permissions updated in Business Hub → People.
- [ ] Ad account roles changed (if applicable).
- [ ] Assets added or removed (tags, catalogs, conversion events, audiences).
- [ ] Changes saved and verified in People list.
- [ ] User notified of permission changes.
- [ ] User confirmed new permissions work as expected.
- [ ] Access log updated with change details.
- [ ] Screenshot captured from Business Hub → People.
- [ ] Review date adjusted (if applicable).
