---
title: Remove a user
summary: Remove user access in Woopra — revoke permissions, deactivate accounts, and maintain security audit trails.
status: imported
order: 4
---

## Removing User Access

Remove team members from your Woopra account when they no longer need access or when their role in your organization changes. This guide covers best practices for safely removing user access.

## When to Remove User Access

Consider removing access when:
- **Employee departure**: Team member leaves the organization
- **Role change**: User no longer needs analytics access
- **Security concerns**: Suspected account compromise
- **Contractor completion**: External consultant finishes project
- **Access audit**: Periodic review reveals inactive users
- **Plan downgrade**: Reducing number of seats

## Prerequisites

Before removing user access:

1. **Verify permissions**: Ensure you have admin or owner rights
2. **Check dependencies**: Review if user owns reports, dashboards, or integrations
3. **Transfer ownership**: Reassign any critical assets to another user
4. **Document reason**: Record why access is being removed
5. **Backup data**: Export any user-specific configurations if needed

## Step-by-Step Removal Process

### 1. Access Team Settings

1. Log into your Woopra account
2. Click on your project name (top left)
3. Navigate to **Settings** (gear icon)
4. Select **Team** from the left sidebar

### 2. Locate the User

In the Team Members list:
- Review all current team members
- Use search box to find specific user
- Verify user email and role
- Check last login date

### 3. Remove the User

1. Find the user you want to remove
2. Click the **three-dot menu** (⋮) or **Actions** button next to their name
3. Select **Remove** or **Delete** from the dropdown
4. Confirm the action in the dialog box

### 4. Confirm Removal

A confirmation dialog will appear asking you to confirm the removal:

- **User name**: Verify it's the correct person
- **Email address**: Double-check the email
- **Warning message**: Read any warnings about data or ownership
- Click **Confirm** or **Remove User** to proceed
- Click **Cancel** if you need to reconsider

## What Happens When You Remove a User

### Immediate Effects

- **Access revoked**: User can no longer log into Woopra
- **Sessions terminated**: Active sessions are ended
- **Email notification**: User receives removal notification (optional)
- **Team list updated**: User removed from team members list

### Data and Ownership

**Reports and Dashboards**
- User-created reports remain in the account
- Ownership transfers to account owner or admin
- Shared reports remain accessible to other users

**Saved Segments**
- User-created segments are preserved
- Segments become owned by the account

**Integrations**
- Integrations set up by user continue running
- Ownership transfers to primary account holder

**Triggers and Automations**
- Active triggers continue operating
- Ownership transfers automatically

### User Data Retention

- **User profile**: Removed from team list
- **Activity history**: Preserved for audit purposes
- **Created content**: Remains in account
- **Personal data**: Removed according to privacy settings

## Handling Ownership Transfer

Before removing a user who owns critical resources:

### Transfer Reports

1. Go to **Reports** section
2. Filter by creator or owner
3. Select reports owned by departing user
4. Use bulk actions to transfer ownership
5. Assign to appropriate team member

### Reassign Dashboards

1. Navigate to **Dashboards**
2. Identify dashboards created by user
3. Click on dashboard settings
4. Change owner to another team member
5. Save changes

### Update Integrations

1. Go to **Settings > Integrations**
2. Review integrations configured by user
3. Update credentials if user had personal API keys
4. Test integrations after removal

## Best Practices

### Security Considerations

**Immediate Actions**
- Remove access as soon as termination is confirmed
- Revoke API keys created by the user
- Change shared passwords user had access to
- Review recent activity for anomalies

**Access Review**
```
Checklist for secure removal:
□ User access removed from Woopra
□ API keys revoked or regenerated
□ Shared credentials changed
□ Recent activity reviewed
□ Integrations verified
□ Data exports checked
```

### Communication

**Notify Relevant Parties**
- Inform team members about access changes
- Update documentation if user was primary contact
- Reassign responsibilities as needed

**Email Template**
```
Subject: Woopra Access Update

Team,

[User Name] no longer has access to our Woopra account as of [Date].

Ownership of their reports and dashboards has been transferred to [New Owner].

If you have questions about specific reports or need access to their work,
please contact [Point of Contact].

Thanks,
[Your Name]
```

### Compliance and Documentation

