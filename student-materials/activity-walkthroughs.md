# Activity walkthroughs

These walkthroughs connect each activity to the question it helps answer. The clinical values are hypothetical teaching assumptions. The simulations generate hypothetical patient outcomes from specified population assumptions.

Green “Question to consider” boxes offer Yes and No choices with immediate feedback. Numerical checks include a blank mini calculator using +, −, ×, ÷, ^, parentheses and percentages. After calculating a recruitment requirement per group, “Round up” places the whole-patient result in the calculation field, ready to multiply by the number of groups. The question retains its stated values. “Model answer” opens the explanation and worked steps at any time. Choosing Yes or No opens it automatically.

Before changing an input, you can predict what the result will do and identify the quantities you will keep fixed. After exploring, your explanation should compare the result with your prediction and note what it means for the sample size calculation report.

You can drag a slider or type its value in the adjacent number field. Percentages are entered on the displayed scale, so 5 means 5%. In a narrow app panel, “Study settings” opens the inputs; closing it leaves room for the result and graph. Secondary calculation settings remain available in their expandable groups.

In the reasoning lab, planning tables and curves update when inputs change. Simulated results update only when you run the relevant simulation again and retain their saved assumptions until then. More patients change a study's information; more simulation repetitions improve the numerical precision of the estimated performance.

The difference observed in previous data records a sample result that can inform planning, with uncertainty. It can equal the target difference or clinical threshold; the three roles have no fixed numerical order and each needs justification. With “Same as planning assumptions” selected, the simulations use the target difference and planning event probabilities. A custom population scenario lets you examine another true difference without changing the original plan. All treatment differences here are between-group differences.

The neuropathic pain trial compares fictional neravixa with duloxetine for painful diabetic peripheral neuropathy. Each patient contributes one four-week outcome: achieved pain relief or did not achieve pain relief. The pilot remains 7 of 10 versus 3 of 10; the calculation uses population assumptions of 60% versus 30%. Selecting a calculator or simulation preview opens the app within the chapter. Its main controls sit above the figure, and the result text updates with the calculation. A link underneath opens the app on its own page. Closing and reopening an embedded app preserves its inputs during that page visit.


