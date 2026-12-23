---
title: Roles
summary: The nine roles in The Trade Desk's User Management Platform, how access groups limit them to certain partners and advertisers, and which accounts the platform does not show.
status: proven
checked: 2026-12-22
sources:
  - url: https://open.thetradedesk.com/advertiser/docsApp/Foundations/resources/doc/UserManagementPlatform
    quotes:
      - 'You can mix and match roles to customize access according to your needs.'
      - 'Campaign Manager (View-Only) View partner, advertiser, and campaign details.'
      - 'Campaign Manager (View/Edit) View and update partner, advertiser, and campaign details.'
      - 'Reporting Manager (View-Only) View and download user-defined reports (also known as My Reports).'
      - 'Reporting Manager (View/Edit) Create, view, and download user-defined reports.'
      - 'PMP Manager (View-Only) View first-party deals and commitments.'
      - 'PMP Manager (View/Edit) Create and manage first-party deals and commitments.'
      - 'DMP Manager Create and manage audiences under Data Marketplace.'
      - 'User Manager (View-Only) View user details, roles, and access groups.'
      - 'User Manager (View/Edit) Add and update user details, roles, and access groups. Can also make bulk edits.'
      - 'A special system-defined access group that every organization has exactly one of'
      - 'It includes all the partner IDs that belong to the organization.'
      - 'nest access groups so that each group inherits permission settings from its parent group'
      - 'Each sub-admin must belong to a single access group, and cannot be directly assigned to specific partners or advertisers.'
      - 'Limited visibility into invited agency users (profiles and limited assignments).'
      - 'Operates within permissions granted by the brand.'
      - 'API-related accounts Partner seats owned by a brand but operated by an agency User accounts from The Trade Desk'
      - 'Legacy and non-standard roles and permissions are not accessible in the UMP.'
      - 'it remains inactive without brand admins or user managers'
      - 'through its own access groups but brand user management is paused'
      - 'Assigning a user to an access group when they are one of the following'
      - 'A user with NPI/CRM restricted permissions.'
      - 'you can assign individuals to access groups rather than to individual partners and advertisers'
order: 2
---

A role says what a person can do. An access group says where: which partners and advertisers. One person can hold several roles.[^1]

| Role | Can do[^1] |
|---|---|
| Campaign Manager (View-Only) | See partner, advertiser and campaign details |
| Campaign Manager (View/Edit) | See and change them |
| Reporting Manager (View-Only) | See and download user-defined reports, also called My Reports |
| Reporting Manager (View/Edit) | Create them as well |
| PMP Manager (View-Only) | See first-party deals and commitments |
| PMP Manager (View/Edit) | Create and manage them |
| DMP Manager | Create and manage audiences under Data Marketplace |
| User Manager (View-Only) | See users, roles and access groups |
| User Manager (View/Edit) | Add and change them, one at a time or in bulk |

PMP means private marketplace and DMP means data management platform. No single role covers everything, so a trader who also builds reports and audiences needs three.

## Access groups

Every organization has one root access group that holds all its partner IDs. You build others under it, and a nested group inherits from its parent.[^1]

Assign people to groups, not to single advertisers. When an advertiser is added or an agency leaves, you then change one group instead of every person. A sub-admin has no choice: they must belong to one access group and cannot be assigned to advertisers directly.[^1]

Some people cannot be put in an access group: API users, The Trade Desk's staff, and anyone with NPI or CRM restrictions. The guide's troubleshooting table also lists anyone who is not a user manager, although the same guide recommends groups for ordinary users.[^1] If an assignment fails, ask your technical account manager which rule applies.

## Brands and agencies

The brand's user managers see limited details of the agency people it has invited. The agency manages its own staff, within what the brand allows.[^1]

If the brand owns the seat but has not enrolled in the User Management Platform, its access group exists but stays inactive until it has an administrator.[^1] Until then the agency manages day-to-day access and the brand cannot manage users itself.[^1] Brands should enroll.

## Accounts you will not see

The user list leaves out API accounts, seats a brand owns but an agency operates, and The Trade Desk's own staff. Legacy and non-standard roles are not shown either.[^1] For a full access review, ask your account manager for those separately.
