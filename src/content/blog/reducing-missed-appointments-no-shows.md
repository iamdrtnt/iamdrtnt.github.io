---
title: "How to reduce missed appointments in healthcare: what the evidence shows"
description: "Missed appointments waste clinical time and can signal patients at risk. Here is what systematic reviews and trials show about reminders, scheduling models and AI no-show prediction."
publishDate: 2026-12-28
category: Healthcare Management
tags: ["Healthcare operations", "Patient access", "Primary healthcare", "Digital health"]
coverImage:
  src: /images/journal/reducing-missed-appointments-no-shows.webp
  alt: "A brushed-steel card holder with one empty slot beside four filled with white cards, next to a silver pocket watch on a charcoal surface."
  width: 1440
  height: 810
featured: false
seoTitle: "How to reduce patient no-shows: evidence for clinics and health systems"
seoDescription: "How common are patient no-shows, and what reduces them? Evidence on text reminders, message wording, open access scheduling and AI prediction for health managers."
draft: false
takeaways:
  - "Across 105 studies, the average no-show rate was about 23%, with wide variation by region and setting."
  - "Text message reminders improved attendance in randomized trials, and the wording of the message can change their effect."
  - "Open or advanced access scheduling reduced no-shows in many studies, mostly where baseline rates were high."
  - "AI no-show prediction is often weakly validated, and using it to overbook can lengthen waits for groups already at a disadvantage."
---

Every empty appointment slot is a small operational failure. A clinician’s time goes unused, another patient waits longer, and the person who did not attend may miss care they need. For clinic managers and health system leaders, the practical question is which interventions reliably reduce missed appointments and which only move the problem somewhere else.

The short answer is that reminders, especially text message reminders, have the strongest evidence for improving attendance. The wording of a reminder matters. Scheduling models that offer appointments closer to when patients want them can also help, particularly in services with high no-show rates. Predictive AI is promising but less mature. Using it to overbook needs careful checks for fairness and for its effect on the patients the clinic most needs to see.

## How common are missed appointments?

A missed appointment, often called a no-show or “did not attend”, is a booked visit that the patient neither attends nor cancels in time for the slot to be reused. Definitions vary between organizations, so comparisons across services need care.

