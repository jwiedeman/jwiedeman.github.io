---
title: Add and remove users
summary: Step-by-step guide to managing admin panel users in PayloadCMS including creating, editing, and removing user accounts.
status: imported
order: 2
---

Manage user access to your PayloadCMS admin panel by adding, editing, and removing user accounts. This guide covers user management for the built-in Users collection.

## Prerequisites

- PayloadCMS installed and configured
- Admin access to Payload Admin Panel
- Understanding of your Payload config (especially auth settings)

## Adding Users via Admin Panel

### Step 1: Access Users Collection

1. Log in to Payload Admin Panel (usually `/admin`)
2. Navigate to **Users** in the sidebar
3. Click **Create New**

### Step 2: Fill in User Details

**Required Fields:**
- **Email:** User's email address (must be unique)
- **Password:** Secure password
- **Confirm Password:** Password confirmation

**Optional Fields (depends on your config):**
- **Name/First Name/Last Name**
- **Role** (if roles are configured)
- **Avatar/Profile Picture**
- **Custom fields** you've added to Users collection

### Step 3: Set User Role

If you have roles configured:

```typescript
// Example: Your payload.config.ts might have
const Users: CollectionConfig = {
  slug: 'users',
  auth: true,
  fields: [
    {
      name: 'role',
      type: 'select',
      options: [
        { label: 'Admin', value: 'admin' },
        { label: 'Editor', value: 'editor' },
        { label: 'Author', value: 'author' },
      ],
      required: true,
      defaultValue: 'author',
    },
  ],
};
```

Select appropriate role from dropdown.

### Step 4: Save User

Click **Save** to create the user account.

**Result:** User receives email with login credentials (if email is configured).

## Adding Users Programmatically

### Via Payload Local API

**File:** `scripts/create-user.ts`

```typescript
import payload from 'payload';

async function createUser() {
  await payload.init({
    secret: process.env.PAYLOAD_SECRET,
    mongoURL: process.env.MONGODB_URI,
    local: true,
  });

  const newUser = await payload.create({
    collection: 'users',
    data: {
      email: 'newuser@example.com',
      password: 'SecurePassword123!',
      role: 'editor',
      name: 'John Doe',
    },
  });

  console.log('User created:', newUser.id);
  process.exit(0);
}

createUser();
```

Run script:

```bash
ts-node scripts/create-user.ts
```

### Via REST API

```bash
curl -X POST http://localhost:3000/api/users \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_AUTH_TOKEN" \
  -d '{
    "email": "newuser@example.com",
    "password": "SecurePassword123!",
    "role": "editor"
  }'
```

**Note:** Requires authentication. Get token by logging in first.

## Editing Existing Users

### Via Admin Panel

1. Go to **Users** collection
2. Click on user to edit
3. Modify fields as needed
4. Click **Save**

### Update User Password

**As admin (in admin panel):**
1. Navigate to user
2. Scroll to **Password** field
3. Enter new password
4. Confirm password
5. Save

**User self-service (if enabled):**
- Users can update their own password in their profile
- Accessible via user menu (top right) > Account

## Removing Users

### Via Admin Panel

1. Navigate to **Users**
2. Find user to delete
3. Click user to open
4. Click **Delete** (usually bottom of form or in menu)
5. Confirm deletion

**Warning:** Deleting a user is permanent and cannot be undone.

### Deactivate Instead of Delete

Better practice: Add an "active" field instead of deleting:

```typescript
// collections/Users.ts
{
  name: 'active',
  type: 'checkbox',
  defaultValue: true,
  admin: {
    description: 'Uncheck to deactivate user',
  },
}
```

Then filter login by active status in access control.

## Bulk User Management

### Import Multiple Users

**File:** `scripts/bulk-import-users.ts`

```typescript
import payload from 'payload';
import fs from 'fs';
import csv from 'csv-parser';

async function importUsers() {
  await payload.init({
    secret: process.env.PAYLOAD_SECRET,
    mongoURL: process.env.MONGODB_URI,
    local: true,
  });

  const users = [];

  // Read from CSV
  fs.createReadStream('users.csv')
    .pipe(csv())
    .on('data', (row) => {
      users.push({
        email: row.email,
        password: row.password,
        name: row.name,
        role: row.role || 'author',
      });
    })
    .on('end', async () => {
      for (const userData of users) {
        try {
          await payload.create({
            collection: 'users',
            data: userData,
          });
          console.log(`Created: ${userData.email}`);
        } catch (error) {
          console.error(`Failed: ${userData.email}`, error);
        }
      }
      process.exit(0);
    });
}

importUsers();
```

