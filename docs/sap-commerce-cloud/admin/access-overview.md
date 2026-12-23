---
title: How access works
summary: Cloud Portal, Backoffice, SmartEdit and the administration console each control something different, and access in one does not give access to the others.
status: proven
checked: 2026-12-22
sources:
  - url: https://help.sap.com/http.svc/pagecontent?deliverable_id=28123405&buildNo=4392&file_path=7e313aa8af3a4a2f9eca32c716814bdd.html
    quotes:
      - "A role that assigns permissions and manages"
      - "pages and logs, but does not have access to the user management"
      - "A role with access to view only"
      - "Create, update, access details of, and delete Private Link endpoints."
      - "Any additional roles you see in your implementation are SAP internal roles"
  - url: https://help.sap.com/http.svc/pagecontent?deliverable_id=28123405&buildNo=4392&file_path=1c463464fc2c4aeabd64cfb95c2f3d29.html
    quotes:
      - "Type the S-User ID and email address in the fields provided."
      - "with the same ID, but with different roles"
      - "Capitalize the first letter of the S-User ID"
      - "environments that the new user can access."
      - "reach out to a person with a CUSTOMER_SYS_ADMIN role to delete the user and"
      - "users must use Two-Factor Authorization"
  - url: https://learning.sap.com/courses/configuring-essential-tasks-in-sap-commerce-cloud-via-the-backoffice-administration-cockpit/creating-user-accounts-in-sap-commerce-cloud
    quotes:
      - "Internal users, accessed using the Employees page in Backoffice, are the individuals who use Backoffice."
      - "Disable Login – this property is set to true by default."
      - "By default, Employees are members of the EmployeeGroup"
      - "Most Employees will likely need to be assigned to at least one other group"
      - "Notice the absence of an email field"
  - url: https://learning.sap.com/courses/configuring-essential-tasks-in-sap-commerce-cloud-via-the-backoffice-administration-cockpit/managing-user-access-via-type-based-access-rights
    quotes:
      - "In the event of a conflict, the permissions closest to the user in the hierarchy take precedence."
      - "then the access is denied for users and subgroups inheriting from both"
      - "The actions that can be granted or denied are Read, Change, Create, and Delete."
      - "Access to products in these catalog versions is controlled by an entry in the Personalization tab of a user or user group."
      - "by clicking the key icon in the edit user page"
  - url: https://help.sap.com/http.svc/pagecontent?deliverable_id=28123398&buildNo=6484&file_path=fad7365a115a4b09abf57a3b468dc8a2.html
    quotes:
      - "the permissions in the following order:"
      - "blocks the user from performing the operation"
      - "Do not use this account to edit content"
  - url: https://learning.sap.com/courses/expanding-upon-technical-essentials-of-sap-commerce-cloud/configuring-the-spring-security-framework-_baaef96e-f5b1-4d81-819f-9877712d43d3
    quotes:
      - "Based on assigned roles, users are granted access to specific HAC tabs or actions"
      - "You can locate these groups in Backoffice by searching for names that start with 'hac'"
  - url: https://userapps.support.sap.com/sap/support/knowledge/en/3673673
    quotes:
      - "Administrator account cannot access HAC unless multiple HAC-related user groups are manually assigned from Backoffice."
      - "ROLE_HAC_PLATFORM_SQLSCR?PTS"
  - url: https://help.sap.com/http.svc/pagecontent?deliverable_id=28123383&buildNo=6482&file_path=7a55c829c9554d50a35dde8ea82c97c1.html
    quotes:
      - "By convention, restrictions do not apply to admin users"
      - "Restrictions work on FlexibleSearch queries only"
  - url: https://help.sap.com/http.svc/pagecontent?deliverable_id=28123410&buildNo=4392&file_path=839cc5bf5f62462f9061424e0f6486b8.html
    quotes:
      - "you need to wait until applying configuration"
      - "By default, the feature only offers IAS user group mapping for"
      - "If you have already set up SSO in your commerce environment in your own way, please clean up"
  - url: https://userapps.support.sap.com/sap/support/knowledge/en/3394805
    quotes:
      - "Incorrect configuration of 'backOfficeLoginDisabled' property"
  - url: https://help.sap.com/http.svc/pagecontent?deliverable_id=28123383&buildNo=6482&file_path=190cb07604f445159a91f7952f17ec35.html
    quotes:
      - "It is also the only user for whom login is enabled by default."
