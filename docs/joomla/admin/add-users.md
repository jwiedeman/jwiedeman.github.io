---
title: Add and remove users
summary: How to add and remove team members in Joomla.
status: imported
order: 2
---

Complete guide to managing user accounts in Joomla, from creation to deletion.

## Adding Users

### Method 1: Admin Panel (Manual)

**Step-by-Step:**

1. **Navigate to Users**
   ```plaintext
   Users → Manage → New
   ```

2. **Fill Account Details**
   ```plaintext
   Name: John Doe
   Login Name: johndoe
   Password: [Generate strong password]
   Confirm Password: [Same password]
   Email: john@example.com
   ```

3. **Assign User Groups**
   ```plaintext
   Assigned User Groups:
   ☑ Registered
   ☐ Author
   ☐ Editor
   etc.
   ```

4. **Configure Settings**
   ```plaintext
   Block this User: No
   Receive System Emails: Yes (for admin notifications)
   Require Password Reset: Yes (for first login)
   ```

5. **Save**
   ```plaintext
   Click "Save & Close"
   User receives registration email
   ```

### Method 2: Frontend Registration

**Enable Self-Registration:**

```plaintext
Users → Options → Component

Allow User Registration: Yes
New User Registration Group: Registered
New User Account Activation:
- None (immediate access)
- Self (email confirmation)
- Administrator (admin approval)

Save & Close
```

**Users can register at:**
```
https://yoursite.com/component/users/?view=registration
```

### Method 3: Programmatic

```php
<?php
$data = array(
    'name' => 'John Doe',
    'username' => 'johndoe',
    'password' => 'SecurePass123!',
    'password2' => 'SecurePass123!',
    'email' => 'john@example.com',
    'groups' => array(2), // Registered
    'block' => 0
);

$user = new JUser;
$user->bind($data);
$user->save();
?>
```

## Editing Users

### Change User Details

```plaintext
Users → Manage → Click username

Edit:
- Name
- Email
- Password (click "Change Password")
- User Groups
- Block status

Save & Close
```

### Change User Group

```plaintext
Users → Manage → Click username
Assigned User Groups: Check/uncheck groups
Save & Close
```

### Reset Password

**Admin Reset:**
```plaintext
Users → Manage → Click username
Change Password → Yes
New Password: [Enter password]
Confirm New Password: [Confirm]
Require Password Reset: Yes (optional)
Save & Close
```

**User Self-Reset:**
```
https://yoursite.com/component/users/?view=reset
```

## Blocking Users

### Block User (Recommended)

**Why Block Instead of Delete:**
- Preserves content authorship
- Can be unblocked later
- Prevents login without deletion

**How to Block:**
```plaintext
Users → Manage → Click username
Block this User: Yes
Save & Close
```

**Or bulk block:**
```plaintext
Users → Manage
☑ Select user(s)
Actions dropdown → Block
```

### Unblock User

```plaintext
Users → Manage → Click username
Block this User: No
Save & Close
```

## Removing Users

### Delete Single User

```plaintext
Users → Manage
☑ Select user checkbox
Click "Delete" in toolbar
Confirm: Yes
```

**Important:**
- User account deleted permanently
- Content remains but shows "Author not found"
- Cannot be undone

### Delete Multiple Users

```plaintext
Users → Manage
☑ Select multiple users
Click "Delete" in toolbar
Confirm: Yes
```

### Programmatic Deletion

```php
<?php
$userId = 123;
$user = JUser::getInstance($userId);
$user->delete();
?>
```

## User Notes

### Add Note to User

```plaintext
Users → User Notes → New
User: Select user
Subject: Note title
Body: Note content
Save & Close
```

**Use cases:**
- Document permissions reasoning
- Track password resets
- Customer service notes

### View User Notes

```plaintext
Users → Manage → Click username
User Notes tab → View all notes
```

## Bulk Operations

### Export Users

**Using Extension:**
- **Akeeba Admin Tools** - User export
- **CSV Import/Export** - User data management

### Import Users

**Using Extension:**
- **User Import** - CSV import
- **Community Builder** - Advanced import

## Security Best Practices

### Password Requirements

**Enforce Strong Passwords:**
- Minimum 12 characters
- Mix of upper/lowercase, numbers, symbols
- Not dictionary words

**Use Extension:**
- **Akeeba Admin Tools** - Password policies
- **Two Factor Authentication** - Extra security

### Two-Factor Authentication

```plaintext
Extensions → Plugins → System - Two Factor Authentication
Status: Enabled

User Profile → Two Factor Authentication
Method: Google Authenticator
Scan QR code → Save
```

### Regular Audits

**Monthly Tasks:**
- Review Super User list
- Check for inactive accounts
- Remove test accounts
- Verify user group assignments

## Troubleshooting

### Can't Delete User

**Reasons:**
- User has content (articles, etc.)
- User is last Super User
- User is referenced in extensions

**Solutions:**
- Reassign content to another user
- Ensure multiple Super Users exist
- Block instead of delete

### Registration Not Working

**Check:**
```plaintext
Users → Options
Allow User Registration: Yes

System → Global Configuration → Server
Mail Settings: Configured correctly
```

**Test:**
- Send test email
- Check spam folder
- Verify SMTP settings

## Next Steps

- [User Management Overview](doc:joomla/admin/access-overview)
- [User Groups & Permissions](doc:joomla/admin/roles)
- [Joomla Security](https://docs.joomla.org/Security_Checklist)

## Related Resources

- [Joomla User Management](https://docs.joomla.org/Portal:User_Management)
- [Managing Users](https://docs.joomla.org/J3.x:Managing_Users)
