---
title: "California IoT security law"
group: "Security"
order: 11
summary: "What California requires of companies that make internet-connected devices: reasonable security, no shared default password, and a labeling option added in 2023."
status: proven
checked: 2026-12-22
sources:
  - url: https://california.public.law/codes/civil_code_section_1798.91.04
    quotes:
      - "shall equip the device with a reasonable security feature or features that are all of the following"
      - "Appropriate to the nature and function of the device."
      - "Appropriate to the information it may collect, contain, or transmit."
      - "if a connected device is equipped with a means for authentication outside a local area network, it shall be deemed a reasonable security feature"
      - "Subject to all of the requirements of subdivision (a)"
      - "The preprogrammed password is unique to each device manufactured."
      - "requires a user to generate a new means of authentication before access is granted to the device for the first time"
      - "Meets or exceeds the baseline product criteria of a NIST conforming labeling scheme."
      - "includes a third-party test, inspection, or certification"
      - "Bears the binary label"
      - "updated Jan. 1, 2023"
  - url: https://california.public.law/codes/civil_code_section_1798.91.05
    quotes:
      - "capable of connecting to the internet, directly or indirectly, and that is assigned an internet protocol address or Bluetooth address"
      - "connected devices that are sold or offered for sale in California"
      - "does not include a contract only to purchase a connected device, or only to purchase and brand a connected device"
      - "published by the National Institute of Standards and Technology (NIST) on February 4, 2022"
      - "Recommended Criteria for Cybersecurity Labeling for Consumer Internet of Things (IoT) Products"
  - url: https://california.public.law/codes/civil_code_section_1798.91.06
    quotes:
      - "related to unaffiliated third-party software or applications that a user chooses to add"
      - "upon a provider of an electronic store, gateway, marketplace"
      - "the ability to modify the software or firmware running on the device at the user’s discretion"
      - "the functionality of which is subject to security requirements under federal law"
      - "with respect to any activity regulated by those acts"
      - "shall not be construed to provide a basis for a private right of action"
      - "The Attorney General, a city attorney, a county counsel, or a district attorney shall have the exclusive authority to enforce this title."
      - "This title shall become operative on January 1, 2020."
  - url: https://advertisinglaw.fkks.com/post/102h7cr/california-passes-new-connected-device-cybersecurity-law
    quotes:
      - "SB 327 also omits mention of any specific penalties for violations."
  - url: https://www.govbuddy.com/california/bills/sb-898/
    quotes:
      - "it did not become law"
      - "Held in committee and under submission"
  - url: https://apcp.assembly.ca.gov/media/1185
    quotes:
      - "clearly disclose their minimum guaranteed support timeframes at the point of purchase"
---

This law covers hardware makers, not websites. Since January 1, 2020,[^3] anyone who manufactures an internet-connected device sold or offered for sale in California must build in reasonable security (Civil Code §§ 1798.91.04 to 1798.91.06, known as SB 327).[^4] If you only run a website, the rules that apply to you are elsewhere; start with [security headers](doc:concepts/security/security-headers).

## Who and what is covered

A connected device is any physical object that can reach the internet, directly or indirectly, and has an IP or Bluetooth address. A Bluetooth-only gadget that connects through a phone counts.[^2]

The manufacturer is whoever makes the device, or contracts to have it made. Only buying a finished device, or buying it and adding your brand, does not make you the manufacturer.[^2] A retailer selling a relabeled camera is outside the law; a company that commissions its own camera from a factory is inside it.

## What the device needs

The security must suit what the device does and the information it holds, and must protect both from unauthorized access. The law does not list features, with one exception. If people can sign in to the device from outside the local network, either of these is treated as reasonable:[^1]

- a preset password that is different on every unit, or
- a setup step that makes the owner create new credentials before first use

One password shared by a whole product line meets neither. A unique password does not settle everything either: that rule is still "subject to" the general duty,[^1] so an unprotected debug port or an open cloud API is still a risk.

Since January 1, 2023 a manufacturer can choose another way to comply. The device must meet the baseline criteria of a labeling scheme that follows NIST's 2022 paper on consumer IoT labels, pass a third-party assessment, and carry the label.[^1][^2]

## What is left out

Under § 1798.91.06, the law puts no duty on:[^3]

- manufacturers, for unaffiliated software the owner chooses to install
- app stores and marketplaces, to check compliance
- manufacturers, to stop owners from changing the firmware

It also does not apply to devices whose security is regulated under federal law, or to activity regulated by HIPAA or California's medical confidentiality act.[^3]

## Enforcement

The attorney general, city attorneys, county counsels and district attorneys can enforce it. Individuals cannot sue under it.[^3] The law firm Frankfurt Kurnit noted when it passed that it names no specific penalty.[^4]

Nothing here requires security updates for a set number of years. A 2026 bill, SB 898, would have made manufacturers state a minimum support period at the point of sale.[^6] It stopped in committee in August 2026 and did not become law.[^5]
