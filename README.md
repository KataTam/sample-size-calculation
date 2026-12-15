# How many participants are enough?

Sample size, statistical power and precision in medical research

The [GitHub repository](https://github.com/KataTam/sample-size-calculation) is public. The [local build and preview](documentation/development/build-and-publish.md#build-locally) remains available for developing and reviewing the material.

Open teaching materials for medical students and researchers, by Katalin Tamási (UMCG). Check a published sample size justification, assess the authors’ conclusions and apply the same reasoning to your own study. The three Core chapters lead to one sample size calculation report. Use the [critical appraisal checklist](student-materials/critical-appraisal.pdf) when reading a paper.

The tutorial, browser apps and prepared examples require no R installation. The main calculations concern two independent groups with equal allocation. Separate activities cover estimating a single proportion and understanding Type I error probability, Type II error probability and power. A study-design guide routes other designs to appropriate methods.

The [design and analysis questionnaire](https://katatam.github.io/sample-size-calculation/book/study-designs.html#activity-design_questionnaire) links outcome definitions and comparisons to candidate analyses. Use My study in the report to review saved design answers. Save my work preserves partial tutorial drafts. The [voluntary session questionnaires](teaching/pilot_learning_assessment.md) collect separate feedback.

## Start here

- Students: [read the tutorial and use its inline activities](https://katatam.github.io/sample-size-calculation/book/), or explore the [sample size reasoning lab](https://katatam.github.io/sample-size-calculation/power_explorer/) on its own page.
- Teachers: start with the [teaching guide](teaching/TEACHING_GUIDE.md), [prepared activity](teaching/static_activity.md) and [case studies](case-studies/README.md).
- Student reviewers: use the [review guide](student-materials/README.md) and [open-ended review template](student-materials/material-review-template.md).
- Adapters: start with [Source and reuse](documentation/reuse-and-citation.md), the [adaptation guide](teaching/adaptation_guide.md) and [build instructions](documentation/development/build-and-publish.md).

The [activity walkthroughs](student-materials/activity-walkthroughs.md) explain the app steps and [saved-file formats](student-materials/activity-walkthroughs.md#reports-and-saved-work), including PDF and editable Word reports, separate saved-work files and simulation exports.

[Updates](https://katatam.github.io/sample-size-calculation/updates.html) summarizes the development of the resource from the original tutorial onward, grouped by month.

## What you will explore

Clinical questions and assumptions; two means and two proportions; power and precision; expected dropout; one simulated study and repeated studies; recruitment limits; prevalence and pilot feasibility; and a written justification of a study design. Expandable R code and formulas remain alongside interpretation, with glossary and FAQ refreshers.

[Open the teaching website](https://katatam.github.io/sample-size-calculation/) · [Download the standalone tutorial](https://katatam.github.io/sample-size-calculation/book/Sample_size_open_module.html) · [Printable PDF](https://katatam.github.io/sample-size-calculation/book/Sample_size_open_module.pdf) · [Download the source](https://katatam.github.io/sample-size-calculation/sample-size-calculation-source.zip)

## Reuse and contribute

Original teaching materials are [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/); original code is [MIT](https://opensource.org/license/mit). See [reuse and citation](documentation/reuse-and-citation.md), [third-party notices](documentation/third-party-notices.md), and [contribution guidance](CONTRIBUTING.md). Student contributions are reviewed and published only with permission. The resource has not yet been evaluated in a student pilot.

To update the tutorial, edit `module/Sample_size_open_module.Rmd`. Commit and push to save changes to the public repository. Website deployment is controlled separately by the publishing workflow. Detailed maintenance instructions are in [documentation/development/](documentation/development/build-and-publish.md).
