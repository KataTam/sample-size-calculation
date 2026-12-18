/* A written justification activity; numerical results come from the calculators. */
(() => {
  'use strict';
  if (new URL(location.href).searchParams.get('guided') === '1') document.body.classList.add('guided');
  const app = 'assumptions_report', storageKey = 'sample-size-assumptions-report-v1';
  const form = document.getElementById('plan-form');
  const status = document.getElementById('status');
  const study = window.ReportStudy;
  study.init(form);
  const groups = [
    ['Question and design', [
      ['question', 'Research question', 'Your question should identify the Population, Intervention, Comparator and Outcome (PICO), or the Exposure for an observational question (PECO). The detailed prompts provide space for further detail.', 'The research question is'],
      ['population', 'Population', 'Your description should specify the setting and key eligibility criteria, including exclusions that limit who the findings apply to.', 'The population is'],
      ['intervention', 'Intervention or exposure', 'For treatment, relevant details include dose or intensity, schedule, duration, and provider. For an exposure, you should specify how it is measured and classified.', 'The intervention or exposure is', 'comparison'],
      ['comparator', 'Comparator', 'Your description should specify what usual care, placebo, or the comparison group involves, including permitted additional treatments and why this comparison is appropriate.', 'The comparator is', 'comparison'],
      ['outcome_detail', 'Primary outcome and time point', 'Your answer should give the measurement or event definition, how it will be summarized, and the assessment time. Comparisons should use the same definition in both groups.', 'The primary outcome and time point are'],
      ['design', 'Design, sampling and allocation', 'Your answer should describe how eligible participants enter the study, who or what is assigned to treatment, and whether measurements are repeated within participants or grouped within sites. These details determine the appropriate analysis.', 'The design, sampling and allocation are']
    ]],
    ['Assumptions and evidence', [
      ['scale', 'Effect scale and direction of benefit', 'An event-percentage difference is measured in percentage points; a mean difference uses the outcome units. Your answer should define treatment minus control and which sign favors treatment.', 'The effect scale and direction of benefit are'],
      ['expected', 'Difference observed in previous data', 'Your answer should identify the observed difference, its source and uncertainty. If relevant earlier data are unavailable, you can describe that gap and the evidence needed.', 'The difference observed in previous data and supporting evidence are'],
      ['clinical', 'Clinically important difference (clinical threshold)', 'Which additional visits, adverse effects or other burdens must the benefit justify? Patient and clinical input should support the threshold, in the same units as the outcome.', 'The clinical threshold and its justification are', 'comparison'],
      ['planning', 'Target difference: used in the calculation', 'Power is evaluated at this plausible, clinically worthwhile between-group difference. It can equal the difference observed in previous data or clinical threshold; the three roles have no fixed order and each needs justification.', 'The target difference and its justification are', 'power'],
      ['variation', 'Variation or event probabilities', 'A continuous outcome needs an SD in its units; a binary outcome needs each group\'s event percentage. The source should match your population, outcome definition, assessment time and background care.', 'The variation or event probabilities used for planning are'],
      ['evidence_review', 'Evidence relevance and uncertainty', 'Could differences in patients, diagnosis or background care explain the apparent benefit? Your answer should identify the least certain input and what further evidence or independent review would help.', 'The relevance and uncertainty of the evidence are'],
      ['sensitivity', 'Sensitivity analysis: alternative assumptions', 'Alternatives should follow from the evidence review, including less favorable plausible values. Your answer should state whether sample size stays fixed or is recalculated, and explain any change in your recommendation.', 'The sensitivity scenarios and their evidence are'],
      ['progression', 'Feasibility objectives and progression criteria', 'For each feasibility outcome, you should specify a denominator, acceptable and unacceptable levels, and the action associated with each result.', 'The feasibility objectives and progression criteria are', 'feasibility']
    ]],
    ['Calculation', [
      ['analysis', 'Planned analysis', 'Your record should name the planned test for a testing goal, or the interval method and confidence level for an estimation goal. It should explain any pairing or clustering.', 'The planned analysis is'],
      ['software', 'Calculation procedure and software', 'Record the method, software and code versions, saved inputs, and an independent calculation or benchmark used to check the result. Simulations also need generating assumptions, repetitions and random-number settings.', 'The calculation procedure, software and reproducibility record are'],
      ['power', 'Type I error probability and target power', 'Both values should be percentages, with the difference used to evaluate power. A fixed sample requires reporting attainable power at specified true differences.', 'The Type I error probability and power specification is', 'power'],
      ['precision', 'Precision: desired confidence interval width', 'Your answer should give the full width, units, and confidence level. A fixed sample requires assessing the anticipated width under the stated assumptions.', 'The precision specification is', 'precision']
    ]],
    ['Recruitment and conclusion', [
      ['counts', 'Sample size needed or available for analysis', 'Your record should give the method, result, upward rounding, and per-group and total counts where applicable. Existing-data projects should explain eligibility, exclusions, and the available count.', 'The analyzable sample size and calculation are'],
      ['recruitment', 'Losses, missing data and recruitment', 'Your answer should justify loss assumptions and recruitment counts, assess possible missing-data bias, and document treatment changes already allowed for. Existing-data projects should describe completeness; uncertain assumptions need plausible alternatives.', 'The loss allowance, missing data and recruitment are'],
      ['resources', 'Feasibility and resources', 'Screening and enrollment records should support your eligible numbers and consent estimate. Your answer should allow for time, slower recruitment and site-opening delays. For unknown values, describe the evidence needed and who could provide it.', 'The recruitment feasibility and resources are'],
      ['conclusion', 'Intended conclusion and limitations', 'Your conclusion should reflect the design, attainable power or precision, and sensitivity results. Unresolved assumptions and limits on interpretation should be explicit. Which assumption in your sample size calculation would you question most critically if you encountered it in a published article? Explain why and describe how you would investigate its consequences.', 'The intended conclusion and limitations are']
    ]]
  ];
  groups[2][1].push(groups[3][1].shift());
  groups[2][1].push(['references', 'Study references', 'Full references for sources cited in the answers should include authors, year, title and DOI or URL. References for this report app and its reporting guidance are included automatically.', 'The study references are']);
  groups[1][1].push(...AdvancedPlan.fields);
  study.extend(groups);
  const fields = groups.flatMap(group => group[1]);
  let reportLines = [];
  let currentBasis = 'own';
  let pendingSaved = null, planActive = false;
  function resumePrompt(saved) {
    pendingSaved = saved;
    document.getElementById('resume-plan').hidden = !saved;
    document.getElementById('answer-fields').disabled = false;
    document.getElementById('example').disabled = !!saved;
    // A previous plan is restored only through the explicit resume action.
    document.getElementById('accept-transfer').disabled = !!saved;
    document.querySelectorAll('#save,#save-word,#download,#download-word,#download-text,#save-work').forEach(el => el.disabled = !!saved);
  }
  const questions = {
    ...AdvancedPlan.questions, ...study.questions,
    references: 'Which sources support the study assumptions and method?',
    question: 'What question should your study answer?',
    population: 'Who is the study about? (Population)',
    intervention: 'What intervention or exposure will you study? (Intervention)',
    comparator: 'What will you compare it with? (Comparator)',
    outcome_detail: 'What outcome will you measure, and when? (Outcome)',
    design: 'How will participants be selected and assigned, and how are their observations related?',
    scale: 'How will you express the difference between groups?',
    expected: 'What difference was observed in previous data, and how relevant is it?',
    clinical: 'What between-group difference would matter clinically?',
    planning: 'What target difference will you use for the power calculation?',
    variation: 'What event percentages or standard deviation will you assume?',
    evidence_review: 'How relevant and reliable is the supporting evidence?',
    sensitivity: 'Which alternative assumptions could change your recommendation?',
    progression: 'Which results would support proceeding, amending or stopping?',
    analysis: 'How will you analyze the primary outcome?',
    software: 'How could someone reproduce your calculation?',
    power: 'What Type I error probability and power will you use?',
    precision: 'What confidence interval width would be useful?',
    counts: 'How many participants are needed or available for analysis?',
    recruitment: 'How will losses or treatment changes affect your plan?',
    resources: 'Can you recruit enough participants with the available resources?',
    conclusion: 'What could the study establish? Which assumption would you question as a reader, and how would you check it?'
  };
  const modelAnswers = window.PainReportExample.answers;
  function answerFormats(value) {
    const single = value.study_type === 'single', binary = value.outcome === 'binary', pilot = value.goal === 'feasibility';
    const units = binary ? 'percentage points' : '[outcome units]';
    const result = {
      references: '[Author(s)]. ([Year]). [Title]. [Journal or publisher]. [DOI or URL].',
      ...AdvancedPlan.formats,
      question: pilot ? 'Can [study procedures] meet [feasibility criteria] within [time and resources]?'
        : value.study_type === 'other' ? '[Research question] about [primary outcome] in [population] at [assessment time].'
        : single ? 'What is the ' + (binary ? 'percentage with [condition]' : 'mean [outcome]') + ' in [population] at [time]?'
        : 'In [population], how does [outcome] at [time] compare between [intervention or exposure] and [comparator]?',
      population: '[Population] in [setting], eligible under [inclusion and exclusion criteria].',
      intervention: '[Intervention or exposure], defined by [dose, schedule, duration, or measurement method].',
      comparator: '[Comparison condition], including [usual care or permitted additional treatment].',
      outcome_detail: '[Primary measurement or event definition], assessed at [time] and summarized as [measure].',
      design: 'Eligible [participants] will be selected from [setting] using [sampling method]. [Participants or groups] will be assigned using [allocation method, if applicable]. Each participant contributes [one outcome or repeated measurements], with [any pairing or clustering] accounted for in the analysis.',
      scale: pilot ? (binary ? 'The percentage with [feasibility outcome] among [denominator] at [time].' : 'Mean [feasibility outcome], measured in [units] per [participant or procedure].')
        : single ? (binary ? 'The population percentage with [condition], using [denominator and time point].' : 'The population mean [outcome], measured in [units].')
        : 'Treatment minus control in ' + units + '; [positive or negative] values favor treatment.',
      expected: (pilot ? (binary ? '[Expected feasibility percentage]' : '[Expected mean feasibility outcome]')
        : single ? (binary ? '[Anticipated population percentage]' : '[Anticipated population mean]')
        : '[Difference observed in previous data] ' + units) + ' from [source], with uncertainty of [range or interval].',
      clinical: '[Minimum worthwhile between-group benefit] ' + units + ', justified by [patient and clinical input about treatment harms, burden and alternatives].',
      planning: '[Target difference] ' + units + ', supported as worthwhile and plausible by [evidence].',
      variation: binary ? '[Event percentage(s)] for [population and assessment time], supported by [source].' : 'SD [value] ' + units + ' from [comparable population and measurement method].',
      evidence_review: '[Source] is relevant because [patients, background care, outcome and follow-up are comparable]. [Design limitation or conflicting finding] makes [input] uncertain; [further evidence or independent review] would help.',
      sensitivity: 'Based on [evidence], sensitivity analysis will examine [plausible range, including less favorable values], holding [quantities] fixed. [Result] would support [decision].',
      progression: 'Proceed at [acceptable result], amend at [intermediate result], and stop at [unacceptable result], using [outcome and denominator].',
      analysis: value.goal === 'testing' ? '[Test and sidedness], accounting for [design and dependence between observations].' : '[Confidence interval method and level], accounting for [design and dependence between observations].',
      software: '[Method] in [software and version], with [code version, inputs, and rounding]. Checked against [independent calculation or benchmark] with result [count and explanation of any discrepancy]. For simulation: [generating assumptions, repetitions, and random-number settings].',
      power: value.goal === 'fixed' ? 'At [available sample size] and [specified true difference], attainable power is [value]%, using [Type I error probability]% and [test sidedness].'
        : '[Type I error probability]% and [target power]% at [target difference], using [test sidedness].',
      precision: '[Confidence level]% confidence and full width [value] ' + units + '. The anticipated width at the selected sample size is [value].',
      counts: value.goal === 'fixed' ? '[Available analyzable count], after [eligibility checks and exclusions]; ' + (single ? 'one population total.' : value.study_type === 'other' ? '[independent units] and [observations within units].' : '[count] per group and [total] overall.')
        : pilot ? '[Analyzable count], justified by [feasibility objective, precision, and progression criteria].'
        : value.goal === 'both' ? '[Final analyzable count], the larger of [power-based count] and [precision-based count], rounded upward.'
        : '[Analyzable count] from [method and assumptions], rounded upward; ' + (single ? 'one population total.' : value.study_type === 'other' ? '[independent units] and [observations within units].' : '[count] per group and [total] overall.'),
      recruitment: value.goal === 'fixed' && single ? '[Usable records] after [eligibility and missing-data checks], with [reasons for exclusions].'
        : pilot && binary ? '[Denominator] includes everyone eligible for the feasibility outcome. For retention, known departures count as outcomes; unknown retention status needs an allowance.'
        : single ? '[Recruitment count] allows for [nonresponse and missing measurements], supported by [evidence].'
        : '[Recruitment count] after allowing for [expected loss]%. [Treatment changes] are [already included or handled separately]; [analysis plan] addresses missing outcomes.',
      resources: '[Potentially relevant people per month] are reduced to [eligible], then [available after competing studies and barriers]; [consent fraction] of those available gives [recruits per month]. Over [months], this gives [expected recruitment], compared with [required count]. Unknown [input] needs evidence from [source or person]; [possible delays] need an allowance.',
      conclusion: pilot ? '[Feasibility results] would support [proceed, amend, or stop] under [agreed criteria].'
        : 'The study could establish [finding] with [power or precision]. [Assumption] is uncertain because [reason]. Examining [alternative or evidence] would clarify [consequence].'
    };
    if (AdvancedPlan.complex(value)) Object.assign(result, {
      question: '[Research question] about [population and outcome] at [time].',
      scale: '[Outcome or effect measure], in [units], with [direction of interpretation].',
      expected: '[Prior estimates] from [sources], with [uncertainty and relevance].',
      clinical: '[Clinically important result], justified by [clinical or patient evidence].',
      planning: '[Effect assumed for power] on [scale], supported by [evidence].',
      variation: '[Distribution, variability or event assumptions] from [sources].',
      power: '[Type I error probability and sidedness]; [power criterion] at [stated effect or scenario].',
      counts: '[Independent units, participants or events required] from [method and inputs], rounded as [rule].',
      analysis: '[Analysis and decision rule], accounting for [design features].',
      software: '[Software and version], [procedure or code version], [saved inputs and output], calculated on [date].',
      precision: '[Interval measure, units and confidence level], with [desired precision].',
      recruitment: '[Recruitment count and schedule], allowing for [missing outcomes, censoring or other relevant losses].'
    });
    return result;
  }
  function examples(value) {
    if (value.plan_basis !== 'pain' || AdvancedPlan.complex(value)) return answerFormats(value);
    const result = {...modelAnswers};
    if (value.outcome === 'continuous') Object.assign(result, {
      question: 'Does neravixa produce greater mean improvement in pain scores at four weeks than duloxetine in adults with painful diabetic peripheral neuropathy?',
      outcome_detail: 'Improvement is the baseline pain score minus the score at four weeks, both measured on a scale from 0 to 10.',
      scale: 'The treatment effect is mean improvement with neravixa minus mean improvement with duloxetine, in pain score points.',
      expected: 'An earlier study in this teaching example observed a mean difference of four points. Check whether the patients, pain scale and follow-up period were comparable and how precise the estimate was.',
      clinical: 'A difference of 2 points between groups is an illustrative threshold requiring patient and clinical justification.',
      planning: 'The calculation targets a difference of 3 points. Power would be lower for a smaller benefit of 2 points at the same sample size.',
      variation: 'The assumed common SD of five points refers to individual changes in pain scores. Evidence from comparable patients is needed to justify it.',
      analysis: 'A two-sided pooled two-sample t-test will compare mean improvement between the independent groups. Report the mean difference and its 95% confidence interval.',
      software: 'The two-means calculator uses R stats::power.t.test for a pooled two-sample t-test with both rejection tails included. The calculation record includes inputs, rounding and software versions.',
      power: 'The Type I error probability is 5% and the target power is 90% at a mean difference of 3 points.',
      precision: 'A 95% confidence interval with a full width of 4 score units would have a margin of about 2 units. Its usefulness needs clinical justification.',
      counts: 'The pooled two-sample t-test calculation requires 60 analyzable patients per group, 120 in total.',
      recruitment: 'With illustrative 5% expected losses, 60 / 0.95 rounds up to 64 patients per group (128 total). Missing outcomes and treatment changes also need an analysis plan.',
      resources: 'At the anticipated recruitment rate of 15 patients per month, recruiting 128 participants would take approximately nine months. Additional time should be allowed for opening study sites.',
      sensitivity: 'With 60 analyzable patients per group and a common SD of five points, power is approximately 58.4%, 90.3% and 99.1% for mean differences of two, three and four points, respectively. If the SD increases to seven points, power to detect a three-point difference falls to 64.4%.',
      conclusion: 'The trial has approximately 90% power to detect a mean difference of three points in pain improvement. A smaller clinically worthwhile difference of two points could remain undetected. The assumed variability of individual improvement scores requires particular scrutiny.',
      evidence_review: 'The analysis will compare baseline pain, background care, measurement and four-week follow-up across studies. Differences in these features and small samples leave the mean difference and SD uncertain; less favorable findings should inform the ranges.'
    });
    return result;
  }
  const names = [...PlanWorkflow.metaNames, 'study_type', 'outcome', ...study.names, ...StudySizing.names, 'advanced_features', 'review_context', ...fields.map(field => field[0])];
  const choices = {plan_level: ['core', 'advanced'], plan_basis: ['own', 'pain', 'cohort'], study_type: ['comparison', 'single', 'other'], outcome: ['binary', 'continuous', 'survival', 'other'], review_context: ['', 'changed'], ...study.choices,...StudySizing.choices};
  function validate(value) {
    if (!value || typeof value !== 'object' || Array.isArray(value) || Object.keys(value).some(key => !names.includes(key))) throw Error('Choose a supported assumptions-report file.');
    // Earlier work files combined the timing of analysis and the availability of data.
    if(value.data_source==='completed')value={...value,data_source:'existing',timing:'completed',goal:'appraisal'};
    if(value.goal==='appraisal'&&!value.timing)value={...value,timing:'completed'};
    const clean = {};
    for (const name of names) {
      const text = value[name] ?? (name === 'plan_level' ? 'core' : name === 'plan_basis' ? 'own' : name === 'study_type' ? 'comparison' : name === 'outcome' ? 'binary' : name === 'goal' ? 'testing' : '');
      if (typeof text !== 'string' || text.length > (name === 'calculation_records' ? 300000 : 5000) || (choices[name] && !choices[name].includes(text))) throw Error('The file contains an invalid answer or selection.');
      clean[name] = text;
    }
    PlanWorkflow.validateMetadata(clean);
    AdvancedPlan.validate(clean);
    return clean;
  }
  for (const [index, [title, definitions]] of groups.entries()) {
    const group = document.createElement('details'), heading = document.createElement('summary');
    group.className = 'plan-section'; group.id = 'plan-section-' + index; group.open = index === 0;
    heading.textContent = title; group.append(heading);
    for (const [id, title, help] of definitions) {
      const wrapper = document.createElement('div'); wrapper.id = 'field-' + id;
      const label = document.createElement('label'); label.htmlFor = id; label.textContent = questions[id] || title;
      const input = document.createElement('textarea'); input.id = id; input.name = id; input.rows = 2; input.maxLength = 5000;
      wrapper.append(label, input); group.append(wrapper);
      if (id === 'resources') {
        const note = document.createElement('p'); note.className = 'note';
        const link = document.createElement('a'); link.href = '../book/calculations.html#lasagnas-law';
        link.target = '_blank'; link.rel = 'noopener'; link.textContent = "Lasagna's law: checking recruitment forecasts";
        note.append(link); wrapper.append(note);
      }

    }
    document.getElementById('fields').append(group);
  }
  StudySizing.init();
  const goalGuide=document.createElement('details');
  goalGuide.id='goal-help';
  goalGuide.innerHTML='<summary>How do I choose a goal?</summary><p>Choose precision to estimate how wide the confidence interval could be. Choose power to assess the chance of detecting a difference justified independently of the results. Choose a minimum detectable difference to find the smallest effect detectable at a chosen power. Compare that difference with one that matters.</p><p><a href="../book/curves.html#available-sample">See a fixed sample example</a> or <a href="../book/study-designs.html#report-situations">choose a justification for your study</a>.</p>';
  document.getElementById('study-settings').append(goalGuide);

  document.getElementById('field-software').append(document.getElementById('example-calculation'));
  const preview = document.getElementById('preview');
  const wide = matchMedia('(min-width: 700px)');
  let previewChosen = false;
  function showPreview(show, focus = false) {
    const pane = document.getElementById('report-pane');
    pane.hidden = !show; document.body.classList.toggle('report-visible', show);
    preview.setAttribute('aria-expanded', String(show));
    preview.textContent = show ? (wide.matches ? 'Hide report preview' : 'Back to questions') : 'Preview report';
    if (focus && show) document.getElementById('report-title').focus();
    else if (focus) preview.focus();
    window.dispatchEvent(new Event('resize'));
  }
  showPreview(wide.matches);
  wide.addEventListener('change', () => { if (!previewChosen) showPreview(wide.matches); });
  preview.addEventListener('click', () => {
    previewChosen = true; showPreview(document.getElementById('report-pane').hidden, true);
  });
  for (const [id, help] of Object.entries({
    study_type: 'One-population estimation uses a single percentage or mean. Paired, clustered, and other designs need methods that account for their observation structure.',
    outcome: 'A binary outcome records two possibilities, such as relief or no relief. A continuous outcome records a numerical measurement, such as a pain score. A time-to-event outcome records time until an event, with censoring when follow-up ends first. Other outcomes need their own measure and procedure.',
    goal: 'Power planning starts with a difference to detect; precision planning starts with an interval width. A fixed sample uses the number already available; feasibility planning uses pilot objectives.'
  })) {
    const label = document.querySelector('label[for="' + id + '"]'), input = form.elements[id];
    const text = label.firstChild.textContent; label.after(input); label.textContent = text;
    InputGuidance.attach(label, help, input);
  }
  const review = document.createElement('input');
  review.type='hidden';review.name='review_context';form.append(review);
  document.getElementById('reviewed-settings').onclick=()=>{review.value='';render();};
  PlanWorkflow.init(form, fields, groups);
  AdvancedPlan.init(form);
  const snapshot = () => Object.fromEntries(names.map(name => [name, form.elements[name].value]));
  function notifyParent(type, extra = {}) {
    if(parent!==window)parent.postMessage({type:'sample-size:'+type,app,...extra},location.origin);
  }
  const active = study.active;
  // Only unchanged example material may be retired. Student edits stay in the saved work.
  function retireExample(v){
    if(v.plan_basis==='cohort'){
      const model=ReportGuide.example();
      const different=['purpose','study_type','outcome','sampling','advanced_features'].some(k=>v[k]!== (model[k]||''));
      const analysisChanged=different||v.goal!==model.goal||v.adjustment!==model.adjustment||v.data_source!==model.data_source;
      const inputsChanged=StudySizing.names.some(k=>!['num_include','num_actual','num_wanted','num_achieved','num_effect'].includes(k)&&v[k]!== (model[k]||''));
      if(analysisChanged||inputsChanged){
        const dependent=['precision','conclusion'];
        if(v.num_target!==model.num_target)dependent.push('precision_target');
        if(['a','b','c','d','eligible','usable','excluded','first','second'].some(k=>v['num_'+k]!==model['num_'+k]))dependent.push('analysis','counts','confounders');
        if(v.num_method!==model.num_method)dependent.push('analysis','software','method_sources');
        for(const [id] of fields){
          if(!v[id]||v[id]!==model[id])continue;
          if(different||analysisChanged&&['precision','conclusion','software','analysis','method_sources'].includes(id)||
             inputsChanged&&dependent.includes(id))form.elements[id].value=v[id]='';
        }
        if(different)for(const id of ['plan_title',...StudySizing.names])if(v[id]===model[id])form.elements[id].value=v[id]='';
      }
      return;
    }
    if(v.plan_basis!=='pain'||study.trial(v))return;
    const base={...v,study_type:'comparison',goal:'testing',advanced_features:'',purpose:'',data_source:'',outcome:'binary'};
    const variants=[modelAnswers,examples({...base,outcome:'continuous'})];
    for(const [id] of fields) {
      if(!v[id])continue;
      if(variants.some(a=>a[id]===v[id])||id==='software'&&/^Normal approximation using stats::power\.prop\.test\(\), two-sided with strict = TRUE\. R [\d.]+, stats [\d.]+\. Both rejection tails are included\.$/.test(v[id]))
        form.elements[id].value=v[id]='';
    }
    if(v.plan_title==='neravixa versus duloxetine: neuropathic pain trial')form.elements.plan_title.value=v.plan_title='';
  }
  function render(persist = true, change='') {
    const value = study.normalize(form,snapshot(),change), article = document.getElementById('report'); article.replaceChildren();
    retireExample(value);
    goalGuide.hidden=study.done(value)||study.narrative(value);
    document.getElementById('example').hidden=value.plan_basis==='own';
    document.getElementById('advanced-plan').open=value.plan_level==='advanced';
    AdvancedPlan.sync(value);
    const single = value.study_type === 'single';
    const wording = single && !AdvancedPlan.complex(value) ? {
      scale: ['Outcome scale and interpretation', 'An event estimate needs an explicit denominator and assessment time. A mean needs a measurement scale and units.', 'The outcome scale and interpretation are', 'What population value will you estimate, and in which units?'],
      expected: ['Anticipated percentage or mean', 'Comparable studies can support this planning value. If you have already analyzed existing data, you should label that estimate as an observed result.', 'The anticipated value and supporting evidence are', 'What population percentage or mean do you anticipate?']
    } : {};
    if (value.goal === 'feasibility') Object.assign(wording, {
      scale: ['Feasibility outcome scale', 'Retention needs a denominator, such as all enrolled participants. Assessment time needs units, such as minutes per visit.', 'The feasibility outcome scale is', 'How will you express the feasibility outcome?'],
      expected: ['Anticipated feasibility outcome', 'Comparable recruitment or follow-up procedures can support the planning value. Your answer should identify the source and plausible uncertainty.', 'The anticipated feasibility outcome is', 'What feasibility result do you anticipate?']
    });
    if (value.study_type === 'comparison' && ['testing', 'both'].includes(value.goal) && !AdvancedPlan.complex(value)) {
      wording.conclusion = ['Intended conclusion and limitations',
        'State the difference your calculation targets. Explain how a change in the assumption you question would affect your conclusion.',
        'The study could establish',
        'What could your study establish? What might remain uncertain even if you obtain a statistically significant result? Which assumption would you question most critically as a reader?'];
    }
    Object.assign(wording, AdvancedPlan.wording(value));
    const prepared=value.plan_basis==='pain'&&study.trial(value);
    const answers = prepared ? PlanCalculationRecord.answers(value,examples(value),answerFormats(value)) : answerFormats(value);
    study.adapt(value,wording,answers);
    ReportGuide.wording(value,wording,answers);
    const headings=study.headings(value);
    if(value.plan_basis==='cohort')for(const [id,answer] of Object.entries(ReportGuide.example())){
      if(value[id]===answer&&answers[id]!==undefined)answers[id]=answer;
    }
    for (const field of fields) {
      const [id, title, help] = field, copy = wording[id];
      const coreHelp = value.plan_level==='core' && study.trial(value) ? {
        recruitment:'Your answer should give one expected loss percentage for both groups, its source, and the recruitment count per group and in total after dividing by the retained fraction and rounding upward.',
        planning:'Your answer should give the target between-group difference in outcome units or percentage points and briefly explain its justification in the supplied case.'
      } : {};
      const label = document.querySelector('label[for="' + id + '"]');
      label.textContent = copy ? copy[3] : questions[id] || title;
      InputGuidance.attach(label, copy ? copy[1] : coreHelp[id] || help, form.elements[id], answers[id], prepared||value.plan_basis==='cohort'&&answers[id]===value[id] ? 'Example answer' : 'Suggested structure');
    }
    const studyTitle=value.plan_title.trim();
    if (studyTitle) {const title=document.createElement('h3');title.textContent=studyTitle;article.append(title);}
    const report=document.createElement('section'); report.id='calculation-summary';
    article.append(report);
    for(const [i,[,definitions]] of groups.entries()){
      document.querySelector('#plan-section-'+i+' > summary').textContent=headings[i];
      for(const field of definitions){
        const id=field[0];
        document.getElementById('field-'+id).hidden=!active(field,value)||!PlanWorkflow.required(field,value);
      }
    }
    const sizing=ReportGuide.compose(value,report,groups,active);
    StudySizing.update(value,sizing);
    for(const section of document.querySelectorAll('.plan-section')){
      section.hidden=![...section.children].some(child=>child.tagName!=='SUMMARY'&&!child.hidden);
    }
    ReportGuide.review(value,groups,active,wording);
    PlanWorkflow.decorate(value,report,headings,active,wording,sizing.issues);
    PlanCalculationRecord.decorate(value);
    ReportReferences.append(article,value);
    reportLines=Array.from(article.querySelectorAll('h3,p,pre')).map(el=>el.textContent);
    if (persist) { planActive = true; resumePrompt(null); try { localStorage.setItem(storageKey, JSON.stringify(value)); } catch (_) { status.textContent = 'Browser saving is unavailable. Save your entries to a file.'; } }
    notifyParent('state', {state: value});
  }
  function apply(value, persist = true) { const clean = validate(value); currentBasis = clean.plan_basis; for (const name of names) if (form.elements[name].value !== clean[name]) form.elements[name].value = clean[name]; render(persist); }
  window.addEventListener('plan-calculation-ready', () => {
    const value = snapshot();
    // Complete automatically inserted software details without changing a learner's edit.
    if (value.plan_basis === 'pain' && value.software === modelAnswers.software) {
      form.elements.software.value = PlanCalculationRecord.answers(value, examples(value), answerFormats(value)).software;
      render();
    } else render(false);
  });
  window.addEventListener('storage', event => {
    if (event.key !== storageKey || !event.newValue) return;
    try {
      const saved = validate(JSON.parse(event.newValue));
      if (planActive && saved.plan_basis === snapshot().plan_basis) { apply(saved, false); status.textContent = 'Your sample size calculation report was updated from another open tab.'; }
      else if (!planActive) resumePrompt(saved);
    }
    catch (_) { status.textContent = 'An update from another tab could not be loaded. Your current entries remain in place.'; }
  });
  function download(text, type, filename) {
    const url = URL.createObjectURL(new Blob([text], {type})), link = document.createElement('a');
    link.href = url; link.download = filename; document.body.append(link); link.click(); link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
  form.addEventListener('plan-identity-input', event => {
    const {name, value} = event.detail;
    if (name === 'plan_basis') {
      const previous = currentBasis;
      const start = () => { if(value==='cohort')loadCohortExample();else if (value === 'pain') loadPainExample(); else { apply({}); status.textContent = 'My own study selected. Answers and calculation records are empty.'; } };
      const existing = snapshot();
      if (StudySizing.hasData(existing) || fields.some(([id]) => existing[id]?.trim()) || existing.calculation_records !== '[]' && existing.calculation_records) {
        form.elements.plan_basis.value = previous;
        const dialog = document.getElementById('replace-plan-dialog');
        document.getElementById('keep-plan').onclick = () => { dialog.close(); document.getElementById('plan-basis').focus(); };
        document.getElementById('replace-plan').onclick = () => { dialog.close(); start(); };
        dialog.showModal();
      } else start();
    } else if (name === 'plan_level' && !planActive) {
      // Opening detailed prompts must leave a previous saved plan available.
      render(false);
    } else { PlanWorkflow.onEdit(name); render(); }
  });
  form.addEventListener('input', event => {
    if ((event.target.name==='study_type' && event.target.value==='other') || (event.target.name==='outcome' && ['survival','other'].includes(event.target.value))) form.elements.plan_level.value='advanced';
    if(event.target.closest('#design-preview'))return;
    if (event.target.name === 'outcome') switchPainOutcome();
    const key=event.target.name||'';
    const retained=fields.some(([id])=>form.elements[id].value.trim());
    if(study.material.includes(key)){
      if(retained||StudySizing.hasData(snapshot())||form.elements.calculation_records.value)review.value='changed';
      form.elements.num_include.value='';
    }else if(key.startsWith('num_')&&key!=='num_include'&&retained)review.value='changed';
    if(key==='num_method')form.elements.num_include.value='';
    PlanWorkflow.onEdit(event.target.name);render(true,event.target.name);
  });
  form.addEventListener('submit', event => event.preventDefault());
  document.getElementById('clear').addEventListener('click', () => { if (!confirm('Clear this sample size calculation report? Save work for later first if you want to keep it.')) return; apply({}); status.textContent = 'Entries cleared. You can start a new plan.'; });
  const escapeHTML = text => String(text).replace(/[&<>"']/g, c => ({'&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'}[c]));
  function reportDocument() {
    const content=document.getElementById('report').cloneNode(true);
    content.querySelectorAll('.report-empty').forEach(el=>el.remove());
    content.querySelectorAll('#report-references details').forEach(el=>{
      const heading=document.createElement('p');
      heading.textContent=el.querySelector('summary').textContent;
      el.replaceWith(heading,...el.querySelectorAll('p'));
    });
    return '<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Sample size calculation report</title>' +
      '<style>body{max-width:800px;margin:2rem auto;padding:0 1rem;font:17px/1.6 system-ui,sans-serif;color:#20343e}p{white-space:pre-wrap;overflow-wrap:anywhere}h2,h3{font-weight:400;margin-top:1.5em;font-size:1.2em}a{color:#006481}@media print{body{margin:0;max-width:none;font-size:11pt}h2,h3{break-after:avoid}a{color:inherit}}</style></head><body><h1>Sample size calculation report</h1>' +
      '<p>Prepared '+new Intl.DateTimeFormat('en-US',{dateStyle:'long'}).format(new Date())+'</p>'+content.innerHTML+'</body></html>';
  }

  async function saveReport(event) {
    const button = event.currentTarget;
    if (button.getAttribute('aria-busy') === 'true') return;
    button.setAttribute('aria-busy', 'true'); status.textContent = 'Preparing report...';
    try {
      render();
      const name = await ReportExports.download(reportDocument(), button.id.endsWith('word') ? 'docx' : 'pdf', 'sample-size-calculation-report');
      status.textContent = 'Report downloaded: ' + name;
    } catch (error) { status.textContent = 'The report could not be downloaded. ' + error.message; }
    finally { button.removeAttribute('aria-busy'); }
  }
  document.getElementById('save').addEventListener('click', saveReport);
  document.getElementById('download').addEventListener('click', saveReport);
  document.getElementById('save-word').addEventListener('click', saveReport);
  document.getElementById('download-word').addEventListener('click', saveReport);
  document.getElementById('save-work').addEventListener('click', () => {
    download(JSON.stringify({schema:'sample-size-assumptions-report',version:3,entries:snapshot()}, null, 2),
      'application/json', 'sample-size-calculation-report-work.json');
    status.textContent = 'Work saved. Reopen this file here to continue editing.';
  });
  document.getElementById('download-text').addEventListener('click', () => {
    const doc=new DOMParser().parseFromString(reportDocument(),'text/html');
    const lines=Array.from(doc.body.querySelectorAll('h1,h2,h3,p,pre')).map(el=>el.textContent);
    download(lines.join('\n\n'),'text/plain;charset=utf-8','sample-size-calculation-report.txt');
    status.textContent='Plain-text report downloaded.';
  });
  document.getElementById('restore').addEventListener('change', async event => {
    const file = event.target.files[0]; if (!file) return;
    try {
      if (file.size > 2500000) throw Error('Choose a saved work file smaller than 2.5 MB.');
      const text = await file.text();
      const payload = text.match(/<script\b(?=[^>]*\bid=["']study-plan-data["'])(?=[^>]*\btype=["']application\/json["'])[^>]*>([\s\S]*?)<\/script\s*>/i);
      const saved = JSON.parse(text.trim().startsWith('{') ? text : payload?.[1] || 'null');
      if (!saved || saved.schema !== 'sample-size-assumptions-report' || ![1, 2, 3].includes(saved.version)) throw Error('Choose a saved work file or an earlier HTML report from this activity.');
      apply(saved.entries); status.textContent = 'Saved entries restored.';
    } catch (error) { status.textContent = 'Entries were not changed. ' + error.message; }
    event.target.value = '';
  });
  // Switch only untouched answers in the teaching example. Student entries,
  // cleared fields and reports with attached calculations stay under learner control.
  function switchPainOutcome() {
    const value = snapshot();
    if (value.plan_basis !== 'pain' || !study.trial(value) ||
        !['binary','continuous'].includes(value.outcome) || AdvancedPlan.complex(value) ||
        (value.calculation_records && value.calculation_records !== '[]')) return;
    const previous = {...value, outcome: value.outcome === 'continuous' ? 'binary' : 'continuous'};
    const answersFor = v => PlanCalculationRecord.answers(v, examples(v), answerFormats(v));
    const before = answersFor(previous), after = answersFor(value);
    for (const [id] of fields) {
      if (before[id] && value[id] === before[id] && after[id]) form.elements[id].value = after[id];
    }
    status.textContent = 'Example answers updated for the selected outcome. Check that your own entries still apply.';
  }
  function loadCohortExample(){
    apply(ReportGuide.example());
    for(const id of ['known-numbers','target-numbers','size-tool'])document.getElementById(id).open=true;
    status.textContent='Hypothetical observational cohort selected. Review the counts, set a precision target and inspect the calculation. All entries can be edited.';
  }
  function loadPainExample(outcome = 'binary') {
    const value = validate({plan_title:'neravixa versus duloxetine: neuropathic pain trial', plan_basis:'pain',
      study_type:'comparison', outcome, goal:'testing'});
    const answers = PlanCalculationRecord.answers(value, examples(value), answerFormats(value));
    for (const field of fields) if (active(field, value) && answers[field[0]]) value[field[0]] = answers[field[0]];
    apply(value);
    status.textContent = 'Neuropathic pain trial selected. The example answers are filled in and can be edited.';
  }
  document.getElementById('example').addEventListener('click', () => {
    if ((StudySizing.hasData(snapshot())||fields.some(([id]) => form.elements[id].value.trim())) && !confirm('Reload the example answers? This replaces your current entries.')) return;
    if(currentBasis==='cohort')loadCohortExample();else loadPainExample(form.elements.outcome.value === 'continuous' ? 'continuous' : 'binary');
  });
  window.addEventListener('message', event => {
    if (event.origin !== location.origin || event.source !== parent) return;
    if (event.data?.type === 'sample-size:activity' && event.data.activity === 'assumptions_report') {
      if (event.data.reset) { apply({}); status.textContent = 'Entries cleared. You can start a new plan.'; }
      else notifyParent('state', {state: snapshot()});
    }
  });
  document.getElementById('resume-plan-button').addEventListener('click', () => {
    if (!pendingSaved) return;
    const saved = {...pendingSaved};
    if (new URL(location.href).searchParams.get('level') === 'advanced') saved.plan_level = 'advanced';
    apply(saved); status.textContent = 'Saved entries restored.';
  });
  document.getElementById('new-plan-button').addEventListener('click', () => {
    if (!confirm('Start a new report? This replaces the browser copy. Resume and save your earlier work to a file first if you need to keep it.')) return;
    apply({}); status.textContent = 'New plan started with the core two-group comparison and power settings.';
  });
  try {
    // Browser history and saved selections must not choose an advanced route on a fresh visit.
    apply({}, false);
    const saved = localStorage.getItem(storageKey);
    if (saved) resumePrompt(validate(JSON.parse(saved)));
  }
  catch (_) { render(false); status.textContent = 'Previous entries could not be restored. You can start a new plan or open a saved file.'; }
  // Read only reviewed fields. No recommendation is silently turned into a decision.
  const workspace=document.getElementById('my-study'), designPreview=document.getElementById('design-preview');
  const copy=document.getElementById('copy-design'), message=document.getElementById('design-status');
  const designKey='sample-size-design-questionnaire-v1';
  function reviewDesign(){
    designPreview.replaceChildren();copy.hidden=true;message.textContent='';
    let a;
    try{a=JSON.parse(localStorage.getItem(designKey)||'null')?.answers;}catch(_){}
    if(!a||typeof a!=='object'){message.textContent='No design answers saved in this browser yet.';return;}
    const entries={};
    for(const f of DesignQuestionnaire.fields){
      const [id,,options]=f;
      if(typeof a[id]!=='string'||!DesignQuestionnaire.relevant(f,a)||a[id]==='unsure')continue;
      entries[id]=options?options.find(o=>o[0]===a[id])?.[1]:a[id].trim().slice(0,2000);
    }
    const suggested=study.fromQuestionnaire(Object.fromEntries(Object.keys(entries).map(k=>[k,a[k]])));
    if(!pendingSaved&&currentBasis==='own'&&Object.keys(suggested).length){
      const label=document.createElement('label'), box=document.createElement('input');
      box.type='checkbox';box.dataset.settings=JSON.stringify(suggested);
      const desc=Object.entries(suggested).map(([k,val])=>k==='advanced_features'?val.split(',').join(', '):form.elements[k].querySelector('option[value="'+val+'"]')?.textContent).filter(Boolean);
      label.append(box,document.createTextNode(' Apply these study settings — '+desc.join(', ')));
      designPreview.append(label);copy.hidden=false;
    }
    const design=['aim','data','structure','groups','allocation','comparison','claim','sampling','reference','prediction'].map(k=>entries[k]).filter(Boolean).join('. ');
    const rows=[['question','Research question',entries.question],['outcome_detail','Outcome and timing',entries.definition||entries.outcome],['design','Study design',design],['analysis','Primary analysis',entries.method]];
    if(entries.outcome||entries.adjust||entries.effect){
      const reminder=document.createElement('p');
      reminder.textContent='Compare your settings with the questionnaire. '+[entries.outcome,entries.adjust,entries.effect].filter(Boolean).join('. ')+'.';
      designPreview.append(reminder);
    }
    for(const [field,title,value] of rows){
      if(!value)continue;
      const label=document.createElement('label'), box=document.createElement('input');
      box.type='checkbox';box.dataset.field=field;box.value=value;
      box.disabled=!!form.elements[field].value.trim()||!!pendingSaved||currentBasis!=='own';
      box.checked=!box.disabled;
      label.append(box,document.createTextNode(' '+title+(form.elements[field].value.trim()?' (already filled)':'')+' — '+value));
      designPreview.append(label);if(!box.disabled)copy.hidden=false;
    }
    if(pendingSaved)message.textContent='Resume your saved report or start a new one before copying.';
    else if(currentBasis!=='own')message.textContent='Use My own study to copy answers.';
    else if(copy.hidden)message.textContent='No new answers available for empty fields.';
  }
  workspace.addEventListener('toggle',()=>{if(workspace.open)reviewDesign();});
  window.addEventListener('storage',e=>{if(workspace.open&&e.key===designKey)reviewDesign();});
  for(const id of ['resume-plan-button','new-plan-button','clear','replace-plan'])
    document.getElementById(id)?.addEventListener('click',()=>{if(workspace.open)reviewDesign();});
  document.getElementById('plan-basis').addEventListener('change',()=>{if(workspace.open)reviewDesign();});
  copy.addEventListener('click',()=>{
    if(pendingSaved||currentBasis!=='own'){reviewDesign();return;}
    let n=0;
    for(const box of designPreview.querySelectorAll('input:checked')){
      if(box.dataset.settings) {
        const settings=JSON.parse(box.dataset.settings);
        for(const [key,val] of Object.entries(settings)){
          if(study.material.includes(key))form.elements[key].value=val;
        }
        if(fields.some(([id])=>form.elements[id].value.trim())||StudySizing.hasData(snapshot()))review.value='changed';
        form.elements.num_include.value='';
        if(settings.advanced_features||settings.study_type==='other'||['survival','other'].includes(settings.outcome))form.elements.plan_level.value='advanced';
        study.normalize(form,snapshot(),settings.purpose!==undefined?'purpose':'data_source');
        if(settings.study_type==='other')form.elements.study_type.value='other';
        PlanWorkflow.onEdit('study_type');n++;continue;
      }
      const field=form.elements[box.dataset.field];
      if(!field.value.trim()){field.value=box.value;PlanWorkflow.onEdit(field.name);n++;}
    }
    if(n)render();
    reviewDesign();message.textContent=n?'Copied '+n+' answers. Check the study settings and edit the wording in your report.':'No entries changed.';
  });
  PlanWorkflow.loadPending();
  notifyParent('ready');
})();
