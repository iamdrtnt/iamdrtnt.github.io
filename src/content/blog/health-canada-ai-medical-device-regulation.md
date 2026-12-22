---
title: "Health Canada and medical AI: what a device licence does and does not tell you"
description: "When does clinical AI software count as a medical device in Canada, what does Health Canada review before licensing it, and what must a clinic still check for itself?"
publishDate: 2026-12-22
category: Artificial Intelligence
tags: ["Medical AI", "Patient safety", "Medical device regulation", "Health Canada"]
featured: false
seoTitle: "Health Canada AI medical device rules: what clinics should check"
seoDescription: "When AI software is a medical device in Canada, how Health Canada classifies and licenses it, and what a clinic still needs to verify before relying on it."
draft: true # Set to false after adding the cover image and coverImage block.
takeaways:
  - "Software with a medical purpose can be a medical device. Class II to IV devices need a Health Canada licence, which you can look up in MDALL."
  - "Some decision-support tools, AI scribes and general chatbots may sit outside device licensing, so a missing licence is not a safety signal either way."
  - "A licence covers the manufacturer’s stated intended use. Local performance, workflow and privacy remain the clinic’s responsibility."
---

Suppose a hypothetical family practice is offered software that reads smartphone photos of skin lesions and flags those that may need a dermatology referral. The vendor says the product is “Health Canada approved.” Before anyone relies on that statement, it helps to know what it could mean, how to check it and what it leaves unanswered.

The short answer is that Health Canada regulates software as a medical device when the software has a medical purpose, such as analyzing images or supporting a diagnosis, and is sold in Canada. Higher-risk devices (Class II, III and IV) need a medical device licence before they can be sold, and machine learning-enabled devices face additional expectations about data, bias and transparency. A licence is an important starting point. It does not show that the tool will perform well with a particular clinic’s patients, fit its workflow or meet its privacy obligations, and many AI tools that clinicians now use fall outside device licensing altogether.

## When clinical software counts as a medical device

