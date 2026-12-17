---
title: How access works
summary: Manage Joomla user accounts, user groups, access levels, and permissions for your website
status: imported
order: 1
---

Joomla includes a robust user management system with user groups, access levels, and granular permissions (ACL). This guide covers Joomla-specific user administration for sites, stores, and multi-site setups.

## Joomla User System Overview

### User Hierarchy

Joomla organizes users by **User Groups** with different **Access Levels** and **Actions**:

**Default User Groups:**
1. **Public** - All visitors (logged in or not)
2. **Guest** - Not logged in
3. **Registered** - Basic logged-in users
4. **Author** - Can create and edit own content
5. **Editor** - Can edit all content
6. **Publisher** - Can edit and publish content
7. **Manager** - Backend access, manage content
8. **Administrator** - Full backend access except Super Admin functions
9. **Super Users** - Complete site control

**Custom Groups:**
- VirtueMart Customer
- J2Store Customer
- Community Builder Member

### Access Levels

**Default Access Levels:**
- **Public** - Everyone can view
- **Guest** - Only logged-out users
- **Registered** - Only logged-in users
- **Special** - Authors and above

## Core User Management Tasks

### Common Scenarios

1. **Add New Team Member** - Grant appropriate user group
2. **Client Access** - Limited Editor/Publisher access
3. **Customer Accounts** - VirtueMart/J2Store customers
4. **Remove User** - Block or delete

### Best Practices

**Security:**
- Enable **Two-Factor Authentication**
- Limit **Super Users**
- Use **Manager/Administrator** for backend staff
- **Registered** for frontend-only users

## Accessing User Management

```plaintext
Users → Manage

Options:
- Users - List all accounts
- User Groups - Manage groups
- Access Levels - Configure access
- User Actions Log - View activity
```

## Next Steps

- [User Groups & Permissions](doc:joomla/admin/roles)
- [Adding & Removing Users](doc:joomla/admin/add-users)

## Related Resources

- [Joomla User Management](https://docs.joomla.org/Portal:User_Management)
- [Access Control List](https://docs.joomla.org/Access_Control_List)
