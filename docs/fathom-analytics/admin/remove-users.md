---
title: Remove a user
summary: On Settings → Team click Remove next to the person; their API keys and share links keep working, their Google connections on your sites are disconnected, and you choose whether they leave your email reports.
status: reviewed
checked: 2026-12-16
sources:
  - https://usefathom.com/docs/features/teams
  - https://usefathom.com/docs/features/api
  - https://usefathom.com/docs/account/close
order: 4
---

1. Open [[fact:fathom-analytics#team_path]].
2. Click **Remove** next to the person.
3. If they receive any of the team's email reports, Fathom asks whether to take them off those too.

Their own Fathom login is not deleted; they lose access to your team's sites.

## What stays and what goes

| Thing they set up | After removal |
|---|---|
| API keys | Keep working; keys belong to the team. Disable them on the API page if they should stop |
| Share links | Keep working; they belong to the site |
| Google Search Console connection on your sites | Disconnected |
| Google Analytics access given for imports | Removed |
| Email reports they receive | Your choice at removal |

The keys are the risk: someone who leaves may still know a working key. Review the API page, which shows who created each key and when it was last used, and disable any you do not recognize.

## Leaving a team yourself

Open **Manage teams** from the settings menu and click the leave icon next to the team. You need a new invitation to rejoin.

## The Owner

The Owner cannot be removed. If the Owner closes their account, their team ends and members are emailed; members' own accounts are unaffected. To hand a site to someone else, the Owner can move the site to another account.