Health Canada’s guidance on software as a medical device (SaMD) describes software as a device when its intended use includes a medical purpose and it achieves that purpose without being part of a hardware device. In practice, the guidance points to two broad kinds of medical purpose: acquiring, processing or analyzing a medical image or a signal from a diagnostic device, and supporting or recommending the prevention, diagnosis or treatment of a disease or condition. [Health Canada, SaMD definition and classification](https://www.canada.ca/en/health-canada/services/drugs-health-products/medical-devices/application-information/guidance-documents/software-medical-device-guidance-document.html)

The same guidance lists software that is generally not regulated as a device. Examples include software for administrative support of a facility, scheduling and other communication or workflow tools, general wellness apps and electronic records that let people view their own health information. Health Canada also states that it currently regulates software that is *sold*, which generally involves a transfer of ownership, such as downloading an app from an online store.

### The decision-support exclusion

Clinical decision support can fall outside device regulation, but only when it meets four criteria together. It must not analyze images or device signals. It must only display, analyze or print medical information, such as guidelines or drug labelling. It must support, rather than drive, decisions that do not call for immediate action. It must not replace the clinician’s judgement, which means the user can independently review the basis for the recommendation. Health Canada describes these criteria as a starting point for analysis rather than a rigid test. [Health Canada, SaMD definition and classification](https://www.canada.ca/en/health-canada/services/drugs-health-products/medical-devices/application-information/guidance-documents/software-medical-device-guidance-document.html)

The fourth criterion matters most for AI. A tool that shows which guideline it applied lets a clinician check its reasoning. A model that produces a risk score from patterns no clinician could reconstruct is harder to review independently. The software in the opening example analyzes images, so on the guidance’s own terms it would not meet the first criterion.

## How risk class shapes Health Canada’s review

Canada groups medical devices into four classes by expected risk to health and safety, from Class I (lowest) to Class IV (highest). Class II, III and IV devices need a medical device licence before they can be sold or imported. Class I devices do not need a device licence. Instead, the companies that import or sell them generally need a medical device establishment licence. [Health Canada, about medical devices](https://www.canada.ca/en/health-canada/services/drugs-health-products/medical-devices/about-medical-devices.html)

For software, the class depends on the manufacturer’s stated intended use. The SaMD guidance weighs how significant the information is to the decision (whether it treats or diagnoses, drives management or informs it) and how serious the condition is. Health Canada’s classification examples include software that analyzes digital mammograms after a radiologist’s review to flag regions of interest (Class II), software that predicts diabetes risk to support diagnosis (Class II) and image analysis that informs treatment decisions in acute stroke (Class III). [Health Canada, SaMD classification examples](https://www.canada.ca/en/health-canada/services/drugs-health-products/medical-devices/application-information/guidance-documents/software-medical-device-guidance/examples.html)

### What the machine learning guidance adds

Health Canada’s pre-market guidance for machine learning-enabled medical devices covers licence applications for Class II to IV devices. Manufacturers are expected to show that their data are adequately representative of the Canadian population and clinical practice, describe how they controlled dataset bias and report performance for relevant subgroups, applying sex- and gender-based analysis. Class III and IV applications should include clinical validation evidence, and the validation population should be independent of the development data. Labelling should state that the device uses machine learning and describe its performance, limitations and known failure modes. [Health Canada, pre-market guidance for machine learning-enabled medical devices](https://www.canada.ca/en/health-canada/services/drugs-health-products/medical-devices/application-information/guidance-documents/pre-market-guidance-machine-learning-enabled-medical-devices.html)

The guidance also describes a predetermined change control plan. It lets a manufacturer obtain authorization in advance for specified model updates, with defined performance limits and methods for assessing each change. Changes made under the plan must stay within the licensed intended use. A change to the conditions, purposes or uses still requires a licence amendment.

## How to check a licence

The Medical Devices Active Licence Listing (MDALL) is Health Canada’s public database of licensed Class II, III and IV devices. It can be searched by company, licence or device name. Class I devices and devices used under investigational testing do not appear in it. [Health Canada, MDALL](https://www.canada.ca/en/health-canada/services/drugs-health-products/medical-devices/licences/medical-devices-active-licence-listing.html)

A useful check goes beyond finding the product name. Ask the vendor for the licence number and the intended use in the labelling, then compare it with what the clinic plans to do. A tool licensed to flag images for a specialist’s review is a different proposition from one used to decide who does not need referral. The same question applies to the patient group, the type of input and whether the output is meant for clinicians or for patients.

## What a licence leaves to the clinic

Regulatory review assesses the evidence a manufacturer submits for its intended use. That evidence may come from settings that differ from yours. An analysis of 521 artificial intelligence and machine learning devices authorized by the US Food and Drug Administration found that 226 (43%) lacked published clinical validation data, and only 22 had been validated in randomized controlled trials. The study examined US authorizations, so its figures do not describe Canadian licences directly. It illustrates that authorization and published evidence of clinical performance are separate questions. [Chouffani El Fassi and colleagues, Nature Medicine](https://www.nature.com/articles/s41591-024-03203-3)

Canadian legal scholars have raised related concerns. Writing in *Healthcare Policy*, Da Silva and colleagues noted that manufacturers initially select a device’s risk class, that lower-risk devices can reach the market with limited evidence and that the decision-support exclusion leaves much AI software outside licensing. Health Canada’s machine learning guidance postdates their analysis and addresses some of these issues, but the point about local evidence still stands. [Da Silva and colleagues, Healthcare Policy](https://www.longwoods.com/content/26824/print)

A clinic can therefore treat a licence as one input to its own evaluation. Check how the tool performs with the clinic’s patients and inputs, including how often it cannot return a result. Decide who reviews outputs and who acts on them. Our Journal articles on [why the test setting matters for medical AI](/blog/where-a-medical-ai-model-is-tested/) and on [AI in primary care and patient safety](/blog/ai-in-primary-care-patient-safety/) describe what that local evaluation can include.

### Report problems after deployment

Licensing is not the end of oversight. Since December 16, 2019, hospitals in Canada have had to report serious medical device incidents to Health Canada in writing within 30 calendar days of first documenting them. Reportable incidents include those that led to death or a serious deterioration in health, or could have. Private clinics, long-term care facilities and individual health professionals are encouraged to report device problems voluntarily. Because these rules apply to medical devices, they cover software that is regulated as a device. [Health Canada, mandatory reporting by hospitals](https://www.canada.ca/en/health-canada/services/drugs-health-products/medeffect-canada/adverse-reaction-reporting/mandatory-hospital-reporting/drugs-devices/guidance.html) · [Health Canada, reporting by health care providers](https://www.canada.ca/en/health-canada/services/drugs-health-products/medeffect-canada/adverse-reaction-reporting/medical-device/health-care-providers.html)

## AI tools outside device licensing

Many tools now entering practice may not be licensed devices at all. A general-purpose chatbot is generally not sold for a medical purpose. An ambient AI scribe drafts documentation, and whether a particular product is a device depends on the intended use its manufacturer states. In British Columbia, the College of Physicians and Surgeons’ guideline on ethical principles for AI notes that Health Canada’s framework focuses on the development and sale of AI devices and does not regulate how individual providers use publicly available tools, including large language models. The guideline tells physicians to use only Health Canada–approved machine learning-enabled devices, to understand their classification, evidence and limits, and to apply their own clinical judgement. It states that responsibility for patient care decisions rests principally with the physician. [College of Physicians and Surgeons of British Columbia, ethical principles for AI in medicine](https://www.cpsbc.ca/files/pdf/CPSBC-PG-Artificial-Intelligence.pdf)

For tools such as AI scribes, the main safeguards come from professional and privacy obligations. The Canadian Medical Protective Association advises physicians to review AI-drafted notes for accuracy, obtain and document patient consent before recording, check whether data leave Canada and review vendor contracts for privacy, deletion and breach reporting. Doctors of BC similarly recommends a privacy impact assessment and manual review of AI-generated notes for clinics in private practice. [CMPA, AI scribes FAQ](https://www.cmpa-acpm.ca/en/advice-publications/browse-articles/2023/ai-scribes-answers-to-frequently-asked-questions) · [Doctors of BC, practical considerations for AI scribes](https://www.doctorsofbc.ca/advice-support/doctors-technology-office/artificial-intelligence-technologies/practical-considerations-using-ai-scribes)

## Conclusion

“Health Canada approved” can mean something specific: a licensed Class II to IV device, listed in MDALL, reviewed for a stated intended use, with machine learning-specific expectations about data, bias and labelling. It does not establish how well the tool will work in a given clinic, and the absence of a licence may simply mean that the software falls outside device regulation. The evidence on this point has limits. The clearest data on gaps between authorization and published validation come from the United States, and a comparable published analysis of AI devices licensed in Canada was not identified for this article. Until that evidence grows, a clinic considering an AI tool needs both the regulatory check and its own evaluation of performance, oversight and privacy.

## Further reading

- [Health Canada, Software as a Medical Device: definition and classification](https://www.canada.ca/en/health-canada/services/drugs-health-products/medical-devices/application-information/guidance-documents/software-medical-device-guidance-document.html) — the criteria for when software is a device and how it is classified.
- [Health Canada, pre-market guidance for machine learning-enabled medical devices](https://www.canada.ca/en/health-canada/services/drugs-health-products/medical-devices/application-information/guidance-documents/pre-market-guidance-machine-learning-enabled-medical-devices.html) — expectations for data, bias, validation, labelling and change control plans.
- [Medical Devices Active Licence Listing](https://www.canada.ca/en/health-canada/services/drugs-health-products/medical-devices/licences/medical-devices-active-licence-listing.html) — the public search for licensed Class II to IV devices.
- [College of Physicians and Surgeons of British Columbia, ethical principles for AI in medicine](https://www.cpsbc.ca/files/pdf/CPSBC-PG-Artificial-Intelligence.pdf) — professional expectations for BC physicians using AI tools.
