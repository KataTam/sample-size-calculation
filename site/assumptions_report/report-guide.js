/* Report wording and chapter links. Teaching material CC BY-SA 4.0, code MIT. */
window.ReportGuide = (()=>{
  'use strict';
  const study=()=>window.ReportStudy;
  const purposes={
    association:'This observational study examines an association between an exposure and an outcome.',
    observed:'This observational study compares treatments chosen in clinical care.',
    prevalence:'This study estimates a population percentage or mean.',
    incidence:'This study estimates the occurrence of new events over time.',
    diagnostic:'This study evaluates a diagnostic test against a reference standard.',
    prediction:'This study evaluates how well individual outcomes can be predicted.',
    feasibility:'This study will inform a decision about proceeding to a larger study.',
    laboratory:'This study is a laboratory or animal experiment.',
    qualitative:'This qualitative study explores experiences or processes.',
    synthesis:'This study brings together evidence from eligible studies.',
    other:'The study requires a justification specific to its research question.',
    unsure:'The research objective remains to be specified.'
  };
  const goals={
    fixed:'The assessment examines the precision attainable with the available observations.',
    fixed_power:'The assessment examines power at independently justified effect sizes.',
    fixed_both:'The assessment examines both the attainable precision and power at independently justified effect sizes.',
    fixed_mde:'The assessment estimates the smallest difference detectable at the chosen power.',
    testing:'The sample size is based on the power to detect a prespecified difference.',
    precision:'The sample size is based on the precision needed for the estimate.',
    both:'The planned sample needs to meet both the power and precision criteria.',
    feasibility:'The sample size depends on the feasibility decision and its criteria.',
    appraisal:'The assessment examines the original justification, the achieved sample and the uncertainty in the results.',
    other:'The justification considers how much information is needed for the research question.',
    unsure:'The criterion for assessing study size remains to be specified.'
  };
  function introduction(v){
    const s=study();
    let opening=purposes[v.purpose];
    if(s.obs(v)){
      const kind=({cohort:'cohort study',snapshot:'cross-sectional study',casecontrol:'case-control study'})[v.sampling]||'study';
      const topic=v.purpose==='observed'?'compares treatments chosen in clinical care':'examines the association between exposure and outcome';
      opening='This observational '+kind+' '+topic+'.';
    }else if(v.purpose==='prediction'){
      const task={develop:'develops a prediction model',update:'updates an existing prediction model',validate:'evaluates an existing prediction model in new patients',compare:'compares prediction models'};
      if(task[v.prediction])opening='This study '+task[v.prediction]+'.';
    }else if(!opening){
      const measure={binary:'a binary outcome',continuous:'a continuous outcome',survival:'a time-to-event outcome',other:'the primary outcome'}[v.outcome];
      opening=v.study_type==='single'?'This study estimates '+(['binary','continuous'].includes(v.outcome)?'one population percentage or mean.':'an outcome in one population.'):
        'This study compares '+measure+' across '+(v.study_type==='comparison'?'two groups.':'study conditions.');
    }
    const source={existing:'The number of participants in the existing dataset is fixed.',review:'The number of records to review can still be chosen.',mixed:'Existing observations can be supplemented with new data.',limited:'Recruitment is limited.',subsequent:'Earlier findings inform the design of the next study.'};
    const aim=s.obs(v)&&v.goal==='fixed'&&['model','matching','weighting'].includes(v.adjustment)?
      'The aim is to assess how precisely the association can be estimated after adjustment for potential confounders.':goals[v.goal];
    if(s.narrative(v))return opening+' '+(s.done(v)?'The assessment considers the scope and limitations of the evidence obtained.':v.purpose==='qualitative'?'The sampling rationale considers which perspectives are needed.':'The available evidence depends on the eligibility criteria and search.');
    const origin={research:'The observations come from a research study.',routine:'The observations were collected during routine care.',administrative:'The observations come from administrative or insurance records.',registry:'The observations come from a registry.',several:'Data from several sources are combined.'};
    const known=s.records(v)?origin[v.origin]:'';
    if(s.obs(v)&&v.data_source==='existing'&&!s.done(v)){
      const mission=v.purpose==='observed'?'compare treatments chosen in clinical care':'investigate a new research question';
      const design={cohort:'cohort study',snapshot:'cross-sectional study',casecontrol:'case-control study'}[v.sampling]||'study';
      const data={research:'an existing research dataset',routine:'routine clinical records',administrative:'administrative records',registry:'registry data',several:'data from several sources'}[v.origin]||'existing data';
      opening='This observational '+design+' uses '+data+' to '+mission+'.';
      return opening+' The sample size is fixed. '+aim;
    }
    const timing=v.timing==='baseline'?'Only participant characteristics and data completeness were examined before planning this analysis.':'';
    return [opening,s.done(v)?'The results for this question are already available.':source[v.data_source],known,timing,aim].filter(Boolean).join(' ');
  }
  function advice(v){
    const s=study();
    if(s.narrative(v)&&s.done(v))return 'Describe the selection decisions, evidence obtained, limitations and the conclusions that the material supports.';
    if(s.done(v))return 'The results are known. Describe the original rationale, planned and achieved counts, estimates, intervals and potential bias. Power calculated from the observed effect adds no independent evidence.';
    if(s.narrative(v))return v.purpose==='qualitative'?'Explain how selection and the range of perspectives will provide enough information to answer the question.':'Explain how eligibility, the search and differences between studies determine what can be learned.';
    if(v.purpose==='prediction'&&!s.fixed(v))return 'Specify whether the model will be developed, updated, compared or tested in new patients. Consider model complexity, events and the precision of performance measures.';
    if(s.pilot(v))return 'Start with the practical uncertainty and the criteria for proceeding. Choose a sample that can inform that decision.';
    if(v.timing==='unsure'||v.data_source==='unsure')return 'Check which observations can still be added and whether the results have been examined. Save what is known and revisit this decision with your supervisor.';
    const start=s.capped(v)?(v.data_source==='existing'?'For this new question, explain how the fixed sample was obtained. ':'State the recruitment limit and its source. '):
      v.data_source==='mixed'?'Check comparability and duplicate records before deciding how many more observations to collect. ':
      v.data_source==='review'?'Choose how many records to examine before inspecting the results. ':'';
    const guide={
      fixed:'Start with the margin of error you would find useful. Then estimate the expected confidence interval width with the usable sample.',
      fixed_power:'Specify an effect independently of these results. Calculate how often the planned test would detect it.',
      fixed_mde:'Choose power and an error probability. Find the smallest difference the analysis could reliably detect and compare it with a meaningful difference.',
      fixed_both:'Examine the expected interval width and the power at an independently justified effect. Compare both with the targets.',
      precision:'Specify a useful margin of error and confidence level before determining how many observations are needed.',
      testing:'Choose a meaningful target difference and specify the test, error probability and power.',
      both:'Calculate the requirements for power and precision separately. Check that the selected sample satisfies both.',
      unsure:'For estimation, start with the margin of error. For a test, start with the difference that matters. See the worked example below.',
      other:'Explain which design specific criterion determines the amount of information needed.'
    };
    return start+(guide[v.goal]||'')+(s.obs(v)?' Account for group sizes and the planned adjustment.':'');
  }
  const mainFields=new Set(['question','design','source_counts','clinical','variation','precision_target','confounders','analysis','software','precision','power','planning','detectable','counts','conclusion','bias','references','method_sources']);
  function primary(field,v){
    const [id,,,,type]=field;
    if(v.plan_level==='advanced'||type?.startsWith('feature:'))return true;
    if(study().narrative(v))return true;
    if(study().trial(v))return ['question','outcome_detail','design','clinical','planning','variation','analysis','software','power','counts','recruitment','conclusion','references','method_sources'].includes(id);
    if(type==='scenario'&&!['evidence_context','exposure_mix','sampling_details','assumptions_adjustment','continuous_effect'].includes(id))return true;
    if(id==='recruitment')return !study().fixed(v)&&!study().done(v);
    if(id==='progression'||id==='outcome_detail'&&!study().obs(v))return true;
    return mainFields.has(id);
  }
  function wording(v,words,formats){
    const s=study(), fixed=s.fixed(v), done=s.done(v), compact=v.plan_level!=='advanced';
    function ask(k,name,q,help,format=help){words[k]=[name,help,'',q];formats[k]=format;}
    if(s.narrative(v)){
      ask('design','Selection strategy','How were the sources or participants selected?','Describe eligibility, selection and the range of evidence or perspectives sought.');
      ask('conclusion','Interpretation','What can this material establish, and where might information be missing?','Discuss limitations, possible missing perspectives and the scope of the findings.');
      return;
    }
    if(!s.trial(v)){
      ask('software','Methods and software','How could someone reproduce the assessment?','Give the procedure, software version, inputs and any rounding. Cite the method below. If a method is still needed, describe the outstanding question.');
      if(!done&&!s.pilot(v)&&!AdvancedPlan.complex(v)&&!s.descriptive(v))ask('variation','Evidence and assumptions','Which assumptions are needed, and what supports them?','Distinguish measured values from assumptions. Identify evidence for outcome rates, variability or other parameters and explain how uncertainty affects the assessment.');
    }
    if(!done&&s.obs(v)&&!s.fixed(v))ask('recruitment','Missing observations','How will nonresponse and missing measurements affect the usable sample?','Explain how recruitment or record selection accounts for expected losses and possible bias.');
    if(compact&&!s.trial(v)){
      if(s.obs(v))ask('question','Research question',done?'Which association was investigated, in whom and over what period?':'What association will you investigate, in whom and over what period?','Define the population, exposure, reference group, outcome, assessment time and measure of association. State whether the aim is descriptive or causal.');
      if(s.records(v))ask('source_counts','Data source and eligibility','How was the dataset assembled, and which observations are eligible?','Give the original population, dates, source, eligibility rules and unique count. State what was known when this question was chosen. For routine records describe coding, linkage and duplicates.');
      ask('design','Study design',s.records(v)?'Which design and sampling method produced these observations?':'How will the observations be selected and compared?', 'Identify the independent unit and any matching, clustering or repeated measurements. Explain how selection affects interpretation.');
      if(s.obs(v)){
        ask('confounders','Confounding and adjustment','Which characteristics will you account for, and how could this affect the estimate and its precision?','Explain how each characteristic relates to exposure and outcome. Describe overlap and how the calculation represents the adjustment. Identify simplifications and any further checks needed.');
        if(v.sampling==='casecontrol')ask('variation','Exposure assumptions','What exposure frequency is expected among controls?','Give supporting evidence and the number of controls per case. For matched sets, consider expected discordance.');
      }
      if(fixed||done)ask('counts','Available sample','How many observations are usable, and how are they distributed?','Give unique participants, exclusions, missing measurements and group or event counts when known. Distinguish records from people. Compare planned and achieved numbers when results are available.');
      if(!done&&!s.pilot(v))ask('conclusion','Interpretation','What can the sample establish, and would other plausible assumptions change that conclusion?','Compare the assessment with the original criterion. Give an alternative scenario and its consequences. Explain what uncertainty remains.');
      ask('bias','Potential bias','What could distort the estimate even if it is precise?','Consider selection, measurement, missing data and residual confounding. Explain their likely consequences.');
    }
    if(s.obs(v)&&!fixed&&!done){
      ask('counts','Analysis sample','How many observations are needed, and how are they distributed?','Specify group sizes, exposure frequency and event counts. Explain how the calculation accounts for the intended adjustment and any loss of observations.');
    }
    if(!done&&s.obs(v)&&v.sampling==='casecontrol'){
      ask('design','Case and control selection','How are cases and controls identified?','Give the source population, outcome criteria, matching, number of controls per case, and the timing and definition of exposure.');
    }
    if(!done&&v.purpose==='diagnostic'){
      ask('precision_target','Desired precision','Which confidence levels and margins would be useful for sensitivity and specificity?','Set separate targets for patients with and without the condition.');
      ask('accuracy','Expected accuracy','Which values of sensitivity, specificity and prevalence are plausible?','Give the evidence and consider uncertainty in the reference standard.');
    }
    if(!done&&s.descriptive(v))ask('question','Research question','Which quantity will you estimate, for whom and over what period?','Define the population, outcome, denominator, setting and time period.');
    if(!done&&v.purpose==='prediction'){
      ask('outcome_detail','Outcome ascertainment','How will outcomes be measured, including incomplete follow-up?','State the prediction horizon and handling of missing observations or censoring.');
    }
    if(!done&&v.purpose==='laboratory'){
      ask('clinical','Meaningful difference','Which difference between conditions would matter scientifically?','Give the measurement units and the biological or experimental rationale.');
      ask('conclusion','Interpretation','What could the experiment establish under alternative assumptions?','Address variability, independent replication and the limits of generalization.');
    }
    if(!done&&s.pilot(v)){
      ask('precision_target','Decision criterion','What level of uncertainty would allow a decision about proceeding?','Relate a useful margin or probability of detecting a practical problem to the feasibility objective.');
    }
    if(!done&&v.purpose==='unsure')ask('question','Provisional question','What would you like to learn, and about whom or what?','Describe what is already known and which design decisions need advice.');
    if(v.goal==='unsure'||v.goal==='other'){
      ask('counts','Study size rationale','What determines how much information is available or needed?','Describe constraints, observations and a suitable decision criterion. Identify any unresolved choice.');
    }
    if(!done&&s.fixed(v)&&s.obs(v)&&v.goal!=='fixed_mde'&&s.power(v)){
      ask('planning','Meaningful comparison','Which association will you use to assess power, and why?','Specify an independently justified value on the scale of the planned analysis.');
    }
    if(s.precision(v)&&!s.pilot(v))ask('precision',fixed?'Attainable precision':'Precision calculation',fixed?'What margin or interval width is attainable with the available observations?':'How many observations would meet the precision target?','Give the method and result in the original units. Compare with the intended margin. An expected width is an approximation, not a guarantee.');
    if(v.goal==='fixed_mde')ask('power','Statistical criteria','Which power and error probability will define reliable detection?','Give the test, significance level, sidedness and desired power before assessing the smallest detectable difference.');
    if(done){
      ask('conclusion','Interpretation and limitations','Which claims do the results support?','Compare the estimate and interval with meaningful values. Explain what uncertainty or bias could change the conclusion.');
      if(s.obs(v))ask('clinical','Meaningful association','Which magnitude of association would change interpretation?','Explain the scientific or clinical threshold independently of the observed result.');
      if(v.purpose==='feasibility')ask('estimate','Feasibility results','Which feasibility estimates and intervals informed the decision?','Compare each result with the original progression criteria.');
      if(v.purpose==='laboratory')ask('counts','Experimental units','How many independent units were included and analyzed?','Distinguish independent replicates, repeat measurements and exclusions.');
      ask('design','Study design','How were the participants selected and measurements obtained?','Describe the sampling, groups, timing, independent units and limitations of the data.');
      if(s.obs(v))ask('confounders','Adjustment','Which characteristics were accounted for, and how might residual differences affect the result?','Describe adjusted and unadjusted estimates, their intervals and the rationale for adjustment.');
      if(v.purpose==='diagnostic')ask('accuracy','Test performance','What were the sensitivity and specificity and their confidence intervals?','Give the test threshold, reference standard, denominators and missing results.');
      if(v.purpose==='prediction')ask('model_size','Predictive performance','Which model was assessed, and how precisely was performance estimated?','Describe the model, events, calibration, discrimination and assessment data.');
    }
  }
  // One narrative across preview, plain text, PDF and Word. Keep the answer IDs for review and recovery.
  const paragraphs=[
    [['question','population','intervention','comparator','outcome_detail'],['design','source_counts','evidence_context','sampling_details','initiation','survey','test','predict','unit']],
    [['scale','expected','clinical','planning','variation','evidence_review','precision_target'],['confounders','exposure_mix','assumptions_adjustment','overlap','progression']],
    [['original','counts','recruitment','resources','limited','supplement'],['analysis','software','power'],['precision','detectable','estimation_counts','sensitivity']],
    [['estimate','conclusion','bias']]
  ];
  function compose(v,article,groups,active){
    const s=study();
    const titles=s.done(v)?['Research question and study design','Original assumptions','Sample and methods','Results and interpretation']:
      s.narrative(v)?['Research question and design','Sources','Selection and analysis','Interpretation']:
      ['Research question and study design','Assumptions and evidence',s.pilot(v)?'Feasibility assessment':s.fixed(v)?'Available sample and precision or power':'Sample size justification','Interpretation'];
    if(s.fixed(v))titles[2]='Assessment of the available sample';
    if(s.pilot(v)&&!s.done(v))titles[3]='Decision about proceeding';
    if(v.purpose==='diagnostic'&&!s.done(v))titles[1]='Accuracy and precision';
    if(v.purpose==='prediction'&&!s.done(v))titles[1]='Model and performance criteria';
    if(v.purpose==='laboratory')titles[0]='Research question and experimental design';
    if(s.done(v)&&s.narrative(v))titles[2]='Selection and analysis';
    const blocks=paragraphs.map(group=>group.map(row=>[...row]));
    if(s.narrative(v))blocks[2]=[['counts'],['analysis']];
    if(s.done(v)){
      blocks[1][0].push('original');
      blocks[2][0]=blocks[2][0].filter(k=>k!=='original');
    }
    const all=new Map();
    for(const [index,[,definitions]] of groups.entries()){
      for(const field of definitions){
        const id=field[0];
        if(['references','method_sources'].includes(id)||!active(field,v)||!v[id].trim())continue;
        all.set(id,v[id].trim());
        if(!paragraphs.flat(2).includes(id))blocks[index].push([id]);
      }
    }
    const sizing=StudySizing.result(v);
    const total=all.size+Number(Boolean(sizing.report));
    const intro=document.createElement('p');
    if(total)intro.textContent=introduction(v);
    else {intro.className='report-empty';intro.textContent='Your report will appear here as you write. Use complete sentences so the paragraphs can be read together.';}
    article.append(intro);
    for(const [index,rows] of blocks.entries()){
      const section=document.createElement('section'),heading=document.createElement('h3');
      heading.textContent=titles[index];section.append(heading);
      for(const ids of rows){
        if(index===2&&ids[0]==='precision'&&sizing.report){
          const p=document.createElement('p');p.textContent=sizing.report;section.append(p);
        }
        const p=document.createElement('p');
        for(const id of ids){
          if(!all.has(id))continue;
          if(p.childNodes.length)p.append(' ');
          const span=document.createElement('span'),answer=all.get(id);
          span.dataset.reportField=id;
          span.textContent=answer;
          p.append(span);
          if(!/[.?!…]["”)]?$/.test(answer))p.append('.');
        }
        if(p.childNodes.length)section.append(p);
      }
      if(section.children.length>1)article.append(section);
    }
    return sizing;
  }
  function review(v,groups,active,words){
    const box=document.getElementById('settings-changed'),list=document.getElementById('changed-list');
    list.replaceChildren();
    for(const [,defs] of groups)for(const field of defs){
      const [id,title]=field;
      const el=document.getElementById('field-'+id);
      const review=Boolean(v.review_context&&active(field,v)&&v[id].trim());
      el.classList.toggle('needs-review',review);
      if(!review)continue;
      const button=document.createElement('button');
      button.type='button';button.textContent=words[id]?.[0]||title;
      button.onclick=()=>{
        if(el.hidden)document.getElementById('advanced-plan').open=true;
        el.closest('details').open=true;
        setTimeout(()=>document.getElementById(id).focus(),30);
      };
      list.append(button);
    }
    if(v.review_context&&StudySizing.hasData(v))list.append(' Check any retained numerical inputs and calculations.');
    if(v.review_context&&v.calculation_records&&v.calculation_records!=='[]')list.append(' Check saved calculator results.');
    box.hidden=!v.review_context;
  }
  function example(){
    return {
      plan_basis:'cohort',plan_title:'Sleep difficulties and pain relief in an existing cohort',
      purpose:'association',data_source:'existing',origin:'research',timing:'baseline',sampling:'cohort',adjustment:'model',study_type:'comparison',outcome:'binary',goal:'fixed',
      question:'This secondary analysis examines whether adults with painful diabetic neuropathy who experience sleep difficulties before treatment are less likely to achieve pain relief at four weeks. Sleep difficulties mean at least three nights of difficulty sleeping in the previous week. Relief means a reduction of at least 30% in average pain score.',
      design:'Each patient in this hypothetical cohort started the same treatment in 2024 and contributes one observation.',
      source_counts:'The cohort closed after enrolling 200 eligible patients. Only baseline characteristics and data completeness were examined before specifying this question.',
      counts:'Sleep information was missing for 20 patients. All 180 remaining patients have a pain score at four weeks. Of these, 72 reported sleep difficulties and 108 did not.',
      clinical:'A deficit of 15 percentage points would mean 15 fewer patients with relief per 100 treated, enough in this example to warrant further investigation.',
      precision_target:'A margin of 10 percentage points would allow an interval centred on a 15 point deficit to exclude zero.',
      variation:'The assumed relief rates for milder and more severe pain are illustrative and were chosen independently of the observed outcomes.',
      confounders:'Baseline pain severity may influence both sleep and subsequent relief. The milder category comprises scores below 7 on a 0 to 10 scale. The more severe category comprises scores of 7 to 10. There are relatively few patients with sleep difficulties in the milder category, which limits precision.',
      analysis:'Within each severity category, the percentage with relief among patients without sleep difficulties is subtracted from the percentage among those with difficulties. The two differences receive equal weight because the categories are equally frequent.',
      software:'The report calculator uses independent binomial variances with fixed group counts and weights.',
      precision:'Even an estimated deficit of 15 percentage points could be compatible with no association.',
      conclusion:'If relief occurs in 50% of patients in all four groups, the margin rises to 16.7 percentage points. Neither scenario meets the precision target.',
      bias:'Missing sleep data could distort the comparison if missingness depends on sleep and subsequent relief. Grouping severity into two categories may leave residual confounding.',
      references:'Hypothetical teaching cohort. The threshold, rates and precision target are illustrative.',
      method_sources:'Tamasi (2026), Chapter 7. How does adjustment for confounding affect sample size?',
      ...StudySizing.example()
    };
  }
  return {primary,wording,advice,compose,review,example};
})();
