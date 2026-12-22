---
title: Add and remove users
summary: "Invite people from Settings > Permissions, make them admins after they accept, and move a blog to a new owner."
status: proven
checked: 2026-12-22
sources:
  - url: https://www.how2shout.com/how-to/how-to-transfer-a-blogger-blogspot-site-from-one-account-to-another.html
    quotes:
      - "navigate to the \"Permissions\" section"
      - "Locate \"Invite More Author\" and click on it."
      - "you have to confirm that you would be joining as an Author"
      - "change the preference to Admin from Author. Then click on Save."
      - "Click on \"Blog Admins and Authors\""
      - "you can remove the old account completely"
  - url: https://smallbusiness.chron.com/allow-people-post-blogspot-36174.html
    quotes:
      - "You can have up to 100 people posting to a team blog."
      - "They must click a confirmation link from the Blogger email to activate their permissions."
  - url: https://too-clever-by-half.blogspot.com/2025/12/fifty-ways-to-lose-your-blog.html
    quotes:
      - "Review who the administrators are in Settings > Permissions > Blog admins and authors."
      - "Demote or delete any you do not recognize."
  - url: https://developers.google.com/blogger/docs/3.0/reference?hl=en
    quotes:
      - "GET /users/userId/blogs/blogId"
      - "Gets one blog and user info pair by blogId and userId."
      - "Resource types include Blogs, Comments, Pages, Posts, Users, BlogUserInfos, PageViews, and PostUserInfos."
  - url: https://too-clever-by-half.blogspot.com/2023/09/how-many-accounts-on-your-blog.html
    quotes:
      - "(The account persists, and its posts persist, but it is no longer a blog author.)"
      - "the images I'd uploaded using the original account"
      - "remained with the old account."
  - url: https://too-clever-by-half.blogspot.com/2025/06/blogger-hints-and-tips.html
    quotes:
      - "I was rereading the page about Blogger's settings and I saw that the maximum number of authors is still 100"
order: 3
---

You need to be an [admin](doc:blogger/admin/roles). Google's own help page could not be read when this page was checked, so the steps come from third-party guides and a button may be worded slightly differently.

## Add someone

1. Open **Settings** and scroll to **Permissions**.
2. Click **Invite more authors**, enter the person's Google account address and send.
3. They open the email and accept the invitation. Until they do, their access is not active.[^2]
4. If they need to change settings, open **Blog admins and authors**, change them from Author to Admin and save.[^1]

The invitation is for an author,[^1] so a handover needs a second visit after the person accepts. A blog can have up to 100 authors, according to a user who quoted Google's settings page in June 2025.[^6]

If the invitation seems lost, check that the person opened it while signed in to the account you invited.

## Remove someone

Open **Settings > Permissions > Blog admins and authors** and delete the person, or change them to Author.[^3] Their posts stay on the blog.[^5]

Before a leaver's Google account is closed, read [images belong to the account that uploaded them](doc:blogger/admin/access-overview#images-belong-to-the-account-that-uploaded-them), or their pictures will vanish from the posts.

Also check what else they could reach: apps they connected, the domain registrar, and the Analytics property.

## Move the blog to another owner

Add the new account and make it an admin. Then sign in with the new account, open **Settings** to confirm that it works, and remove the old one.[^1] Keep the old Google account itself: the images it uploaded stay in it.[^5]

## Many blogs or many people

Do this by hand. The [Blogger API](https://developers.google.com/blogger/docs/3.0/reference) can read one user's access to one blog, but its reference lists no method for inviting or removing people.[^4] Keep your own list of who is an admin on which blog.