**CSV format (users.csv):**

```csv
email,password,name,role
user1@example.com,Password123,John Doe,editor
user2@example.com,Password456,Jane Smith,author
```

## User Invitations

### Send Email Invitations

If you have email configured:

**File:** `collections/Invitations.ts`

```typescript
import { CollectionConfig } from 'payload/types';

const Invitations: CollectionConfig = {
  slug: 'invitations',
  fields: [
    {
      name: 'email',
      type: 'email',
      required: true,
      unique: true,
    },
    {
      name: 'role',
      type: 'select',
      options: ['admin', 'editor', 'author'],
      required: true,
    },
    {
      name: 'token',
      type: 'text',
      admin: {
        readOnly: true,
      },
    },
    {
      name: 'status',
      type: 'select',
      options: ['pending', 'accepted', 'expired'],
      defaultValue: 'pending',
    },
  ],
  hooks: {
    beforeChange: [
      async ({ operation, data }) => {
        if (operation === 'create') {
          // Generate unique token
          data.token = generateToken();
          // Send invitation email
          await sendInvitationEmail(data.email, data.token);
        }
        return data;
      },
    ],
  },
};

export default Invitations;
```

## Managing Your Own Account

### Change Your Password

1. Click user menu (top right)
2. Select **Account**
3. Update password fields
4. Save

### Update Profile

1. Go to **Account**
2. Modify name, email, or other profile fields
3. Save changes

## User Access Logs

### Track User Activity

Add activity logging:

**File:** `collections/Users.ts`

```typescript
{
  name: 'lastLogin',
  type: 'date',
  admin: {
    readOnly: true,
  },
}
```

**Update on login:**

```typescript
// In auth hooks
afterLogin: [
  async ({ req, user }) => {
    await req.payload.update({
      collection: 'users',
      id: user.id,
      data: {
        lastLogin: new Date(),
      },
    });
  },
],
```

## Security Best Practices

### Password Requirements

Configure strong passwords:

**File:** `collections/Users.ts`

```typescript
const Users: CollectionConfig = {
  slug: 'users',
  auth: {
    verify: true, // Email verification
    maxLoginAttempts: 5,
    lockTime: 600000, // 10 minutes
    tokenExpiration: 7200, // 2 hours
    depth: 0,
  },
  fields: [
    {
      name: 'password',
      type: 'text',
      required: true,
      minLength: 8,
    },
  ],
};
```

### Remove Inactive Users

Regular cleanup of inactive accounts:

```typescript
// scripts/cleanup-users.ts
async function removeInactiveUsers() {
  const sixMonthsAgo = new Date();
  sixMonthsAgo.setMonth(sixMonthsAgo.getMonth() - 6);

  const inactiveUsers = await payload.find({
    collection: 'users',
    where: {
      and: [
        {
          lastLogin: {
            less_than: sixMonthsAgo,
          },
        },
        {
          role: {
            not_equals: 'admin',
          },
        },
      ],
    },
  });

  for (const user of inactiveUsers.docs) {
    await payload.delete({
      collection: 'users',
      id: user.id,
    });
    console.log(`Removed inactive user: ${user.email}`);
  }
}
```

## Troubleshooting

### Issue: Can't Create User

**Error:** "Email already exists"

**Solution:** Email must be unique. Check if user already exists.

### Issue: Password Reset Not Working

**Solution:**
1. Verify email configuration
2. Check email is being sent (check logs)
3. Ensure SMTP credentials are correct

### Issue: User Can't Log In

**Check:**
1. Account is active
2. Password is correct
3. Account not locked (after failed login attempts)
4. Email verified (if verification enabled)

## Next Steps

- [Configure Roles and Permissions](doc:payload/admin/roles)
- [User Management Overview](doc:payload/admin/access-overview)

## Additional Resources

- [PayloadCMS Auth Documentation](https://payloadcms.com/docs/authentication/overview)
- [User Collection Config](https://payloadcms.com/docs/authentication/config)
- [Access Control](https://payloadcms.com/docs/access-control/overview)
