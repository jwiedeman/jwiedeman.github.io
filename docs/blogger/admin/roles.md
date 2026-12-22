---
title: Roles and permissions
summary: "Blogger has two working roles, Admin and Author; only admins can change settings or delete the blog."
status: proven
checked: 2026-12-22
sources:
  - url: https://www.how2shout.com/how-to/how-to-transfer-a-blogger-blogspot-site-from-one-account-to-another.html
    quotes:
      - "change the preference to Admin from Author"
  - url: https://too-clever-by-half.blogspot.com/2025/12/fifty-ways-to-lose-your-blog.html
    quotes:
      - "(Only admins, not authors, have delete powers.)"
      - "anyone with access to any administrative account can do those things"
  - url: https://smallbusiness.chron.com/allow-people-post-blogspot-36174.html
    quotes:
      - "make sure you have administrator access if you want to change any settings"
      - "you can choose up to 100 authors to contribute to the blog"
  - url: https://developers.google.com/blogger/docs/3.0/reference/blogUserInfos?hl=en
    quotes:
      - "True if the user has Admin level access to the blog."
  - url: https://developers.google.com/blogger/docs/3.0/reference/postUserInfos?hl=en
    quotes:
      - "True if the user has Author level access to the post."
  - url: https://developers.google.com/blogger/docs/3.0/using?hl=en
    quotes:
      - "Here's the OAuth 2.0 scope information for the Blogger APIs: https://www.googleapis.com/auth/blogger"
      - "requests for private user data must be authorized with an OAuth 2.0 token"
order: 2
---

Each person on a blog is an **Admin** or an **Author**, and an admin can switch someone from one to the other.[^1]

| | Admin | Author |
|---|---|---|
| Write posts | Yes | Yes[^3] |
| Change settings, including the Analytics ID | Yes | No[^3] |
| Delete the blog | Yes | No[^2] |

People who may only read a private blog are not on this list. They are covered under [who can read the blog](doc:blogger/admin/access-overview#who-can-read-the-blog).

There is no step in between. Someone who only needs to enter an Analytics ID must be made an admin,[^3] and an admin can delete the blog.[^2] So have an existing admin enter it, or give access for a day and then change the role back. An agency that needs the numbers does not need the blog at all: [add them in Google Analytics](doc:google-analytics/admin/add-users) instead.

## Check a role through the API

The Blogger API follows the same split. It reports admin access for the whole blog, in `hasAdminAccess`,[^4] and author access for each post, in `hasEditAccess`.[^5]

```http
GET https://www.googleapis.com/blogger/v3/users/self/blogs/BLOG_ID
Authorization: Bearer ACCESS_TOKEN
```

This request was not run against a live blog. It needs an OAuth token, and the guide lists one scope, `https://www.googleapis.com/auth/blogger`.[^6] Tools you connect act on your behalf, so do not connect one to an admin account if an author's access would do.
