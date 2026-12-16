# Glossary {#glossary .unnumbered .reference-heading}

These definitions support both routes and link to the explanations and examples in the tutorial. Terms used in Extensions are grouped by topic.

## Research question and sample size calculation report {.core-heading .unnumbered}

<span id="pico">PICO</span>
: Population, Intervention, Comparator, and Outcome. These four elements help define a treatment-comparison question [@richardson1995]. The outcome should include the assessment time. In the neuropathic pain trial, they are patients with neuropathic pain, the novel treatment, standard treatment, and pain relief at four weeks.

<span id="primary-outcome">Primary outcome</span>
: The main outcome chosen to answer the study's principal question. In the basic examples, it guides the sample size calculation. Its definition should specify what is measured, how it is measured, and when it is assessed. The neuropathic pain trial uses reported pain relief at four weeks.

<span id="binary-outcome">Binary outcome</span>
: An outcome with two categories, such as pain relief: yes or no. Each group's outcome can be summarized as a count and a percentage, such as 6 of 10 patients (60%) reporting relief.

<span id="feasibility-study">Feasibility study</span>
: A study investigating whether and how a proposed study can be conducted. It may examine recruitment, retention, acceptability, procedures or resources [@eldridge2016]. See [planning a pilot or feasibility study](#pilot-feasibility).

<span id="pilot-study">Pilot study</span>
: A pilot study tries out all or part of a planned main study on a smaller scale. It can help assess recruitment, treatment delivery, outcome measurement and follow-up. Preliminary estimates of treatment effects can be highly uncertain when few participants are studied [@eldridge2016]. See [pilot and feasibility studies](#pilot-feasibility).

<span id="study-protocol">Study protocol</span>
: The written plan for a study, prepared before it starts. It describes the question, design, participants, interventions, outcomes, sample size justification and analysis. Relevant reporting guidance helps identify what should be documented [@spiritconsort2025].

<span id="statistical-analysis-plan">Statistical analysis plan (SAP)</span>
: A document specifying how the study data will be analyzed, including outcomes, statistical methods, analysis populations and handling of missing observations [@umcgsap]. See [protocols and supporting records](#reproducibility-record).

<span id="computational-reproducibility">Computational reproducibility</span>
: The ability to obtain consistent results using the same data, calculation inputs, computational procedures and software. Recording software versions, settings and analysis code facilitates reproducibility [@nas2019; @unesco2021]. See [protocols and supporting records](#reproducibility-record).

<span id="replication">Replication</span>
: Investigating the same scientific question using newly collected data and examining whether the findings are consistent with previous research [@nas2019]. Compare with [computational reproducibility](#computational-reproducibility).

<span id="open-science">Open science</span>
: Practices that make research methods, materials and findings accessible for scrutiny and reuse, subject to appropriate ethical and confidentiality requirements [@unesco2021]. See [why reproducibility matters](#why-reproducibility-matters).

## Probability, percentages and rates {.core-heading .unnumbered}

<span id="event-probability"></span>A probability describes how likely an event is under stated assumptions. It lies between zero and one and can be expressed as a percentage: a probability of 0.60 is 60%. An observed proportion describes the fraction of observations with an outcome, such as 6 of 10 patients reporting relief; the observed percentage is 60%. That percentage estimates the population probability but need not equal it.

In this tutorial, Type I and Type II error probabilities and power describe how the planned test behaves under specified population assumptions. Simulation estimates these probabilities using the percentage of repeated studies with each result. A time-based rate has a different denominator, such as new cases per 1,000 person-years or patients recruited per month. The binary-outcome calculators use the probability of an event by a specified follow-up time.

<span id="prevalence-definition">Prevalence</span>
: The proportion of a defined population with a particular condition at a specified time or during a specified period. A prevalence survey estimates this proportion. See the [neuropathy survey](#prevalence).

<span id="coverage-probability">Coverage probability</span>
: The probability that a confidence interval procedure produces an interval containing the true population quantity under specified sampling assumptions. See the [simulated clinic surveys](#estimation-foundations).

## Population, sample and planning values {.core-heading .unnumbered}

The [neuropathic pain trial](#clinical-question) distinguishes the pilot estimates from the assumptions used for planning.

<span id="operationalization">Operationalization</span>
: The rule for turning a concept into a measurement. For example, pain relief can be defined as a reduction of at least 30% from baseline on a specified scale at four weeks.

<span id="population-parameter">Population parameter</span>
: A population parameter is a feature of the population you want to learn about, such as its mean, proportion, or treatment difference.

<span id="sample-estimate">Sample estimate</span>
: A sample estimate is calculated from the observations you obtained. In the pilot for the neuropathic pain trial, 7/10 is a sample proportion, expressed as 70%. The treatment probability of 60% used in the sample size calculation is a planning assumption whose justification should draw on evidence and sensitivity analysis. A proportion such as 7/10 can also be written as 0.70 or expressed as a percentage, 70%.

<span id="expected-difference">Difference observed in previous data</span>
: The between-group difference calculated from an earlier sample, such as a pilot. It provides evidence for planning, with uncertainty. In the pilot for the neuropathic pain trial, 70% minus 30% gives an observed difference of 40 percentage points.

<span id="target-difference">Target difference</span>
: The [target difference](#between-group-differences){.no-glossary-tooltip} is the between-group difference used in the sample size calculation, at which you calculate [power](#statistical-power).

<span id="clinical-threshold">Clinical threshold</span>
: The smallest between-group benefit judged worthwhile, considering treatment burdens, risks and alternatives. It may coincide with the target difference or difference observed in earlier data; these quantities have no fixed numerical order. The [planning example](#what-do-we-expect-what-will-we-plan-for-and-what-matters-clinically) explains their roles [@cook2018delta2].

<span id="census">Census</span>
: A study that includes every member of a defined population. For example, a hospital may examine the records of all eligible patients treated during a specified year. See [using an existing dataset](#dataset-reuse).

## Between-group differences and individual benefit {#between-group-differences .core-heading .unnumbered}

A between-group difference compares population percentages or means under two treatments. The observed difference, target difference and clinical threshold in this tutorial all concern such comparisons.

Relief probabilities of 60% and 30% imply 30 additional patients achieving relief per 100 treated with the novel treatment. They do not describe 30% more relief for each individual. Likewise, a 3-point difference between group means describes an average contrast. In a parallel-group trial, each patient receives one treatment, so their outcome under the other treatment is unobserved.

A threshold for improvement within a patient can define who counts as achieving relief. A separate judgment determines what between-group difference in that percentage is worthwhile. A published minimum clinically important difference should be checked for the comparison, population, outcome and follow-up it describes [@cook2019delta2]. The [clinical interpretation examples](#interpret-a-confidence-interval-clinically) apply this distinction.

## Effect scale and direction {.core-heading .unnumbered}

<span id="percentage-points">Percentage points</span>
: An absolute difference between two percentages is expressed in percentage points: 60% - 30% = 30 percentage points. A relative increase divides the change by the baseline: (60 - 30)/30 = 1, or 100%. An increase from 80% to 96% is 16 percentage points and a [20% relative increase](#relative-increase): (96 - 80)/80 = 0.20. <span id="relative-increase"></span>The relative increase uses the starting percentage as its denominator. The [discharge exercise](#discharge) compares these scales. Your report should make clear which scale you mean. Formulas and R inputs represent these probabilities as proportions between zero and one, such as 0.60 and 0.30.

<span id="mean-difference">Mean difference</span>
: A mean difference is in the outcome's own units, such as mmHg or score units. The [lab](https://katatam.github.io/sample-size-calculation/power_explorer/?activity=own_study) uses treatment minus control. Positive is beneficial in the prepared improvement/relief cases; an outcome such as pain severity or mortality needs an explicit decision about beneficial direction.

<span id="standardized-mean-difference">Standardized mean difference (Cohen's d)</span>
: A difference between group means expressed in within-group standard-deviation units. In the two-independent-group example, SD describes the spread of individual outcomes within each population, assumed equal across groups. A pooled within-group sample SD estimates that common SD from observed data. A difference of 3 score units with SD 5 gives d = 3/5 = 0.60. The [two-means calculation](#two-means) uses these quantities. Clinical relevance depends on the outcome and study context.

<div class="figure" id="fig:standardized-difference">
<img src="../figures/standardized-difference.png" alt="Two distributions with means 0 and 3. A separate purple bracket spans one standard deviation, from 3 to 8, above the curves." />
<p class="caption">Figure G.1: Standardized mean difference. The group means differ by 3 score units, and both populations have an SD of 5. The purple bracket spans one SD above the novel-treatment mean. The standardized difference is d = 3/5 = 0.60.</p>
</div>


### Standardized treatment effect {#standardized-treatment-effect .core-heading .unnumbered}

A treatment effect expressed on a scale without the original measurement units. For a difference between means, a common measure is [Cohen's d](#standardized-mean-difference), defined above. The appropriate standardization depends on the outcome and method; clinical importance is judged in the study's outcome and clinical context [@rothwell2018targets].

### Effect size {#effect-size .core-heading .unnumbered}

An effect size describes the magnitude of a difference or association on a stated scale. Examples include a difference in event percentages or group means. A standardized mean difference expresses a difference in standard-deviation units. Clinical importance requires a judgment about the outcome, comparison and study context.

## Variation and uncertainty {.core-heading .unnumbered}

The [two-means example](#two-means) illustrates individual variability; the [one-study and many-studies activity](#activity-1-one-study-then-many) illustrates uncertainty in estimates.

<span id="standard-deviation">Standard deviation (SD)</span>
: Standard deviation (SD) describes how much individual patients differ, in the outcome's units. For example, an SD of 15 mmHg describes the spread of individual blood pressures. The common SD assumption in the two-means example means the populations in both groups have the same SD.

<span id="standard-error">Standard error (SE)</span>
: Standard error (SE) describes how much an estimate would vary if you repeated the study with new patients. For one mean, SE = SD/sqrt(n). If the population SD is 15 mmHg, 25 independent patients give an SE of 3 mmHg; 100 patients give 1.5 mmHg. Increasing the sample size reduces the standard error of the mean while the population SD remains fixed. If the population SD is unknown, the sample SD is used to estimate the SE.

<span id="confidence-interval">Confidence interval</span>
: A confidence interval expresses uncertainty about a population value using sample data. For example, a clinic survey might estimate neuropathy prevalence as 20%, with a 95% interval from 15% to 25%. At the same confidence level, a narrower interval indicates greater precision. For a treatment difference, its position relative to zero and the clinical threshold helps you interpret the result; the [clinical interval examples](#interpret-a-confidence-interval-clinically) illustrate this.

The 95% describes the procedure. If it has 95% coverage under the stated assumptions, about 950 of 1,000 new studies would produce intervals containing the population value. As more studies are added, that fraction tends toward the procedure's coverage probability. Each study produces its own interval. The [methods record](#tutorial-methods) provides details of the interval calculations used in the apps.

<span id="full-width">Full interval width</span>
: Full width is the upper confidence limit minus the lower. For a symmetric interval its half-width, or margin of error, is half the full width.

<span id="margin-of-error">Margin of error</span>
: For a symmetric confidence interval, the margin of error is the distance from the estimate to either limit, equal to half the full interval width. An estimate of 20% with limits of 15% and 25% has a margin of error of 5 percentage points and a full width of 10 points. For asymmetric intervals, the distances from the estimate to the two limits can differ. The [interval illustration](#estimation-foundations) shows these quantities side by side.

## Estimation, precision, sampling variability and bias {.core-heading .unnumbered}

### Estimation {#estimation .core-heading .unnumbered}

Estimation uses sample data to learn about a population quantity, such as a mean, a prevalence, or a between-group difference. A point estimate gives a single value; an interval estimate expresses uncertainty around it. Precision describes how much an estimate varies when new samples of the same size are taken from the same population. For example, estimating prevalence is the task; seeking a 95% confidence interval with a margin of error of 5 percentage points sets a precision target. A study planned for hypothesis testing can also provide estimates and confidence intervals.

### Precision {#precision .core-heading .unnumbered}

Precision describes how narrowly a population quantity is estimated. For example, a 95% interval from 18% to 22% estimates prevalence more precisely than one from 15% to 25%. Precision can be assessed through the standard error or interval width at a specified confidence level. Larger independent samples reduce sampling variability. [Bias](#bias) concerns a systematic shift in estimates and needs separate attention.

### Sampling variability {#sampling-variability .core-heading .unnumbered}

Sampling variability is the variation between estimates from repeated samples drawn under the same population assumptions. In the neuropathic pain trial, the population relief probabilities stay fixed while the observed percentages and their difference vary between trials. This differs from variability between individual patients, measured by quantities such as the standard deviation.

### Bias {#bias .core-heading .unnumbered}

Bias is a systematic deviation of an estimation procedure from the population quantity it aims to estimate. For example, knowledge of allocation might influence which patients are enrolled (selection bias); patients with poor relief might disproportionately miss follow-up (attrition bias); or additional care might differ between groups in ways that distort the intended comparison (performance bias). A large sample can produce a precise but biased estimate. The [missing-outcome discussion](#account-for-expected-losses) explains why prevention, design and analysis matter.

### Estimand {#estimand .advanced-heading .unnumbered}

Suppose a participant stops neravixa after two weeks. A comparison of treatment assignment can still use that participant's pain-relief outcome at four weeks. A comparison assuming continued treatment asks a different question. The estimand specifies the intended population quantity, including the treatments, patients, outcome, summary measure and handling of treatment changes. See [ICH E9(R1)](https://database.ich.org/sites/default/files/E9-R1_Step4_Guideline_2019_1203.pdf).

### Sensitivity analysis {#sensitivity-analysis .core-heading .unnumbered}

A sensitivity analysis examines how results or conclusions change under plausible alternative assumptions. In sample size planning, you can either recalculate the required sample for each assumption or keep a chosen sample fixed and evaluate its performance. For example, you might vary the treatment difference, variability, or expected loss to follow-up. For a completed study, sensitivity analyses can examine assumptions about missing outcomes. The [Sensitivity to planning assumptions](#stress-test-the-study-plan) section explains the planning questions, and the [missing-outcome activity](https://katatam.github.io/sample-size-calculation/book/simulation.html#activity-pain_simulation) illustrates how different missingness mechanisms affect an analysis. These comparisons assess robustness to assumptions.

## Hypotheses, Type I error probability, Type II error probability and power {.core-heading .unnumbered}

The [hypotheses and power section](#power) connects these terms to repeated hypothetical studies.

<span id="frequentist-methods">Frequentist methods</span>
: Methods evaluated by their performance across many repetitions of a study. For example, with 90% power at a true 30-point relief difference, about 900 of 1,000 trials would detect that difference. Each trial collects new data under the same population assumptions.

<span id="statistical-significance">Statistical significance</span>
: A result that meets the prespecified threshold for evidence against the null hypothesis. Here, this means a p-value below the chosen Type I error probability. The estimated difference and confidence interval are also needed to assess the size and clinical importance of a treatment benefit.

<span id="null-hypothesis">Null hypothesis</span>
: The null hypothesis in these treatment comparisons claims that the population outcomes are equal: the between-group difference is zero. Rejecting it means that the chosen test provides sufficient statistical evidence of a difference. When the test does not reject the null hypothesis, the evidence is insufficient to establish a difference. The confidence interval shows which treatment differences remain compatible with the data.

<span id="alternative-hypothesis">Alternative hypothesis</span>
: The two-sided alternative hypothesis allows a difference in either direction. The target difference specifies the population effect at which power is calculated. Statistical significance is assessed against the null hypothesis.

### True and false positives and negatives {#testing-outcomes .core-heading .unnumbered}

 A positive result means a statistically significant difference; a negative result means no statistically significant difference.

- <span id="false-positive"></span>False positive (Type I error): the test finds a difference when the population outcomes are equal.
- <span id="false-negative"></span>False negative (Type II error): the test misses a difference that exists in the population.
- <span id="true-positive"></span>True positive: the test detects a difference that exists in the population. Its probability at the specified difference is power.
- <span id="true-negative"></span>True negative: the test does not find a difference when the population outcomes are equal. Its probability is 1 minus the Type I error probability. In a real study, a non-significant result can be either a true negative or a false negative.

### Type I error probability {#alpha .core-heading .unnumbered}

Type I error probability ($\alpha$, alpha) is the probability of falsely rejecting the null hypothesis: the [false-positive probability](#false-positive){.no-glossary-tooltip}. Here, that means finding a statistically significant treatment difference when the population outcomes are actually equal. A 5% probability means about 5 false positives per 100 repeated studies when there is no true difference, under the test's assumptions. It does not mean that 5% of all significant findings are false positives.

### Type II error probability {#beta .core-heading .unnumbered}

Type II error probability ($\beta$, beta) is the probability of failing to reject a false null hypothesis: the [false-negative probability](#false-negative){.no-glossary-tooltip}. Here, that means missing a specified true treatment difference. For example, a 10% Type II error probability at a true 30-percentage-point difference means about 10 missed differences per 100 repetitions of that trial. This probability depends on the true difference, sample size and analysis.

### Statistical power {#statistical-power .core-heading .unnumbered}

Power is the probability of detecting a specified true treatment difference with the planned test: the [true-positive probability](#true-positive){.no-glossary-tooltip}. It equals $1-\beta$, or 1 minus the Type II error probability. With 90% power, about 90 of 100 repetitions of the planned trial would detect that difference and 10 would miss it. Each repetition involves new patients. A non-significant result can remain compatible with both no effect and a worthwhile benefit.

### P-value {#p-value .core-heading .unnumbered}

A p-value is the probability, assuming the null hypothesis and statistical model are correct, of a test result at least as extreme as the observed result. In the two-sided pain comparison, it asks how likely a result at least as far from equal relief probabilities would be, in either direction, if the population probabilities were equal. A small p-value provides evidence against equality.

## Normal distribution and z-values {.core-heading .unnumbered}

The section [How error probabilities and power affect sample size](#how-error-rates-and-power-affect-sample-size) shows how these values enter a sample size calculation.

<span id="z-value">Z-value</span>
: The standard normal distribution is a bell-shaped curve with a mean of zero and a standard deviation of one. A z-value gives a position on that curve in standard-deviation units. For example, 1.96 is 1.96 standard deviations above its center.

<span id="quantile">Quantile</span>
: A quantile is a cutoff below which a stated proportion of a distribution lies. For the standard normal distribution, $z_{0.975}=1.96$ means that 97.5% lies below 1.96. In the normal sample size formulas, $z_{1-\alpha/2}$ represents the chosen two-sided Type I error probability, and $z_{1-\beta}$ represents target power. The calculation software supplies these values.

## Tests and designs {.core-heading .unnumbered}

<span id="cluster-randomized-trial">Cluster randomized trial</span>
: A trial in which groups of participants, such as hospitals, schools or general practices, are randomly assigned to interventions [@campbell2012consort]. See [treatment assigned to groups](#treatment-assigned-to-groups).

<span id="randomized-superiority-trial">Randomized superiority trial</span>
: A clinical trial in which participants are randomly assigned to treatment groups to investigate whether one treatment produces better outcomes than another. See the [neuropathic pain trial](#the-chronic-pain-study-how-many-patients-do-we-need).

<span id="observational-study">Observational study</span>
: A study in which researchers observe exposures and outcomes without assigning the exposure. Examples include cohort, case-control and cross-sectional studies [@strobe2007]. See [sample size in observational studies](#observational-size).

<span id="prospective-study">Prospective study</span>
: A study in which participants are followed forward in time to observe outcomes occurring after the study begins. See the [night shift example](#night-shift-design).

<span id="retrospective-study">Retrospective study</span>
: A study that investigates events that have already occurred, often using existing medical records or registry data. See [choosing the number of records](#observational-size).

<span id="noninferiority">Noninferiority</span>
: A treatment comparison assessing whether a new treatment retains sufficient efficacy relative to an established treatment, according to a prespecified margin [@piaggio2012consortni]. See [noninferiority and equivalence trials](#noninferiority-equivalence).

<span id="noninferiority-margin">Noninferiority margin</span>
: The largest loss of efficacy considered acceptable for a new treatment compared with an established treatment. The margin requires clinical and statistical justification [@fda2016noninferiority]. See the [pain relief example](#noninferiority-equivalence).

<span id="equivalence">Equivalence</span>
: Two treatments are considered equivalent when the difference between them falls within prespecified acceptable limits. Demonstrating equivalence requires an appropriate design and analysis. The confidence interval used for the equivalence assessment must lie entirely within those limits. See [noninferiority and equivalence trials](#noninferiority-equivalence).

<span id="two-sided-test">One-sided and two-sided tests</span>
: A two-sided (two-tailed) test can reject for sufficiently strong differences in either direction. It is the usual choice for a superiority comparison when either better or worse outcomes would matter. For treatment minus control, its alternative includes any nonzero population difference. A one-sided test has a directional rejection rule. For a positive alternative, its null includes zero and negative differences. ICH E9 calls for the choice to be specified in advance and for one-sided testing to be justified before results are examined [@iche91998]. The [sampling-distribution illustration](#alpha-beta) illustrates a one-sided test. The [reasoning lab](https://katatam.github.io/sample-size-calculation/power_explorer/?activity=own_study) uses two-sided comparisons.

A normal approximation uses the bell-shaped normal distribution to simplify a calculation. A t-test calculation also accounts for estimating variability from the study's patients. The two-means calculator and [lab](https://katatam.github.io/sample-size-calculation/power_explorer/?activity=own_study) both use pooled two-sample t-test power. The normal formula in Chapter 2 explains how the inputs affect sample size. See the [statistical methods](../documentation/statistical-methods.md) for exact implementation details.

<span id="independent-groups">Independent, paired and clustered observations</span>
: In the core examples, different patients belong to the two groups, with each patient contributing one outcome. The analysis assumes that one patient's outcome does not provide information about another patient's outcome beyond what the model accounts for. Different participants are not sufficient to establish independence: outcomes may still be related within clinics or families. Paired/within-subject data include linked measurements, such as both eyes or before/after observations from the same person. Clustered data include participants linked within allocated practices or wards. Correlation affects information and therefore planning; counting every measurement as independent can overstate the information available.

## Further analysis terms {#advanced-analysis-terms .advanced-heading .unnumbered}

<span id="covariate-adjustment">Covariate adjustment</span>
: A prespecified analysis can use prognostic baseline characteristics, such as baseline pain, to improve precision in a randomized treatment comparison. For a continuous outcome this may use analysis of covariance (ANCOVA). Its precision gain and sample size planning depend on the model and predictive value of those characteristics. Investigating whether treatment effects vary with a characteristic requires a treatment-by-characteristic comparison and its own justification. See the [design and analysis discussion](#increase-power) and [FDA guidance](https://www.fda.gov/regulatory-information/search-fda-guidance-documents/adjusting-covariates-randomized-clinical-trials-drugs-and-biological-products) [@fda2023covariates].

## Units and dependence {#advanced-units-and-dependence .advanced-heading .unnumbered}

### Unit of randomization {#unit-of-randomization .advanced-heading .unnumbered}

The entity assigned to a treatment, such as a participant, hospital, or body site. The allocation structure determines where independent treatment assignments occur.

### Unit of measurement {#unit-of-measurement .advanced-heading .unnumbered}

The entity or occasion for which an outcome is recorded, such as a participant, lesion, or visit. Several measurements can come from the same participant.

### Unit of analysis {#unit-of-analysis .advanced-heading .unnumbered}

The entity represented in the analysis. Individual measurements can be analyzed with a model that accounts for dependence within participants or clusters.

### Paired observations {#paired-observations .advanced-heading .unnumbered}

Two linked observations, such as outcomes from two treated sites in one participant. A paired analysis uses the within-pair comparison and accounts for the relationship between the observations.

### Intracluster correlation coefficient (ICC) {#intracluster-correlation .advanced-heading .unnumbered}

Patients attending the same clinic may share care practices and have more similar outcomes. The ICC summarizes this within-clinic similarity. Recruiting 200 patients across ten clinics therefore needs a calculation that accounts for their grouping. In a simple random-intercept model, the ICC is the proportion of total outcome variance attributable to differences between clusters.

### Design effect {#design-effect .advanced-heading .unnumbered}

The ratio of the variance of an estimate under a specified design to that under a comparable independent-observation design. For a simple cluster design with equal cluster size m and ICC rho, it is approximately 1 + (m - 1)rho; this can guide an initial sample size inflation.

The [explanation of units and dependence](#units-of-analysis) compares cluster-randomized and within-person designs [@campbell2012consort; @pandis2017withinperson].

## Counts and losses {.core-heading .unnumbered}

<span id="analyzable-sample-size">Analyzable and recruitment counts</span>
: Analyzable sample size (n) means the number of participants included in the stated analysis; app labels use "participants for analysis". In the [two-group lab](https://katatam.github.io/sample-size-calculation/power_explorer/?activity=own_study) it is per group; the total is 2n. Recruitment n is inflated for anticipated losses, rounding within each arm. With expected dropout of 10%, divide by the retention proportion 0.90, rather than multiplying by 1.10. Missing-data bias requires attention to prevention and analysis.

<span id="lasagnas-law">Lasagna's law</span>
: The tendency to overestimate the number of patients available for recruitment when planning a clinical study. Eligibility criteria, competing studies, practical barriers and willingness to participate can substantially reduce the number enrolled [@lasagna1979]. See the [recruitment funnel](#recruitment-feasibility).

<span id="differential-dropout">Differential dropout</span>
: A difference between study groups in the proportion of participants lost to follow-up. Its implications depend on the reasons for missing outcomes and the analysis [@bell2013dropout]. See [the missing outcome scenarios](#explore-missing-outcomes).

<span id="retention">Retention</span>
: The percentage or proportion of enrolled participants who contribute the required outcome at the specified time. If 20 of 200 enrolled participants lack that outcome, 180/200 = 90% are retained and 10% are lost. The [recruitment calculation](#account-for-expected-losses) uses anticipated retention, with uncertainty and potentially different percentages across arms.

<span id="treatment-crossover">Treatment crossover (switching)</span>
: Receipt of the other treatment after randomization. In an analysis of treatment assignment, participants remain in their randomized groups. Switching may reduce the between-group difference. A [crossover trial](#crossover-trial) assigns treatment sequences by design. See [Allowing for treatment switching](#treatment-switching).

<span id="treatment-contamination">Treatment contamination</span>
: Receipt of some or all of the intervention by participants assigned to the comparator. This can make the randomized groups' outcomes more similar and affect power. Planning should reflect the expected extent and consequences of contamination. See [Treatment changes](#treatment-changes).

### Crossover trial {#crossover-trial .advanced-heading .unnumbered}

A trial in which participants receive treatments in successive periods, with the treatment sequence randomized. For example, one sequence receives A then B, and another B then A. The analysis compares outcomes within the same participant and accounts for their dependence. Sample size planning uses the variability of those within-person comparisons [@dwan2019crossover].

A carryover effect occurs when an earlier treatment affects outcomes in a later period. Suitable crossover trials require a sufficiently stable condition, reversible treatment effects and control of carryover, sometimes through a washout period. [Treatment switching](#treatment-crossover) describes a change in treatment after assignment within another design.

## Testing and adaptation terms {#advanced-testing-and-adaptation-terms .advanced-heading .unnumbered}

<span id="underpowered-study">Underpowered study</span>
: A study with insufficient power to detect a specified treatment difference under the assumed conditions. A study may have sufficient power for one difference and insufficient power for a smaller one. See [decisions with limited recruitment](#underpowered-studies).

<span id="success-criterion">Success criterion</span>
: A prespecified rule determining whether the study has achieved its statistical objective. See [three planning approaches](#further-planning-approaches) for the same trial.

<span id="multiplicity">Multiplicity</span>
: Multiple opportunities to make false-positive claims across a specified set of tests, such as several outcomes, treatment comparisons or interim analyses. The intended claims and success rule determine the appropriate error control. See [multiple outcomes and comparisons](#multiple-outcomes-comparisons).

<span id="co-primary-outcomes">Co-primary outcomes</span>
: Two or more primary outcomes for which every required test must succeed to support the intended joint claim. Planning concerns the probability that all tests succeed, with their dependence taken into account. See [testing strategies](#multiple-outcomes-comparisons).

<span id="operating-characteristics">Operating characteristics</span>
: Measures describing how a statistical procedure or study design performs across repeated studies under specified assumptions. Examples include power, error probabilities and expected sample size. See [simulating interim decisions](#simulating-decision-rules).

<span id="sample-size-re-estimation-definition">Sample size re-estimation</span>
: A planned procedure for reconsidering the sample size using information accumulated during an ongoing study [@fdaadaptive2019]. See [blinded and unblinded re-estimation](#sample-size-re-estimation).

<span id="interim-analysis">Interim analysis</span>
: An analysis of accumulating trial results before the planned final analysis. Its purpose, timing and possible consequences should be specified in advance. See [interim analyses and stopping guidelines](#interim-analyses-stopping).

<span id="futility">Futility</span>
: A low prospect of demonstrating the planned benefit under a specified decision rule and assumptions. A futility guideline can support stopping a trial early; the conclusion concerns that design's prospects of success. See [stopping guidelines](#interim-analyses-stopping).

<span id="group-sequential-design">Group-sequential design</span>
: A trial design with planned analyses of accumulating data and prespecified opportunities to stop. Its testing procedure accounts for the repeated analyses to control the overall Type I error probability. See [interim analyses](#interim-analyses-stopping).

<span id="adaptive-design">Adaptive design</span>
: A design allowing prespecified changes in response to accumulating trial data, such as revising sample size or selecting treatment arms. The decision rules and final analysis are planned and evaluated together. See [sample-size re-estimation](#sample-size-re-estimation).

## Simulation terms {#advanced-simulation-terms .advanced-heading .unnumbered}

### Simulation {#statistical-simulation .core-heading .unnumbered}

A simulation is an experiment run on a computer to explore what a study could show. In the neuropathic pain trial, the computer generates outcomes for 20 patients per group using relief probabilities of 30% and 60%. It analyzes those outcomes and repeats the trial. The resulting differences and test decisions show how trial results vary under the same assumptions.

Generation can use a statistical model informed by pilot data, published studies or clinical knowledge. Another approach is to resample existing observations to create new datasets, as in a bootstrap. The sampling procedure should preserve relevant relationships, such as repeated measurements from the same patient. The [introductory activity](#activity-1-one-study-then-many) uses model-generated outcomes.

Planning and generating scenarios
: The planning scenario contains the assumptions used to choose the sample size. A generating scenario contains the population values assumed to be true when simulating studies. Keeping the planned sample size fixed while changing those population values shows how the same study could perform if reality differed from the plan. Recalculating the sample size each time instead asks how the plan would need to change.

Simulation repetitions (B)
: B counts independent simulated studies; n gives the number of patients in each study or group. The [simulation walkthrough](#simulation) shows how studies are generated, analyzed and summarized.

### Monte Carlo error {#monte-carlo-error .advanced-heading .unnumbered}

Two batches of simulated trials might estimate power at 79% and 81% even though their trial design and population assumptions are identical. This variation is Monte Carlo error, caused by using a limited number of repetitions. Larger batches give more stable estimates of the same trial performance.

The Monte Carlo standard error (MCSE) describes variation between independent batches. For a simulated rejection fraction $\hat p$ from $B$ independent trials, $\mathrm{MCSE}=\sqrt{\hat p(1-\hat p)/B}$. More repetitions reduce this uncertainty while each trial retains its original power. The [simulation-precision section](#precision-of-a-simulation) gives a worked example and distinguishes this uncertainty from sampling variability within a trial.

## Research ethics review {.unnumbered}

### Research ethics committee (REC) {#research-ethics-committee .unnumbered}

An independent committee that reviews research involving human participants, including its scientific justification and protection of participants. Names and legal responsibilities vary by country. The [Declaration of Helsinki](https://www.wma.net/policies-post/wma-declaration-of-helsinki/) describes the international ethical principles; applicable national requirements determine the review process.

### Institutional review board (IRB) {#institutional-review-board .unnumbered}

The usual US term for a committee that reviews research involving human participants. Applicable Food and Drug Administration (FDA) or Department of Health and Human Services (HHS) rules define its responsibilities and the studies requiring review. See the [FDA guidance](https://www.fda.gov/regulatory-information/search-fda-guidance-documents/institutional-review-boards-frequently-asked-questions) and [HHS overview](https://www.hhs.gov/ohrp/regulations-and-policy/guidance/faq/45-cfr-46/index.html).

The following three terms describe the Netherlands specifically.

### WMO {#wmo .unnumbered}

The Medical Research Involving Human Subjects Act is Dutch legislation governing research within its scope. Such research needs prior ethical review. The applicable framework depends on the study; the [CCMO guidance](https://english.ccmo.nl/investigators) explains the review routes.

### METC {#metc .unnumbered}

An accredited medical research ethics committee, or MREC in English, reviews most WMO research. Review considers scientific value, participant protection, and the balance of risks and potential benefits.

### CCMO {#ccmo .unnumbered}

The Central Committee on Research Involving Human Subjects directly reviews specified categories of research and has national oversight responsibilities. The [official review guidance](https://english.ccmo.nl/investigators/primary-submission-to-the-review-committee) specifies which studies are reviewed by the CCMO and which by an accredited METC.

## Statistical and reporting guidance {.unnumbered}

<span id="ich-e9">ICH E9</span>
: The statistical principles guideline of the International Council for Harmonisation of Technical Requirements for Pharmaceuticals for Human Use (ICH). It provides internationally used guidance for the design, analysis and reporting of clinical trials of medicines, including sample size justification [@iche91998].

<span id="spirit">SPIRIT</span>
: Standard Protocol Items: Recommendations for Interventional Trials. It identifies information to include in a randomized trial protocol, including participants, interventions, outcomes, sample size and analysis [@spiritconsort2025].

<span id="consort">CONSORT</span>
: Consolidated Standards of Reporting Trials. It identifies information to report about a randomized trial and its results, including how sample size was determined. Relevant extensions address particular designs [@consortee2025].

<span id="strobe">STROBE</span>
: Strengthening the Reporting of Observational Studies in Epidemiology. It covers reporting of cohort, case-control and cross-sectional studies. The [STROBE statement](https://www.strobe-statement.org/) provides the checklists and explanations.

<span id="stard">STARD</span>
: Standards for Reporting Diagnostic Accuracy Studies. It covers reporting of studies that assess how well a test identifies a target condition. The [STARD checklist](https://www.equator-network.org/reporting-guidelines/stard/) explains the items.

<span id="delta2">DELTA&sup2;</span>
: Difference ELicitation in TriAls, second guidance project. The guidance explains how to choose and justify a target difference for a randomized trial, drawing on evidence about plausible differences and judgments about clinical importance [@cook2018delta2; @cook2019delta2].

## Additional planning terms {.unnumbered}

### Wilson score interval {#wilson-interval .advanced-heading .unnumbered}

A Wilson interval gives a range for a population percentage from the observed event count. Both Wilson and the simple normal (Wald) interval use a normal critical value, such as 1.96 for 95% confidence. They use it differently. The Wald interval starts at the observed percentage and adds the same margin on both sides. Wilson checks which candidate population percentages are compatible with the observed count using a [score test](#score-test). Its limits stay within 0% and 100%, and the margins can differ [@brown2001interval].

<div class="figure" id="fig:wald-wilson-intervals">
<img src="../figures/wald-wilson-intervals.png" alt="Normal and Wilson 95% intervals for 50 of 100, 1 of 20, and 0 of 20 events. The normal interval extends below zero for 1 event and collapses to zero for no events. Wilson remains within 0% to 100%." />
<p class="caption">Figure G.2: Normal (Wald) and Wilson 95% confidence intervals calculated from the same patient counts. Dots mark the observed percentages. The intervals are similar for 50 events in 100 patients. With one event in 20, the normal lower limit is negative. With zero events in 20, the normal interval collapses to zero, while Wilson allows population percentages up to about 16%.</p>
</div>

The normal formula is useful for understanding interval width and initial sample size planning. For an observed percentage, Wilson is a useful routine choice, including for common outcomes. Its advantages are particularly visible with small samples or percentages near 0% or 100%. A zero count in 20 patients still leaves uncertainty about events in the population. For very rare outcomes or requirements for conservative coverage, an exact binomial interval may be appropriate. The method should be named in the analysis plan [@brown2001interval; @nistbinomial].

The [prevalence example](#estimation-report) uses the normal approximation for initial planning and Wilson intervals for the completed survey.

### Score test {#score-test .advanced-heading .unnumbered}

A score test assesses how unusual an observed result would be if the null hypothesis were true. An example is the pooled two-proportion z test for equal population percentages. In R, `stats::prop.test(c(34, 17), c(56, 56), correct = FALSE)` applies this procedure to relief in 34 of 56 versus 17 of 56 patients.

Under the null hypothesis, both groups share one relief probability. Combining their counts gives 51 of 112 patients, about 46%. The test uses this pooled percentage to assess how much the group percentages could differ through sampling variability. It gives a two-sided p value without continuity correction. R reports the equivalent one-degree-of-freedom chi-squared statistic [@pass2022].

For one percentage, a score test can instead assess a proposed population value, such as 20% prevalence. The Wilson 95% interval contains the proposed values that the two-sided score test would retain at a 5% significance threshold [@brown2001interval].

### Continuity correction {#continuity-correction .advanced-heading .unnumbered}

A continuity correction adjusts a continuous approximation for the fact that event counts change in whole numbers. For example, some approximate tests of proportions use a half-count correction. Corrected and uncorrected tests can give different p-values and planning results. The tutorial's pooled score test omits this correction. Record the choice when comparing software.

### Assurance {#assurance .advanced-heading .unnumbered}

Assurance is the probability that a planned study will meet its stated success criterion, allowing for uncertainty about the true treatment difference or other assumptions. The success criterion defines the result required to support the intended conclusion. Examples are a two-sided p value below 0.05 or a posterior probability of benefit above 97.5%.

For each possible population scenario, the probability of meeting the criterion is calculated. Those probabilities are averaged using the specified planning weights. In the [neuropathic pain trial](#further-planning-approaches), 56 patients per group give approximately 90% power at a true 30-point difference and approximately 74% assurance for p < 0.05 across the four weighted scenarios. The criterion, distribution and weights are part of the calculation [@kunzmann2021review; @pezeshk2003].

### Hybrid planning {#hybrid-planning .advanced-heading .unnumbered}

Hybrid planning allows uncertainty about assumptions while retaining a frequentist analysis for the completed study. For example, several true relief differences can be assigned planning weights. The chance of p < 0.05 is calculated for each and then averaged. The [worked example](#further-planning-approaches) shows the calculation and its success criterion [@kunzmann2021review].

### Bayesian planning {#bayesian-planning .advanced-heading .unnumbered}

Bayesian planning evaluates how often future data would meet a Bayesian decision rule. For example, the neuropathic pain trial could require a posterior probability above 97.5% that neravixa improves relief. Planning considers possible true differences and possible trial results, then calculates how often the rule would be met. The [worked example](#further-planning-approaches) specifies the planning distribution, analysis priors and criterion [@fda2010bayesian].

### Prior and posterior distributions {.advanced-heading .unnumbered}

<span id="prior-distribution">Prior distribution</span>
: A distribution describing uncertainty about a quantity before the new data are considered. It can reflect previous studies or other justified assumptions. In the worked diagnostic example, the prior probability of neuropathy is 20%.

<span id="posterior-distribution">Posterior distribution</span>
: The updated distribution after the prior is combined with the observed data through a statistical model. In the diagnostic example, a positive result raises the probability of neuropathy to approximately 69%. For a treatment comparison, the posterior can describe the range of plausible treatment differences and the probability that the difference exceeds zero.

### Progression criteria {#progression-criteria .advanced-heading .unnumbered}

Progression criteria are conditions specified before a pilot or feasibility study starts. They guide whether to proceed to the main study, modify its procedures or stop. Examples concern recruitment rate, retention and acceptable delivery. Numerical thresholds and how uncertainty or other evidence will be considered should be agreed in advance [@eldridge2016]. The [pilot example](#pilot-feasibility) combines retention and delivery criteria.

### N-of-1 trial {#n-of-1 .advanced-heading .unnumbered}

An N-of-1 trial prospectively compares treatments within one person over repeated periods. For example, several randomized pairs of treatment A and treatment B periods can compare symptoms in a stable condition. The design should account for period effects, repeated observations and any lasting effect of an earlier treatment. It suits reversible treatments whose effects can be evaluated within the periods. A series of such trials can also inform broader questions [@vohra2015cent].

### Experimental unit {#experimental-unit .advanced-heading .unnumbered}

The experimental unit is the entity independently assigned to an intervention. If cages are assigned, observations from several animals in one cage belong to the same allocation unit. Repeated measurements describe that unit in more detail. The [study design guide](#match-the-question-to-a-method-and-resource) explains the implications for sample size [@arrive2020].


### PECO {#peco}

PECO identifies the Population, Exposure, Comparator and Outcome for a question about an exposure. For example, a study might compare sleep quality after six months among hospital staff working night shifts and those working daytime schedules. The exposure, comparator and assessment time should be explicit, with an analysis that addresses relevant confounding. [Morgan and colleagues](https://doi.org/10.1016/j.envint.2018.07.015) describe the framework. See [Defining the research question in Chapter 1](#how-do-you-determine-the-minimum-required-sample-size).
