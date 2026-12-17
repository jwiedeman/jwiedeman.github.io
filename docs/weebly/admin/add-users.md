---
title: Add and remove users
summary: How to add and remove team members in Weebly.
status: imported
order: 2
---

Complete guide to managing Weebly user accounts, from adding team members and site editors to safely removing access when projects conclude.

## Prerequisites

**To manage users, you must have**:
- Weebly account owner access, OR
- Admin role with user management permissions
- Appropriate Weebly plan (Pro or higher for multiple editors)

**Plan Limits**:
- **Free/Starter**: 1 user (owner only)
- **Pro**: Up to 2 contributors
- **Business**: Up to 10 contributors
- **Performance**: Up to 25 contributors

## Adding Users to Weebly

### Method 1: Add Site Contributors

**Best for**: Adding editors to specific sites

#### Step 1: Access Site Settings

```plaintext
Site Dashboard → Settings → General → Contributors
```

**Screenshot reference**: `/screenshots/weebly-contributors-settings.png`

#### Step 2: Invite Contributor

1. **Click "Add Contributor"** button
2. **Enter contributor information**:

**Required Fields**:
- **Email address**: Must be valid email (receives invitation)
- **Name**: Contributor's full name
- **Role**: Select permission level

**Role Options**:
- **Admin**: Full site editing and settings
- **Editor**: Content editing, limited settings
- **Author**: Blog post creation only

#### Step 3: Set Permissions

**Admin permissions**:
```plaintext
✓ Edit all site content
✓ Publish changes
✓ Access site settings
✓ Manage contributors
✓ View analytics
✓ Install apps
✓ Modify SEO settings
```

**Editor permissions**:
```plaintext
✓ Edit site content
✓ Publish changes
✓ Upload media
✓ Edit blog posts
✗ Change site settings
✗ Manage contributors
✗ Install apps
```

**Author permissions**:
```plaintext
✓ Create blog posts
✓ Edit own blog posts
✓ Upload images to posts
✗ Edit site pages
✗ Publish others' posts
✗ Access settings
```

See [Roles & Permissions](doc:weebly/admin/roles) for detailed role descriptions.

#### Step 4: Send Invitation

1. **Click "Send Invitation"**
2. **Email sent** to contributor containing:
   - Link to accept invitation
   - Site name and URL
   - Your contact information
3. **Status shows** "Pending" until accepted

**Invitation expiration**: 7 days

#### Step 5: Contributor Accepts Invitation

**Contributor receives email and**:
1. **Clicks invitation link**
2. **Creates Weebly account** (if new user) or logs in
3. **Accepts invitation**
4. **Gains access** to site editor with assigned role

### Method 2: Add Team Members (Account Level)

**For Weebly accounts with multiple sites**:

#### Access Team Settings

```plaintext
Account → Team → Add Team Member
```

**Team member vs. Site contributor**:
- **Team member**: Account-level access, multiple sites
- **Site contributor**: Single site access only

**Add team member**:
1. Enter email address
2. Assign sites they can access
3. Set role per site
4. Send invitation

**Best for**:
- Agency teams managing multiple client sites
- Organizations with many Weebly sites
- Staff needing cross-site access

### Method 3: Temporary Editor Access

**For one-time edits or short-term projects**:

#### Guest Editor Link (if available)

```plaintext
Site Settings → Sharing → Generate Guest Link
```

**Configuration**:
- **Expiration**: Set time limit (hours/days)
- **Permissions**: View or edit
- **Password protection**: Optional

**Use cases**:
- Client review
- Temporary contractor
- One-time collaboration
- Time-sensitive edits

**Security**: Link expires automatically, no account created

## Managing Existing Contributors

### View Current Contributors

**Access contributor list**:
```plaintext
Site Dashboard → Settings → General → Contributors
```

**Information displayed**:
- Name and email
- Role assignment
- Status (Active/Pending)
- Date added
- Last accessed

### Edit Contributor Permissions

1. **Navigate to**: Settings → Contributors
2. **Click contributor name**
3. **Change role**:
   - Upgrade: Author → Editor → Admin
   - Downgrade: Admin → Editor → Author
4. **Click "Save"**

**When to change permissions**:
- Role expansion
- Project phase changes
- Trust level increases
- Temporary elevation

### Resend Invitation

**For pending invitations**:
```plaintext
Settings → Contributors → Find pending user → Resend
```

**Reasons to resend**:
- Invitation expired (7 days)
- Email not received
- Spam folder issues
- User requested new link