**Maintain Records**
- Document removal date and reason
- Record who performed the removal
- Note any data transfers or ownership changes
- Keep audit trail for compliance

**Audit Log**
```
User Removal Log:
- Date: 2024-12-26
- User Removed: john.doe@example.com
- Removed By: admin@example.com
- Reason: Employee departure
- Assets Transferred: 5 reports, 2 dashboards
- New Owner: jane.smith@example.com
```

## Bulk User Removal

For removing multiple users at once:

### Using Admin Panel

1. Go to **Settings > Team**
2. Select checkboxes next to multiple users
3. Click **Bulk Actions** button
4. Choose **Remove Selected Users**
5. Review list and confirm

### CSV Import/Export Method

1. Export current user list to CSV
2. Remove users from CSV file
3. Import updated CSV
4. Confirm changes

## Temporary vs Permanent Removal

### Temporary Suspension

For temporary access removal:
1. Change user role to **No Access** (if available)
2. Or remove and re-invite when needed
3. User data and settings preserved

### Permanent Removal

For permanent removal:
1. Follow standard removal process
2. Delete any user-specific data if required
3. Document removal for compliance

## Re-Adding Removed Users

If you need to restore access:

### Standard Re-Invite

1. Go to **Settings > Team**
2. Click **Add User** or **Invite User**
3. Enter the user's email address
4. Assign appropriate role
5. Send invitation

### Restoring Previous Settings

Note: Previous role and permissions are not automatically restored
- Manually reassign role
- Re-grant access to specific resources
- Restore saved views if exported

## Common Issues and Solutions

### Cannot Remove User

**Issue**: Remove button is grayed out or missing

**Possible Causes**:
- You don't have admin permissions
- User is the account owner
- User is the last admin

**Solutions**:
- Contact account owner
- Transfer ownership before removing
- Promote another user to admin first

### User Still Has Access

**Issue**: User can still log in after removal

**Possible Causes**:
- Browser cache or active session
- Removal not fully processed
- User has access through different account

**Solutions**:
- Wait a few minutes and try again
- Clear browser cache
- Force logout all sessions
- Verify user was actually removed

### Lost Access to Important Reports

**Issue**: Reports disappeared after removing user

**Possible Causes**:
- Reports were user-specific
- Ownership not properly transferred
- Sharing settings were user-dependent

**Solutions**:
- Check if reports can be recovered
- Contact Woopra support
- Recreate reports from saved configurations

## Verification After Removal

### Confirm Removal Was Successful

**Check Team List**
- Verify user no longer appears in team members
- Search for user email to confirm removal

**Test Access**
- Ask removed user to attempt login
- Should receive "access denied" message
- Verify no active sessions remain

**Review Audit Log**
1. Go to **Settings > Audit Log**
2. Look for user removal event
3. Verify timestamp and details
4. Note who performed the action

### Monitor for Issues

After removal, monitor for:
- Broken integrations
- Missing reports or dashboards
- Access requests from removed user
- Any unusual account activity

## Emergency Access Removal

For urgent security situations:

### Immediate Actions

1. **Remove access immediately** - Don't wait for approvals
2. **Change critical passwords** - Update shared credentials
3. **Revoke API keys** - Disable any API access
4. **Review recent activity** - Check for suspicious actions
5. **Contact security team** - Escalate if necessary

### Post-Removal Security Check

```
Emergency Removal Checklist:
□ User access removed
□ All API keys revoked
□ Recent activity audited
□ Potential data access reviewed
□ Integrations checked for compromise
□ Security team notified
□ Incident documented
```

## Compliance Considerations

### GDPR and Privacy Laws

When removing users:
- Delete personal data if requested
- Maintain audit trail for compliance
- Document data retention policies
- Honor right to be forgotten requests

### SOC 2 and Security Compliance

For compliance purposes:
- Document all access changes
- Maintain removal audit logs
- Follow least privilege principles
- Implement regular access reviews

## Summary

Removing user access in Woopra is straightforward:
1. Navigate to Settings > Team
2. Select the user to remove
3. Click Remove and confirm
4. Transfer ownership of critical resources
5. Verify removal was successful
6. Document the change

Always ensure proper planning before removing access to prevent disruption to team workflows and maintain data integrity.
