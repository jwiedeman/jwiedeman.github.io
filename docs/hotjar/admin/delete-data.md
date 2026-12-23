---
title: Delete data
summary: Delete recordings, survey responses or surveys from their lists, find one person's data with User Lookup, or delete a whole site; deletion is permanent and completes within 30 days.
status: reviewed
checked: 2026-12-16
sources:
  - https://help.hotjar.com/hc/en-us/articles/36819965163537
  - https://help.hotjar.com/hc/en-us/articles/36819991007505
  - https://help.hotjar.com/hc/en-us/articles/36820006120721
  - https://help.hotjar.com/hc/en-us/articles/36820022422673
  - https://help.hotjar.com/hc/en-us/articles/36820022769425
order: 4
---

Deleted data disappears from Hotjar at once and is erased from servers and backups within 30 days. It cannot be recovered.

| To delete | How | Who |
|---|---|---|
| One recording | Tick it in the recordings list, then **Delete** | Hotjar's article does not state the level |
| Many recordings | Set a filter, tick the box at the top, then **Select all recordings** and **Delete**. Only recordings matching the filter go | As above |
| A survey response | Three dots on the response → **Delete response** | Read & Write or higher |
| A survey | Three dots on the survey → **Delete** | Read & Write or higher |
| A saved heatmap | Three dots → **Remove**. Heatmaps are built from recordings, so this only removes the shortcut | Read & Write or higher |
| A site, organization or account | From the site list or account settings. Soft-deleted for up to 7 days, fully erased within 30 | Admin for sites; Account Owner for organizations and the account |

Deleting recordings removes their sessions from heatmaps too.

## One person's data

Use **Settings → User Lookup** (Account Owner, Admin or Read & Write). Enter the person's email, their user IDs, or both, for one site at a time. Results arrive by email within 24 hours as a report from which you can view and delete what was found.

Lookup only finds data tied to a person: sessions sent with a [user ID](doc:hotjar/setup/user-attributes), and survey answers where the respondent gave an email and agreed to link it to recordings. It does not search the content of recordings or heatmaps, so an email address shown on a page and not masked will not be found. User IDs are case-sensitive. Deleting an attribute under **Settings → User Attributes** hides it at once, but it comes back if your code keeps sending it, and the name cannot be reused for 7 days. Attributes sent without a user ID cannot be traced, and Hotjar can only remove them by deleting the site.

On Scale plans, the Hotjar API offers the same lookup and deletion by request, which suits automated privacy workflows. API keys expire after one year and must be regenerated.
