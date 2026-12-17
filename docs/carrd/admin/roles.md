---
title: Roles and permissions
summary: How to manage user roles, permissions, and team access controls in Carrd.
status: imported
order: 3
---

Carrd uses a simple permission system for site collaboration. Understanding these permissions ensures proper access control.

## How Carrd Permissions Work

### Simple Collaboration Model

Carrd has a straightforward approach:

- **Owner**: Site creator, full control
- **Collaborator**: Invited editor, can edit site

```plaintext
User → Role (Owner/Collaborator) → Permissions
```

## Roles

### Owner

**Purpose**: Site creator and primary controller

**Capabilities**:
```plaintext
✓ Full site editing
✓ Publish/unpublish
✓ Delete site
✓ Add/remove collaborators
✓ Manage settings
✓ Access billing (for site)
✓ Duplicate site
✓ Export site
✓ Custom domain
✓ All Pro features
```

**Unique permissions**:
- Delete site
- Billing access
- Add/remove collaborators
- Transfer (via duplication)

### Collaborator

**Purpose**: Invited editor for collaboration

**Capabilities**:
```plaintext
✓ Edit site content
✓ Preview changes
✓ Publish (if granted)
✓ Access editor

✗ Delete site
✗ Add collaborators
✗ Billing access
✗ Remove owner
✗ Change plan
```

**Limitations**:
- Cannot delete site
- Cannot manage other collaborators
- Cannot access billing
- Cannot transfer ownership

## Permission Matrix

| Feature | Owner | Collaborator |
|---------|-------|--------------|
| Edit content | ✓ | ✓ |
| Publish site | ✓ | ✓ |
| Preview | ✓ | ✓ |
| Add collaborators | ✓ | ✗ |
| Remove collaborators | ✓ | ✗ |
| Delete site | ✓ | ✗ |
| Billing | ✓ | ✗ |
| Settings | ✓ | Limited |

## Plan-Based Limitations

**Collaborator limits**:
- **Free**: 0 collaborators
- **Pro Lite**: 1 per site
- **Pro Standard**: 3 per site
- **Pro Plus**: 10 per site

## Security Best Practices

**Access control**:
- ✓ Only add trusted collaborators
- ✓ Remove when project ends
- ✓ Review access monthly
- ✓ Use strong passwords

**Avoid**:
- ✗ Sharing owner account
- ✗ Leaving inactive collaborators
- ✗ Adding unverified users

## Troubleshooting

### Collaborator Can't Publish

**Check**:
- Owner may restrict publish rights
- Collaborator has Pro account?
- Site settings allow publishing?

### Permissions Not Working

**Try**:
- Remove and re-add collaborator
- Clear browser cache
- Contact Carrd support

## Next Steps

- [Adding & Removing Users](doc:carrd/admin/add-users) - User management
- [Carrd User Management](doc:carrd/admin/access-overview) - Overview

## Related Resources

- [Carrd Documentation](https://carrd.co/docs)
- [Carrd Pro Features](https://carrd.co/pro)
