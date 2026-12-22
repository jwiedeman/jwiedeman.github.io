---
title: "FERPA (education)"
group: "Privacy: United States"
order: 14
terms: ["FERPA"]
summary: "Which school web pages hold education records, what vendors and tags may receive, and what happens when a school gets it wrong."
status: proven
checked: 2026-12-22
sources:
  - url: https://www.ecfr.gov/current/title-34/subtitle-A/part-99
    quotes:
      - "this part applies to an educational agency or institution to which funds have been made available under any program administered by the Secretary"
      - "Maintained by an educational agency or institution or by a party acting for the agency or institution."
      - "is linked or linkable to a specific student that would allow a reasonable person in the school community"
      - "A personal identifier, such as the student's social security number, student number, or biometric record"
      - "shall provide a signed and dated written consent before an educational agency or institution discloses personally identifiable information"
      - "Specify the records that may be disclosed"
      - "Identifies and authenticates a particular person as the source of the electronic consent"
      - "Performs an institutional service or function for which the agency or institution would otherwise use employees"
      - "Is under the direct control of the agency or institution with respect to the use and maintenance of education records"
      - "whom the agency or institution has determined to have legitimate educational interests"
      - "Is subject to the requirements of § 99.33(a) governing the use and redisclosure"
      - "improperly rediscloses personally identifiable information from education records in violation of § 99.33"
      - "A parent's or eligible student's right to refuse to let the agency or institution designate any or all of those types of information about the student as directory information"
      - "Eligible student means a student who has reached 18 years of age or is attending an institution of postsecondary education."
      - "Withhold further payments under any applicable program"
      - "access to personally identifiable information from education records for at least five years"
      - "the student's name; address; telephone listing; electronic mail address; photograph"
  - url: https://studentprivacy.ed.gov/sites/default/files/resource_document/file/Student%20Privacy%20and%20Online%20Educational%20Services%20%28February%202014%29_0.pdf
    quotes:
      - "Metadata that have been stripped of all direct and indirect identifiers are not considered protected information under FERPA because they are not PII."
      - "including school and most geographic information"
      - "the provider may not use data about individual student preferences gleaned from scanning student content to target ads to individual students"
      - "neither FERPA nor the PPRA absolutely prohibits them from allowing providers to serve generalized, non-targeted advertisements"
      - "schools and districts should exercise caution when entering into Click-Wrap agreements that allow for amendment without notice"
      - "there is no universal answer to this question"
  - url: https://www.everycrsreport.com/files/2026-06-05_R46799_ab046875ffe38de60406c87fb0aa78a0fbb1ba84.html
    quotes:
      - "FERPA does not contain a private right of action authorizing individuals such as parents or students to initiate a lawsuit"
      - "The Student Privacy Policy Office in ED reviews and investigates complaints and violations of FERPA."
  - url: https://www.law.cornell.edu/uscode/text/20/1232h
    quotes:
      - "Activities involving the collection, disclosure, or use of personal information collected from students for the purpose of marketing or for selling that information"
      - "to opt the student out of participation in an activity described in subparagraph (C)"
      - "The local educational agency shall directly notify the parent of a student, at least annually at the beginning of the school year"
---

FERPA protects education records, not everything on a school's website. It applies to schools, districts and colleges that receive funds from the US Department of Education (34 CFR § 99.1).[^1] The public pages of a school site mostly fall outside it. The student portal, the learning platform and any page that shows grades, schedules or accounts fall inside, and so does what their tags send out.

## Which pages and data are covered

An education record is directly related to a student and is kept by the school or by someone acting for it, which includes a software vendor. Information from it is protected when it names a student or can be linked to one with reasonable certainty, for example through a student number (§ 99.3).[^1]

Usage data follows the same test. Department of Education guidance from 2014 says that metadata stripped of all direct and indirect identifiers is not protected.[^2] Stripping means more than dropping the name: its example also removes the school and most location data.[^2] A tag in a logged-in portal that sends a user ID along with the title of a course page has not done that. Whether a particular service holds protected data has "no universal answer", in the guidance's words,[^2] so each tool needs its own look.

## What a vendor or tag may receive

Without an exception, disclosure needs signed and dated consent that names the records, the purpose and the recipient (§ 99.30). An electronic form can work, but it has to authenticate the person.[^1] Consent comes from the parent, or from the student once they are 18 or in college.[^1] A cookie banner does none of this.

Most school software relies on the "school official" exception instead (§ 99.31(a)(1)). The vendor must do a job the school would otherwise use its own employees for, and must be under the school's direct control in how it uses and keeps the records. It also needs a legitimate educational interest in the records it sees, and may not pass them on freely.[^1]

That is where advertising tags fail. A vendor acting as a school official cannot use protected data to target ads at individual students. General ads that are the same for everyone are not banned.[^2] An ad network that reuses data for its own purposes is not under the school's direct control, so keep its tags off logged-in pages.

The guidance also warns about click-through terms that the vendor can change without notice, because the school must keep direct control of the records.[^2] A teacher who signs up alone for a free tool can cause exactly this.

## Publishing names and photos

A school may publish "directory information", such as names, photos, email addresses and honors, without individual consent. First it must give public notice of what it treats as directory information, and give parents or adult students time to refuse (§ 99.37).[^1] Whoever runs the website needs that opt-out list before posting a team photo or an honor roll.

## If a school gets it wrong

Families cannot sue under FERPA. The Department's Student Privacy Policy Office investigates complaints.[^3] The final sanction is loss of federal funding, and a vendor that improperly passes on records must be shut out of that school's records for at least five years (§ 99.67).[^1]

Other laws reach the same sites. The Protection of Pupil Rights Amendment requires school districts to notify parents each year of activities that collect student information for marketing or sale, and to let them opt out (20 U.S.C. § 1232h(c)).[^4] A commercial provider whose service is used by children under 13 may also have to follow [COPPA](doc:concepts/compliance/coppa).
