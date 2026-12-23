---
title: Roles and access
summary: "Blogger has two roles, Admin and Author. Who can change settings, delete the blog or read it, and what is lost when a Google account is deleted."
status: proven
checked: 2026-12-22
order: 2
sources:
  - url: https://too-clever-by-half.blogspot.com/2025/10/tricky-blogger-stumbling-blocks.html
    quotes:
      - your blogging account is a Google account
  - url: https://www.how2shout.com/how-to/how-to-transfer-a-blogger-blogspot-site-from-one-account-to-another.html
    quotes:
      - change the preference to Admin from Author
  - url: https://too-clever-by-half.blogspot.com/2025/12/fifty-ways-to-lose-your-blog.html
    quotes:
      - (Only admins, not authors, have delete powers.)
      - anyone with access to any administrative account can do those things
      - anyone who is a blog administrator can delete the blog
      - Settings > Permissions > Blog admins and authors
  - url: https://smallbusiness.chron.com/allow-people-post-blogspot-36174.html
    quotes:
      - make sure you have administrator access if you want to change any settings
      - you can choose up to 100 authors to contribute to the blog
      - Enter the email addresses of the people you want to post to your blogspot.
  - url: https://too-clever-by-half.blogspot.com/2026/02/when-blogging-account-is.html
    quotes:
      - Deleting the sole account on a blog will delete the blog, along with everything else in the account.
      - ownership will pass to one or more non-admin authors, who will become administrators
      - images uploaded from the deleted account will be deleted
  - url: https://blog.google/technology/safety-security/updating-our-inactive-account-policies/
    quotes:
      - if a Google Account has not been used or signed into for at least 2 years, we may delete the account and its contents
      - The policy only applies to personal Google Accounts, and will not affect accounts for organizations like schools or businesses.
  - url: https://too-clever-by-half.blogspot.com/2023/09/stayin-alive.html
    quotes:
      - Images cannot be transferred from one account to another in Blogger.
      - It applies even if the originating account is no longer linked to the blog.
      - Currently, Blogger does not have its own activity requirement.
      - inactive blogs will be maintained as long as the account is active
  - url: https://too-clever-by-half.blogspot.com/2022/10/never-delete-blogger-profile.html
    quotes:
      - Deleting the profile page will also delete your blogs, except for team blogs
      - this action can't be undone
  - url: https://too-clever-by-half.blogspot.com/2025/04/clone-test-blog-on-blogger.html
    quotes:
      - Permissions > Reader access to "Private to authors."
      - turn off "Visible to search engines."
  - url: https://template-data.blogspot.com/2017/03/isprivate_47.html
    quotes:
      - True if the blog is configured to be private, with a reader whitelist.
  - url: https://too-clever-by-half.blogspot.com/2020/12/a-brief-history-of-blogger-time.html
    quotes:
      - they are not available to private blogs
  - url: https://developers.google.com/blogger/docs/3.0/reference/blogUserInfos?hl=en
    quotes:
      - True if the user has Admin level access to the blog.
  - url: https://developers.google.com/blogger/docs/3.0/reference/postUserInfos?hl=en
    quotes:
      - True if the user has Author level access to the post.
  - url: https://developers.google.com/blogger/docs/3.0/using?hl=en
    quotes:
      - "Here's the OAuth 2.0 scope information for the Blogger APIs: https://www.googleapis.com/auth/blogger"
      - requests for private user data must be authorized with an OAuth 2.0 token
---

Every Blogger login is a Google account, whatever email address it uses.[^1] Each person on a blog is an **Admin** or an **Author**, and an admin can switch someone from one to the other.[^2] The list is under **Settings > Permissions > Blog admins and authors**.[^3]

| | Admin | Author |
|---|---|---|
| Write posts | Yes | Yes[^4] |
| Change settings, including the Analytics ID | Yes | No[^4] |
| Delete the blog | Yes | No[^3] |

There is no step in between. Someone who only needs to enter an Analytics ID must be made an admin,[^4] and an admin can delete the blog.[^3] So have an existing admin enter it, or give access for a day and then change the role back. An agency that needs the numbers does not need the blog at all: [add them in Google Analytics](doc:google-analytics/admin/add-users) instead.

[Add and remove users](doc:blogger/admin/add-users) has the steps. Google's own help pages could not be read when this page was checked, so most of the behavior here and below is described by third parties, above all a volunteer Blogger Product Expert.

## Never leave one person holding the blog

If the only account on a blog is deleted, the blog goes with it. If other accounts remain, the blog and all its posts survive, and when the deleted account was the only administrator, one or more of the remaining authors become administrators.[^5] So give a business blog at least two administrators.

Google may also delete a personal account that nobody has signed in to for two years. Accounts run by a business or school are exempt.[^6] Blogger has no activity rule of its own.[^7] A blog nobody has edited is safe as long as its owner's account is in use.

## Images belong to the account that uploaded them

This is the part that surprises teams. Posts stay with the blog, but each image stays with the account that uploaded it, and it cannot be moved to another account. If that account is deleted, its images disappear from the posts. That holds even if the person was taken off the blog long ago.[^7]

Before a departing colleague's account is closed, download the images from their posts and upload them again from an account that will stay. If freelancers write for you, have a staff account upload the pictures.

## Do not delete the Blogger profile

Deleting your Blogger profile also deletes the blogs you run alone, and it cannot be undone.[^8] To leave a team blog, have an administrator remove you instead.

## Who can read the blog

**Reader access** sits in the same Permissions section. **Private to authors** closes the blog to everyone else.[^9] A private blog can also have a list of invited readers,[^10] who are neither admins nor authors. Two things to know first:

- Dynamic themes do not work on private blogs.[^11]
- Hiding a blog from search is a separate setting, **Visible to search engines**.[^9] It only concerns search engines, so do not use it to keep a blog secret.

## Check a role through the API

The Blogger API follows the same split. It reports admin access for the whole blog, in `hasAdminAccess`,[^12] and author access for each post, in `hasEditAccess`.[^13]

```http
GET https://www.googleapis.com/blogger/v3/users/self/blogs/BLOG_ID
Authorization: Bearer ACCESS_TOKEN
```

This request was not run against a live blog. It needs an OAuth token, and the guide lists one scope, `https://www.googleapis.com/auth/blogger`.[^14] Tools you connect act on your behalf, so do not connect one to an admin account if an author's access would do.
