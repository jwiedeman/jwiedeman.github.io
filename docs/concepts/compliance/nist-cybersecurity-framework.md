---
title: "NIST Cybersecurity Framework"
group: "Security"
order: 4
summary: "What version 2.0 of the NIST framework contains, who has to use it, how to put it into practice in five steps, and which parts fit a website."
status: proven
checked: 2026-12-30
sources:
  - url: https://nvlpubs.nist.gov/nistpubs/CSWP/NIST.CSWP.29.pdf
    quotes:
      - "The CSF Core components are a hierarchy of Functions, Categories, and Subcategories"
      - "An organization can have as many Organizational Profiles as desired, each with a different scope."
      - "Gather the information needed to prepare the Organizational Profile."
      - "Analyze the gaps between the Current and Target Profiles, and create an action plan."
      - "Implement the action plan, and update the Organizational Profile."
      - "NIST CSWP 29 February 26, 2024"
      - "organizations of all sizes and sectors"
      - "GOVERN, IDENTIFY, PROTECT, DETECT, RESPOND, and RECOVER — organize cybersecurity outcomes at their highest level"
      - "These outcomes are not a checklist of actions to perform"
      - "It does not prescribe outcomes nor how they may be achieved."
      - "A CSF Organizational Profile describes an organization’s current and/or target cybersecurity posture"
      - "Partial (Tier 1), Risk Informed (Tier 2), Repeatable (Tier 3), and Adaptive (Tier 4)"
      - "Tiers should complement an organization’s cybersecurity risk management methodology rather than replace it"
      - "GOVERN is in the center of the wheel because it informs how an organization will implement the other five Functions"
      - "GV.SC-04: Suppliers are known and prioritized by criticality"
      - "PR.AA-05: Access permissions, entitlements, and authorizations are defined in a policy, managed, enforced, and reviewed"
      - "PR.PS-02: Software is maintained, replaced, and removed commensurate with risk"
      - "DE.CM-06: External service provider activities and services are monitored to find potentially adverse events"
      - "ID.RA-08: Processes for receiving, analyzing, and responding to vulnerability disclosures are established"
      - "RC.RP-03: The integrity of backups and other restoration assets is verified before using them for restoration"
  - url: https://www.nist.gov/cyberframework/faqs
    quotes:
      - "NIST is not a regulatory agency, and most organizations use the CSF on a voluntary basis."
      - "made the Framework mandatory for U.S. Federal Government agencies"
      - "some companies require the CSF for their customers or within their supply chain"
      - "NIST does not offer certifications or endorsements of CSF-related products, implementations, or services"
  - url: https://codes.ohio.gov/ohio-revised-code/section-1354.02
    quotes:
      - "is entitled to an affirmative defense to any cause of action sounding in tort"
      - "Create, maintain, and comply with a written cybersecurity program"
      - "alleges that the failure to implement reasonable information security controls resulted in a data breach"
  - url: https://codes.ohio.gov/ohio-revised-code/section-1354.03
    quotes:
      - "framework for improving critical infrastructure cybersecurity"
      - "shall reasonably conform to the revised framework not later than one year after the publication date stated in the revision"
      - "center for internet security critical security controls for effective cyber defense"
      - "27000 family - information security management systems"
  - url: https://csrc.nist.gov/news/2026/nist-privacy-framework-1-1
    quotes:
      - "NIST has finalized its update to the NIST Privacy Framework (PF), a voluntary tool"
      - "December 08, 2026"
---

The NIST Cybersecurity Framework is a list of security results that an organization can aim for, published by the US standards institute for organizations of any size or sector. It says what good looks like, not how to get there. The current version is 2.0, dated February 26, 2024. It has three components: the Core, which is the list of results under six functions; Profiles, which record where you are and where you want to be; and Tiers, which describe how rigorous your risk management is.[^1]

## Who has to use it

US federal agencies must, under Executive Order 13800. For most others it is voluntary, though some companies require it in their supply chain.[^2]

There is no certificate. NIST does not certify or endorse products or implementations, so "NIST CSF certified" in a sales deck describes someone else's assessment or nothing at all.[^2]

It can still matter in court. Ohio gives a business a defense against tort claims that poor security caused a data breach, if it has a written security program that meets the terms of the statute.[^3] Reasonable conformity to the current NIST framework is one way to qualify, and so are the CIS Controls and the ISO 27000 family. When a framework is revised, the business has one year from the publication date to catch up.[^4] A program still built on version 1.1 is therefore a risk there. Other states' laws differ, so ask a lawyer before counting on one.

## The six functions

| Function | Question it answers |
|---|---|
| Govern | Who decides about security risk, and by what policy? |
| Identify | What do we have, and what could go wrong? |
| Protect | What safeguards are in place? |
| Detect | How would we notice an attack? |
| Respond | What do we do when it happens? |
| Recover | How do we get back to normal? |

Each function divides into categories and subcategories with codes such as `PR.AA-05`. Govern sits at the center because it shapes the other five.[^1]

## Apply it to a website

NIST warns that the results are not a checklist.[^1] A small team gets more from a few that fit than from a spreadsheet of all of them. These come from the framework itself, with our reading of each for a website:[^1]

| Code | What it means for a site |
|---|---|
| `GV.SC-04` | Keep a list of outside suppliers, including the vendors of tags and plugins, and know which could stop sales |
| `PR.AA-05` | Review who has admin rights in the CMS, tag manager, domain registrar and host |
| `PR.PS-02` | Update plugins and libraries, and remove the unused ones |
| `DE.CM-06` | Watch what third-party scripts do, not only your own servers |
| `ID.RA-08` | Give outsiders a way to report a security hole, and someone to read it |
| `RC.RP-03` | Check that a backup is intact before you restore from it |

The pages on [vulnerable dependencies](doc:concepts/security/dependency-vulnerabilities) and [security headers](doc:concepts/security/security-headers) cover the technical side.

## Profiles and tiers

A profile describes your security in the framework's terms, as it is now, as you want it, or both.[^1] The gap between the two is your plan. This is the most useful part for a small team, and one page is enough.

NIST describes putting the framework to work as five steps:[^1]

1. Set the scope of the profile. One site or one service is a valid scope.
2. Gather what you need, such as policies, priorities and known risks.
3. Write the profile for the results you selected, as it is now and as you want it.
4. Compare the two and make a prioritized action plan.
5. Carry out the plan and update the profile.

Tiers describe how rigorous your risk management is: Partial, Risk Informed, Repeatable and Adaptive, numbered 1 to 4. They support a risk method and do not replace one.[^1] Tier 4 is not the goal for everyone. Choose the tier your risks justify, because each step up costs time and money.

## When to choose something else

- For exact settings on a server, use the [CIS Benchmarks](doc:concepts/compliance/cis-benchmarks).
- To show customers independent proof, you need [SOC 2](doc:concepts/compliance/soc-2) or [ISO 27001](doc:concepts/compliance/iso-27001).
- If you take cards, [PCI DSS](doc:concepts/compliance/pci-dss) applies whatever else you use.
- For personal data, NIST has a separate Privacy Framework. Version 1.1, aligned with version 2.0 of this one, was finalized on December 8, 2026.[^5]
