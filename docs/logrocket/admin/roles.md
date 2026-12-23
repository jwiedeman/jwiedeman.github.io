---
title: Roles
summary: LogRocket's built-in roles, Admin, Developer and Guest, cover every project; on Pro, Admins can create custom roles limited to chosen projects and to replay, network or body access.
status: proven
checked: 2026-12-22
sources:
  - url: https://docs.logrocket.com/docs/role-based-access
    quotes:
      - 'These built-in roles automatically have access to all projects.'
      - 'Admin users have access to all functionality within LogRocket, including project controls, role creation and assignment, and billing functionality. This is also the only role with access to specific product features, such as Audit Logging, GDPR/CCPA deletion, and deleting sessions.'
      - 'Developer users can access all Dashboard (including Errors and Metrics) and session playback features, as well as most Settings. They cannot perform billing-related tasks or interact with Admin-only features.'
      - 'Guest users only have the ability to view session playback when a specific link is provided to them. They cannot access the Dashboard or search for sessions.'
      - 'this is the only type of user that does not count against your seat count'
      - 'this feature is only available on the Professional plan'
      - 'Admin users only will see a ''Team Roles'' page within Settings.'
      - 'You can create Custom Roles using the ''Add Role'' button'
      - 'the selected set of permissions will apply across all projects the role has access to'
      - 'Network Pane: the ability to view the network pane as part of the session playback, not including the content of the request/response bodies'
      - 'Request Bodies: the ability to view full request/response bodies as part of a network request. If this is selected then all permissions above are automatically applied'
      - 'Custom Dashboards: the ability to view and edit all personal/team dashboards'
      - 'General Settings: The ability to view and modify non-admin settings configurations (e.g set session limits'
      - 'Each team member can be assigned multiple roles'
      - 'You can choose any custom or built-in role to serve as the default role for any new users joining your organization.'
  - url: https://docs.logrocket.com/docs/user-management
    quotes:
      - 'cannot delete apps or invite new members. This is the default role'
      - 'Guest users do not affect the user limit. *Only available on the Professional tier'
      - 'Developers can access all functional aspects of LogRocket, including playback and dashboards'
  - url: https://docs.logrocket.com/docs/recording-settings
    quotes:
      - 'Only users with the Admin role can access this page.'
  - url: https://docs.logrocket.com/docs/legacy-api-key-deprecation
    quotes:
      - 'submitting GDPR/CCPA requests count as managing a project''s configuration, so they are covered by General settings'
  - url: https://docs.logrocket.com/docs/audit-logging
    quotes:
      - 'Sessions: viewing, downloading, and deleting sessions.'
      - 'Only admins can view it or turn it on or off.'
      - 'Audit logging turns on automatically when your organization moves to the Professional plan, including during a trial.'
      - 'Team members and roles: adding, updating, and removing team members, and creating, updating, and deleting roles.'
      - 'Users: excluding a user and deleting their data, and un-excluding a user.'
      - 'activity from while it''s off won''t be recorded'
  - url: https://logrocket.com/pricing
    quotes:
      - 'RBAC & audit logging'
order: 1
---

The built-in roles cannot be limited to one project:[^1]

| Role | Can do | Seat |
|---|---|---|
| **Admin** | Everything. The only built-in role for billing, creating roles, the audit log, deleting sessions and GDPR/CCPA deletions | Yes |
| **Developer** | Dashboards, errors, metrics, session playback and most settings | Yes |
| **Guest** | Watch a session from a direct link; no dashboard or search | No |

Developer is the default. Developers cannot delete projects or invite people. Guest exists only on the Professional plan.[^2]

LogRocket describes Developers as having access to all of playback,[^2] so treat anything your [network sanitizers](doc:logrocket/setup/masking#network-data) leave in as visible to every Developer.

## Custom roles

Custom roles need the Professional plan,[^1] which the pricing page calls Pro.[^6] An Admin opens **Settings → Team Roles**, clicks **Add Role** and chooses all projects or selected ones, then the permissions:[^1]

| Permission | Allows |
|---|---|
| Session Playback | Watching replays only |
| Developer Pane | Performance tabs and logs, plus playback |
| Network Pane | Requests without the content of their bodies |
| Request Bodies | Full request and response bodies, plus all of the above |
| Dashboard Features | The Home and Sessions tabs, and searching sessions |
| Custom Dashboards | Viewing and editing all dashboards and charts, personal ones included |
| Issues, Feedback surveys | Working in those areas |
| General Settings | Settings that are not reserved for Admins |
| Invite Users | Inviting people to the roles you specify |

To let support staff watch replays without seeing API data, grant Session Playback and Dashboard Features and leave out Network Pane and Request Bodies. Network Pane alone still shows the requests. The permissions are the same in every project the role covers. A person can hold several roles, and any role can be the default for new members.[^1]

LogRocket's pages disagree about General Settings. One says it includes setting session limits,[^1] while another says only Admins can open Recording Settings, where those limits are.[^3] It also covers GDPR/CCPA requests made with an API key,[^4] so do not give it out as a harmless permission.

## Audit log

The audit log comes with the same plan and is on by default. It records who watched, downloaded or deleted sessions, changes to team members and roles, and GDPR exclusions. Only Admins can view it or turn it off, and nothing is recorded while it is off.[^5]