### Temporarily Disable Access

**Pause access without deletion**:
1. Edit contributor
2. **Role**: Change to "No Access"
3. Save

**Effects**:
- Cannot access site editor
- Retains contributor record
- Can be reactivated
- No notification sent

**Use for**:
- Temporary leave
- Project pause
- Investigation
- Seasonal access

## Removing Contributors from Weebly

### Pre-Removal Checklist

Before removing a contributor:

- [ ] **Review their contributions**: Check recent edits
- [ ] **Save important work**: Export if needed
- [ ] **Notify stakeholders**: Inform relevant parties
- [ ] **Transfer ownership**: Reassign blog posts if applicable
- [ ] **Document removal**: Note reason and date
- [ ] **Check active edits**: Ensure no unsaved work

### Method 1: Remove Site Contributor

#### Step 1: Navigate to Contributors

```plaintext
Site Dashboard → Settings → General → Contributors
```

#### Step 2: Select Contributor

1. **Find contributor** in list
2. **Hover over name** to reveal actions

#### Step 3: Remove Contributor

1. **Click "Remove"** or trash icon
2. **Confirmation dialog**:
   ```plaintext
   Remove [Name] from this site?
   They will no longer be able to access or edit this site.
   Their contributions will remain.
   ```
3. **Click "Remove"** to confirm

**What happens**:
- Access revoked immediately
- Cannot access site editor
- Published work remains
- Blog posts retained
- No notification sent (manual notification recommended)

### Method 2: Remove Team Member (Account Level)

**For account-level team members**:

```plaintext
Account → Team → Select member → Remove from Team
```

**Effects**:
- Removed from all sites in account
- Account access revoked
- Site contributions preserved

### Method 3: Bulk Contributor Management

**Weebly doesn't support bulk removal**:
- Remove contributors one at a time
- Document each removal
- Maintain removal log

**Workflow for multiple removals**:
1. Create removal checklist
2. Remove one contributor
3. Document removal
4. Proceed to next
5. Review completed removals

## Special Scenarios

### Removing Site Owner

**Site owner cannot be removed, only transferred**

**Transfer site ownership**:
```plaintext
Site Settings → General → Transfer Site
```

**Process**:
1. Enter new owner's email
2. Send transfer request
3. New owner accepts
4. Ownership transfers
5. Original owner becomes contributor or removed

**Use cases**:
- Selling website
- Handing off to client
- Internal reassignment
- Company restructuring

### Emergency Access Revocation

**Security incident response**:
1. **Remove contributor immediately**: Settings → Contributors → Remove
2. **Change site password**: If using site password feature
3. **Review recent changes**: Check site history
4. **Restore backup**: If needed
5. **Enable two-step verification**: For remaining users
6. **Document incident**: Security log

**Post-incident**:
- Audit all contributors
- Review permissions
- Update security policies
- Train team on security

### Client Handoff

**End of project cleanup**:

**Before handoff**:
1. **Add client as Admin**: Send invitation
2. **Verify client can access**: Confirm login
3. **Transfer ownership**: Initiate transfer
4. **Remove agency team**: Clean up contributors
5. **Export final backup**: Keep records
6. **Document handoff**: Date and details

**After handoff**:
- Confirm agency access removed
- Archive project documentation
- Send final invoice
- Provide support documentation

### Freelancer/Contractor Management

**Project start**:
1. Add as Editor or specific role
2. Grant access to relevant sites
3. Set expected end date (calendar)
4. Document project scope

**Project end**:
1. Review completed work
2. Get final approval
3. Remove access
4. Archive communications
5. Update records

**Recurring contractors**:
- Remove access between projects
- Re-add for new projects
- Consistent permissions
- Track project history

## Weebly Blog Management

### Blog Author Management

**Add blog authors**:
```plaintext
Site Editor → Blog → Settings → Authors
```

**Author capabilities**:
- Create draft posts
- Edit own posts
- Upload images
- Cannot publish (requires approval)
- Cannot edit others' posts

**Workflow**:
1. Author creates draft
2. Editor/Admin reviews
3. Editor/Admin publishes
4. Post goes live

### Transfer Blog Posts

**When removing blog author**:
1. **Identify their posts**: Filter by author
2. **Reassign posts**:
   - Edit each post
   - Change author to different person
   - Save
3. **Remove author**: After reassignment complete

**Keep author attribution**: Posts retain original author name in metadata

