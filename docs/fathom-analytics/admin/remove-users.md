---
title: Remove a user
summary: On Settings → Team click Remove next to the person; API keys and share links they made keep working, and their Google connections on your sites are disconnected.
status: proven
checked: 2026-12-22
sources:
  - url: https://usefathom.com/docs/features/teams
    quotes:
      - "Click Remove to take away their access."
      - "if they receive any of the team's email reports, we ask whether to take them off those reports too"
      - "keys they created keep working, so an integration doesn't break when someone leaves. Disable a key on the API page."
      - "links they created belong to the site, so they keep working."
      - "we disconnect the Google Search Console connection they set up on it and remove the Google Analytics access they gave for imports"
  - url: https://usefathom.com/docs/features/api
    quotes:
      - "Click Disable next to a key to stop it working straight away."
      - "Each key shows who created it and when it was last used."
  - url: https://usefathom.com/docs/features/teams
    quotes:
      - "To leave a team, click the leave icon next to it. You'll need a new invitation to join again."
      - "if the owner closes their account, their teams end, and we email the members to let them know. Members' own Fathom accounts aren't affected."
  - url: https://usefathom.com/docs/troubleshooting/transfer
    quotes:
      - "Open the site's settings, click More, then Manage, and click Transfer site."
      - "they need an active Fathom subscription"
      - "The site keeps its Site ID and data, so there's nothing to change in your embed script."
      - "all of its share links stop working. This can't be undone, and only the site's owner can transfer it."
  - url: https://usefathom.com/docs/features/shared-dashboards
    quotes:
      - "Find the link in the list and click Revoke."
      - "To cut off one person, use share links instead."
  - url: https://usefathom.com/docs/account/close
    quotes:
      - "Data we instantly delete All of your site data and account information"
order: 4
---

1. Open [[fact:fathom-analytics#team_path]].
2. Click **Remove** next to the person.[^1]
3. If they receive any of the team's email reports, Fathom asks whether to take them off those too.[^1]

## What stays and what goes

Removing the person does not undo what they set up:[^1]

| Thing they set up | After removal |
|---|---|
| API keys | Keep working |
| Share links | Keep working |
| Google Search Console connection on your sites | Disconnected, so someone else must reconnect it |
| Google Analytics access given for imports | Removed |

Keys and links are the risk, because a person who has left may still have a copy. Open **Settings → API**, which shows who created each key and when it was last used, and click **Disable** on any they may hold.[^2] Then open the **Sharing** tab of each site they could see and **Revoke** links they had. The older shared password is one for everybody, so if they knew it, change it and tell the rest.[^5]

## Leave a team yourself

Open **Manage teams** in the settings menu and click the leave icon next to the team. Coming back takes a new invitation.[^3]

## Replace the Owner

If the Owner closes their account, the team ends and the members are emailed; their own accounts are not affected.[^3] Its sites and their data are deleted at once,[^6] so move them first. In each site's settings, the Owner opens **More → Manage → Transfer site** and enters the email of a Fathom account with an active subscription. The Site ID and history go along, so the script on the website stays as it is. The transfer cannot be undone, and the site's share links stop working.[^4]