order: 1
---

Start with what the person has to do:

| They need to | They need |
|---|---|
| Deploy, read logs, manage environments and domains | A **Cloud Portal** user with a role[^1] |
| Work on products, orders, customers or users | An employee account in **Backoffice**[^3] |
| Edit pages | The same kind of employee account, with rights to the content catalog in **SmartEdit**[^5] |
| Run scripts, clear caches, inspect the system | An employee account in a group for the **administration console** (hAC)[^6] |
| Add or change a tag | Access to the storefront's code repository, or to your tag manager. Neither is an SAP login |

## Cloud Portal

A Cloud Portal user is an SAP S-User ID with a role and a list of environments. A Customer System Administrator adds them under **User Management → Create**. They enter the ID, with a capital S, and an email address.[^2]

| Role | Can do |
|---|---|
| `CUSTOMER_SYS_ADMIN` | Everything a developer can, plus users, VPN and private network links |
| `CUSTOMER_DEVELOPER` | All pages and logs, but not user management |
| `CUSTOMER_LOG_VIEWER` | Logs only |
| `CUSTOMER_OBSERVABILITY_ANALYST` | Dynatrace performance monitoring only |
| `CUSTOMER_MERCHANDISER` | Basic environment information and merchandising tools |
| `CUSTOMER_SERVICE_AGENT` | Manual actions on transactions, such as refunds |
| `CUSTOMER_SOLR_ADMIN` | The Solr search console only |

The roles are SAP's list for customers. Any others you see belong to SAP's own staff.[^1]

A user entry holds one role, so someone who needs two gets two entries with the same ID. Two-factor sign-in is required for everybody. There is no reset for a lost phone: an administrator has to delete the user and create it again.[^2] Keep at least two administrators, or the only one who loses a phone has nobody to do that.

## Backoffice

Backoffice users are **employees**; shoppers are **customers**. Create an employee from the Employees page and give it an ID, a password and its groups. Then change **Disable Login** to false. It is true on every new account, and the person cannot log in until you do.[^3] A second property, `backOfficeLoginDisabled`, can also cause "Access denied".[^10]

New employees belong only to the general employee group and usually need another one before they can do anything useful.[^3] The form has no email field,[^3] so agree on a naming rule that lets you tell whose account is whose.

### How rights add up

Rights to read, change, create and delete are set for each type of data, normally on a group: open the group and click the key icon. When groups disagree, the one closest to the user wins. At equal distance, a denial wins.[^4] Adding a group can therefore take a right away. If someone loses access after a promotion, look for a deny in the new group.

Catalogs are controlled separately. A person sees only the catalog versions listed as readable, and changes only those listed as writable, in the **Personalization** tab of the user or a group.[^4]

## SmartEdit

SmartEdit checks catalog version, type, attribute and language, in that order, and stops at the first one that is missing.[^5] Someone who can open a page but not save should first get write access to the staged content catalog. SAP warns against editing content as `admin`.[^5]

## Administration console

Each tab or action in hAC is open to particular groups. Their names start with `hac`, so search for that in Backoffice.[^6] One of them covers SQL scripts,[^7] so treat hAC access as access to all the data. Do not give it to someone who only needs a report.

Search restrictions do not protect you either. They limit which rows a user finds, but members of `admingroup` are exempt.[^8]

## Single sign-on

Cloud Portal can connect Backoffice to SAP's Identity Authentication Service. By default it maps only one group, `admingroup`, so any other group needs its own mapping. The setting takes effect after a deployment, and an older custom single sign-on setup must be removed first.[^9]

## When someone leaves

Disabling one login leaves the rest working. Remove the Cloud Portal user, set **Disable Login** on the employee account, and take away repository and tag manager access. The built-in `admin` account is the only one enabled from the start,[^11] and teams often share it. Change its password if the person knew it.
