---
title: How access works
summary: People get roles at three levels, and higher levels pass access down. Software gets a project token or one of the bucket's two keys, which are not tied to a person.
status: proven
checked: 2026-12-30
sources:
  - url: https://www.cosmicjs.com/docs/dashboard/roles
    quotes:
      - "Cosmic access is three layers. A role at a higher layer can grant access below it. A role at a lower layer never grants access above it."
      - "Workspace Admin and Manager inherit Project Admin on every Project in that Workspace. Project Admin and Manager inherit Bucket Admin on every Bucket in that Project."
  - url: https://www.cosmicjs.com/docs/api/authentication
    quotes:
      - "A project token (cos_ prefix) is limited to the Buckets, actions, and Object Types you choose in one project."
      - "They belong to the project, not to a person, so they keep working when the teammate who created them leaves."
      - "Project admins and managers (including workspace admins and managers) can create project tokens."
      - "Open the project and go to Settings > API tokens, then click Create Token."
      - "Copy the token right away; it is shown once."
      - "You can get your API access keys by going to Bucket Settings > API Access in the Cosmic dashboard."
      - "Every request made with an API token skips the CDN cache and counts as an uncached API request."
      - "For public reads from a website or app, use the Bucket read key."
      - "These tokens use the cos_ prefix. A new token can be limited by project, permission, and risky action. Older tokens keep your full account permissions. They don't authenticate Bucket content requests"
      - "Create a token at Account Settings > API Tokens."
      - "Can't publish, unpublish, schedule, or delete"
      - "Without drafts:read, a token only sees published Objects, whatever status the request asks for."
  - url: https://www.cosmicjs.com/security.md
    quotes:
      - "GET requests send the read key as `read_key` or `Authorization: Bearer READ_KEY`."
      - "POST, PATCH, and DELETE send the write key as `Authorization: Bearer WRITE_KEY`."
  - url: https://www.cosmicjs.com/docs/api/preview
    quotes:
      - "Missing token: unchanged. Published by default. status=any still works with the read key alone."
  - url: https://www.cosmicjs.com/docs/dashboard/buckets
    quotes:
      - "https://my-extension.vercel.app?bucket_slug=your-bucket-slug&read_key=your-bucket-read-key&write_key=your-bucket-write-key&theme=dark"
      - "After adding your Extension, query parameters are automatically attached to the URL for easy connection to your Bucket."
      - "Needed to read from your Bucket if this value is set in Bucket Settings > Basic."
      - "Needed for writes to your Bucket if this value is set in Bucket Settings > Basic."
  - url: https://www.cosmicjs.com/docs/dashboard/audit-log
    quotes:
      - "It is available on every plan, including Free."
      - "Requires the Project Admin role."
      - "Go to Usage > Activity > Audit log, at either scope"
      - "A longer window applies going forward, not retroactively."
      - "Viewing content is not recorded."
      - "Object edits that stop short of publishing. Draft edits are captured by revision history on the Object, not here."
      - "Sign-ins and credential changes are kept for 365 days on every plan, including Free."
  - url: https://www.cosmicjs.com/pricing.md
    quotes:
      - "| Audit log retention | 30 days | 30 days | 90 days | 180 days | 365 days, longer by agreement |"
      - "| Audit log retention | 365 days | 365 days |"
order: 1
---

Cosmic separates people from software. People sign in and get roles. Software uses a token or key that belongs to the project or bucket, so it goes on working after a person leaves. The exception is a personal access token, which Cosmic calls an account token. It belongs to one person's account.[^2]

## People

There are three levels: workspace, project and bucket. A role higher up grants access below it, and never the other way round. Workspace Admins and Managers are Admins of every project, and project Admins and Managers are Admins of every bucket.[^1]

The bucket roles therefore matter only for someone whose project role is User. [Roles and permissions](doc:cosmic/admin/roles) lists what each role can do.

## Software

| Credential | Where to find it | What it opens |
|---|---|---|
| Project token | Project → Settings → API tokens | Only the buckets, actions and object types you pick |
| Bucket read key | [[fact:cosmic#keys_path]] | Reading one bucket |
| Bucket write key | [[fact:cosmic#keys_path]] | Creating, changing and deleting in one bucket |
| Personal access token | Account Settings → API Tokens | The dashboard API. A new token can be limited by project, permission and risky action; an older one may do everything your account may. It does not work for bucket content |

Project and personal tokens both start with `cos_`, so the prefix does not tell you which one you have.[^2] The keys are split by request type: reads send the read key, and create, update and delete send the write key.[^3]

**For a public website, use the read key on the server.** Every request made with a token skips the cache and is counted at the higher, uncached rate.[^2]

**For scripts, build jobs and AI agents, use a project token.** Admins and Managers create them, and the token is shown once. A token with the drafts-only permission can prepare content but cannot publish or delete it.[^2]

## Two leaks to know about

The read key is not limited to published content. A request that adds `status=any` returns drafts with the read key alone.[^4] If the key is in browser code, anyone can read unpublished work. A project token without the `drafts:read` permission sees published objects only.[^2]

Dashboard extensions are web pages shown in a frame, and Cosmic passes them the bucket's read and write keys in the address, if those are set in the bucket's basic settings.[^5] The host of that page can log them. Install only extensions whose host you trust, and rotate the keys after removing one.

## See who did what

The audit log is at **Usage → Activity → Audit log**, on every plan. Reading it needs the Admin role for that project or workspace. It covers sign-ins, role and key changes, publishing and deletion. It does not cover who viewed content, or draft edits.[^6]

Entries expire. Free and Builder keep them for 30 days, Team for 90, Business for 180, and Workspace and Enterprise plans for 365.[^7] Sign-ins and credential changes stay for 365 days on every plan. An upgrade lengthens the period for new entries only.[^6]