## Monitoring and Auditing

### View Contributor Activity

**Activity tracking** (limited in Weebly):
- Recent site changes
- Publishing history
- Login activity (account level)

**Access**:
```plaintext
Site Dashboard → Activity (if available)
Account → Activity Log
```

**Information tracked**:
- User login times
- Pages edited
- Content published
- Settings changed

### Regular Access Reviews

**Monthly review checklist**:
- [ ] List all contributors per site
- [ ] Verify employment/contract status
- [ ] Check last access date
- [ ] Identify inactive contributors (30+ days)
- [ ] Remove unnecessary access
- [ ] Document review

**Quarterly audit**:
- [ ] Review all site permissions
- [ ] Update contributor documentation
- [ ] Check for orphaned accounts
- [ ] Verify role appropriateness

## Best Practices

### Adding Contributors

**Security-first**:
- ✓ Use least privilege (Author vs Editor vs Admin)
- ✓ Add to specific sites only (not all sites)
- ✓ Set clear expectations about role
- ✓ Document reason for access
- ✓ Enable two-step verification
- ✓ Review access after 30 days

**Avoid**:
- ✗ Giving Admin by default
- ✗ Adding to all sites unnecessarily
- ✗ Sharing owner account
- ✗ No access review process

### Removing Contributors

**Clean offboarding**:
- ✓ Remove access same day as departure
- ✓ Review recent contributions
- ✓ Save important work
- ✓ Notify manually (Weebly doesn't auto-notify)
- ✓ Document removal reason
- ✓ Update team directory

**Avoid**:
- ✗ Delaying removal
- ✗ Leaving inactive accounts
- ✗ Forgetting to document
- ✗ Not checking for active sessions

### Communication

**Notify contributors**:
- **When adding**: Welcome email with access details
- **Role changes**: Explain new permissions
- **When removing**: Professional farewell, thank them
- **Emergency removal**: Brief explanation if appropriate

## Troubleshooting

### Can't Add Contributor - Plan Limit

**Error**: "You've reached your contributor limit"

**Solutions**:
1. **Remove inactive contributors**: Free up slots
2. **Upgrade plan**: Pro → Business → Performance
3. **Prioritize access**: Most important users first
4. **Use temporary access**: Guest links for short-term needs

### Invitation Not Received

**Checklist**:
- [ ] Check spam/junk folder
- [ ] Verify email address correct
- [ ] Invitation not expired (7 days)
- [ ] Weebly emails not blocked

**Fix**:
- Resend invitation
- Try different email address
- Contact Weebly support

### Contributor Can't Access Site

**Debug steps**:
1. **Verify invitation accepted**: Check status
2. **Confirm role assigned**: Check permissions
3. **Check account status**: Active vs suspended
4. **Test different browser**: Rule out browser issue
5. **Clear cookies**: Have them try again

**Common fixes**:
- Resend invitation
- Re-add contributor
- Verify correct email used
- Check Weebly system status

### Can't Remove Contributor

**Possible causes**:
- **You lack permissions**: Must be owner or admin
- **Site owner**: Can't remove owner (transfer instead)
- **System error**: Temporary Weebly issue

**Solutions**:
- Request owner assistance
- Try again later
- Contact Weebly support

### Removed Contributor Still Has Access

**Verify**:
1. **Check contributor list**: Confirm removed
2. **Clear their browser cache**: Have them logout
3. **Check other sites**: May have access via different invitation
4. **Verify correct user removed**: Same email address?

**If still accessing**:
- Remove again
- Check for duplicate accounts
- Contact Weebly support
- Enable two-step verification

## Platform-Specific Notes

### Weebly vs Weebly for Square

**Weebly for Square** (newer):
- Integrated with Square ecosystem
- Different contributor management
- Square account integration
- Shared Square permissions

**Migration note**: Check user management when migrating between platforms

### Mobile App Access

**Weebly mobile apps**:
- Contributors can use Weebly app
- Same permissions as web
- Mobile-specific features
- Push notifications

**Removal**: Web removal also removes mobile access

## Next Steps

- [Weebly Roles & Permissions](doc:weebly/admin/roles) - Detailed permission guide
- [Weebly User Management Overview](doc:weebly/admin/access-overview) - General concepts
- [Weebly Help Center](https://www.weebly.com/app/help)

## Related Resources

- [Weebly Help Center](https://www.weebly.com/app/help) - Search for "contributors", "account management", and "security" topics (direct topic links are no longer available)
