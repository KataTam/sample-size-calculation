# Study designs and testing strategies {#study-designs .advanced-heading}

::: {.learning-goals .advanced-outcomes}
After this chapter, you should be able to:

- Match a research question to a design, planning goal and suitable methodological resource.
- Justify the size of a pilot or feasibility study using the decision it needs to inform.
- Identify design-specific requirements for dependence, restricted recruitment and testing strategies.
- Explain how paired and clustered observations affect sample size and analysis.
- Distinguish individual randomization within centers from randomization of whole centers and identify their planning requirements.
- Distinguish treatment changes from unavailable outcomes and avoid counting the same event twice.
- Distinguish success on any primary outcome, success on all [co-primary outcomes](#co-primary-outcomes) and hierarchical testing.
- Recognize when interim analyses, stopping guidelines or sample-size re-estimation require additional planning.

:::

In the neuropathic pain trial, individual patients are randomly assigned to treatment and each contributes one primary outcome.

How would the calculation change if entire hospitals were randomized, patients contributed several measurements, or treatment success required improvement in several outcomes?

Use the following table and [questionnaire](#design-questionnaire) to identify the features of your study that affect sample size planning.

## Describe these dimensions first {.advanced-heading}

| Dimension | Examples | Why it matters for planning |
|:--|:--|:--|
| Setting | Preclinical laboratory, clinical care, population health | Identifies the target population, experimental unit and practical/ethical constraints |
| Assignment | Intervention allocated by researchers, observational exposure | Determines what comparisons and causal conclusions the design can support |
| Timing/data availability | Prospective collection, existing retrospective records | Determines whether recruitment can be chosen or the available sample must be assessed |
| Dependency | Independent people, paired measurements, repeated visits, practices/wards | Determines how much independent information the observations supply |
| Aim | Describe a prevalence, compare effects, assess diagnostic accuracy, study a risk factor, predict individual outcomes | Determines the target quantity and whether power, precision or predictive performance drives planning |
| Outcome/analysis | Continuous, binary, [nominal](#nominal-outcome), [time to event](#time-to-event) or [count](#count-outcome) outcome. Adjusted model or simple comparison | Determines the required distributional and modeling assumptions |

Table: Design dimensions that determine the appropriate planning method.

Try these choices in the questionnaire, then compare the implications for the studies below.

## Activity: Choosing a study design and analysis {#design-questionnaire .advanced-heading}

```{r preview-study-design, echo=FALSE, results='asis'}
render_app_preview("design_questionnaire")
```

Choose your research objective, data source, outcome and the way observations are related. Change one answer at a time and see which methods the questionnaire suggests. You can transfer selected answers to your report.

### How would you study night shifts and sleep? {#night-shift-design .advanced-heading}

Suppose you compare hospital staff working at least four night shifts per month with staff working exclusively during the day. You assess sleep quality after six months.

How will you classify staff who change schedules? Which potential confounders should you measure? Could staff working on the same ward have correlated outcomes?

<details class="model-answer">
<summary>Model answer</summary>

For example, define groups by the roster at enrollment and record changes during follow-up. Measure potential confounders such as age, job role and baseline sleep quality. Staff on the same ward share working conditions, so allow for possible correlation within wards.
</details>

The calculation depends on the difference in sleep scores you wish to detect, their variability, the relative numbers of night and day workers and the planned adjustment for confounding.

You can still recruit hospital staff. How would you plan the survey?

<details class="model-answer">
<summary>Model answer</summary>

Choose a worthwhile difference in sleep scores and a plausible standard deviation. Allow for the relative numbers working each schedule, the planned adjustment and nonresponse. Use a calculation or simulation suited to that analysis.
</details>

The hospital has 2,000 records. Is that enough for the same question?

<details class="model-answer">
<summary>Model answer</summary>

Check eligibility, exposure, timing, missing scores and the numbers in each group. If all usable records are fixed, compare anticipated interval widths with the precision you need.
</details>

The analysis found no significant association. Can poor sleep be ruled out as a concern?

<details class="model-answer">
<summary>Model answer</summary>

Check whether the interval for the adjusted difference still includes a meaningful worsening of sleep. Consider who responded and which confounders were measured. [Chapter 5](#available-sample) distinguishes evaluating the design from interpreting this result.
</details>

The night shift example shows how the same research question can call for different justifications. Use the following guide when preparing your report.

### What should I include in my report? {#report-situations .unnumbered .advanced-heading}

Can you still choose how many observations to include? Have you already examined the results for your question? Use these two questions to find the row that fits your study. Even in a retrospective study, you may be able to choose how many records to review [@lakens2022].

| Research situation | What to include |
|:--|:--|
| New randomized trial | Justify the comparison, outcome, assumptions, test and numbers needed for analysis and recruitment. See [Example 3.1](#sample-size-calculation-report). |
| New [prospective cohort](#prospective-study) or other observational study | Specify the association, exposure and outcome frequencies, adjustment strategy and participants or events needed for the planned model. |
| Estimating prevalence or a mean | Specify useful precision, confidence level, sampling and response assumptions. Calculate completed observations and invitations [as in Chapter 4](#estimation-report). |
| Choosing records to review | Plan the number and selection method before examining the association. Allow for incomplete records. |
| A fixed dataset or [census](#census) and a new question | Give eligibility, unique patient and event counts. Assess [attainable precision](#dataset-reuse) or [power at independently justified effects](#available-sample). |
| Combining existing and new data | Check comparability, duplication and timing. Assess the contribution of the existing observations before determining how many more are needed. |
| Limited recruitment | Justify the [recruitment ceiling](#rare-diseases). Assess attainable power or precision and what a narrower objective could achieve. |
| Results already known | Reconstruct the original rationale, planned and achieved counts, deviations, estimate, interval and potential biases. See [the completed trial](#available-sample). |
| Planning a subsequent study | Use earlier estimates, their uncertainty and independent evidence to choose new assumptions. |
| Pilot or feasibility study | State what you need to learn, the denominator and the [criteria for proceeding](#pilot-feasibility). Choose a sample to inform that decision. |

<details class="advanced-explanation">
<summary>My supervisor has given me a dataset. What am I expected to calculate?</summary>

Establish whether you can obtain more observations and whether the results for your question have already been examined. For a new analysis with fixed data, assess anticipated precision or power at an association justified independently of those results. You can also compare the ideal requirement with the usable sample and explain the consequences of a shortfall.

If you already know the results, describe how the original sample was obtained and interpret the estimate, confidence interval and limitations. A new calculation would address a separate design question or a subsequent study.
</details>

### How does adjustment for confounding affect sample size? {#observational-planning .unnumbered .advanced-heading}

The researchers in the neuropathic pain trial also want to know whether patients with sleep difficulties before treatment are less likely to achieve pain relief at four weeks. They assigned treatments at random but observed sleep difficulties. This additional question is [observational](#observational-study). In [PECO](#peco), the exposure takes the place of the intervention in PICO [@morgan2018peco].

The trial was designed to have 90% power for the treatment comparison. Does this also give it 90% power to investigate sleep difficulties?

<details class="model-answer">
<summary>Model answer</summary>

No. The numbers with and without sleep difficulties may differ considerably. Baseline pain severity may influence both sleep and subsequent relief. The researchers need to assess the information available for this comparison separately [@strobe2007; @strobeexplanation].
</details>

Baseline pain severity is a potential [confounder](#confounder). How much information will remain once the analysis accounts for it?

Imagine two possible samples of 100 patients. In each, 50 have sleep difficulties and 50 do not. Half have milder pain and half have more severe pain.

In the first sample, 25 of the 50 patients in each severity category experience sleep difficulties. In the second, 40 of the 50 patients with severe pain and only 10 of the 50 patients with milder pain experience sleep difficulties.

Which sample would give a more precise comparison after accounting for pain severity, assuming similar outcome variability in both severity categories?

<details class="model-answer">
<summary>Model answer</summary>

The first sample gives better [overlap](#overlap). In the second, just ten patients with severe pain have no sleep difficulties, and just ten with milder pain have them. These small groups limit the precision of the adjusted comparison, even though the total and the numbers in each sleep group are identical across samples.
</details>

<details class="advanced-explanation">
<summary>Check the precision of the two adjusted comparisons</summary>

For this illustration, assume independent observations, fixed group counts and relief probabilities of 60% with milder pain and 40% with more severe pain, regardless of sleep. Within each severity category, subtract the relief percentage without sleep difficulties from that with difficulties. Give each category half the weight.

Each of the four independent proportions has variance $0.24/n_j$, where $n_j$ is its group size. The standard error of the weighted difference in percentage points is $100\sqrt{0.25\times0.24\sum_{j=1}^4 1/n_j}$. With four groups of 25 this gives 9.8 points. With groups of 40, 10, 10 and 40 it gives 12.2 points. This example isolates one characteristic. A full plan would also address treatment assignment and other relevant factors.
</details>

<details class="advanced-explanation">
<summary>Try an existing cohort in the report application</summary>

Open [Write your report](https://katatam.github.io/sample-size-calculation/assumptions_report/) and choose *Observational study with existing pain data*. The 200 patients in this hypothetical cohort received the same treatment. Of the 180 with sleep information, 72 reported sleep difficulties and 108 did not. The relief rates for this question have yet to be examined.

Under *Assumptions and targets*, consider why a margin of 10 percentage points might be useful. Under *Assessment of available sample size*, inspect the calculation. The expected 95% margin is 16.3 percentage points.

Keep the sleep group totals fixed. Replace the first pair of counts with 36 and 54, and the second pair with 36 and 54. The margin falls to 14.6 percentage points because each pain category now has more comparable groups. Both scenarios fall short of the desired precision. Check the revised numbers and interpretation before including the calculation in your report.
</details>

An [unadjusted analysis](#unadjusted-analysis) can give a preliminary indication of the sample size. For an [adjusted analysis](#adjusted-analysis), specify the association, the [exposure prevalence](#exposure-prevalence), the outcome frequencies and the reasons for including each [covariate](#covariate). Estimate how these characteristics vary together using comparable data. Use a calculation for the planned model or [simulate plausible scenarios](#simulation).

<details class="misconception">
<summary>Common misconception: Observational studies require a standard increase in sample size to account for confounding.</summary>

There is no generally applicable percentage. In one [case-control simulation](https://pmc.ncbi.nlm.nih.gov/articles/PMC3297823/), 1,750 cases and 1,750 controls appeared to give 89% power to detect an odds ratio of 1.3. With six confounders the estimates were 86%, 76% and 59% under weak, moderate and strong relationships, respectively. A simplified calculation can overestimate or underestimate the requirement.
</details>

The method of adjustment matters. Use these examples to identify the information needed for your own calculation.

<details class="advanced-explanation">
<summary>When can a variance inflation factor help?</summary>

For certain regression settings, [Hsieh et al.](https://pubmed.ncbi.nlm.nih.gov/9699234/) approximate the requirement by dividing the initial sample size by $1-R^2$. Here $R^2$ describes the variation in the exposure explained by the other covariates. With $R^2=0.20$, the [variance inflation factor](#variance-inflation-factor) is 1.25, so 100 becomes 125. Starting with 100, values of 0, 0.10, 0.30 and 0.50 give 100, 112, 143 and 200 after rounding up. See the [PASS method description](https://www.ncss.com/wp-content/themes/ncss/pdf/Procedures/PASS/Logistic_Regression-Legacy.pdf).

Check the distributional and model assumptions. The approximation can miss important relationships between covariates and outcomes. Compare scenarios before relying on it.
</details>

<details class="advanced-explanation">
<summary>What changes with matching and weighting?</summary>

[Matching](#matching) may leave some patients without a suitable comparison. In an [AHRQ example](https://www.ncbi.nlm.nih.gov/books/NBK126183/), 12,840 of 23,647 eligible patients contributed after matching. Assess plausible match rates and report who remains represented.

[Weighting](#weighting) using a [propensity score](#propensity-score) may give a few people considerable influence. Assess the [effective sample size](#effective-sample-size) and [statistical efficiency](#statistical-efficiency) for your chosen target population. See [Austin](https://pmc.ncbi.nlm.nih.gov/articles/PMC9293235/), [Liu, Yang and Li](https://doi.org/10.1214/26-AOS2649) and the [PSpower calculator](https://www2.stat.duke.edu/~fl35/pspower.html) for methods and assumptions.
</details>

<details class="advanced-explanation">
<summary>Are ten events per variable enough?</summary>

A fixed number of events per variable cannot establish that an analysis will answer your question. Consider event frequency, the distribution of predictors, the number of parameters and the precision or power required. See [Vittinghoff and McCulloch](https://pubmed.ncbi.nlm.nih.gov/17182981/). For prediction, distinguish each [predictor parameter](#predictor-parameter) from the variable it represents.
</details>

<details class="misconception">
<summary>Common misconception: A sufficiently large observational study eliminates confounding.</summary>

Thousands of patients could give a precise association between sleep difficulties and relief while overlooking differences in initial pain severity. Even after adjustment, [residual confounding](#residual-confounding) can remain. Consider the credibility of the comparison alongside its precision.
</details>

#### Applying this to your report {.unnumbered}

Can you use the two proportions calculator for this sleep question?

<details class="model-answer">
<summary>Model answer</summary>

It assumes equal independent groups and an unadjusted comparison. If group sizes differ or you plan to adjust for baseline pain and treatment assignment, use a calculation for the intended analysis. Label any simpler calculation as preliminary and explain what further checks are needed.
</details>

<details class="advanced-explanation">
<summary>Report extract for an observational analysis of existing trial data</summary>

The original trial compared pain relief following treatment with neravixa or duloxetine. The present study investigates the association between sleep difficulties at baseline and pain relief at four weeks. All eligible trial participants with the relevant measurements will be considered.

The original trial determines the available sample. Its suitability for this question will be assessed using the numbers with and without sleep difficulties, the expected response frequencies and the precision of the difference in relief percentages after accounting for baseline pain severity and treatment assignment. The report should give the resulting counts and precision once available.
</details>

For a cohort, report follow-up, expected events and losses. For a cross-sectional study, describe the sampling frame, participation, weights and limitations in establishing which came first. In a case-control study, give the assumed exposure frequency among controls, target odds ratio and controls per case. With matched pairs, the expected number of [discordant pairs](#discordant-pair) helps determine power [as shown by Dupont](https://pubmed.ncbi.nlm.nih.gov/3233252/).

<details class="advanced-explanation">
<summary>Which guidance applies to these observational studies?</summary>

Consult [SPIROS](https://www.maastrichtuniversity.nl/spiros-responsible-reporting) for protocols and [STROBE item 10](https://journals.plos.org/plosmedicine/article?id=10.1371/journal.pmed.0040297) for reporting how study size was determined. The [SPIROS interactive checklist](https://mauricezeegers.github.io/spiros-guideline/index.html) is an unofficial drafting aid. [AHRQ](https://www.ncbi.nlm.nih.gov/books/NBK126183/) covers planning.

For routine records, describe the source population, observation period, selection codes and validation, duplicates, linkage success and completeness under [RECORD](https://pmc.ncbi.nlm.nih.gov/articles/PMC4595218/). For observational treatment comparisons, define eligibility, treatment initiation, follow-up and the strategy for confounding. See [HARPER](https://pmc.ncbi.nlm.nih.gov/articles/PMC9771861/) and, for studies emulating a trial, [TARGET](https://www.bmj.com/content/390/bmj-2025-087179).
</details>

## How does the outcome shape the analysis? {#design-analysis .unnumbered .advanced-heading}

Suppose a rehabilitation trial measures mobility at baseline and six weeks. Which comparison would answer your question?

| Question about mobility | Candidate method | Planning consequence |
|:---|:---|:---|
| Is mean improvement different between two independent groups? | Two-sample t-test on change scores | Use the SD of change, 5 units in the example, and the target difference of 3 units. |
| How large is that same difference? | Linear regression of change on group alone | The group coefficient estimates the same contrast. Check the variance assumption and report a confidence interval. |
| How do six week means compare after adjusting for baseline? | Linear regression of the final score on group and baseline (ANCOVA) | Justify the residual SD or baseline correlation for this analysis. |
| Did patients in one group improve on average? | Paired t-test on baseline and follow-up | Use the SD of within person changes. This cannot establish a difference between treatments. |
| Do trajectories differ across several visits? | A mixed model with time, group and their interaction | Specify the contrast of interest, visit schedule, correlations and missing data assumptions. |

For a binary outcome, decide whether to use the [absolute difference](#absolute-difference), [risk ratio](#risk-ratio) or [odds ratio](#odds-ratio). For ordered outcomes, consider an ordinal model. For recurrent events, consider rates and person time.

The [UCLA test selection table](https://stats.oarc.ucla.edu/other/mult-pkg/whatstat/) links to worked examples in several software packages. The [Colorado State regression lesson](https://psy652.colostate.edu/modules/m10-simple-linear-regression.html) explains group indicators. [Vickers and Altman](https://pmc.ncbi.nlm.nih.gov/articles/PMC1121605/) illustrate adjustment for baseline measurements in trials.

<details id="rehabilitation" class="optional-practice">
<summary>Additional practice: rehabilitation</summary>

Suppose you want to compare improvement in mobility after six weeks of rehabilitation. An earlier study reported a mean difference of four points between two treatment groups. Patients and clinicians consider a two-point difference worthwhile.

You plan to detect a three-point difference with 90% power, assuming a common SD of five points and a two-sided significance level of 5%.

```{r rehabilitation-case}
# Load the rehabilitation example shared with the app.
rehabilitation_case <- teaching_case("rehabilitation")
rehabilitation_plan <- teaching_case_spec("rehabilitation")
# Calculate patients per group from the difference, SD, error probability and power.
rehabilitation_plan$n <- sample_size_two_means(
  rehabilitation_case$inputs$plan_delta, rehabilitation_case$inputs$plan_sd,
  rehabilitation_case$inputs$alpha, rehabilitation_case$inputs$target_power)
# Report the analyzable requirement before allowing for missing outcomes.
c(analyzable_per_group = rehabilitation_plan$n,
  total = 2 * rehabilitation_plan$n)
```

<span id="tab:rehabilitation-case-formatted"></span>

<details id="rehabilitation-report">
<summary>Example report for the mean-score comparison</summary>

<div class="annotated-report" role="group" aria-label="Sample size calculation report for the rehabilitation trial">

<p class="report-part">Question and design</p>

<span class="report-mark">Question and outcome:</span> The trial compares mean improvement in mobility scores six weeks after starting the novel or standard rehabilitation program. <span class="report-mark">Allocation and analysis unit:</span> Participants are individually randomized 1:1, with one improvement score per participant and independent treatment groups.

<p class="report-part">Assumptions and evidence</p>

<span class="report-mark">Target difference and variability:</span> The calculation uses a 3-unit difference and a common SD of 5 units, corresponding to a standardized difference of 0.60. The report should identify the clinical basis for three units and the studies supporting the SD on this outcome scale. <span class="report-mark">Sensitivity analysis:</span> The [alternative calculation](#model-answer-rehabilitation-sd) examines the effect of greater variability.

<p class="report-part">Calculation</p>

<span class="report-mark">Procedure:</span> A two-sided pooled two-sample t-test, with a 5% Type I error probability and 90% target power at a 3-unit difference. <span class="report-mark">Software:</span> R `r report_example$r_version`, stats `r report_example$stats_version`, and `power.t.test(delta=3, sd=5, sig.level=.05, power=.90, type="two.sample", alternative="two.sided", strict=TRUE)`. <span class="report-mark">Required sample:</span> Rounding upward gives `r rehabilitation_plan$n` analyzable patients per group, or `r 2*rehabilitation_plan$n` in total.

<p class="report-part">Recruitment and conclusion</p>

<span class="report-mark">Recruitment:</span> Allowing for 5% unavailable six-week outcomes gives `r ceiling(rehabilitation_plan$n/.95)` recruits per group (`r 2*ceiling(rehabilitation_plan$n/.95)` total). The loss assumption and recruitment period should be supported by follow-up and screening records. <span class="report-mark">Intended conclusion:</span> The trial evaluates whether mean improvement differs between the programs. The observed difference and its uncertainty will inform its clinical interpretation.

</div>

</details>

In the rehabilitation calculator, open *Compare two scenarios*. Keep the difference at three points and compare SDs of five and seven. How many patients per group would you need with the larger SD?

```{r rehabilitation-app-preview, echo=FALSE, results='asis'}
render_app_preview("rehabilitation_calculation")
```

<details class="model-answer" id="model-answer-rehabilitation-sd">
<summary>Model answer</summary>

The required sample increases from `r rehabilitation_plan$n` to `r sample_size_two_means(3, 7, .05, .90)` patients per group. Greater variability makes the same treatment difference harder to detect.

</details>

Although an improvement score uses before/after information within each patient, this example analyzes one score per patient across two independent groups. A single-group paired comparison, repeated-measures model, or baseline-adjusted analysis needs its own planning method.

<details class="advanced-explanation">
<summary>Simulate rehabilitation outcomes</summary>

The [rehabilitation simulation](https://katatam.github.io/sample-size-calculation/power_explorer/?activity=rehabilitation) uses a t-test planning method. *One trial* generates independent, normally distributed improvement scores. Its test evaluates evidence against a zero population difference. *Repeated trials* shows how conclusions vary under the same population assumptions. This extension can be used after the core calculation.

</details>

</details>

Now return to the [study design and analysis questionnaire](#activity-design_questionnaire). Select two independent groups and a continuous outcome. How do the suggested analyses change when you select baseline adjustment? Which SD would you need for each calculation?

<details class="model-answer">
<summary>Model answer</summary>

For an unadjusted comparison of improvements, a two-sample t-test uses the SD of individual changes. With baseline adjustment, a linear regression can compare six week scores at the same baseline value. Plan for the residual SD, the variation in final scores remaining after adjustment.
</details>

The [CDC Field Epidemiology Manual](https://www.cdc.gov/field-epi-manual/php/chapters/design-conduct-analyze-field-studies.html) discusses cohort and case-control design considerations [@jackson2024].

## Planning a pilot or feasibility study {#pilot-feasibility .advanced-heading}

A [pilot study](#pilot-study) or [feasibility study](#feasibility-study) can check whether clinics can recruit enough patients, deliver the intervention or complete follow-up. Choose the sample size to address the uncertainty that matters for the main study [@eldridge2016]. For the night shift study, the first practical question is whether the duty roster can be linked reliably to the sleep questionnaires.

### Detecting a practical problem {.advanced-heading}

Suppose that an error in the system for linking duty rosters to questionnaires affects 10% of staff members independently. How many records should the team check to have at least a 95% chance of finding at least one error?

<details class="model-answer">
<summary>Model answer</summary>

With a 10% error rate, the chance of finding at least one error in $n$ independent records is $1-0.90^n$. Checking 28 records gives 94.8% and checking 29 gives 95.3%, so the team needs 29 records. Rarer problems would require more records. Errors that affect a whole department together would call for a different calculation.
</details>

### Deciding whether to proceed {.advanced-heading}

In a different feasibility exercise, 32 of 40 patients in a pilot of a rehabilitation pathway complete follow-up. The observed retention percentage is 80%.

Before the pilot, the team agreed to proceed unchanged if retention reached 80%, the lower limit of the 95% confidence interval exceeded 70% and the intervention could be delivered as planned.

Check the first pilot against these [progression criteria](#progression-criteria), then compare it with a larger pilot.

```{r pilot-retention}
# Estimate retention and its interval from 32 completions among 40 participants.
pilot_retention <- single_proportion_interval(events = 32, n = 40,
  confidence = .95)
pilot_retention
```

```{r pilot-retention-formatted, echo=FALSE}
knitr::kable(data.frame(`Completed follow-up`="32/40 (80%)", `95% Wilson confidence interval`=paste(percent(pilot_retention$lower), "to", percent(pilot_retention$upper)), check.names=FALSE), caption="Retention and its uncertainty in a 40-participant feasibility study.")
```

Use Table \@ref(tab:pilot-retention-formatted) and the pilot retention activity below to compare 40 and 100 participants. Keep retention at 80% and include everyone enrolled in the denominator. Look at the [precision](#precision) of each estimate before applying the progression rule.

```{r pilot-app-preview, echo=FALSE, results='asis'}
render_app_preview("pilot_feasibility", "Compare the lower limits of the two 95% intervals with the threshold of 70%.")
```

```{r consider-pilot-progression, echo=FALSE, results="asis"}
render_consider_check("consider-pilot-progression")
```

### Using pilot findings in the main study {.advanced-heading}

Would you use the treatment difference from the [neuropathic pain pilot in Chapter 1](#what-do-we-expect-what-will-we-plan-for-and-what-matters-clinically) to plan the main trial? Consider the [evidence supporting your assumptions](#st01-expectations).

<details class="model-answer">
<summary>Model answer</summary>

The ten patients per group in the pain pilot provide little information about the size of the benefit. Use the pilot to check procedures and draw on larger, comparable studies to justify a plausible treatment difference.
</details>

<details class="misconception" id="misconception-pilot-goal">
<summary>Common misconception: every pilot study must be sized to detect a treatment effect with high power</summary>

To detect practical problems, choose a sample that gives a good chance of finding them. To estimate retention, consider the [precision you need](#prevalence). Small pilots give uncertain estimates of treatment effects [@ying2025; @albers2018].
</details>

The [CONSORT extension for randomized pilot and feasibility trials](https://www.bmj.com/content/355/bmj.i5239) asks for a rationale for pilot numbers and criteria for progression [@eldridge2016].

In your report, justify the pilot size for the uncertainty you need to resolve. Define the denominator and explain which findings would lead you to proceed, modify the study or stop.

## Units of randomization, measurement, and analysis {#units-of-analysis .advanced-heading}

Several measurements can come from the same person, and several people can share a treatment assignment. Use the examples in the figure below to identify what is [randomized](#unit-of-randomization), what is [measured](#unit-of-measurement) and how observations are related at the [analysis level](#unit-of-analysis).

```{r allocation-units, echo=FALSE, fig.width=8, fig.height=6.2, fig.cap="Individual, cluster and within-person randomization. Treatments A and B are assigned to individual participants, whole hospitals, or body sites within participants, such as the two legs. The analysis and sample size calculation should reflect this allocation structure and dependence among measurements. The symbols are schematic; actual sample sizes require a design-specific calculation.", fig.alt="Three designs. In individual randomization, separate participants receive A or B and contribute independent outcomes. In cluster randomization, all illustrated participants in hospital 1 receive A and those in hospital 2 receive B; analysis accounts for dependence within hospitals. In within-person randomization, each participant has one site receiving A and another receiving B; the analysis compares outcomes within participant pairs."}
draw_allocation_units()
```

In Figure \@ref(fig:allocation-units), count the independent assignments in each design before counting measurements.

<details class="optional-practice short-practice" id="repeated-measurements-practice">
<summary>Additional practice with repeated measurements</summary>

You can obtain 24 measurements per treatment group at each visit. Would you prefer six participants with four measurements each or twelve participants with two measurements each?

Explore both designs using the [repeated measurements simulator](https://irblleida-biostatistics.shinyapps.io/LongitudinalReplicate/) developed by Sandoval and colleagues. The simulator uses an animal experiment as its example. In *Compare samples*, select *Generate new samples* for each design.

How does increasing the variability between subjects (*Sigma for animals*) affect your choice?

<details class="model-answer">
<summary>Model answer</summary>

For a comparison of group means, twelve people with two measurements each generally give more information when participants differ substantially. Four measurements help estimate each person’s mean more precisely, but still provide only six independent people per group. Increase *Sigma for animals* while keeping measurement noise fixed to see why the advantage of enrolling more people grows.
</details>

</details>

### Treatment assigned to groups {.advanced-heading}

How would the calculation change if entire hospitals in Figure \@ref(fig:allocation-units) were assigned to treatment?

<details class="model-answer">
<summary>Model answer</summary>

The hospital would be the unit of randomization. Plan for the number of hospitals, their sizes and the correlation between patients in each hospital. If both legs are measured, also account for the relationship between measurements on the same patient.
</details>

In a [cluster randomized trial](#cluster-randomized-trial), patients treated at the same hospital may have similar outcomes. These are [clustered observations](#clustered-observations). With positive correlation, recruiting more patients at a few hospitals may provide less information than recruiting the same total across more hospitals [@campbell2012consort].

For a simple design with approximately equal cluster sizes, an approximate inflation factor is the [design effect](#design-effect) [@campbell2012consort]:

\begin{equation}
\text{Design effect}=1+(m-1)\rho,
(\#eq:cluster-design-effect)
\end{equation}

where $m$ is the number of participants per cluster and $\rho$ is the [intracluster correlation](#intracluster-correlation).

With 20 patients per hospital and an intracluster correlation of 0.05, the design effect is 1.95. An initial requirement of 200 independent patients increases to approximately 390 patients, or 20 hospitals recruiting 20 patients each after rounding.

The final calculation should also account for the number and relative sizes of the hospitals and the planned analysis [@hayes1999]. Report the variation in cluster sizes and allow separately for losses of whole hospitals and individual patients. See the [CONSORT cluster extension](https://www.bmj.com/content/345/bmj.e5661).

### Treatment assigned within participants {.advanced-heading}

In Figure \@ref(fig:allocation-units), consider a study involving 30 patients, each contributing measurements from two legs. If one leg receives each treatment, the study provides 30 [paired comparisons](#paired-observations). If the two legs of each patient receive different treatments, plan for the variability of the differences within patients. Check that treatment of one leg is unlikely to affect the outcome in the other [@pandis2017withinperson]. For [crossover trials](https://pmc.ncbi.nlm.nih.gov/articles/PMC6667942/), account for the treatment sequence, variability within people, period effects and incomplete periods.


```{r consider-paired, echo=FALSE, results="asis"}
render_consider_check("consider-paired")
```

### What this means for sample size planning {.advanced-heading}

Positive correlation within hospitals reduces the information contributed by additional patients at the same hospital. In a paired comparison, positive correlation can reduce the variability of the difference. Record the [allocation structure and assumed correlation](#reproducibility-record).

## Multicenter trials and sample size {#multicenter-trials .advanced-heading}

Does recruiting patients from several hospitals automatically require a calculation for a cluster randomized trial?

```{r multicenter-allocation, echo=FALSE, fig.width=8, fig.height=4.5, fig.cap="Two allocation structures across hospitals. Left: patients are randomized within each hospital, which contributes both treatment groups. Right: whole hospitals are randomized, so treatment comparisons rely on independent hospitals. The A and B labels identify treatment assignment.", fig.alt="Two hospitals on the left each contain patients assigned to A and B. On the right one hospital contains only A patients and another only B patients. Randomization within hospitals and randomization of hospitals require different planning methods."}
draw_multicenter_allocation()
```

<details class="model-answer">
<summary>Model answer</summary>

No. In Figure \@ref(fig:multicenter-allocation), the unit assigned to treatment determines the design. With individual randomization, consider recruitment and treatment balance within each hospital and how the analysis will account for differences between hospitals. With hospital randomization, also account for the number and sizes of independent clusters and the correlation within each cluster [@vierron2009design].
</details>

<details>
<summary>Which methods account for differences between centers?</summary>

For continuous outcomes, calculations can allow for random center effects and unequal center sizes [@harden2018multicenter]. The [PASS multicenter two-means procedure](https://www.ncss.com/wp-content/themes/ncss/pdf/Procedures/PASS/Tests_for_Two_Means_in_a_Multicenter_Randomized_Design.pdf) gives a worked example [@pass2022]. For a binary outcome, few events per center may complicate the analysis. Evaluate the intended model using plausible event probabilities and recruitment at each center [@kahan2015centers].

</details>

## Treatment changes and the outcome you want to compare {#treatment-changes .advanced-heading}

Even with independent observations, a change in treatment can affect the outcome you want to compare. A patient assigned to neravixa stops treatment because of dizziness, switches to duloxetine and reports pain relief at four weeks.

Is the patient's outcome missing? To which treatment group should the patient contribute?

<details class="model-answer">
<summary>Model answer</summary>

The outcome is available. The answer to the second question depends on the [treatment effect you intend to estimate](#estimand). If the study evaluates the effect of treatment assignment, the patient remains in the neravixa group. See [ICH E9(R1)](#ich-e9-r1) [@iche9r1; @dodd2017].
</details>

| Anticipated event | Implication for planning |
|:--|:--|
| Missing final assessments, unusable samples, or equipment failure | Allow for the expected percentage of unavailable primary outcomes, considering each group separately. |
| Treatment switching or [contamination](#treatment-contamination) | Account for the resulting difference between randomized groups when calculating sample size. |
| Failure to start treatment, missed doses, temporary interruptions, dose changes, permanent discontinuation, or rescue medication | Consider how the timing and extent of these changes affect outcomes and the treatment effect being estimated. |
| Death before a planned assessment | Specify how death enters the research question and outcome definition. A pain score after death is undefined. The study design and analysis need an explicit approach. |

Table: (\#tab:anticipated-events) Anticipated events and their implications for sample size planning. Treatment changes and events such as death require an approach matched to the research question [@iche9r1].

Compare the events in Table \@ref(tab:anticipated-events) with the follow-up decisions in Figure \@ref(fig:treatment-followup). Continue collecting outcomes after a treatment change when the research question calls for them [@little2012missing].

```{r treatment-followup, echo=FALSE, fig.width=8, fig.height=5.8, fig.cap="Events and outcome availability after randomization. Treatment changes and death affect how the study question is defined and analyzed. Missing assessments concern whether the required outcome was recorded. The protocol specifies how each relevant event is handled.", fig.alt="After treatment assignment, possible events include failure to start, missed doses, interruptions or dose changes, permanent discontinuation, switching, rescue medication and death. A separate panel lists missed follow-up, withdrawal from follow-up and unusable measurements. The study question determines how events enter the comparison; outcome availability informs follow-up, missing-data methods and recruitment."}
draw_treatment_followup()
```

Suppose the assumed relief percentages of 60% and 30% already account for anticipated treatment switching in Figure \@ref(fig:treatment-followup). Applying an additional adjustment for switching would count its consequences twice. If the percentages assume full adherence, use the [switching example](#treatment-switching) below [@wittes2002].


### Recruitment adjustments for these scenarios {#recruitment-extensions .advanced-heading}

```{r recruitment-extension-app-preview, echo=FALSE, results='asis'}
render_app_preview("recruitment_advanced", "Start with 56 outcomes per group. Select different losses for the two groups. Enter 10% for duloxetine (standard) and 20% for neravixa (novel). Leave treatment switching off.")
```


How many patients should the clinics recruit in each group if the [recruitment adjustment app](#activity-recruitment_advanced) allows for these losses separately?

<details class="model-answer">
<summary>Model answer</summary>

For duloxetine, divide 56 by 0.90 and round up to 63. For neravixa, divide 56 by 0.80 to obtain 70. This gives 133 recruits if unequal allocation is possible. To maintain equal allocation while meeting both targets, recruit 70 per group.
</details>

<details class="advanced-explanation" id="treatment-switching">
<summary>Allowing for treatment switching</summary>

Distinguish [treatment switching](#treatment-crossover) from a planned [crossover trial](#crossover-trial), which requires a calculation suited to its treatment sequences.

A simplified model describes complete switching between treatments. Let $a$ be the fraction assigned to the novel treatment who receive standard treatment, and $b$ the fraction assigned to standard treatment who receive the novel treatment. If switchers have the same outcome distribution as other recipients of the treatment they receive, the between-group difference becomes $1-a-b$ times the difference under full adherence. Assuming little change in outcome variance, the approximate per-group requirement is [@wittes2002]:

\begin{equation}
n_{\mathrm{switching}} \approx \frac{n_{\mathrm{full\ adherence}}}{(1-a-b)^2}.
(\#eq:switching)
\end{equation}

With 10% switching from novel to standard and 5% in the other direction, the multiplier is $1/(1-0.10-0.05)^2=1.38$: approximately 38% more participants. The squared denominator reflects the inverse-square relationship between the difference and required sample size. This approximation requires $a+b<1$.

Partial adherence, delayed switching, and switching prompted by poor response need more detailed assumptions. Methods that account for changes in variance and differences between adherence groups are available [@shardell2009].

For binary outcomes, you can recalculate sample size using the revised event percentages. As a separate sensitivity scenario for neuropathic pain, suppose 60% and 30% describe relief under full adherence. With the switching percentages above, the simplified model gives:

\begin{equation}
\begin{aligned}
\text{Assigned novel treatment: }&0.90(60\%)+0.10(30\%)=57\%,\\
\text{Assigned standard treatment: }&0.95(30\%)+0.05(60\%)=31.5\%.
\end{aligned}
(\#eq:switching-worked)
\end{equation}

With the assumed switching percentages, the expected relief percentages become 57% and 31.5%. The difference falls from 30 to 25.5 percentage points. [Recalculate the sample size](https://katatam.github.io/sample-size-calculation/two_proportions/) using these revised assumptions.

In the [recruitment extension](https://katatam.github.io/sample-size-calculation/book/study-designs.html#activity-recruitment_advanced), the switching calculation starts with a sample size that assumes full adherence. A separate loss allowance then reflects expected outcome completeness. Intermediate values remain unrounded until the final recruitment count. For example, starting with 100 per group, the switching assumptions above and 5% missing outcomes in both groups gives $\lceil100/(0.85^2\times0.95)\rceil=146$ recruits per group. With unequal losses, equal recruitment uses the larger requirement for both groups.

Record the evidence and method supporting the switching assumptions and examine alternatives. See the [methods table](#tutorial-methods).

</details>

```{r recruitment-error-review, echo=FALSE, results='asis'}
render_error_activity("recruitment")
```

## Noninferiority and equivalence trials {#noninferiority-equivalence .advanced-heading}

Suppose a new treatment is easier to administer and causes fewer adverse effects. How much loss of efficacy would patients consider acceptable in exchange for these advantages?

<details class="model-answer">
<summary>Model answer</summary>

The information given cannot establish an acceptable loss. Ask patients which tradeoffs they would accept, then check whether the proposed margin would preserve enough of the established treatment’s benefit.
</details>

A [noninferiority](#noninferiority) trial addresses this question using a prespecified [noninferiority margin](#noninferiority-margin). An [equivalence](#equivalence) trial uses two limits [@schumi2011lookingglass].

The 20 percentage points in the neuropathic pain trial describe a worthwhile improvement. An acceptable loss of efficacy for an easier treatment needs a separate justification.

For an outcome such as pain relief, where higher percentages are better and the difference is novel minus standard treatment, noninferiority requires the lower confidence limit to lie above the prespecified lower boundary. Equivalence requires the entire confidence interval to lie within the two equivalence boundaries. The confidence level should match the planned test and Type I error probability. A nonsignificant superiority result alone cannot establish either conclusion [@piaggio2012consortni].

Specify both the margin and the assumed treatment difference. The calculation also needs the event probabilities or variability, allocation, Type I error probability and power. Poor trial conduct can make groups appear more similar and favor a misleading conclusion [@fda2016noninferiority].

## Multiple outcomes and comparisons {#multiple-outcomes-comparisons .advanced-heading}

Before calculating power, decide which results must be convincing and whether the study may stop or change along the way. Suppose neravixa could improve both pain relief and sleep quality. The protocol must state whether success requires improvement in both outcomes or whether either one is sufficient.

The success rule determines how to address [multiplicity](#multiplicity) and evaluate power [@iche91998; @fong2026].

| Intended conclusion | Testing strategy | What sample size planning should address |
|:--|:--|:--|
| Benefit on at least one primary outcome is sufficient | A multiple-testing procedure controls the probability of any false-positive claim in the specified family of tests | Outcome-specific assumptions, the procedure and power for the intended claims |
| Benefit on every co-primary outcome is required | Each required test must succeed | Joint power, the probability that all tests succeed, including dependence between outcomes |
| Claims follow a prespecified order, such as pain relief followed by sleep improvement | In a simple fixed sequence, confirmatory testing proceeds only after the preceding test succeeds | Power for reaching and passing the relevant tests and justified ordering of primary and key secondary outcomes |
| One composite outcome combines several events | One prespecified endpoint, such as the first occurrence of hospitalization or death, is analyzed | Component frequencies, their relationship and the effect on the combined endpoint |

Table: Success rules and their implications for planning several outcomes. Further treatment groups, doses, assessment times and subgroup claims can also create multiple testing opportunities.

For [co-primary tests](#co-primary-outcomes), check the probability of meeting both requirements. If the outcomes are correlated, examine plausible correlations when calculating joint power.

The [FDA multiple-endpoints guidance](https://www.fda.gov/regulatory-information/search-fda-guidance-documents/multiple-endpoints-clinical-trials) describes methods including Bonferroni, Holm, fixed sequence testing and gatekeeping [@fdamultiple2022].


```{r consider-coprimary, echo=FALSE, results="asis"}
render_consider_check("consider-coprimary")
```

## Interim analyses and stopping guidelines {#interim-analyses-stopping .advanced-heading}

Suppose the neuropathic pain trial can stop early if the evidence of benefit becomes sufficiently convincing. How should the calculation account for the additional opportunity to declare success?

<details class="model-answer">
<summary>Model answer</summary>

Prespecify when each [interim analysis](#interim-analysis) will take place and the boundaries for stopping. A [group sequential design](#group-sequential-design) can control the overall Type I error probability across analyses [@iche91998; @fdaadaptive2019].

Distinguish maximum recruitment from expected recruitment. Early stopping for benefit or [futility](#futility) may reduce the expected sample, even if the maximum increases. Specify who reviews unblinded data and makes stopping decisions in the [design record](#complex-design-record).
</details>


```{r consider-interim, echo=FALSE, results="asis"}
render_consider_check("consider-interim")
```

## Sample-size re-estimation {#sample-size-re-estimation .advanced-heading}

Suppose the variability in mobility improvement is greater than anticipated. Can the researchers increase the sample size while the trial is underway?

<details class="model-answer">
<summary>Model answer</summary>

A planned revision may be possible. The method for [sample size re-estimation](#sample-size-re-estimation-definition) depends on the information used [@fdaadaptive2019].

- Blinded re-estimation uses information without treatment-group comparisons, such as a pooled estimate of variability. Its effect on the false-positive probability depends on the procedure and design.
- Unblinded re-estimation can use an interim treatment difference. The final testing and estimation procedures must account for this data-dependent adaptation.

Prespecify the reason, timing, decision rule, limits and final analysis [@iche91998; @fdaadaptive2019]. [Chapter 6](#simulating-decision-rules) explains how to evaluate an [adaptive design](#adaptive-design).
</details>

A design can allow for changing recruitment, but some studies face a firm limit on the number of eligible patients.

## What if the disease is rare? {#rare-diseases .advanced-heading}

Suppose only 60 eligible patients can realistically be recruited across all participating centers. What could a study of this size establish?

<details class="model-answer">
<summary>Model answer</summary>

Use registries and clinical networks to assess recruitment feasibility. Examine the [power](#available-sample) and [precision](#estimation-planning) available for the proposed comparison. Consider whether repeated measurements or another suitable design could provide more information from each patient [@emasmall2006; @fdarare2023].

The choice of design, comparator and statistical criteria requires justification in relation to the disease and research question.
</details>

<details>
<summary>Which alternatives could be considered?</summary>

[Crossover](#crossover-trial) and [N-of-1 designs](#n-of-1) may suit stable conditions with reversible treatment effects and limited carryover. Check comparability and potential bias before using historical controls. The EMA and FDA guidance cited here concerns medicines. The cited FDA documents on natural history and external controls are drafts [@emasmall2006; @fdarare2023; @fdanaturalhistory2019; @fdaexternal2023].

</details>

<details class="misconception" id="misconception-rare-disease-threshold">
<summary>Common misconception: rare diseases require a different significance threshold</summary>

In rare-disease studies, the Type I error probability and any alternative design need prospective justification [@emasmall2006].

</details>

## Match the question to a method and resource {.advanced-heading}

<span id="use-guidance-for-its-stated-purpose"></span>Reporting guidelines identify information to document. Use the methodological resources to select a calculation appropriate to your research question and planned analysis.

Review your [report](https://katatam.github.io/sample-size-calculation/assumptions_report/?level=advanced&stage=question). Which design features need to enter your calculation? Use the additional prompts to document these decisions. For factorial experiments and repeated measures ANOVA, see [Power Analysis with Superpower](https://aaroncaldwell.us/SuperpowerBook/) [@superpowerbook2022].

<details>
<summary>Comparing treatments</summary>

| Example question | Planning focus | Resource |
|:--|:--|:--|
| Do two individually allocated rehabilitation programs differ on a continuous improvement score? | Difference, common SD, analysis, Type I error probability/power or interval width | [Rehabilitation case](#rehabilitation). The [two-means calculator](https://katatam.github.io/sample-size-calculation/book/study-designs.html#activity-rehabilitation_calculation) applies under its assumptions |
| Does probiotic supplementation reduce gestational diabetes in pregnant women with overweight or obesity? | Two event probabilities, allocation or observational exposure, diagnostic criteria, assessment time and effect scale | [Prevention trial](#adherence). The [two-proportions calculator](https://katatam.github.io/sample-size-calculation/book/study-designs.html#activity-probiotics_calculation) applies to an individually randomized, independent-group comparison under its assumptions |
| Do speech measurements differ between OFF and ON medication states in the same patients with Parkinson's disease? | Within-person differences, repeated-measures analysis and correlation | [Units and dependence](#units-of-analysis). Both recordings belong to the same participant. For several visits, mixed-model simulation can represent the planned analysis [@pargent2024] |
| Is a treatment sufficiently similar to an established treatment, or not worse by more than an acceptable margin? | Equivalence or noninferiority hypotheses, justified margin, analysis and error control | [Noninferiority and equivalence trials](#noninferiority-equivalence) explains the margins and planning assumptions. See @julious2023 |
| Does treatment delay an event such as relapse? | Required events, effect over time, recruitment duration, follow-up and censoring | Time-to-event methods in @julious2023. Participant recruitment depends on how many events can be observed |
| Does one treatment's effect depend on another treatment or on a patient characteristic? | The interaction to estimate, cell or subgroup sizes and planned model | Factorial-design examples in [Superpower](https://aaroncaldwell.us/SuperpowerBook/) [@superpowerbook2022]. Subgroup and interaction principles in ICH E9, Section 5.7 [@iche91998] |

</details>

<details id="adherence" class="optional-practice">
<summary>Additional practice: preventing gestational diabetes</summary>

Suppose gestational diabetes occurs in 20% of patients without probiotics and 10% with probiotics. How would you enter these assumptions if the calculator asks for the percentage remaining free of gestational diabetes? Would the sample size change?

<details>
<summary>Prevention trial design and outcome assessment</summary>

In this hypothetical trial, pregnant women with a BMI of at least 25 kg/m^2^ are randomly assigned to probiotics or no probiotics, with otherwise comparable care. The protocol should specify the supplement, diagnostic criteria and timing of the 75 g oral glucose tolerance test. Testing between 20 and 24 weeks would need justification against applicable clinical guidance [@nicegdm].
</details>

```{r probiotics-app-preview, echo=FALSE, results='asis'}
render_app_preview("probiotics_calculation", "Compare the percentages with and without gestational diabetes. Change both percentages and keep the power and significance level fixed.")
```

<details class="model-answer">
<summary>Model answer</summary>

| Outcome entered | Without probiotics | With probiotics |
|:--|:--|:--|
| Develops gestational diabetes | 20% | 10% |
| Remains free of gestational diabetes | 80% | 90% |

Table: (\#tab:gdm-outcome-direction) Two ways to express the same assumed effect of probiotics.

The [probiotics calculator](https://katatam.github.io/sample-size-calculation/book/study-designs.html#activity-probiotics_calculation) uses the second row of Table \@ref(tab:gdm-outcome-direction). Record which event you entered. Both percentages change to their complements. The absolute difference and the sample size for the two-sided test stay the same.

```{r adherence-case}
# Load the same example inputs used by the app.
adherence_case <- teaching_case("adherence")
adherence_plan <- teaching_case_spec("adherence")
# Calculate patients per group for the example's target power.
adherence_plan$n <- plan_n(adherence_plan, "testing",
  adherence_case$inputs$target_power)
# Display the analyzable count in each group and across both groups.
c(analyzable_per_group = adherence_plan$n,
  analyzable_total = 2 * adherence_plan$n,
  planning_power = spec_power(adherence_plan))
```

```{r adherence-case-formatted, echo=FALSE}
knitr::kable(data.frame(`Analyzable per group`=adherence_plan$n, `Analyzable total`=2*adherence_plan$n, `Planning power`=percent(spec_power(adherence_plan)),check.names=FALSE),
  caption = "Analyzable sample size for the hypothetical gestational-diabetes prevention trial.")
```
</details>

<details class="advanced-explanation">
<summary>Simulate the prevention trial</summary>

The [probiotics simulation activity](https://katatam.github.io/sample-size-calculation/power_explorer/?activity=adherence) also considers a recruitment ceiling of 240 and 15% unavailable outcomes. These assumptions give a requirement of `r 2 * adjust_for_dropout(adherence_plan$n, adherence_case$inputs$dropout)` recruits. The [feasibility discussion in Chapter 5](#stress-test-the-study-plan) explains how to assess such a shortfall.

</details>

</details>

<details>
<summary>Estimating quantities and studying associations</summary>

| Example question | Planning focus | Resource |
|:--|:--|:--|
| What proportion of eligible patients has a symptom? | Representative sample, confidence level and useful absolute margin of error | [Single-proportion precision activity](#prevalence) for a simple independent sample |
| Is a risk factor associated with an outcome in a cohort or case-control study? | Association scale, event frequency, exposure frequency, confounder adjustment and missingness | Obtain analysis-specific regression/association planning. [STROBE](https://www.strobe-statement.org/) supports reporting |
| How informative is an existing retrospective dataset? | Available analyzable n, selection, missingness, intended model and achievable precision | Assess fixed resources at independently justified scenarios. Avoid observed-effect post-hoc power |

Allow for confounding and the planned adjustment when assessing an association. See [planning an adjusted analysis](#observational-planning) for a worked comparison.

</details>

<details>
<summary>Diagnostic accuracy and prediction</summary>

| Example question | Planning focus | Resource |
|:--|:--|:--|
| How accurately does a screening test identify disease? | Precision of sensitivity/specificity and enough reference-positive/reference-negative participants | [STARD 2015](https://www.bmj.com/content/351/bmj.h5527) for reporting. Obtain diagnostic-accuracy planning methods |
| Do semantic or syntactic speech features predict medication state more accurately in Parkinson's disease? | Paired ON/OFF recordings, paired comparison of model performance, number of patients and predictor parameters, and evaluation without patient overlap | [Riley et al. (2020)](https://www.bmj.com/content/368/bmj.m441) gives general model-development planning guidance. The paired comparison needs additional methods. [TRIPOD+AI](#tripod-ai) provides a [reporting checklist](https://www.tripod-statement.org/) |

Use participants with the condition to estimate sensitivity and participants without it to estimate specificity. Plan for enough participants in each group [@stard2015].

For diagnostic accuracy, justify precision for each measure, the assumed prevalence when sampling from one population and allowances for missing reference tests or inconclusive results [as described by Buderer](https://pubmed.ncbi.nlm.nih.gov/8870764/). For prediction, distinguish [developing a model](https://www.bmj.com/content/368/bmj.m441) from [estimating performance in an external validation sample](https://www.bmj.com/content/384/bmj-2023-074821).

</details>

<details>
<summary>Specialized designs and restricted recruitment</summary>

| Example question | Planning focus | Resource |
|:--|:--|:--|
| Can a pathway recruit and retain enough patients for a future trial? | Feasibility outcomes, progression criteria and their precision | [Pilot case](#pilot-feasibility). [CONSORT pilot extension](https://www.bmj.com/content/355/bmj.i5239) for randomized pilots |
| Does an intervention allocated to wards improve outcomes? | Number/size of clusters, within-cluster correlation and analysis | [Cluster planning](#treatment-assigned-to-groups). See [Hayes and Bennett (1999)](https://doi.org/10.1093/ije/28.2.319) |
| What can a trial establish when a rare disease limits recruitment? | Recruitment ceiling, meaningful outcomes, valid comparison and attainable information | [Rare-disease planning](#rare-diseases). The sample size should follow the study objectives, recruitment ceiling and design-specific guidance |
| How many units does an animal or laboratory experiment need? | Experimental unit, replication, allocation, outcome, variability and animal burden | [ARRIVE](#arrive) 2.0 [sample size guidance](https://arriveguidelines.org/arrive-guidelines/sample-size) and design-specific planning. The calculation should reflect dependence among repeated wells or measurements |
| Which outcomes or treatment comparisons must succeed? | Success rule, testing family, ordering and dependence | [Multiple outcomes and comparisons](#multiple-outcomes-comparisons) |
| Can the trial stop early or revise its sample size? | Analysis timing, stopping boundaries, adaptation rules and final analysis | [Interim analyses](#interim-analyses-stopping), [re-estimation](#sample-size-re-estimation) and [simulation of decision rules](#simulating-decision-rules) |

If treatment is assigned to four cages containing ten mice each, the cage is the [experimental unit](#experimental-unit). There are four independent allocations [@arrive2020].

</details>

<details class="optional-practice" id="speech-prediction-practice">
<summary>Additional practice: predicting medication state from speech</summary>

Patients with Parkinson's disease aged 18 to 75 are interviewed in both OFF and ON medication states. Do semantic features, such as similarity between consecutive sentences, predict medication state more accurately than syntactic features?

How would you separate the data used to develop the models from those used to evaluate them?

<details class="model-answer">
<summary>Model answer</summary>

Keep each patient's paired recordings together when splitting the data. Specify the timing, predictors, models and performance measure in advance. Allow for paired predictions, event frequency, the number of predictor parameters, overfitting and the precision needed in new patients. A fixed rule of ten events per variable cannot capture all these requirements [@peduzzi1996; @riley2020; @tripodai2024].

</details>

</details>

Check current funding requirements, such as [NIHR funding opportunities](https://www.nihr.ac.uk/funding-opportunities). The archived [NIHR HTA feasibility/pilot guidance](https://njl-admin.nihr.ac.uk/document/download/2023130) illustrates how to justify a pilot by the precision needed for feasibility outcomes [@nihrfeasibility]. Use the [own study guide](#own-study) to prepare for a statistical consultation.

<div class="chapter-recap">

### Take-home points {.unnumbered}

- Match the sample size calculation to the research question, design and planned analysis.
- Account for dependence between observations and identify the independent units.
- Define what constitutes study success and specify any interim decisions before recruitment.

</div>
