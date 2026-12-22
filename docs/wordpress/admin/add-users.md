---
title: 'Add and remove users'
summary: 'Add someone under Users → Add User and pick a role. How the login email works, what changes on multisite, and what happens to posts and images when you delete an account.'
status: proven
checked: 2026-12-22
sources:
  - url: https://github.com/WordPress/wordpress-develop/blob/7.2.0/src/wp-admin/menu.php
    quotes:
      - '__( ''Add User'' ), ''create_users'', ''user-new.php'''
  - url: https://github.com/WordPress/wordpress-develop/blob/7.2.0/src/wp-admin/user-edit.php
    quotes:
      - '<?php _e( ''Usernames cannot be changed.'' ); ?>'
  - url: https://github.com/WordPress/wordpress-develop/blob/7.2.0/src/wp-admin/user-new.php
    quotes:
      - '<?php _e( ''Send User Notification'' ); ?>'
      - '<?php _e( ''Send the new user an email about their account'' ); ?>'
      - '$new_user_role = get_option( ''default_role'' );'
      - 'submit_button( __( ''Add User'' ), ''primary'', ''createuser'''
      - '<?php _e( ''Skip Confirmation Email'' ); ?>'
      - 'Please click the following link to confirm the invite:'
      - '_e( ''Add Existing User'' );'
  - url: https://github.com/WordPress/wordpress-develop/blob/7.2.0/src/wp-includes/pluggable.php
    quotes:
      - '__( ''To set your password, visit the following address:'' )'
  - url: https://github.com/WordPress/wordpress-develop/blob/7.2.0/src/wp-includes/user.php
    quotes:
      - '$expiration_duration = apply_filters( ''password_reset_expiration'', DAY_IN_SECONDS );'
  - url: https://github.com/WordPress/wordpress-develop/blob/7.2.0/src/wp-admin/includes/class-wp-users-list-table.php
    quotes:
      - '$actions[''resetpassword''] = __( ''Send password reset'' );'
      - '<?php _e( ''Change role to&hellip;'' ); ?>'
      - '$actions[''remove''] = __( ''Remove'' );'
  - url: https://github.com/WordPress/wordpress-develop/blob/7.2.0/src/wp-includes/capabilities.php
    quotes:
      - '} elseif ( is_super_admin( $user_id ) || get_site_option( ''add_new_users'' ) ) {'
  - url: https://github.com/WordPress/wordpress-develop/blob/7.2.0/src/wp-admin/network/settings.php
    quotes:
      - 'Allow site administrators to add new users'
      - '<?php _e( ''Add Users'' ); ?>'
  - url: https://github.com/WordPress/wordpress-develop/blob/7.2.0/src/wp-admin/includes/user.php
    quotes:
      - 'if ( $post_type->delete_with_user ) {'
      - 'wp_delete_post( $post_id );'
      - 'delete_metadata_by_mid( ''user'', $mid );'
      - 'Note that on a Multisite installation the user only gets removed from the site and does not get deleted from the database.'
  - url: https://github.com/WordPress/wordpress-develop/blob/7.2.0/src/wp-admin/users.php
    quotes:
      - '<?php _e( ''Delete all content.'' ); ?>'
      - '<?php _e( ''Attribute all content to another user.'' ); ?>'
  - url: https://github.com/WordPress/wordpress-develop/blob/7.2.0/src/wp-includes/post.php
    quotes:
      - '( ''post'' === $post->post_type || ''page'' === $post->post_type ) && ''trash'' !== get_post_status( $post_id ) && EMPTY_TRASH_DAYS'
      - 'EMPTY_TRASH_DAYS && MEDIA_TRASH &&'
  - url: https://github.com/WordPress/wordpress-develop/blob/7.2.0/src/wp-includes/default-constants.php
    quotes:
      - 'define( ''MEDIA_TRASH'', false );'
      - 'define( ''EMPTY_TRASH_DAYS'', 30 );'
  - url: https://developer.wordpress.org/cli/commands/user/delete/
    quotes:
      - '$ wp user delete 123 --reassign=567'
      - 'Include --network to also remove the user from the database, but make sure to reassign their posts prior to deleting the user.'
  - url: https://github.com/WordPress/wordpress-develop/blob/7.2.0/src/wp-admin/includes/schema.php
    quotes:
      - '$role->add_cap( ''delete_users'' ); $role->add_cap( ''create_users'' );'
order: 2
---

You need the `create_users` capability, which only administrators have by default.[^14]

1. Go to **Users → Add User**.[^1]
2. Enter a username and email address. Choose the username with care, because it cannot be changed later.[^2]
3. Leave **Send User Notification** ticked, or the person gets no email about the account.
4. Choose a **Role**. The list starts on the site's default role, so check it.
5. Click **Add User**.[^3]

The email carries a link for setting a password, not the password itself.[^4] The link works for one day.[^5] If it has expired, choose **Send password reset** from the bulk actions in the user list.[^6] If no email arrives at all, the site's [mail is probably failing](doc:wordpress/troubleshoot/common-problems#emails-do-not-arrive).

Give an outside agency its own account rather than a shared one. You can then see who wrote what, and remove one person without changing everyone's password.

## On a multisite network

A site administrator can invite someone who already has an account on the network under **Add Existing User**. That person has to click a link in an email before the role takes effect. A super admin can tick **Skip Confirmation Email**.[^3]

Creating a new account is reserved for super admins [^7] until one of them ticks **Add Users: Allow site administrators to add new users** in the network settings.[^8]

## Change a role

Tick the users in the list, pick a role under **Change role to…** [^6] and apply. [Roles and permissions](doc:wordpress/admin/roles) helps you choose.

## Remove someone

Before you delete an account, check whether an integration logs in with it. Its [application passwords](doc:wordpress/admin/access-overview#the-other-ways-in) are deleted with everything else stored about the user.[^9]

1. In the user list, choose **Delete** under the name.
2. Choose **Attribute all content to another user** and pick one.[^10]
3. Confirm.

Take care with the other choice, **Delete all content**. It covers every content type that belongs to authors, including the images that person uploaded, wherever they are used.[^9] Posts and pages go to the Trash,[^11] where they stay for 30 days. Media skips the Trash by default,[^12] and so does every custom content type, such as products or events.[^11] Those are gone at once.

To keep the author's name on old posts, do not delete the account. Change its role to Subscriber, set a new password and revoke its application passwords.

On multisite the action is called **Remove**,[^6] and it takes the person off that site only. The account stays on the network.[^9]

## From the command line

```bash
wp user delete 123 --reassign=567
```

This deletes user 123 and gives the posts to user 567. On multisite it only removes the user from the current site. Adding `--network` deletes the account everywhere, and you must reassign the posts first.[^13]
