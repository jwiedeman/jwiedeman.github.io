---
title: Acquia
summary: A company that hosts and supports Drupal for large organizations. Most Acquia questions are either about Drupal or about the Cloud Platform hosting around it.
status: proven
checked: 2026-12-22
recheck: 2027-04-17
sources:
  - url: https://docs.acquia.com/acquia-cloud-platform/overview
    quotes:
      - 'Cloud Platform is a Drupal-tuned application lifecycle management suite'
      - 'Cloud Platform is the name of a major update to Cloud Classic'
      - 'non-Kubernetes version of Cloud Platform is referred to as the Cloud Classic infrastructure'
  - url: https://dri.es/about
    quotes:
      - 'the Founder of Drupal'
      - 'In 2007, I co-founded Acquia'
      - 'In 2019, Vista acquired a majority stake in Acquia'
  - url: https://docs.acquia.com/source-cms/source-cms-product-guide
    quotes:
      - 'Customers cannot access or modify the underlying Drupal code.'
      - 'Customers cannot install contributed modules from Drupal.org.'
      - 'enterprise-grade SaaS platform'
  - url: https://docs.acquia.com/acquia-cloud-platform/key-concepts-cloud-platform
    quotes:
      - 'You are responsible for managing your application, while Acquia manages your infrastructure.'
      - 'No write permissions for'
      - 'Full control over the Drupal docroot'
      - 'Cloud Platform provides a separate infrastructure for databases and file directories for each application environment.'
      - 'An environment deploying a branch immediately receives any code committed to that branch.'
  - url: https://docs.acquia.com/acquia-cloud-platform/cloud-platform-architecture-and-key-concepts
    quotes:
      - 'hosted in the Amazon Web Services (AWS) cloud environment'
      - 'Regional reverse proxy caching and load balancing infrastructure (Nginx and Varnish®)'
  - url: https://docs.acquia.com/acquia-cloud-platform/views-and-visits-usage-limits-and-overages
    quotes:
      - 'Acquia calculates monthly usage based on requests made to the Content Management System (CMS) measured by Views and Visits.'
      - 'If traffic is less than 30% over your selected subscription limit, you are not charged overages.'
      - 'for the first three months of production traffic in the initial term of a Cloud Platform'
  - url: https://docs.acquia.com/service-offerings/acquia-products-and-supporting-software-end-life-schedule
    quotes:
      - 'All existing Acquia Personalization customers are advised to begin planning their migration to Conversion Optimization powered by Wingify'
      - 'January 31, 2026'
  - url: https://docs.acquia.com/acquia-cloud-platform/announcement/2026-11-17/101686-ubuntu-2204-reaches-end-life-cloud-platform-17-april-2027
    quotes:
      - 'Applications that have not been upgraded to Ubuntu 24.04 by 17 April 2027 will be upgraded by Acquia.'
      - 'Acquia will begin upgrading production environments on 26 April 2027'
      - 'All applications on Cloud Next infrastructure must be running Ubuntu 24.04'
  - url: https://docs.acquia.com/service-offerings/cloud-platform-product-guide
    quotes:
      - 'Acquia released an enhanced version of Cloud Platform named “Cloud Next”'
      - 'any customer who has exceeded their Traffic Entitlement in any 4 or more of the most recent 12 months must upgrade their Traffic Entitlement'
      - 'The Cloud Platform Essential Package is a resource-based entitlement model'
      - 'Each Cloud Platform subscription includes a traffic capacity entitlement'
  - url: https://www.drupal.org/api-d7/node.json?field_project_machine_name=acquia_lift
    quotes:
      - 'Acquia Lift has reached End of Life'
      - 'After Jan 31st 2026, Personalization will no longer be available.'
---

Acquia sells hosting, support and add-on products for Drupal. Dries Buytaert, who created Drupal, co-founded the company in 2007, and Vista Equity Partners bought a majority stake in 2019.[^2] It is a separate thing from Drupal itself: the same Drupal site can run on another host.

## Which Acquia product a site is on

| Product | What it is | What you can change |
|---|---|---|
| Cloud Platform | Managed hosting for a Drupal site you build and maintain[^1] | Everything in your Drupal code, but not the server configuration[^4] |
| Source CMS | Drupal run by Acquia as a finished service | Settings, content and components. No access to the Drupal code and no modules from drupal.org[^3] |

This book is mostly about Cloud Platform. When a page says to install a module, that does not work on Source CMS.

Cloud Platform itself comes in two generations. The older one is now called **Cloud Classic**, and "Cloud Platform" is the newer one, which runs on Kubernetes.[^1] Some limits and settings differ, so check which one a help article describes. Some articles call the newer generation Cloud Next.[^9]

## What Acquia handles and what stays with you

Acquia runs the servers. You run the site: Drupal updates, modules, custom code and debugging are your job.[^4] You need developers who know Drupal, in-house or at an agency.

- The hosting is on Amazon Web Services, with Varnish storing pages in front of Drupal.[^5] Much of what is odd about an Acquia site comes from that layer. See [common problems](doc:acquia/troubleshoot/common-problems).
- Development, staging and production each have their own database and files. Code travels by Git: if an environment is set to deploy a branch, anything committed to that branch goes live there at once.[^4]
- You control the web root, including `.htaccess`, but cannot edit `php.ini`, `my.cnf` or the Apache configuration.[^4]

## What it costs you to grow

Each Cloud Platform subscription includes an amount of monthly traffic,[^9] counted as **Views** and **Visits**. You are not charged extra until traffic is 30% over your plan, or at all during the first three months of production traffic in your first term.[^6] The 30% is not a free upgrade: if you go over the plan itself in four or more of the last twelve months, you must move to a bigger one at renewal or when a new contract term starts.[^9] The Essential package also has fixed capacity limits.[^9]

The count is made on the server and will not match your web analytics. [Why the numbers differ](doc:acquia/troubleshoot/common-problems#views-do-not-match-analytics) matters before a contract renewal.

## Changes to plan for

- **Acquia Personalization** (earlier named Lift) was retired on January 31, 2026.[^10] Acquia points customers to Conversion Optimization, which is a Wingify product.[^7] Remove leftover Personalization code.
- **Ubuntu 22.04** is being removed from the newer Cloud Platform. April 17, 2027 is the last day to upgrade to 24.04 yourself. After that Acquia upgrades whatever is left, with production environments starting April 26.[^8]

## Where to look

- To add a tag, start with [scripts and tags](doc:acquia/setup/add-scripts).
- To give someone access, first decide [which login they need](doc:acquia/admin/access-overview).
- For content, themes, modules and editor accounts, use the [Drupal book](doc:drupal).
