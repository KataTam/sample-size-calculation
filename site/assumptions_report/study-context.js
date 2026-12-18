/* Study context and conditional prompts. Teaching text CC BY-SA 4.0, code MIT. */
window.ReportStudy = (() => {
  'use strict';
  const options = {
    purpose: ['What is the main purpose of your study?', {
      '':'Compare assigned treatments or interventions', association:'Investigate an association between exposure and outcome',
      observed:'Compare treatments chosen in clinical care', prevalence:'Estimate a percentage or population mean',
      incidence:'Estimate new events or risk over time', diagnostic:'Evaluate diagnostic accuracy',
      prediction:'Develop, update or evaluate predictions', feasibility:'Assess whether a future study is feasible',
      laboratory:'Plan a laboratory or animal experiment', qualitative:'Understand experiences or processes',
      synthesis:'Combine evidence from studies', other:'Another research objective', unsure:'Still to be decided'
    }],
    data_source: ['Can you still influence how many observations are included?', {
      '':'Yes, I can recruit participants', review:'Yes, I can choose how many records to examine',
      mixed:'Yes, I can supplement existing data', existing:'No, the dataset is fixed',
      limited:'I can recruit up to a specified limit', subsequent:'I can plan a new study using earlier evidence',
      unsure:'I am unsure'
    }],
    timing: ['Have you examined the results for this research question?', {
      '':'No', baseline:'Only participant characteristics and data completeness',
      completed:'Yes, I have examined the estimate or association', unsure:'I am unsure'
    }],
    origin: ['Why were the existing data originally collected?', {
      '':'I am unsure', research:'A research study', routine:'Routine clinical care',
      administrative:'An administrative or insurance database', registry:'A registry', several:'Several purposes'
    }],
    routine_data: ['Do the data include records collected during routine care or administration?', {
      '':'I am unsure',yes:'Yes',no:'No'
    }],
    sampling: ['How will participants be selected?', {
      '':'Still to be decided', cohort:'Cohort study', casecontrol:'Case-control study', snapshot:'Cross-sectional study'
    }],
    adjustment: ['How will you account for other characteristics?', {
      '':'Still to be decided', unadjusted:'Unadjusted comparison', model:'Regression or standardization',
      matching:'Matching', weighting:'Weighting', other:'Another strategy'
    }],
    prediction: ['Which prediction task?', {'':'Still to be decided',develop:'Develop a model',update:'Update a model',validate:'Validate in new patients',compare:'Compare models'}],
    goal: ['What would you like to establish?', {
      testing:'Sample size for a specified power', precision:'Sample size for a specified precision', both:'Sample size for power and precision',
      fixed:'How precisely can I estimate the result?', fixed_power:'How likely am I to detect a specified difference?',
      fixed_mde:'What is the smallest difference I could reliably detect?', fixed_both:'Both power and precision',
      feasibility:'Sample size for a feasibility decision', appraisal:'Adequacy of the sample in a completed analysis', other:'I need a different justification', unsure:'I am unsure'
    }]
  };
  const names = Object.keys(options);
  const choices = Object.fromEntries(names.map(k=>[k,Object.keys(options[k][1])]));
  function init(form) {
    const area = form.querySelector('#study-settings .choices');
    for(const [key,[title,values]] of Object.entries(options)) {
      const label = document.createElement('label'), select = document.createElement('select');
      label.htmlFor=select.id=select.name=key;
      label.textContent=title;
      for(const [value,name] of Object.entries(values))select.add(new Option(name,value));
      label.append(select);
      if(key==='goal') area.append(label);
      else area.insertBefore(label,area.querySelector('label[for=study_type]'));
    }
  }
  const obs = v=>['association','observed'].includes(v.purpose);
  const descriptive = v=>['prevalence','incidence'].includes(v.purpose);
  const narrative = v=>['qualitative','synthesis'].includes(v.purpose);
  const fixed = v=>v.goal.startsWith('fixed');
  const capped = v=>['existing','limited'].includes(v.data_source);
  const done = v=>v.timing==='completed'||v.goal==='appraisal';
  const records = v=>done(v)||['existing','mixed','review'].includes(v.data_source);
  const pilot = v=>v.purpose==='feasibility'||v.goal==='feasibility';
  const precision = v=>['precision','both','fixed','fixed_both','feasibility'].includes(v.goal);
  const power = v=>['testing','both','fixed_power','fixed_both'].includes(v.goal);
  const trial = v=>!done(v)&&!v.purpose && !v.data_source && v.goal==='testing' && v.study_type==='comparison'
    && ['binary','continuous'].includes(v.outcome) && !AdvancedPlan.complex(v);
  const material = [...names,'study_type','outcome','advanced_features'];
  function normalize(form,v,change) {
    function put(key,val) {form.elements[key].value=v[key]=val;}
    const aim=v.purpose;
    if(change==='timing'&&v.timing!=='completed'&&v.goal==='appraisal')put('goal','testing');
    if(change==='goal'&&v.goal==='appraisal')put('timing','completed');
    if(change==='goal'){
      if(fixed(v)&&!capped(v))put('data_source','existing');
    }

    if(change==='purpose'){
      if(descriptive(v)||['feasibility','diagnostic','prediction','qualitative'].includes(aim))put('study_type','single');
      if(obs(v)||!aim)put('study_type','comparison');
      if(['synthesis','other','laboratory'].includes(aim))put('study_type','other');
      if(aim==='diagnostic')put('outcome','binary');
      if(aim==='incidence')put('outcome','survival');
      if(!['feasibility'].includes(aim)&&v.goal==='feasibility')put('goal','testing');
      if(v.goal==='other'&&(!aim||obs(v)||descriptive(v)))put('goal','testing');
    }
    if(v.timing==='completed')put('goal','appraisal');
    else if(narrative(v))put('goal','other');
    else if(aim==='feasibility')put('goal','feasibility');
    else {
      if(v.goal==='appraisal')put('goal','testing');
      if(change==='data_source'&&!capped(v)&&fixed(v))put('goal',({fixed:'precision',fixed_power:'testing',fixed_mde:'testing',fixed_both:'both'})[v.goal]);
      if(capped(v)&&!fixed(v)&&!['feasibility','unsure'].includes(v.goal)&&(v.goal!=='other'||change==='data_source'||change==='purpose'))put('goal',v.goal==='both'?'fixed_both':'fixed');
      if(['diagnostic','prediction'].includes(aim)&&['purpose','timing'].includes(change)&&!capped(v))put('goal',aim==='diagnostic'?'precision':'other');
    }
    const estimate=descriptive(v)||v.study_type==='single'||['diagnostic','prediction'].includes(v.purpose);
    if(estimate&&(power(v)||v.goal==='fixed_mde'))put('goal',fixed(v)?'fixed':'precision');
    if(obs(v)&&v.study_type==='single')put('study_type','comparison');
    if(descriptive(v)&&v.study_type==='comparison')put('study_type','single');
    for(const o of form.elements.goal.options){
      const mode={...v,goal:o.value};
      o.disabled=done(v)?o.value!=='appraisal':
        o.value==='appraisal'||estimate&&(power(mode)||o.value==='fixed_mde')||
        narrative(v)&&o.value!=='other'||aim==='feasibility'&&o.value!=='feasibility'||
        capped(v)&&['precision','testing','both'].includes(o.value);
      o.hidden=o.disabled;
    }
    for(const k of ['sampling','adjustment','prediction']){
      form.elements[k].parentElement.hidden=k==='prediction'?aim!=='prediction':!obs(v);
    }
    form.elements.origin.parentElement.hidden=!records(v);
    form.elements.routine_data.parentElement.hidden=!records(v)||!['registry','several'].includes(v.origin);
    for(const key of ['study_type','outcome','goal']){
      const el=form.elements[key];
      const hide=narrative(v)||(key==='goal'&&(done(v)||aim==='feasibility'));
      el.hidden=hide;
      form.querySelector('label[for="'+key+'"]').hidden=hide;
    }
    document.getElementById('context-note').textContent=ReportGuide.advice(v);
    return v;
  }
  const extra=[
    [0,'source_counts','Data source and eligibility','Which unique participants and records are available?','State the population, dates, selection rules, original count, exclusions and eligible count. For routine data, include code validation, duplicates, linkage success and quality checks.',records],
    [0,'evidence_context','Timing and prior evidence','Which information was available when the question and analysis were chosen?','Distinguish prespecified decisions, feasibility counts and exploratory analyses. For a subsequent study, combine earlier uncertainty with independent evidence.',v=>records(v)||v.data_source==='subsequent'],
    [0,'exposure_mix','Exposure distribution','How common is the exposure, and how many people are in each group?','Describe the exposure measure and timing. For a continuous exposure give its distribution. Identify supporting sources or the observed counts for a completed analysis.',obs],
    [0,'sampling_details','Sampling and timing','How does the sampling design affect the comparison?','Describe the sampling frame, groups, event counts and follow-up. For matching, explain selection within sets.',obs],
    [0,'initiation','Treatment comparison in clinical care','How do eligibility, treatment initiation and follow-up align?','Describe treatment selection, target population, comparison strategies, time zero, outcome and follow-up. For a causal question state the assumptions needed.',v=>v.purpose==='observed'],
    [0,'survey','Population and sampling','Which population, denominator and case definition apply?','Specify dates, frame, response, clustering, survey weights and ascertainment. For incidence, define the at-risk population, follow-up, person time or time horizon.',descriptive],
    [0,'test','Index test and reference standard','How are the test result and condition defined?','Describe the index test, reference standard, eligibility, threshold, recruitment and verification strategy.',v=>v.purpose==='diagnostic'],
    [0,'predict','Prediction objective','What outcome will be predicted, for whom and over what period?','Identify predictors available at prediction time, candidate parameters or existing model, population and outcome frequency.',v=>v.purpose==='prediction'],
    [0,'unit','Experimental unit and replication','Which units receive each condition independently?','Distinguish animals, cages, specimens and repeated measurements. Specify allocation, independent replication, exclusions and animal burden.',v=>v.purpose==='laboratory'],
    [1,'confounders','Confounding and adjustment','Which characteristics could influence exposure and outcome? Why account for each?','Describe measurement, timing, relationships with exposure and outcome, the adjustment strategy and residual confounding.',obs],
    [1,'overlap','Overlap and informative comparisons','How many comparable participants or informative sets remain?','For matching, give criteria, ratio, expected matches and exclusions. For weighting, state the target population, weight distribution, balance, overlap and effective sample size.',v=>obs(v)&&['matching','weighting'].includes(v.adjustment)],
    [1,'assumptions_adjustment','Consequences of adjustment','How does the calculation account for differences between groups?','Give evidence on exposure and covariate distributions, assumptions for adjustment and alternative scenarios. Label any unadjusted approximation as preliminary and identify the checks still needed.',v=>obs(v)&&!done(v)],
    [1,'accuracy','Sensitivity and specificity','What accuracy and precision are needed for each measure?','Specify expected sensitivity and specificity, confidence level, useful interval widths and prevalence if sampling a single population. For a completed study give estimates and intervals.',v=>v.purpose==='diagnostic'],
    [1,'model_size','Model requirements','What determines the sample size for the model?','Distinguish development, updating, validation and comparison. Include outcome events and non-events where relevant.',v=>v.purpose==='prediction'],
    [1,'limited','Recruitment limit','Why is the available number limited?','Use registry or clinic counts. Explore feasible changes to the design, measurement or question.',v=>v.data_source==='limited'],
    [1,'continuous_effect','Standardized mean difference','What is the target difference relative to its standard deviation?','State the raw difference, SD, units and standardized value for the planned comparison.',v=>v.outcome==='continuous'&&v.study_type==='comparison'&&!done(v)&&power(v)&&!obs(v)],
    [2,'accuracy_n','Reference groups','How many participants with and without the condition are needed or available?','Give both denominators. Translate these into a recruitment or screening count when appropriate. Account for inconclusive tests and missing reference measurements.',v=>v.purpose==='diagnostic'],
    [2,'supplement','Additional observations','How much information can the existing data contribute?','Check comparable eligibility, measurements, timing and duplicate patients. Explain the additional observations needed and how the sources will be combined.',v=>v.data_source==='mixed'],
    [2,'estimation_counts','Power and precision requirements','How do the two requirements compare?','Give each result, the limiting requirement and how the final design meets both conditions.',v=>v.goal==='both'],
    [2,'original','Original sample size rationale','How was the original sample determined?','Report any prior calculation, assumptions, protocol or resource limit, and when they were chosen. If unavailable, identify what is unknown.',v=>done(v)&&!narrative(v)],
    [3,'estimate','Estimate and uncertainty','What did the analysis find, and which meaningful values remain compatible with the findings?','Give the estimate, units and interval. Consider its relationship to meaningful values, including the null for a comparison.',v=>done(v)&&!narrative(v)],
    [3,'bias','Potential bias','How could selection, measurement, missingness or confounding affect interpretation?','Explain whether a precise estimate might still be biased and what this implies for future research.',v=>!narrative(v)&&(done(v)||obs(v)||records(v)||descriptive(v))],
    [1,'precision_target','Desired precision','How precise would the estimate need to be to inform the decision?','Specify a confidence level and acceptable margin in outcome units. Explain why this margin would be useful before calculating the expected width.',v=>precision(v)&&!done(v)],
    [2,'detectable','Minimum detectable difference','What difference could the sample detect at the chosen power?','Specify power, significance level, direction, test and smallest detectable difference in outcome units. Compare with the difference that matters.',v=>v.goal==='fixed_mde'],
    [2,'method_sources','Statistical method references','Which sources describe the statistical procedure?','Give the method reference or documentation, with a DOI or link where available.',v=>!narrative(v)],
  ];
  function extend(groups){
    for(const [i,id,title,,help] of extra)groups[i][1].push([id,title,help,'','scenario']);
  }
  const questions=Object.fromEntries(extra.map(([,id,,q])=>[id,q]));
  const applies=Object.fromEntries(extra.map(([,id,,,,test])=>[id,test]));
  function active(field,v) {
    const [id,,,,type]=field;
    if(type==='scenario')return (!narrative(v)||id==='source_counts')&&(!done(v)||!['limited','supplement'].includes(id))&&applies[id](v);
    if(narrative(v))return ['question','population','design','analysis','counts','conclusion','references'].includes(id);
    if(type?.startsWith('feature:'))return AdvancedPlan.selected(v).has(type.slice(8));
    if(['intervention','comparator','clinical','planning'].includes(id)&&['diagnostic','prediction'].includes(v.purpose))return false;
    if(done(v))return ['question','population','intervention','comparator','design','outcome_detail','analysis','software','counts','recruitment','references','conclusion','evidence_review','clinical'].includes(id)
      &&(type!=='comparison'||v.study_type!=='single')&&(!pilot(v)||id!=='clinical');
    if(id==='clinical'&&pilot(v))return false;
    if(type==='comparison')return v.study_type!=='single'&&!descriptive(v)&&!['diagnostic','prediction'].includes(v.purpose);
    if(type==='power')return power(v)||(v.goal==='fixed_mde'&&id==='power');
    if(type==='precision')return precision(v);
    if(type==='feasibility')return pilot(v);
    if(id==='resources'&&fixed(v)&&v.data_source!=='limited')return false;
    if(['variation','scale','expected'].includes(id)&&['prediction','diagnostic'].includes(v.purpose))return false;
    return true;
  }
  function adapt(v,labels,formats) {
    for(const [,id,title,q,help] of extra){
      labels[id]=[title,help,'',q];
      formats[id]=help;
    }
    function ask(id,title,q,help,format=help){
      labels[id]=[title,help,'',q]; formats[id]=format;
    }
    if(!trial(v))ask('design','Design and sampling','How were or will the observations be selected and how are they related?',
      'Define the sampling frame, independent unit, dates, selection and any pairing, repeated measurements or clustering.');
    if(obs(v)){
      ask('question','Research question','Which association or treatment comparison are you investigating?','Specify population, exposure, comparison, outcome and time. Distinguish an association from a causal question.');
      ask('intervention','Exposure and timing','How is exposure defined and measured relative to the outcome?','Define the assessment, classification, timing and changes in exposure.');
      ask('comparator','Reference group','Which group or exposure level is the reference?','Explain how the comparison groups arise and whether their measurements are comparable.');
      ask('scale','Association measure','Which measure and direction describe the association?','Specify the adjusted or unadjusted quantity, its units or reference category and the population it describes.');
      ask('clinical','Meaningful association','What magnitude of association would matter, and why?','Explain the clinical or scientific relevance on the chosen scale.');
      ask('planning','Target association','At which association will you assess power?','Use an independently justified value on the scale of the intended analysis.');
      ask('variation','Outcome and exposure assumptions','What outcome frequency or variability do you expect?','Identify supporting data, differences between groups and uncertainty. Use the sampling design when choosing assumptions.');
      ask('expected','Prior evidence','Which previous estimates inform the assumed association?','Consider the population, outcome, exposure and adjustment variables, together with uncertainty.');
      ask('analysis','Statistical analysis','Which analysis estimates the association of interest?','Specify the model, comparison, adjustment variables and interval method. Explain any simplified planning calculation.');
      ask('evidence_review','Credibility of the comparison','How comparable are the groups?','Consider recording quality, selection, timing and other causes of the outcome.');
      ask('sensitivity','Sensitivity to design assumptions','What if exposure frequency, overlap or the assumed association changes?','Reassess sample size, power or precision under plausible alternatives and explain the consequences.');
      const design={
        cohort:'Describe follow-up, expected events by exposure group, censoring and losses.',
        snapshot:'Give the sampling frame, participation, weights, clustering and limitations concerning the order of exposure and outcome.',
        casecontrol:'Give case selection, exposure frequency among controls, target odds ratio and controls per case. For matched sets include the expected exposure discordance and the matched analysis.'
      }[v.sampling];
      if(design)ask('sampling_details','Sampling and timing','Which sampling assumptions affect this comparison?',design);
      if(v.sampling==='casecontrol'){
        ask('exposure_mix','Exposure in cases and controls','How common is exposure among controls, and how many cases and controls are available?','State the controls per case and the source of exposure assumptions. The sample case fraction is set by design.');
        ask('variation','Exposure assumptions','What exposure frequency among controls will you use?','Explain the source and uncertainty. With matched pairs include expected discordance.');
        ask('analysis','Case-control analysis','How does the analysis account for sampling by outcome?', 'Consider logistic regression for an odds ratio or conditional logistic regression for matched sets. Group risks generally cannot be recovered from sample percentages alone.');
      }
    }
    if(descriptive(v)){
      const incidence=v.purpose==='incidence';
      ask('question','Research question','What quantity will be estimated for which population?', 'Specify the population, outcome, setting and time period.');
      ask('expected','Prior estimate','Which estimates are available from comparable populations?', 'Give the source and uncertainty of the expected value.');
      ask('scale','Quantity and units',incidence?'Will you estimate risk over a period or an incidence rate?':'How will the population percentage or mean be expressed?',incidence?'Give the risk period or units of person time.':'Give the numerator and denominator or the measurement units.');
      ask('variation','Planning assumptions','Which assumptions determine the expected precision?', 'Give the anticipated event frequency, rate or standard deviation and the evidence for it.');
      ask('analysis','Estimation method','How will you estimate the quantity and its confidence interval?', 'Specify the interval method, sampling design, weighting and any dependence between observations.');
    }
    if(v.purpose==='laboratory'){
      ask('question','Research question','Which experimental conditions or quantities will you study?', 'Describe the experimental system, comparison and primary measurement.');
      ask('population','Experimental material','Which units are eligible for the experiment?', 'Give inclusion criteria, sources and exclusions.');
      ask('counts','Independent units','How many independent units and measurements are needed?', 'Explain the number per condition and distinguish biological from technical replicates.');
      ask('recruitment','Losses and exclusions','Which units or measurements might be lost?', 'Document exclusion rules, expected loss and any extra units needed.');
    }
    if(v.purpose==='prediction'){
      const validation=['validate','compare'].includes(v.prediction);
      ask('model_size',validation?'Performance and precision':'Model complexity and performance',
        validation?'How precisely will performance be estimated?':'How many predictor parameters and events are anticipated?',
        validation?'Identify the model, new population, performance measures, precision for calibration and discrimination, events and whether comparisons are paired. Prevent patient overlap.':
        'Specify candidate parameters, event frequency, anticipated model fit, control of overfitting, validation and the sample and event requirements. For updating, state what will be re-estimated.');
    }
    if(v.purpose==='diagnostic'||v.purpose==='prediction'){
      ask('analysis','Analysis and performance','How will performance be evaluated?','Identify the measures, analysis, uncertainty and handling of repeated observations.');
      ask('question','Research question','Who is the test or model for, and what decision will it inform?', 'Define intended use, population and outcome.');
      ask('sensitivity','Alternative assumptions','What if the outcome frequency or performance differs?','Show how the numbers of patients and events or the precision would change.');
      ask('counts','Participants and events','How many patients and events contribute to the evaluation?','Give each analysis denominator and the method determining the count.');
    }
    if(!trial(v)&&v.purpose!=='laboratory'){
      ask('conclusion','Conclusion and limitations','What can this sample establish, and what could change the conclusion?', 'Relate the information available to the original question. Identify one assumption to challenge and explain its consequences.');
      ask('recruitment','Participation and missing data','How do missing measurements or nonresponse affect study size and interpretation?', 'Give the denominator, evidence for expected losses and the analysis of missing observations.');
      ask('resources','Feasibility','How will you obtain sufficient information?', 'Give expected participants, records, events or other independent units and the time and resources needed.');
    }
    if(pilot(v)) {
      ask('question','Feasibility question','Which uncertainty must be resolved before the main study?', 'Specify the procedure, uncertainty and decision the pilot will inform.');
      ask('variation','Feasibility assumptions','Which process rates or variability do you anticipate?', 'State the denominator, timing, evidence and range of plausible values.');
      ask('precision','Precision for feasibility','How precise must the estimate be for the decision?', 'Relate uncertainty to progression criteria, or document the chance of detecting a practical problem.');
      ask('counts','Pilot sample','How many observations are needed for each feasibility objective?', 'Justify counts from the feasibility decision and denominators.');
      ask('conclusion','Progression decision','Which findings would change the next study?', 'Explain whether to proceed, amend or stop, allowing for uncertainty in each feasibility measure.');
    }
    if(fixed(v)){
      ask('counts','Available sample','How many usable observations and events are available?', 'Give eligible and contributing patient counts, group sizes, events and any exclusions. Distinguish people from repeated records.');
      ask('precision','Attainable precision','What interval width is attainable with these observations?', 'Give confidence level, method, assumptions and expected width. Compare with the useful width.');
      ask('power','Attainable power','Which independently justified effects can this sample detect reliably?', 'Give the test, error probability, effect sizes and attainable power at each. Use values independent of this analysis.');
      ask('recruitment','Completeness and exclusions','Which measurements or events may be missing?', 'Compare original and usable counts. Explain consequences for precision and possible bias.');
      ask('sensitivity','Sensitivity with fixed data','Which plausible changes could affect precision or power?', 'Keep the available sample fixed. State the alternative assumptions and results.');
    }
    if(done(v)){
      ask('question','Research question','Which question did the analysis address?', 'Identify the population, outcome, time and comparison if applicable.');
      ask('outcome_detail','Outcome and timing','How and when was the outcome assessed?', 'Describe how the outcome was defined and measured.');
      ask('evidence_review','Original assumptions','What evidence supported the original assumptions?', 'Distinguish documented assumptions from those reconstructed later.');
      ask('analysis','Analysis performed','How were the results obtained?', 'Identify the analysis, adjustment and interval method. Explain departures from the original plan.');
      ask('software','Methods and software','What calculation or analysis can be reproduced?', 'Identify procedures, versions and available records. State what is unknown.');
      ask('counts','Planned and achieved sample','How many were planned, included and analyzed?', 'Give counts and events by group where applicable. Explain changes from the protocol.');
      ask('recruitment','Missing data and exclusions','Who did not contribute, and why?', 'Describe exclusions, missing outcomes, handling and impact on the estimate.');
      ask('conclusion','Interpretation and implications','Which conclusions are supported, and what remains uncertain?', 'Interpret the estimate and interval against meaningful values. Explain implications for future research. Avoid power based on the observed effect.');
    }
    if(narrative(v)){
      ask('population','Sources of information','Who or what will contribute information?', 'Specify eligible people, settings or sources and why they are relevant.');
      ask('question','Research question','Which question guides the selection?', 'Define the setting, scope and purpose.');
      ask('counts','Selection rationale','How was the information available for analysis determined?',v.purpose==='synthesis'?'Describe eligibility, search, included studies, heterogeneity, dependence and precision.':'Explain sampling strategy, diversity of perspectives, adequacy of information and stopping rationale.');
      ask('analysis','Analysis','How will the selected evidence answer the question?', 'Specify a method appropriate for the material and its limitations.');
    }
  }
  function headings(v){
    const end=done(v)?['Original sample size justification','Results and interpretation']:
      narrative(v)?['Sampling justification','Interpretation and limitations']:
      fixed(v)?['Assessment of available sample size','Data completeness and conclusion']:
      pilot(v)?['Feasibility sample size justification','Progression criteria and conclusion']:
      ['Calculation','Recruitment and conclusion'];
    const middle=done(v)?'Evidence and assumptions':narrative(v)?'Sources':fixed(v)?'Assumptions and targets':'Assumptions and evidence';
    return ['Question and design',middle,...end];
  }
  function attach(v,r) {
    if(done(v)||narrative(v)||['unsure','fixed_mde'].includes(v.goal))return false;
    const f=r.facts||{};
    if(r.kind==='recruitment'&&(fixed(v)||v.data_source==='review'))return false;
    if(f.outcome&&f.outcome!==v.outcome||f.study_type&&f.study_type!==v.study_type)return false;
    if(fixed(v)&&r.kind!=='exploration'&&f.goal!==v.goal)return false;
    if(r.kind==='exploration')return true;
    if(r.kind==='calculation'&&f.goal&&f.goal!==v.goal&&v.goal!=='both')return false;
    return !AdvancedPlan.complex(v)&&!obs(v)&&!['diagnostic','prediction','laboratory'].includes(v.purpose);
  }
  const finalChecks=[
    'Does the justification address the primary question and correspond to the analysis?',
    'Are assumptions supported by relevant evidence?',
    'Are the independent units, available observations and contributing counts clear?',
    'Have you addressed design features that change the information available?',
    'How could uncertainty in the assumptions change the conclusion?',
    'Could another researcher reproduce the calculation or assessment?'
  ];
  function check(v){
    return [...finalChecks, ...(obs(v)?['Could a precise estimate still be biased by differences between groups?']:[]),
      ...(done(v)?['Do the results support the stated conclusion?']:[])];
  }
  function fromQuestionnaire(a){
    const out={};
    const choose=(k,x)=>{if(choices[k].includes(x))out[k]=x;};
    if(a.aim==='treatment')out.purpose=a.allocation==='observed'?'observed':'';
    else choose('purpose',a.aim);
    if(a.data==='completed')Object.assign(out,{timing:'completed',data_source:'existing'});
    else if(a.data){choose('data_source',a.data==='new'?'':a.data);out.timing='';}
    choose('sampling',a.sampling);
    choose('prediction',a.prediction);
    choose('adjustment',a.structure==='matched'?'matching':({no:'unadjusted',baseline:'model',other:'model'})[a.adjust]);
    if(['binary','continuous','time','count','nominal','ordinal'].includes(a.outcome))
      out.outcome=['binary','continuous'].includes(a.outcome)?a.outcome:a.outcome==='time'?'survival':'other';
    if(['one','two','many','gradient'].includes(a.groups))out.study_type=({one:'single',two:'comparison'})[a.groups]||'other';
    const features=new Set();
    if(a.structure==='clustered'||a.allocation==='cluster')features.add('clustered');
    if(['paired','matched','repeated'].includes(a.structure)||a.comparison==='beforeafter')features.add('paired');
    if(a.comparison==='crossover')features.add('crossover');
    if(['noninferiority','equivalence'].includes(a.claim))features.add('margins');
    if(features.size)out.advanced_features=[...features].join(',');
    return out;
  }
  return {records,precision,power,capped,descriptive,fromQuestionnaire,init,names,choices,material,normalize,extend,questions,adapt,headings,active,trial,options,obs,narrative,fixed,done,pilot,attach,check};
})();
