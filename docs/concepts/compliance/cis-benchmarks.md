---
title: "CIS Benchmarks"
group: "Security"
order: 5
summary: "What the CIS Benchmarks are, how to pick a level, which ones matter for a web server, and where the license and the scanning tools catch people out."
status: proven
checked: 2026-12-22
sources:
  - url: https://www.cisecurity.org/cis-benchmarks/cis-benchmarks-faq
    quotes:
      - "Available for more than 100 CIS Benchmarks across 25+ vendor product families"
      - "developed through a unique consensus-based process"
      - "generous volunteer efforts of subject matter experts, technology vendors, public and private community members"
      - "is considered a base recommendation that can be implemented fairly promptly and is designed to not have an extensive performance impact"
      - "is intended for environments where security is paramount"
      - "can have an adverse effect on your organization if not implemented appropriately or without due care"
      - "The STIG profile replaces the previous Level 3."
      - "we recommend applying CIS Benchmark guidance in a test environment first"
      - "CIS Benchmarks are distributed free of charge in PDF format."
      - "SecureSuite Members can also download CIS Benchmarks in additional formats"
  - url: https://www.cisecurity.org/cis-benchmarks
    quotes:
      - "Apache HTTP Server 2.4"
      - "Microsoft IIS 10"
      - "Oracle MySQL Community Server 8.4"
      - "NGINX (3.1.0"
      - "Ubuntu Linux 24.04 LTS"
      - "Microsoft Windows Server 2025"
      - "Kubernetes (2.1.0)"
      - "Amazon Web Services Foundations (7.1.0)"
  - url: https://www.cisecurity.org/terms-of-use-for-non-member-cis-products
    quotes:
      - "PDF versions of the CIS Benchmarks in accordance with the Creative Commons Attribution-NonCommercial-ShareAlike 4.0 International Public License"
  - url: https://learn.cisecurity.org/cis-cat-trial-terms
    quotes:
      - "have access at no cost to a limited version of CIS-CAT for internal, non-commercial use"
      - "use of CIS Resources on internal networks that are used for external commercial hosting"
      - "access to a limited number of CIS Security Benchmarks"
      - "may not include the most current release of any particular Benchmark"
      - "the incorporation of CIS Security Benchmarks into commercial products"
  - url: https://docs.aws.amazon.com/securityhub/latest/userguide/cis-aws-foundations-benchmark.html
    quotes:
      - "supports CIS AWS Foundations Benchmark versions 5.0.0, 3.0.0, 1.4.0, and 1.2.0"
  - url: https://learn.microsoft.com/en-us/azure/governance/policy/samples/cis-azure-2-0-0
    quotes:
      - "compliance in Azure Policy is only a partial view of your"
      - "the compliance standard includes controls that aren't addressed by any Azure Policy"
  - url: https://raw.githubusercontent.com/aquasecurity/kube-bench/main/README.md
    quotes:
      - "checks whether Kubernetes is deployed securely by running the checks documented in the"
      - "There is not a one-to-one mapping between releases of Kubernetes and releases of the CIS benchmark."
  - url: https://www.cisecurity.org/insights/blog/getting-to-know-the-cis-benchmarks
    quotes:
      - "FedRAMP and PCI DSS refer to the CIS Benchmarks as industry-recognized hardening standards."
      - "recognizes the CIS Benchmarks as an acceptable alternative to DISA STIGs"
      - "The rationale clarifies why it's important to implement the recommendation."
      - "The audit identifies how to prove that a recommendation has been implemented for an audit."
      - "the remediation discusses steps to implement the recommendation"
  - url: https://www.cisecurity.org/controls
    quotes:
      - "The CIS Controls consist of Safeguards that each require you to do one thing."
      - "The CIS 18 are prioritized, easy to understand"
  - url: https://codes.ohio.gov/ohio-revised-code/section-1354.03
    quotes:
      - "center for internet security critical security controls for effective cyber defense"
---

The CIS Benchmarks are free guides to the secure setup of specific products: which setting to change, to what value, and why. The Center for Internet Security publishes more than 100 of them, written by volunteer experts and vendors who must reach a consensus.[^1]

They are not a law or a certificate. They matter because other rules lean on them. CIS says that FedRAMP and [PCI DSS](doc:concepts/compliance/pci-dss) both refer to them as recognized hardening standards.[^8] If an auditor asks how you harden servers, "we follow the CIS Benchmark for this system, with these exceptions" is an answer they can check.

## Which ones matter for a website

The list includes the web servers NGINX, Apache and IIS, databases such as MySQL, the common Linux and Windows server systems, Kubernetes and the large clouds.[^2] Start with the layer you control. On a virtual server that is the operating system, the web server and the database. On a managed host or a site builder it may be nothing, because the host sets all of it.

The benchmarks cover the platform, not your application. A server can pass every check and still run a plugin with a [cross-site scripting](doc:concepts/security/xss-prevention) hole.

## Choose a level

Every recommendation belongs to at least one profile:[^1]

| Profile | Meant for |
|---|---|
| Level 1 | A base for ordinary systems. Quick to apply, and should not slow things down much |
| Level 2 | Systems where security comes first. It can do harm if applied without care |
| STIG | Systems that must follow a STIG, the US military's setup guide. It replaced the old Level 3 |

Begin with Level 1. CIS advises a test environment first, whichever level you choose.[^1] That applies above all to a web server, where a stricter file permission or a disabled module can take the site down.

Each recommendation explains its reason, how to check it and how to fix it.[^8] Read the reason before you apply the fix. When a setting does not suit you, write down why. A documented exception is normal, and a silent one is a finding.

## The free license has limits

The PDFs are free under a Creative Commons license that allows only non-commercial use.[^3] Other formats, such as Word, Excel and XML, are for members of its SecureSuite program.[^1]

CIS-CAT Lite, the free scanner, is for internal, non-commercial use and covers a limited number of benchmarks, not always in their latest release. Its terms rule out networks used for commercial hosting, and building the benchmarks into a commercial product.[^4] An agency or host that sells hardening as a service should read the terms, or ask CIS, before it relies on the free versions.

## What scanners miss

- **Old versions.** On December 22, 2026, CIS listed version 7.1.0 of its AWS benchmark, while AWS Security Hub supported nothing newer than 5.0.0.[^2][^5] Note which version a report used.
- **Partial checks.** Microsoft says that a "compliant" result in Azure Policy is only a partial view, because some recommendations have no automatic check.[^6]
- **Mismatched releases.** kube-bench runs the Kubernetes checks, but its authors note that benchmark releases do not match Kubernetes releases one to one.[^7]

A perfect score is therefore not proof of a secure system, and a lower one with sound exceptions can be the better result. Repeat the scan after every major upgrade, because a new release can have its own benchmark.

## Benchmarks and Controls are different things

The CIS Controls are a separate document: a prioritized list of security practices for a whole organization, made of single-task safeguards.[^9] The benchmarks are settings for one product. Ohio's data breach law, for example, names the Controls and not the benchmarks.[^10] The page on the [NIST framework](doc:concepts/compliance/nist-cybersecurity-framework#who-has-to-use-it) explains that law.
