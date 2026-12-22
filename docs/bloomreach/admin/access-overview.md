---
title: How access works
summary: Groups and userroles open the applications, security domains decide which content a person can change, and LDAP or single sign-on can supply the accounts.
status: proven
checked: 2026-12-22
sources:
  - url: https://docs.content.bloomreach.com/about/for-architects/security-architecture/authorization-model-concepts
    quotes:
      - 'Who can do What and Where?'
      - 'Users inherit all userroles and roles granted to their groups.'
      - 'Userroles are global and apply for the duration of a user''s session.'
      - 'A Security Domain defines a set of repository nodes (such as documents) for which specific access privileges can be configured using authroles.'
      - 'To apply changes to a user''s domain security configuration, the user must log out and log in again.'
      - 'The concepts of Userrole and Feature & Functional Access were introduced in brXM v14.'
  - url: https://docs.content.bloomreach.com/about/for-architects/security-architecture/groups
    quotes:
      - 'nested groups are not supported'
  - url: https://docs.content.bloomreach.com/about/for-architects/security-architecture/access-to-cms-console-repository
    quotes:
      - 'To access the CMS application, a user must have the xm.cms.user user role.'
      - 'To access the Console application, a user must have the xm.console.user user role.'
      - 'Users in the cms-admin group do not have this role by default.'
      - 'Access to the Repository Servlet requires the xm.repository-browser.user user role.'
      - 'http://host:port/cms/repository'
  - url: https://docs.content.bloomreach.com/build/enterprise-plugins/ldap-security/ldap-addon
    quotes:
      - 'This feature requires a standard or premium Bloomreach Content license.'
      - 'Synchronization is one-way: changes are not pushed back to the LDAP server.'
      - 'Credentials are always validated against the LDAP server. The repository does not cache credentials.'
      - 'Configuring the security provider does not grant access rights.'
      - 'If unset, synchronization occurs on every login'
      - 'Microsoft Active Directory'
      - 'Apache Directory Server'
  - url: https://docs.content.bloomreach.com/about/for-architects/security-architecture/single-sign-on
    quotes:
      - 'To enable SSO, configure both LDAP integration (see LDAP add-on documentation) and SSO integration as described in this document.'
      - 'You can implement SSO for either the CMS or the site application.'
  - url: https://docs.content.bloomreach.com/about/security/core-security/spring-security-oauth-sso-integration
    quotes:
      - 'brXM 14.6 or later (Spring Boot enabled by default)'
      - 'The legacy Spring Security Extension (used for SAML SSO) is no longer maintained and is incompatible with Java 11.'
      - 'Place any Java-based Spring Boot configuration in the org.bloomreach.xm.cms package.'
  - url: https://docs.content.bloomreach.com/about/security/core-security/view-permissions-of-a-user-in-the-console
    quotes:
      - 'A search box that allows you to enter any user ID and view that user''s permissions on the selected JCR node.'
      - 'including the path to the Security Domain that grants each privilege'
      - 'Select the [View Permissions] menu item.'
  - url: https://docs.content.bloomreach.com/build/service-plugins/audit-add-on/introduction
    quotes:
      - 'An additional license is required to use the Audit Addon.'
      - 'Security events'
      - 'Content workflow events'
      - 'Channel Manager events'
      - 'transmits event data to configured connectors'
      - 'The sample ElasticSearchClient sends events to an Elasticsearch instance.'
  - url: https://docs.content.bloomreach.com/about/for-architects/security-architecture/userroles
    quotes:
      - 'Not granted or implied by default; assign explicitly as needed.'
order: 1
---

Access in brXM answers three questions: who can do what, and where.[^1]

| Part | Question | Example |
|---|---|---|
| User or group | Who | `editor` |
| Userrole | Which applications and features open | `xm.cms.user` |
| Role within a security domain | What may be done to which content | `editor` on everything under `/content` |

People inherit whatever their groups have.[^1] A group cannot contain another group.[^2] Userroles apply everywhere, while a role counts only inside its security domain, which is a set of content.[^1] This is why somebody can open the content application and still see no documents: the first right is there and the second is not.

[Roles and permissions](doc:bloomreach/admin/roles) lists what each default group gets, and [Add and remove users](doc:bloomreach/admin/add-users) has the steps. Both describe version 14 and later, which introduced userroles.[^1]

## Three doors, three rights

| Application | Userrole needed[^3] | Default groups that have it[^3] |
|---|---|---|
| CMS | `xm.cms.user` | author, editor, webmaster, admin, cms-admin |
| Console, which edits raw configuration | `xm.console.user` | admin only |
| Repository servlet at `/cms/repository`, for queries | `xm.repository-browser.user` | admin only |

`cms-admin` is the group for somebody who runs the CMS but should stay out of the Console.

## Accounts from LDAP

With a paid license, brXM can take users and groups from Active Directory, OpenLDAP or Apache Directory Server.[^4] What to expect:[^4]

- Passwords are checked against the directory at each login and are not kept in brXM. If the directory is down, those people cannot log in.
- The copy goes one way. Changes made in brXM do not reach the directory.
- Connecting it grants nothing. The imported groups still need roles in brXM.
- User details are refreshed at every login unless you set a cache time.

Keep one local administrator for the day the directory cannot be reached.

## Single sign-on

This is development work, not a settings screen. Bloomreach's overview says to set up LDAP as well as the sign-on itself.[^5] For OAuth 2.0 providers it needs version 14.6 or later and a Spring Security class in your project.[^6] The older SAML extension is no longer maintained and does not work with Java 11.[^6] The CMS and the public site are configured separately.[^5]

## When somebody lacks a right they should have

1. Have them log out and in. Changes to security domains take effect only at the next login.[^1]
2. If a whole application is missing from the menu, look for its [userrole](doc:bloomreach/admin/roles#userroles-that-open-a-feature). Content Reports is the usual surprise, because no default group has it.[^9]
3. If a document or button is missing, open the Console as `admin`, select the document and choose **View Permissions**. Type the person's user ID. The dialog shows each right and the security domain that gives it.[^7]

## Who changed what

For a searchable record of security, content and channel events there is the Audit Addon, which needs an additional license. It sends the events to a store outside the CMS, for example Elasticsearch, that you have to run.[^8]