The sidebar labels distinguish Core chapters from Extensions. Chapters 7 and 8 provide reading routes for selecting topics relevant to a study. The [simulation implementation](../book/simulation.html#simulation-reproducibility) is in Chapter 6, with links to runnable R code.

The [published-calculation review](../book/estimation-planning.html#estimation-report-error-activity) follows the population-mean explanation. It uses Li et al.’s mobile phone intervention study to examine whether a sample size formula addresses the research question. The [software review](../book/appendix.html#software-error-activity) uses fatigue scores. Apply the method to these new settings before revealing the explanations. Each chapter ends with a quiz. For more practice with new examples, choose eight questions or the full set in the [cumulative quiz](../book/exercises.html#cumulative-quiz). Fresh quiz attempts and retries shuffle questions and answer options. Reloading keeps the current attempt, and feedback letters match the order on screen.

## The four-activity core route

Use one report throughout the four activities. Start with the question and measurement rule, then add your calculation and recruitment target. When reviewing the report, use the [critical appraisal checklist](critical-appraisal.pdf) to check whether a reader could follow your decisions.

| Chapter | Core activity | Contribution to the continuing report |
|---|---|---|
| 1. Research question and power | [Simulating the neuropathic pain trial](../book/clinical-question.html#activity-pain_one_many) | Question, assumptions and interpretation of power |
| 2. Sample size, power and recruitment | [Calculate a sample size: neuropathic pain trial](../book/calculations.html#calculate-sample-size) | Inputs, procedure, software and analyzable counts |
| 2. Sample size, power and recruitment | [Adjust recruitment](../book/calculations.html#activity-recruitment) using one shared loss percentage | Recruitment per group and in total, with a short justification |
| 3. Evaluating and reporting a sample size calculation | [Review and complete a report](../book/reporting.html#check-reporting) | Find four errors, check your own report and try the [chapter quiz](../book/reporting.html#check-reporting-quiz) |

Your report develops through these four activities in the same [report workspace](../assumptions_report/). Choose *My own study* or an editable teaching example. In *Study settings*, indicate whether the sample can change and which results you have already seen. The report groups your answers into paragraphs. Open *Additional report prompts* for more detail.

For the observational cohort, compare the desired precision with the expected margin under *Assessment of available sample size*. To explore a minimum detectable difference, select that goal and enter the desired power under *Numerical targets*. Keep the assumptions fixed and compare the result with a meaningful difference. The [worked example](../book/study-designs.html#observational-planning) explains the role of adjustment. Numerical entries are optional. Review the notes and choose which calculation to include before downloading.

For a project using Extensions, *Study settings* includes design features that reveal relevant questions about clusters, repeated measurements, survival outcomes, margins, multiple claims, interim decisions or simulation. The calculation and software fields can record results from an external method. These answers appear in the sample size calculation report and are retained in saved work.

The neuropathic pain trial connects the core simulation, calculation, recruitment adjustment and annotated report. Optional examples apply the method to a different outcome; any report based on one of them should retain that example throughout.

## Reports and saved work

“Report” previews the current calculation and any answers you have entered. In the reasoning lab, it also identifies the selected example, feasibility and simulation assumptions. Expandable example answers update with the example and parameters; only your entered responses appear as answers in the report. Your writing is preserved when settings change and should be reviewed against the new results.

The apps remember edited inputs in the same browser. After reopening an app, “Help and saved inputs” offers “Restore previous inputs.” Simulations need to be run again with the restored settings. The report activity defaults to “My own study” with empty answers and the core two-group power settings. “Resume saved report” explicitly restores earlier work. Selecting the neuropathic pain trial fills in its answers, while selecting “My own study” clears the example and its calculation records. Quizzes restore their saved attempts automatically. A downloaded work file provides a backup or lets you continue on another computer.

The reasoning lab and single-percentage app omit saved simulation results from the report when their settings or example no longer match. A message explains which simulation needs rerunning. While the app remains open, its simulation panels and CSV downloads retain the original run and its recorded assumptions until another run replaces it. A downloaded file is a snapshot; after revising your plan, you should save a new report.

| File | What it contains | How you can use it |
|---|---|---|
| Report (PDF) | Current assumptions, calculated results, matching simulated results where available, and your written responses | The default download for reading, sharing, printing or submitting. The report form includes your entries and decisions still to complete. |
| Editable report (Word) | The same report in a .docx document | Open it in Word or another compatible editor to revise or combine with your assignment. Edits in Word remain in that document. |
| Saved work (JSON) | The example, settings and answers needed to resume in the reasoning lab, or entries from the report form | Open “Save work for later,” then use “Reopen saved work” in the same app. The lab clears previous simulations, which should be rerun. |
| Simulation data (CSV) | The saved study or repetitions and the assumptions used to generate them | Open the file in a spreadsheet or analysis program to inspect the saved run. |
| Reproducible script (R) | Code for the reasoning lab's current simulation settings | Run it from the downloaded source folder with its shared R functions; see [Source and reuse](../documentation/reuse-and-citation.md). |

“Save work for later” is separate from the report downloads. Its JSON file can remain unopened on your computer until you reopen it in the app. The report form also accepts its earlier saved HTML reports and JSON entries, and offers a plain-text report. For a class submission, your teacher can specify the report and supporting results needed.

## Prepare a sample size calculation report

[Open your plan](../assumptions_report/?stage=question) · [Matching explanation](../book/reporting.html#record-assumptions)

1. “My own study” is the default, with empty answers. “Suggested structure” gives a framework for your responses. Selecting the neuropathic pain trial fills in its answers, including the calculation and recruitment assumptions. These answers can be edited. Switching back to “My own study” starts an empty plan.
2. Chapters 1–2 explain the question and power, calculation, and recruitment. Chapter 3 brings together the reporting guidance, checklist and complete example. You can record decisions in the same activity throughout and review the complete report in Chapter 3.
3. In the core view, short explanations of the supplied assumptions are sufficient. The detailed view adds evidence appraisal, plausible ranges, sensitivity scenarios and feasibility details; the same report includes these additional answers.
4. In an app’s Report view, “Add this calculation to the report” opens a preview of the current inputs, result and method. You choose whether to attach it and whether to replace an earlier result of that type. The written answers remain in place, and the app checks for mismatches between attached calculations.
5. “Review before downloading” lists unresolved decisions and compares the analyzable requirement with the starting count in an attached recruitment calculation. Values written in free text still need your review. Optional simulations can be attached as explorations.
6. The sample size calculation report combines the research question, assumptions, evidence, calculation and recruitment justification. Its live preview and PDF and Word downloads use the same answers, with references at the end. “Save work for later” preserves entries and attached calculations for reopening. Review checks remain in the app.


The [annotated report in Chapter 3](../book/reporting.html#write-a-sample-size-justification) shows the completed two-proportion calculation. The neuropathic pain trial uses 5% expected missing primary outcomes: 56 analyzable patients and 59 recruits per group, or 118 recruits total. Selecting this example makes its prepared calculation and software record available under the software question. Attached calculator results retain their own inputs and runtime versions; example answers for calculation fields follow that selected result. Your written answers should be reviewed when the calculation changes.

<span id="chronic-pain-one-study-and-many-studies--core"></span>

## Simulating the neuropathic pain trial — core {#neuropathic-pain-one-study-and-many-studies--core}

[Open activity](../book/clinical-question.html#activity-pain_one_many) · [Matching explanation](../book/clinical-question.html#activity-1-one-study-then-many)

Purpose: see why sample estimates differ from population values, interpret the uncertainty in one trial, and relate repeated trials to power.

1. In Scenario 1, H₀ is true: both treatments provide 30% population relief. In Scenario 2, H₀ is not true: population relief is 30% with duloxetine and 60% with neravixa. The scenarios appear side by side, each starting with 20 patients per group and a 5% Type I error probability. *Settings* contains the population choice, side-by-side display option and sample-size input. Red stick figures represent the eligible population with neuropathic pain.
2. “Simulate one trial” follows patient outcomes through four steps: outcomes, estimated difference, estimates across trials, and the two-sided p value and test decision. Step 4 combines evidence in both directions into one p value. Values below the selected cutoff reject equal population relief percentages. Steps 2–3 retain the direction of the observed difference. After simulating several trials, open “Why are there gaps in the distribution of p values?” below Step 4 to see why some p values cannot occur.
3. The joined “Simulate [20] trials” control contains an editable number field. Selecting “Simulate” animates up to 20 trials. Larger selected counts appear immediately as distributions. Up to 40 patients per group appear as stick figures. Larger groups use red/green bars with exact outcome counts. The 100 tiles show decision percentages from all completed trials, rounded to whole percentages. For example, 250 errors among 5,000 trials produce five crosses. Correct decisions precede errors in both scenario grids, with exact counts above them. Each scenario has its own interpretation, with mean relief percentages and the mean estimated difference after a completed run. “Simulate 5000 trials” provides a quick view of repeated performance.
4. Red stick figures show patients without pain relief, and green figures with raised arms show patients who achieved relief. Each trial's estimate and p value come from those patient outcomes. Blue circles mark correct test decisions, and amber crosses mark errors. Counts and percentages summarize both decisions in each population scenario.
5. “Display and replay options” contains Pause, Replay, “Finish this batch,” animation speed and reduced motion. “Reset results” clears the simulations while keeping the input settings. Predict what will happen to the Type I error probability and power if you increase the sample from 20 to 50 patients per group. Simulate 5,000 trials at each sample size, then try 80 or another number. Compare false positives in Scenario 1 and true positives in Scenario 2.
6. “Interpret the figure” explains each scenario in its own column, including the observed percentages of correct decisions and errors. After changing the sample size and running another batch, this section also compares the two batches. The introductory simulation is explored in place without a report tab or downloads.

## Reviewing short examples

The tutorial includes selectable passages in these review activities: [discharge calculations](../book/exercises.html#discharge-error-activity), [recruitment planning](../book/study-designs.html#recruitment-error-activity), [a sample size calculation report](../book/reporting.html#report-error-activity), [a published sample size calculation](../book/estimation-planning.html#estimation-report-error-activity) and [software choices](../book/appendix.html#software-error-activity).

1. You can read the proposed statement and choose a passage that may need correction. Some passages are appropriate.
2. Clicking or tapping a passage opens an explanation and a link to the relevant teaching material. With a keyboard, Tab reaches each passage and Enter or Space opens its explanation; Escape closes it.
3. Passages already checked can be revisited by hovering or selecting them again. The count records problem areas found, and Reset activity starts again. Progress is stored in the current browser.
4. The explanations can support a corrected version in your own words. The PDF and the expandable answer key provide the same explanations for offline review.

For the published-calculation review, the four passages cover the numerical assumptions, the single-mean formula, the recruitment allowance and the final group sizes. “Show calculation” reveals the arithmetic for the response allowance. The final model answer brings the study question and planning method together. No corrected trial sample size is supplied because the necessary assumptions were not reported.

In Chapter 3, read the [neuropathic pain trial extract](../book/reporting.html#pain-publication) and select the statement in [your colleague’s interpretation](../book/reporting.html#colleague-review) that goes beyond the evidence. Does the interval exclude a benefit of 20 percentage points?

<details class="model-answer">
<summary>Model answer</summary>

No. The interval ranges from −8 to 32 percentage points and includes 20. The results remain compatible with a benefit patients consider worthwhile.
</details>

The [Son et al. (2024) review](../book/curves.html#son-power-review) in Chapter 5 examines observed power. In Chapter 8, the [Fujimoto et al. (2024) review](../book/appendix.html#published-report-review) asks which inputs are needed to reproduce a calculation.

<span id="type-i-and-type-ii-error-probabilities-and-power--advanced"></span>

## Type I and Type II error probabilities and power — Extensions

[Open activity](../book/curves.html#activity-alpha_beta) · [Matching explanation](../book/curves.html#alpha-beta)

Purpose: connect false positives, false negatives and power with the distributions that underlie repeated-study behavior. The app calculates the shaded areas from the normal distribution.

1. The example compares a null mean of 120 with an alternative mean of 125 mmHg, known population SD 15 and 25 independent observations.
2. You can drag a dotted rejection boundary in either graph and watch the shaded areas and probabilities update together. For a two-sided test, both boundaries move symmetrically. The handles support Left/Right arrow keys, and the Type I error probability slider provides the same control.
3. Under the alternative distribution, the non-rejection area represents false negatives and the rejection area represents power.
4. Increasing the sample size while keeping the means and SD fixed narrows both distributions of the sample mean. You can explain the resulting change in power without claiming that patients have become less variable.
5. Comparing one-sided and two-sided rules illustrates their consequences; the scientific question should determine the rule before data collection. This one-sample known-SD model differs from the two-arm trials elsewhere.
6. In “Report,” you can explain how sample size affects power at the current settings and save the calculation with your answer. If the specified population mean equals the null mean, rejections are false positives; the report labels the complementary probability as non-rejection under the null.

## Two-proportion calculator — reference

[Open calculator](../two_proportions/) · [Matching explanation](../book/calculations.html#two-proportions)

Purpose: reproduce the binary-outcome sample size calculation. The calculator uses a normal approximation.

1. For the neuropathic pain trial, you can enter 60% and 30%, Type I error probability 5%, target power 90% and initially no losses.
2. The result is 56 analyzable patients per group. The total and any recruitment adjustment have different denominators and should be recorded separately.
3. Changing one input at a time shows how the required sample responds. The opening curve marks your current target difference and analyzable count per group. Adding expected losses changes the main result to recruitment per group, with the analyzable requirement retained below it.
4. The link to the lab transfers this calculated count as a fixed sample. “Repeated trials” then lets you estimate the performance of the planned test through simulation and compare the estimated power with the planning target.
5. “Explore assumptions” lets you compare a revised event percentage. “Report” includes both scenarios when they differ, together with their analyzable and recruitment counts and calculation method.

<span id="calculate-a-sample-size-chronic-pain"></span>

<span id="calculate-a-sample-size-neuropathic-pain"></span>

## Calculate a sample size: neuropathic pain trial

[Open activity](../book/calculations.html#activity-pain_calculation) · [Matching explanation](../book/calculations.html#calculate-sample-size)

1. The starting probabilities are 60% relief with neravixa and 30% with duloxetine, with 90% power, a two-sided Type I error probability of 5%, and no loss allowance.
2. The result is 56 analyzable patients per group, or 112 total. The report records the inputs, normal planning approximation, software and counts.
3. In the recruitment activity, 5% unavailable outcomes gives 59 recruits per group, or 118 total. The annotated report in Chapter 3 brings these decisions together.
4. “Compare two scenarios” retains the original 60% versus 30% plan while a revised 50% versus 30% scenario shows the requirement for a 20-point difference. In “Report,” the selected scenario and your written reason form the record. The evidence behind the chosen event percentages belongs in that reason.

## Neuropathic pain trial with mean improvement as the outcome

[Open activity](../book/calculations.html#activity-pain_means_calculation) · [Matching explanation](../book/calculations.html#two-means)

1. Use a target difference of three points, 90% power and a two-sided significance level of 5%. A common SD of five points gives 60 analyzable patients per group.
2. Keep the target difference fixed and increase the SD to seven points. The requirement rises to 116 per group.
3. In the report application, select the neuropathic pain trial. Under Study settings, choose Continuous outcome. Compare the power for mean differences of two, three and four points.

## Additional practice: probiotics

[Open activity](../book/study-designs.html#activity-probiotics_calculation) · [Matching explanation](../book/study-designs.html#adherence)

Purpose: calculate a sample size for a binary outcome and examine its sensitivity to the target difference.

1. The favorable event is remaining free of gestational diabetes: 80% without probiotics and 90% with probiotics. These percentages correspond to 20% and 10% developing gestational diabetes. The calculation should give the same requirement with either event definition.
2. The calculator uses 90% power and a 5% Type I error probability. Expected loss starts at zero so this step gives the analyzable requirement. The following recruitment activity applies the chosen loss allowance.
3. Your record should identify both event percentages, the 10-point target difference, error probability, power, method, software and analyzable count per group and in total. The optional comparison with 85% illustrates a smaller target difference.
4. “Add this calculation to the report” attaches the selected result after your review. Its analyzable count is the starting point for the recruitment activity. Comparing several scenarios is an extension.
5. The optional [simulation](../power_explorer/?activity=adherence) keeps the original sample fixed while changing the probabilities that generate outcomes. This asks how the original design would perform if the true difference were smaller.


## Two-mean calculator — reference

[Open calculator](../two_means/) · [Matching explanation](../book/calculations.html#two-means)

Purpose: see how a target difference and between-patient variability determine an approximate sample size.

1. You can enter target difference 3 units, common SD 5, Type I error probability 5% and target power 90%.
2. With no losses, the pooled two-sample t-test calculation gives 60 analyzable patients per group (120 total).
3. Halving the target difference or doubling the SD approximately quadruples the required count, before rounding.
4. The lab link carries the count across as a fixed sample for simulation. It uses the same pooled t-test planning method. Rounding upward gives power slightly above the target.
5. A revised target difference can be compared in “Explore assumptions.” “Report” records the main and revised scenarios, their counts and the calculation method.

## Additional practice: rehabilitation

[Open activity](../book/study-designs.html#activity-rehabilitation_calculation) · [Matching explanation](../book/study-designs.html#rehabilitation)

1. The target mean difference is 3 units and the common SD is 5. The two-sided Type I error probability is 5% and target power is 90%.
2. With expected loss left at zero, the pooled two-sample t-test calculation gives 60 analyzable participants per group, or 120 total.
3. In “Compare two scenarios,” the revised SD starts at 7 while the target difference stays at 3. The original SD 5 curve stays visible. The revised requirement is 116 per group, or 232 total, showing how greater variability increases the sample needed.
4. In “Report,” you can select the scenario to use and explain the evidence supporting its assumptions. “Add this calculation to the report” attaches that selected result and explanation after review. The recruitment activity starts with the selected analyzable requirement.

The [rehabilitation simulation](../power_explorer/?activity=rehabilitation) uses a t-test method and generated outcomes. It can examine confidence intervals and repeated-study performance after the core calculation.

<span id="chronic-pain-power-and-recruitment--advanced"></span>

<span id="chronic-pain-power-and-recruitment--extensions"></span>

<span id="neuropathic-pain-power-and-recruitment--extensions"></span>

## Neuropathic pain trial: power and recruitment — Extensions

[Open activity](../book/curves.html#activity-pain_curves) · [Power curves](../book/curves.html#activity-2-can-the-feasible-study-answer-the-question) · [Available sample and feasibility](../book/curves.html#available-sample)

Purpose: assess whether the feasible study can answer the intended question under less favorable assumptions.

1. The activity starts with 100 analyzable patients per group. The available count is shown directly; recruitment after expected losses is calculated separately.
2. “Explore assumptions” shows calculated curves for 15-, 20- and 30-point differences. The vertical line marks 100 per group and the horizontal line marks 90% power. The table gives approximately 59%, 83% and 99% power, and required counts of 217, 124 and 56 per group.
3. With “Available sample size” selected, clicking the graph changes the count and vertical reference line. With “Target power” selected, clicking changes the horizontal line and required counts. The sample-size field and target-power slider support the same choices by keyboard. The axes stay fixed until “Fit axis to results” is selected. A notice identifies any required counts outside the current range.
4. “Repeated trials” estimates power from generated patient data for the selected scenario.
5. The chapter question asks which of the three differences reaches 90% power at the available count. The sample size calculation report can record the evidence and uncertainty behind a recruitment or design decision.

<span id="repeated-chronic-pain-trials--advanced"></span>

<span id="repeated-chronic-pain-trials--extensions"></span>

## Repeated neuropathic pain trials — Extensions

[Open activity](../book/simulation.html#activity-pain_simulation) · [Matching explanation](../book/simulation.html#activity-3-generate-analyze-repeat-summarize)

Compare the chance of detecting a difference with the chance of establishing a worthwhile benefit.

1. In *Repeated trials*, simulate 5,000 trials with 56 patients per group and relief probabilities of 60% and 30%. Compare the percentage of significant results with the percentage of intervals entirely above 20 percentage points.
2. Increase the sample size to 100 per group and repeat. Use *One trial* to inspect an individual result.
3. For the optional precision exercise, use 74 per group. How often is the full interval width at most 30 percentage points?
4. A custom treatment probability of 45%, with control still 30%, tests the plan under a 15-point true difference. A no-effect scenario estimates the false-positive probability.
5. You can vary the repetition count while leaving patients per group fixed. More repetitions reduce Monte Carlo uncertainty while each trial's design stays fixed. A report should retain the generating assumptions, analysis and repetition count.

<details class="model-answer">
<summary>Model answer</summary>

With 74 patients per group and relief of 60% versus 30%, about 61% of intervals are no wider than 30 percentage points. The exact percentage varies between runs.
</details>

Within the same activity, *Settings* → *Additional settings* reveals *Explore missing outcomes*:

1. You can select *Complete outcomes* and keep recruitment at 100 per group as a reference.
2. *Equal losses* removes outcomes independently of relief with 10% probability in each group. One trial shows recruited and retained counts and the records excluded from analysis.
3. *Unequal losses* uses 10% expected loss in the standard group and 20% in the novel group. Recruitment and population probabilities stay fixed.
4. *Outcome-related losses* keeps those expected percentages but makes missingness three times as likely without relief in the novel group. The standard group retains outcome-independent loss.
5. Across the four scenarios, Repeated trials compares the mean estimate, bias, coverage, interval width, retained counts, and significance percentage. A high significance percentage can coexist with bias and poor coverage. The model answer is in the [missing-outcome explanation](../book/simulation.html#explore-missing-outcomes).
6. The report identifies recruited versus analyzable counts and, for matching simulations, retained counts, bias and coverage. Saved simulation CSV files retain the settings used when they were generated; the R script reproduces the current scenario. *Usual simulation* restores the original analysis with fixed analyzable counts.

The simulation above uses one final analysis. For a design with interim stopping or sample-size adaptation, the [simulation discussion](../book/simulation.html#simulating-decision-rules) explains the additional decisions that a design-specific simulation must reproduce.

## Recruitment adjustment — core

[Open activity](../book/calculations.html#activity-recruitment) · [Matching explanation](../book/calculations.html#account-for-expected-losses)

1. The starting count should be the analyzable requirement per group from your chosen calculation. The app opens with the neuropathic pain trial of 56 per group; you can replace that count with your selected result.
2. One expected loss percentage applies to both groups. For the neuropathic pain trial, 5% expected loss gives 56 / 0.95, rounded upward to 59 recruits per group and 118 total.
3. Your explanation should identify the starting count, expected retained percentage, recruitment count and basis for the loss assumption. Actual retention can vary, and missing outcomes also need prevention and an appropriate analysis.
4. In “Report,” the calculation and your explanation can be added to the continuing sample size calculation report. Its review checks compare the starting count with the attached sample size calculation.

## Review and complete a report — core

[Open activity](../book/reporting.html#check-reporting) · [Your continuing report](../assumptions_report/?stage=review)

1. The draft follows the same four report headings as Example 3.1. Its four problem areas concern calculation inputs, the method and software record, per-group versus total counts, and the loss adjustment. A proposed correction can be considered before selecting a passage. Appropriate passages include the clinical justification and interpretation of power. The final prompt asks what information should still be obtained. The PDF includes the same answer key.
2. After correcting these problems, you can check the corresponding entries in your own report against its attached calculations and the annotated example.
3. The sample size calculation report combines the research question, assumptions, evidence, calculation and recruitment justification. Its live preview and PDF and Word downloads use the same answers, with references at the end. “Save work for later” preserves entries and attached calculations for reopening. Review checks remain in the app.

<span id="unequal-losses-and-treatment-switching--advanced"></span>

## Unequal losses and treatment switching — Extensions

[Open extension](../book/study-designs.html#activity-recruitment_advanced) · [Matching explanation and review](../book/study-designs.html#recruitment-extensions)

1. With 56 analyzable patients per group and expected losses of 20% with novel treatment and 10% with standard treatment, equal recruitment uses the larger requirement: 70 per group, or 140 total. Expected retained counts are 56 and 63.
2. The switching approximation starts with a requirement assuming full adherence. Starting with 100 per group, switching of 10% from novel to standard and 5% in the other direction, followed by 5% missing outcomes, gives approximately 146 recruits per group. Intermediate values remain unrounded.
3. “Expected switching is already included” prevents applying that allowance twice. For binary outcomes, the [two-proportion app](../two_proportions/) can recalculate using the revised event percentages in the [worked example](../book/study-designs.html#treatment-switching).
4. The report records the applied adjustments and your explanation. The [recruitment review](../book/study-designs.html#recruitment-error-activity) checks their interpretation; the [missing-outcome simulation](../book/simulation.html#explore-missing-outcomes) examines information loss and bias.

<span id="estimate-a-population-mean-with-a-precision-target--advanced"></span>

## Estimate a population mean with a precision target — Extensions

[Open activity](../book/estimation-planning.html#activity-mean_precision) · [Matching explanation](../book/estimation-planning.html#plan-for-precision)

Purpose: plan a useful confidence-interval width for one population mean and examine its performance across repeated samples.

1. The estimation activity uses SD 5, 95% confidence and a target full interval width of 4 units. A population mean of 3 units supplies a known value for evaluating the simulations.
2. “Overview” shows the total sample for the interval-width goal. A narrower target or larger SD increases the required count.
3. In “Simulations,” a single study produces an estimate and confidence interval.
4. Repeated studies show the percentage of intervals containing the population mean and meeting the width target. A full width of 4 corresponds to a margin of about 2 for a symmetric interval.
5. “Report” records the current assumptions, total sample size, simulations, and methods. PDF and editable Word downloads are available; “Save work for later” preserves the inputs for reopening.

<span id="estimate-a-population-percentage--advanced"></span>

## Estimate a population percentage — Extensions

[Open activity](../book/estimation-planning.html#activity-prevalence) · [Matching explanation](../book/estimation-planning.html#prevalence)

Purpose: connect the precision needed for a descriptive decision with survey size and a possible realized estimate.

1. The example anticipates 20% prevalence and a 95% interval with full width 10 percentage points, equivalent to a margin of 5 points.
2. The formula gives 246 completed neuropathy assessments. Allowing for 5% nonresponse gives 259 patients to approach. Reducing full width to 5 points, a margin of 2.5, requires about four times as many completed assessments.
3. The 50% conservative-planning option changes the probability used for sample size planning. The anticipated percentage remains the generating probability for the illustrative simulation.
4. In “Explore assumptions,” “Draw one illustrative sample” generates a binomial count and a Wilson interval. The realized interval width varies with the observed count.
5. Your explanation should distinguish interval precision from representativeness. Here, n is the total number of participants in the sample.
6. In “Report,” your explanation accompanies the confidence level, planning percentage, width target, sample size and recruitment allowance. The simulated interval is included when it matches the current example and settings; otherwise, you should draw another sample.

<span id="pilot-study-retention--advanced"></span>

## Pilot study: retention — Extensions

[Open activity](../book/study-designs.html#activity-pilot_feasibility) · [Matching explanation](../book/study-designs.html#pilot-feasibility)

Purpose: assess whether a limited pilot provides useful information for a feasibility decision.

1. The starting goal is to assess a fixed sample of 40 participants with anticipated retention of 80%.
2. In “Explore assumptions,” “Draw one illustrative sample” generates a possible retained count and its Wilson interval. The simulated retention count varies around its expected value of 32.
3. Comparing 40 with 100 participants connects the app to the chapter's progression-rule example. At 80% observed retention, the lower 95% Wilson limit is about 65% with 40 participants and 71% with 100; only the larger sample meets the example's requirement for a lower limit above 70%.
4. Retained and non-retained participants both belong in the denominator when their status is known. Loss adjustment is appropriate only for participants whose outcome status itself cannot be established.
5. In “Report,” your explanation should relate the interval and its uncertainty to the prespecified feasibility decision. After changing the sample size or confidence level, a new illustrative sample is needed before the report can include its interval.

## Discharge percentages — additional basic practice

[Open activity](../power_explorer/?activity=discharge) · [Matching explanation](../book/exercises.html#discharge)

Purpose: compare three sample size plans for a hypothetical trial of discharge within seven days, distinguishing relative changes from percentage-point differences.

1. The standard-care percentage stays at 80%. The difference observed in previous data stays at 18 percentage points and the clinical threshold at 8. All three plans use a two-sided test, a 5% Type I error probability and no loss allowance.
2. For Plan A, the 20% relative increase gives 96% discharge with the new program (80% × 1.20), a 16-point target difference. In “Settings,” the two planning percentages should be 80% and 96%, with target power 80%. “Overview” shows the analyzable counts per group and in total.
3. For Plan B, the novel-treatment percentage becomes 90%, giving a 10-point target difference; power stays at 80%. How does the required sample compare with Plan A?
4. For Plan C, the novel-treatment percentage returns to 96%, and power increases to 90%. How does the required sample compare with Plan A?
5. Compare A with B to discuss the target difference, and A with C to discuss power.

<details class="model-answer">
<summary>Model answer</summary>

Plan A requires 64 patients per group. Plan B requires 199 because the benefit is smaller. Plan C requires 85 because it raises power to 90% for the original benefit.
</details>

For optional simulation exploration, “One trial” shows possible discharge counts and “Repeated trials” estimates the test's power under the selected assumptions. A no-effect scenario examines false positives. The [discharge simulation app](../power_explorer/?activity=discharge) allows this comparison near 100%, with an explanation in [Evaluating the discharge calculation](../book/simulation.html#discharge-simulation).

<span id="build-your-own-study-calculation--advanced-application"></span>

## Build your own study calculation — Extensions

[Open activity](../power_explorer/?activity=own_study) · [Matching explanation](../book/appendix.html#own-study)

Purpose: bring together the clinical question, numerical requirements and practical constraints.

1. In “My study,” you can describe the question, design, evidence, participant burden and resources. The numerical model supports two independent, equally sized groups. Other designs require calculations matched to their structure and analysis.
2. For a supported design, you can select testing, interval-width planning or a fixed available sample and enter justified assumptions in “Settings.” Other designs require an appropriate external calculation.
3. The eligible-participant, consent and recruitment-period inputs help assess recruitment feasibility. Actual recruitment and retention can vary from these expectations.
4. For a supported design, “One trial” and “Repeated trials” can examine possible results and performance. Sensitivity scenarios should change the assumed population while retaining the original plan when that is the question.
5. “Report” combines your study responses and recommendation with the current calculations, feasibility and matching simulations. Your written answers should reflect the selected example and settings. Unsupported designs receive a note about the need for a design-specific method.
6. “Download report (PDF)” saves the summary; “Download editable report (Word)” provides an editable copy. The separate “Save work for later” controls save and reopen your settings and answers. The [file guide above](#reports-and-saved-work) explains backups, simulation data and the optional R script. Findings and their justification can be entered in the separate report activity.

<span id="choosing-a-study-design--advanced"></span>

## Choosing a study design and analysis — Extensions

[Open questionnaire](../book/study-designs.html#activity-design_questionnaire) · [Matching explanation](../book/study-designs.html#design-analysis)

1. State the question and indicate whether you can collect more observations or have already seen the results.
2. Describe the outcome, assessment time, unit, comparisons and any adjustment. Skip anything undecided. The browser keeps partial answers.
3. Select “Show design suggestions” at any point. Compare the candidate methods and check which calculation, if any, fits your intended analysis.
4. Type your proposed analysis and reasoning. Open My study in the report to review the saved answers before copying them into blank fields.
5. The resource links provide a relevant activity or specialist guidance. Changing an answer clears the previous suggestion until you request an update. “Start again” clears the form.

After identifying a design family, a plan with several outcomes or comparisons should also specify its [testing strategy](../book/study-designs.html#multiple-outcomes-comparisons). Planned [interim analyses](../book/study-designs.html#interim-analyses-stopping) or [sample-size re-estimation](../book/study-designs.html#sample-size-re-estimation) need specialist planning and the [additional reporting record](../book/appendix.html#complex-design-record).

Teaching text: [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). Original software code: [MIT](https://opensource.org/license/mit). Third-party attributions and exceptions remain applicable.


### Reviewing report passages

In the Chapter 3 and Chapter 4 report reviews, each passage has two judgment choices: appropriate as written or needs revision. A learner can enter a proposed correction or reason before checking the passage. Feedback explains the judgment and provides a model revision where relevant. Written responses remain available for comparison and are not automatically graded. The printable edition supplies response space and an answer key.

The continuing report uses four sections: question and design, assumptions and evidence, calculation, and recruitment and conclusion. Opening or closing a section preserves answers. Changing the starting point asks whether to keep the current report or start a new one. Chapter links continue to open the relevant section.
