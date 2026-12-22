---
title: How access works
summary: "Blogger access hangs on Google accounts: what happens to the blog, its posts and its images when one is removed or deleted."
status: proven
checked: 2026-12-22
sources:
  - url: https://too-clever-by-half.blogspot.com/2025/10/tricky-blogger-stumbling-blocks.html
    quotes:
      - "your blogging account is a Google account"
      - "you can transfer a blog to another account, but you can't change an account's user ID"
  - url: https://too-clever-by-half.blogspot.com/2025/12/fifty-ways-to-lose-your-blog.html
    quotes:
      - "anyone who is a blog administrator can delete the blog"
      - "Settings > Permissions > Blog admins and authors"
  - url: https://too-clever-by-half.blogspot.com/2026/02/when-blogging-account-is.html
    quotes:
      - "Deleting the sole account on a blog will delete the blog, along with everything else in the account."
      - "ownership will pass to one or more non-admin authors, who will become administrators"
      - "images uploaded from the deleted account will be deleted"
  - url: https://too-clever-by-half.blogspot.com/2023/09/stayin-alive.html
    quotes:
      - "Images cannot be transferred from one account to another in Blogger."
      - "It applies even if the originating account is no longer linked to the blog."
      - "Currently, Blogger does not have its own activity requirement."
      - "inactive blogs will be maintained as long as the account is active"
  - url: https://too-clever-by-half.blogspot.com/2022/10/never-delete-blogger-profile.html
    quotes:
      - "Deleting the profile page will also delete your blogs, except for team blogs"
      - "this action can't be undone"
  - url: https://too-clever-by-half.blogspot.com/2025/04/clone-test-blog-on-blogger.html
    quotes:
      - "Permissions > Reader access to \"Private to authors.\""
      - "turn off \"Visible to search engines.\""
  - url: https://template-data.blogspot.com/2017/03/isprivate_47.html
    quotes:
      - "True if the blog is configured to be private, with a reader whitelist."
  - url: https://too-clever-by-half.blogspot.com/2020/12/a-brief-history-of-blogger-time.html
    quotes:
      - "they are not available to private blogs"
  - url: https://blog.google/technology/safety-security/updating-our-inactive-account-policies/
    quotes:
      - "if a Google Account has not been used or signed into for at least 2 years, we may delete the account and its contents"
      - "The policy only applies to personal Google Accounts, and will not affect accounts for organizations like schools or businesses."
order: 1
---

Every Blogger login is a Google account, whatever email address it uses.[^1] Control of a blog lies with the administrators listed under **Settings > Permissions > Blog admins and authors**, and any administrator can delete it.[^2]

[Roles](doc:blogger/admin/roles) covers what each person can do, and [add and remove users](doc:blogger/admin/add-users) has the steps. Except for the two-year rule, the behavior below is described by a volunteer Blogger Product Expert, because Google's own help pages could not be read when this page was checked.

## Never leave one person holding the blog

If the only account on a blog is deleted, the blog goes with it. If other accounts remain, the blog and all its posts survive, and when the deleted account was the only administrator, one or more of the remaining authors become administrators.[^3] So give a business blog at least two administrators.

Google may also delete a personal account that nobody has signed in to for two years. Accounts run by a business or school are exempt.[^9] Blogger has no activity rule of its own.[^4] A blog nobody has edited is safe as long as its owner's account is in use.

## Images belong to the account that uploaded them

This is the part that surprises teams. Posts stay with the blog, but each image stays with the account that uploaded it, and it cannot be moved to another account. If that account is deleted, its images disappear from the posts. That holds even if the person was taken off the blog long ago.[^4]

Before a departing colleague's account is closed, download the images from their posts and upload them again from an account that will stay. If freelancers write for you, have a staff account upload the pictures.

## Do not delete the Blogger profile

Deleting your Blogger profile also deletes the blogs you run alone, and it cannot be undone.[^5] To leave a team blog, have an administrator remove you instead.

## Who can read the blog

**Reader access** sits in the same Permissions section. **Private to authors** closes the blog to everyone else.[^6] A private blog can also have a list of invited readers.[^7] Two things to know first:

- Dynamic themes do not work on private blogs.[^8]
- Hiding a blog from search is a separate setting, **Visible to search engines**.[^6] It only concerns search engines, so do not use it to keep a blog secret.