A systematic review in *Health Policy* analyzed 105 studies on no-shows in appointment scheduling. It found an average no-show rate of about 23%. The highest regional average was in Africa at 43.0% and the lowest was in Oceania at 13.2%. The most common significant factors were a long lead time between booking and the appointment and a history of previous no-shows. Younger adults, people with lower socioeconomic status, people living farther from the clinic and people without private insurance were also more often associated with missed appointments. [Dantas and colleagues, Health Policy](https://econpapers.repec.org/RePEc:eee:hepoli:v:122:y:2018:i:4:p:412-421)

Those averages describe published studies, which are not a random sample of clinics. They are useful as a benchmark and less useful as a target. A service’s own rate, broken down by clinic, appointment type and lead time, is the better starting point.

## Why missed appointments matter beyond lost revenue

It is easy to treat no-shows purely as lost capacity or revenue. The evidence suggests they can also identify patients at higher clinical risk.

A national data linkage study in *BMC Medicine* followed 824,374 patients from 136 general practices in Scotland. Patients with four or more long-term conditions had a 70% higher risk of missing appointments than those with none. Patients who missed more than two appointments a year had a hazard of death from any cause about three times that of patients who missed none (hazard ratio 3.11). Among patients whose long-term conditions were only mental health conditions, the hazard ratio was 8.37. The authors describe missed appointments as a risk marker and note that the link is unlikely to be directly causal in most cases. [McQueenie and colleagues, BMC Medicine](https://bmcmedicine.biomedcentral.com/articles/10.1186/s12916-018-1234-0)

The management lesson is that a no-show policy should do more than fill slots. A patient who repeatedly misses visits may need outreach, a different appointment format or help with barriers such as travel. Policies that discharge or penalize repeat non-attenders may save capacity while removing contact with the people at greatest risk.

## Do appointment reminders reduce no-shows?

Reminders are the most studied intervention, and the evidence is reasonably consistent.

A Cochrane systematic review of 8 randomized controlled trials with 6,615 participants compared mobile phone text message reminders with no reminders and with other reminder types. Text reminders improved attendance compared with no reminder (risk ratio 1.14, 95% CI 1.03 to 1.26; moderate-certainty evidence). Attendance was 67.8% with no reminder, 78.6% with text reminders and 80.3% with phone call reminders. Text and phone call reminders had similar effects, and two studies found a lower cost per attendance for text messages than for phone calls. The authors judged the overall evidence to be of low to moderate certainty and noted gaps in data on health outcomes, harms and patients’ views. [Gurol-Urganci and colleagues, Cochrane Database of Systematic Reviews](https://pmc.ncbi.nlm.nih.gov/articles/PMC6485985/)

### Does the wording of a reminder matter?

Two randomized trials in hospital outpatient clinics in London tested different text message wordings with roughly 10,000 patients each. In the first trial, a message stating that not attending “costs NHS £160 approx.” reduced the missed appointment rate from 11.1% with the existing reminder to 8.4% (odds ratio 0.74, 95% CI 0.61 to 0.89). A second trial replicated the result. A message stating the specific cost outperformed messages that referred to costs in general terms or appealed to fairness to other patients. A message saying that 9 out of 10 people attend increased cancellations, which can still help if the slot is offered to someone else. [Hallsworth and colleagues, PLoS ONE](https://pmc.ncbi.nlm.nih.gov/articles/PMC4569397/)

The trials took place at one hospital trust, and the authors caution that the results may not transfer directly to other health systems or to services where patients pay for care. The broader point travels well: message content is an inexpensive variable that a service can test with its own patients. Including a simple way to cancel or rebook also gives patients a route to release a slot they cannot use.

## Does open or advanced access scheduling help?

Long lead times are among the strongest predictors of a missed appointment. Open access, also called advanced access, aims to shorten them by keeping a large share of appointments available for booking on the same day or soon after a patient calls.

A systematic review in *Archives of Internal Medicine* included 28 papers describing 24 studies of advanced access. Five of 11 studies that measured no-shows found a significant decrease, mostly in practices whose baseline no-show rate was above 15%. Waits for the third available appointment fell in all 8 studies that measured them. Effects on patient satisfaction were mixed, and the authors rated the overall risk of bias as high. [Rose and colleagues, Archives of Internal Medicine](https://pmc.ncbi.nlm.nih.gov/articles/PMC3154021/)

A 2024 systematic review in *Health Science Reports* included 16 studies of open access scheduling in outpatient clinics. Ten (62.5%) reported a significant decrease in no-show rates. The authors linked success to assessing needs, designing the system around both patients and providers, and training everyone involved. [Health Science Reports systematic review](https://pubmed.ncbi.nlm.nih.gov/38983686/)

Open access is a redesign of how a service matches supply and demand, not a switch that can be flipped. It usually requires working down an existing backlog and forecasting daily demand. The service also needs a plan for planned follow-up visits that genuinely need to be booked in advance.

## Can AI predict no-shows, and should it drive overbooking?

Many health systems now use machine learning to estimate each patient’s probability of missing an appointment. The prediction can guide extra reminders, outreach or overbooking.

A systematic review in *Entropy* examined 50 studies of no-show prediction. Logistic regression was the most common method. Only two studies achieved an accuracy higher than the show rate, which is the accuracy a model would reach by simply predicting that every patient will attend. In 13 studies (26%), performance was evaluated on the same data used to train the model, which risks overstating accuracy. [Carreras-García and colleagues, Entropy](https://pmc.ncbi.nlm.nih.gov/articles/PMC7517206/)

The use of a prediction matters as much as its accuracy. A study in *Manufacturing & Service Operations Management* examined a large specialty clinic where Black patients had a higher predicted no-show probability. Scheduling systems that overbooked the patients with the highest predicted risk caused Black patients to wait about 30% longer than non-Black patients. The authors proposed a scheduling method that removed the disparity while keeping the schedule’s cost similar. [Samorani and colleagues, Manufacturing & Service Operations Management](https://econpapers.repec.org/RePEc:inm:ormsom:v:24:y:2022:i:6:p:2825-2842)

A no-show model is a prediction model like any other. It should be validated in the service where it will be used, and its effect should be measured across patient groups. Our Journal article on [why the test setting matters for medical AI](/blog/where-a-medical-ai-model-is-tested/) explains what to look for in a validation study. Using a prediction to target supportive outreach carries different risks from using it to double-book a slot.

## A practical plan for reducing no-shows

The studies above suggest a sequence that a clinic, hospital department or health system can adapt.

1. **Define and measure.** Agree what counts as a no-show and a late cancellation. Report rates by clinic, appointment type, lead time and patient group, so that changes can be tracked and inequities seen.
2. **Fix the basics of reminders.** Send reminders by text or phone, include an easy way to cancel or rebook, and make sure contact details are kept up to date. Test message wording with the service’s own patients where possible.
3. **Shorten lead times where it is feasible.** Consider open access for services with high no-show rates and long waits. Plan the backlog reduction and demand forecasting first.
4. **Treat repeat non-attendance as a clinical signal.** Review patients who miss several appointments and offer outreach or alternatives before discharge.
5. **Use prediction with safeguards.** If a model is used, validate it locally and prefer supportive uses such as extra reminders. Monitor waiting times and access across patient groups before using it for overbooking.

## Conclusion: what the evidence supports

The best supported step is simple: send reminders, ideally by text message, and make cancelling easy. Randomized trials show that reminders improve attendance and that specific wording can reduce missed appointments further. Open access scheduling has reduced no-shows in many observational studies, mostly where rates were high. These studies carry a high risk of bias, and the results depend on careful implementation. Evidence for AI no-show prediction is weaker. Most models have not been rigorously validated, and overbooking based on predicted risk can create new inequities.

Much of this evidence comes from single services in a few high-income countries, and few studies measured health outcomes. A health manager should treat these findings as a strong starting point and then measure locally. The goal is not only fewer empty slots but continued contact with the patients who most need care.

## Further reading

- [Mobile phone messaging reminders for attendance at healthcare appointments](https://pmc.ncbi.nlm.nih.gov/articles/PMC6485985/) — Cochrane systematic review of randomized trials.
- [No-shows in appointment scheduling: a systematic literature review](https://econpapers.repec.org/RePEc:eee:hepoli:v:122:y:2018:i:4:p:412-421) — rates and predictors across 105 studies, *Health Policy*.
- [Stating appointment costs in SMS reminders reduces missed hospital appointments](https://pmc.ncbi.nlm.nih.gov/articles/PMC4569397/) — two randomized trials of reminder wording, *PLoS ONE*.
- [Morbidity, mortality and missed appointments in healthcare](https://bmcmedicine.biomedcentral.com/articles/10.1186/s12916-018-1234-0) — national data linkage study, *BMC Medicine*.
- [Advanced access scheduling outcomes: a systematic review](https://pmc.ncbi.nlm.nih.gov/articles/PMC3154021/) — *Archives of Internal Medicine*.
- [Evaluation of no-show rate in outpatient clinics with open access scheduling](https://pubmed.ncbi.nlm.nih.gov/38983686/) — systematic review, *Health Science Reports*.
- [Patient no-show prediction: a systematic literature review](https://pmc.ncbi.nlm.nih.gov/articles/PMC7517206/) — *Entropy*.
- [Overbooked and overlooked: machine learning and racial bias in medical appointment scheduling](https://econpapers.repec.org/RePEc:inm:ormsom:v:24:y:2022:i:6:p:2825-2842) — *Manufacturing & Service Operations Management*.
