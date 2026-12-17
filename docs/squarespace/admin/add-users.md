---
title: Add and remove users
summary: Step-by-step guide to adding, modifying, and removing contributor access on Squarespace websites.
status: imported
order: 2
---

This guide provides detailed, step-by-step instructions for managing contributor access to your Squarespace website.

## **Before You Begin**

### **Requirements**

To manage contributors, you must be:
- The site **Owner**, OR
- An **Administrator**

### **Information You'll Need**

- Email address of the contributor
- Desired permission level (see [Roles and Permissions](doc:squarespace/admin/roles))
- Reason for access (for documentation)

### **Plan Requirements**

- **Personal Plan:** Maximum 2 contributors
- **Business Plan and above:** Unlimited contributors

## **Adding Contributors**

### **Step 1: Access Permissions Settings**

1. Log in to your Squarespace website
2. Click **Settings** in the left sidebar
3. Click **Permissions**

**Alternative path:**
- Settings > Site Management > Permissions

### **Step 2: Invite a Contributor**

1. On the Permissions page, click **Invite Contributor**
2. Enter the contributor's **email address**
   - Must be a valid email
   - They'll receive an invitation at this address
   - Can be any email (doesn't need existing Squarespace account)

3. Click **Continue** or **Next**

### **Step 3: Choose Permission Level**

Select the appropriate permission level:

**Common Options:**
- **Administrator** - Full site access (except billing/ownership)
- **Website Editor** - Edit pages and content
- **Store Manager** - Manage products and orders
- **Blog Editor** - Create and edit blog posts
- **Reporting** - View analytics only

**Tips:**
- Choose the minimum access needed
- See [Roles and Permissions](doc:squarespace/admin/roles) for detailed breakdown
- You can change this later if needed

### **Step 4: Add Optional Message (Recommended)**

Include a message with the invitation:
- Explain why you're granting access
- Set expectations (timeline, scope)
- Provide contact info for questions
- Include any onboarding information

**Example Message:**
```
Hi [Name],

I'm granting you [Permission Level] access to our Squarespace site to [purpose/project].

Your access will be active for [timeframe].

Please reach out if you have any questions.

Thanks,
[Your Name]
```

### **Step 5: Send Invitation**

1. Click **Send Invitation** (or **Invite**)
2. Contributor will receive email invitation
3. You'll see them in the Contributors list as "Pending"

## **What Happens Next**

### **Contributor's Experience**

1. **Receives Email:**
   - Subject: "You're invited to contribute to [Site Name]"
   - From: Squarespace (noreply@squarespace.com)

2. **Accepts Invitation:**
   - Clicks link in email
   - Creates Squarespace account (if they don't have one)
   - Or logs in to existing account
   - Confirms acceptance

3. **Gains Access:**
   - Can now log in to your site
   - Access level based on permission granted
   - Appears as "Active" in your Contributors list

### **If They Don't Receive Email**

Common issues:
- Check spam/junk folder
- Verify correct email address
- Email filters blocking Squarespace
- Corporate email blocking

**Solutions:**
- Resend invitation (see below)
- Try different email address
- Add noreply@squarespace.com to contacts/whitelist

## **Resending Invitations**

If contributor didn't receive or lost the invitation:

1. Go to **Settings > Permissions**
2. Find contributor in list (shows as "Pending")
3. Click **Resend Invitation** or **···** (three dots) > **Resend**
4. New invitation email sent

**Note:** Original invitation link expires after a certain time. Resending creates a new link.

## **Changing Contributor Permissions**

### **Updating an Existing Contributor**

1. Go to **Settings > Permissions**
2. Find the contributor in the list
3. Click **···** (three dots) next to their name
4. Select **Edit Permissions** (or **Change Permission**)
5. Choose new permission level
6. Click **Save** or **Update**

**Changes take effect immediately.**

### **When to Update Permissions**

**Upgrade:**
- Project scope increases
- Temporary needs (upgrade, then downgrade later)
- Role change at company

**Downgrade:**
- Project phase complete (Administrator → Website Editor)
- Ongoing maintenance vs. initial build
- Security best practice (reduce to minimum needed)

**Example Flow:**
1. Web designer starts: **Administrator** (building site)
2. Site launches: Downgrade to **Website Editor** (ongoing updates)
3. Project ends: **Remove** (no longer needed)

## **Removing Contributors**

### **When to Remove Access**

Remove contributors when:
- Project is complete
- Contract ends
- Employee leaves company
- Relationship ends
- Access no longer needed
- Security concern

**Best Practice:** Remove immediately when no longer needed. Don't wait.

### **Step 1: Access Permissions**

1. Go to **Settings > Permissions**
2. Review current contributors list

### **Step 2: Remove Contributor**

1. Find the contributor you want to remove
2. Click **···** (three dots) next to their name
3. Select **Remove** (or **Remove Contributor**)
4. Confirm removal when prompted
5. Click **Remove** or **Yes, Remove**

**Changes take effect immediately.**

### **What Happens When You Remove**

**Immediately:**
- Contributor loses all access to your site
- Cannot log in anymore
- Cannot view any site data

**Does NOT:**
- Delete their Squarespace account (if they have one)
- Affect their access to other sites
- Delete their email address

**They Will NOT:**
- Receive notification of removal (usually)
- Have any warning
- Be able to access the site

## **Removing vs. Changing Permissions**

### **Temporary Reduction**

If you might need them again soon:
- **Option 1:** Change to **Reporting** (read-only)
- **Option 2:** Remove now, re-add later if needed

### **Complete Removal**

If definitely no longer needed:
- Remove completely
- Cleaner and more secure
- Easy to re-add if needed later

**Recommendation:**
- When in doubt, remove
- Better to re-add than leave unnecessary access
- Security over convenience

## **Managing Multiple Contributors**

### **Viewing All Contributors**

Settings > Permissions shows:
- All active contributors
- Pending invitations
- Permission level for each
- Email address

**Tips:**
- Review this list regularly (monthly or quarterly)
- Remove inactive users
- Verify everyone still needs access

### **Organizing Contributors**

Squarespace doesn't offer:
- Groups or teams
- Folders or categories
- Tags or labels

**Workaround:**
Keep external documentation:
```
Contributors Log:
- John Designer (john@agency.com) - Administrator - Added 2024-01-15 - Website redesign
- Sarah Writer (sarah@content.co) - Blog Editor - Added 2024-02-01 - Ongoing blog content
- Mike Analyst (mike@data.com) - Reporting - Added 2024-03-01 - Monthly reporting
```

## **Common Scenarios**

### **Scenario 1: Adding a Web Designer**

**Initial Setup:**
```
Email: designer@agency.com
Permission: Administrator
Message: "Building new site, will reduce access after launch"
```

**After Launch:**
1. Change to **Website Editor** (if ongoing support)
2. Or **Remove** (if one-time project)

### **Scenario 2: Adding Content Team**

**Multiple Writers:**
```
Writer 1: Blog Editor
Writer 2: Blog Editor
Editor Lead: Website Editor (broader access)
Marketing Manager: Administrator (full access)
```

**Over Time:**
- Remove writers when they leave
- Adjust permissions as roles change

### **Scenario 3: Temporary Project**

**Consultant Needs Access:**
1. Add as **Administrator** (if needed)
2. Set calendar reminder for project end date
3. Remove on completion
4. Document in contributor log

**Example:**
```
Analytics Consultant
- Added: 2024-01-15 as Administrator
- Purpose: Implement GA4 tracking
- Expected completion: 2024-02-15
- Removed: 2024-02-16 (project complete)
```

### **Scenario 4: Client Wants to See Analytics**

**Two Options:**

**Option 1: Squarespace Access**
- Add as **Reporting** (view analytics only)
- Safe, read-only access

**Option 2: Google Analytics**
- Don't give Squarespace access
- Share GA4 property access instead
- More detailed analytics
- No Squarespace site access

**Recommendation:** Option 2 is usually better for ongoing analytics access.

## **Troubleshooting**

### **Issue: Can't Add Contributor**

**Possible Causes:**
1. **Plan Limitation:**
   - Personal plan: Max 2 contributors
   - Solution: Upgrade to Business plan or remove inactive contributor

2. **Not Owner or Administrator:**
   - Only Owner/Admin can add contributors
   - Solution: Ask site owner to grant access

3. **Email Already Has Access:**
   - Person is already a contributor
   - Solution: Check contributors list, or use different email

### **Issue: Contributor Can't Accept Invitation**

**Common Problems:**

1. **Email Not Received:**
   - Check spam/junk folder
   - Verify correct email address
   - Resend invitation

2. **Link Expired:**
   - Invitations expire after some time
   - Resend invitation (creates new link)

3. **Account Issues:**
   - Problems with Squarespace account creation
   - Try different email
   - Contact Squarespace support

### **Issue: Removed Contributor Can Still Access**

**Should not happen, but if it does:**

1. **Verify Removal:**
   - Check Settings > Permissions
   - Ensure they're not in the list

2. **Clear Cache:**
   - Sometimes takes a moment
   - Wait a few minutes
   - Have them try logging out and back in

3. **Multiple Accounts:**
   - Might have access via different email
   - Check for multiple listings with similar names

4. **Contact Squarespace:**
   - If still issues after verification
   - Support can verify removal

### **Issue: Can't Remove Contributor**

**Reasons:**

1. **You're Not Owner/Admin:**
   - Only Owner/Admin can remove
   - Solution: Ask site owner

2. **Trying to Remove Owner:**
   - Cannot remove site owner
   - Must transfer ownership first

## **Best Practices**

### **1. Document Everything**

Keep a log of:
- Who has access
- What permission level
- Why they have access
- When added
- When removed

**Sample Log:**
```
Contributor Access Log - [Site Name]

Active:
- Jane Designer (jane@agency.com)
  - Permission: Website Editor
  - Added: 2024-01-15
  - Purpose: Ongoing content updates
  - Review: 2024-07-15

Removed:
- John Developer (john@dev.com)
  - Permission: Administrator
  - Added: 2024-01-01
  - Removed: 2024-03-15
  - Reason: Site build complete
```

### **2. Regular Audits**

Schedule regular reviews:
- **Monthly:** Quick review of active contributors
- **Quarterly:** Detailed audit and documentation update
- **After Projects:** Remove temporary access immediately

### **3. Communication**

**When Adding:**
- Explain what they can do
- Set expectations for timeline
- Provide training or resources if needed

**When Removing:**
- Professional communication (if ongoing relationship)
- Thank them for their work
- Provide alternative contact if needed

**When Changing:**
- Notify of permission changes
- Explain why (if appropriate)
- Update any documentation

### **4. Security First**

- Remove access immediately when no longer needed
- Don't leave "just in case" access active
- Use minimum permission level required
- Regular audits to catch forgotten access

## **Invitation Email Template**

When inviting contributors, include helpful information:

```
Subject: Access to [Site Name] Squarespace Site

Hi [Name],

I've invited you as a [Permission Level] contributor to our Squarespace website: [Site Name]

What you can do:
[Brief explanation of their permission level]

Timeline:
[Expected duration of access]

Getting Started:
1. Check your email for the invitation from Squarespace
2. Click the link to accept
3. Create a Squarespace account (or log in if you have one)
4. You'll then have access to the site

Questions?
Feel free to reach out: [your contact info]

Resources:
- Squarespace Help: https://support.squarespace.com/
- Our site documentation: [if you have any]

Thanks,
[Your Name]
```

## **Related Topics**

- [Roles and Permissions](doc:squarespace/admin/roles) - Detailed breakdown of each permission level
- [User Management Overview](doc:squarespace/admin/access-overview) - General concepts and best practices

## **Additional Resources**

- [Squarespace Help: Adding Contributors](https://support.squarespace.com/hc/en-us/articles/205815928)
- [Squarespace Help: Permissions](https://support.squarespace.com/hc/en-us/articles/206540897)
- [Transferring Ownership](https://support.squarespace.com/hc/en-us/articles/206540537)
