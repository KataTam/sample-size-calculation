/* Original teaching decision aid; software licensed under MIT. */
(function(root){
'use strict';
const fields = [
 ['aim','What is the main purpose of your study?',[
  ['treatment','Compare the effects of treatments or interventions'],['association','Study an association between an exposure and an outcome'],
  ['prevalence','Estimate how common a condition is at a defined time'],['incidence','Estimate new events or risk over time'],
  ['diagnostic','Evaluate a diagnostic test against a reference standard'],['prediction','Develop or evaluate predictions for individual patients'],
  ['feasibility','Assess whether a future study is feasible'],['qualitative','Understand experiences or processes'],['synthesis','Combine results from existing studies'],['unsure','I am still defining the question']]],
 ['question','What question should the study answer?',null],
 ['data','Which data could you use?',[['new','Collect new data'],['review','Choose how many existing records to review'],['existing','Use a fixed dataset for a new question'],['completed','Appraise results already obtained for this question'],['mixed','Combine existing and new data'],['unsure','Not yet decided']]],
 ['structure','How are the observations related?',[['independent','One outcome per independent participant or unit'],['paired','Two measurements on each person'],['matched','Matched pairs of different people'],['repeated','More than two measurements per person'],['clustered','People or units grouped within practices, wards, schools or cages'],['both','Repeated observations within clusters'],['unsure','Not yet clear']]],
 ['outcome','What is the primary outcome?',[['binary','An event: yes or no'],['continuous','A numerical measurement or score'],['ordinal','Ordered categories, such as mild, moderate and severe'],['nominal','Unordered categories, such as discharge destination'],['time','Time until an event'],['count','Number of events'],['qualitative','Interview or other qualitative material'],['unsure','Not yet decided']]],
 ['definition','How will you define or measure the outcome, and when?',null],
 ['groups','What will you compare?',[['one','One population or a single group over time'],['two','Two groups or conditions'],['many','Three or more groups or conditions'],['gradient','A change per unit of exposure'],['unsure','Still deciding']],['treatment','association']],
 ['adjust','Will you adjust for other variables?',[['no','No adjustment'],['baseline','Adjust for the baseline value'],['other','Adjust for other prespecified variables'],['unsure','Still deciding']],['treatment','association']],
 ['effect','How will you express the difference in response?',[['difference','Absolute difference in percentages'],['ratio','Risk ratio'],['odds','Odds ratio'],['unsure','Still deciding']],['binary']],
 ['allocation','Could researchers allocate the intervention?',[
  ['individual','Yes, randomize individual participants or independent units'],['cluster','Yes, randomize whole clusters'],['nonrandom','Yes, but allocation would not be randomized'],['observed','No, treatment or exposure is determined outside the study'],['unsure','Not yet decided']],['treatment']],
 ['comparison','How would treatments be compared?',[
  ['parallel','Different groups receive different treatments'],['crossover','The same people receive both treatments in successive periods'],['beforeafter','Measurements before and after one intervention'],['unsure','Not yet decided']],['treatment']],
 ['claim','What conclusion should the comparison support?',[
  ['superiority','Whether treatments differ (superiority)'],['noninferiority','Whether the new treatment is not worse by more than a justified margin'],['equivalence','Whether the difference lies within justified equivalence margins'],['unsure','Not yet decided']],['treatment']],
 ['crossover','Are the condition and effects suitable for a crossover comparison?',[
  ['yes','The condition is sufficiently stable, effects are reversible, and carryover can be controlled'],['no','One or more of these conditions is not met'],['unsure','This needs assessment']],['crossover']],
 ['sampling','How would participants be selected and outcomes assessed?',[
  ['cohort','Identify an eligible population and assess subsequent outcomes'],['casecontrol','Select people with and without the outcome, then assess earlier exposure'],['snapshot','Assess exposure and outcome at a defined time'],['unsure','Not yet decided']],['association']],
 ['reference','Is there a suitable reference standard for the target condition?',[
  ['yes','Yes, it can be applied appropriately to the study participants'],['no','No suitable reference standard is available'],['unsure','This needs assessment']],['diagnostic']],
 ['method','Which primary analysis would you choose and why?',null],
 ['prediction','What will you do with the prediction model?',[
  ['develop','Develop a new model or update an existing model'],['validate','Evaluate an existing model in new patients'],['compare','Compare the predictive performance of different models or features'],['unsure','Not yet decided']],['prediction']]
];
function relevant(field,a){
 const scope=field[3];
 if(field[0]==='question')return true;
 if(scope?.[0]==='binary')return a.outcome==='binary'&&['association','treatment'].includes(a.aim)&&a.groups!=='one';
 if(!scope) return !['qualitative','synthesis','unsure'].includes(a.aim) || ['aim','data'].includes(field[0]);
 if(field[0]==='sampling'&&a.aim==='treatment'&&a.allocation==='observed')return true;
 if(scope[0]==='crossover')return a.aim==='treatment'&&a.comparison==='crossover';
 return scope.includes(a.aim);
}
const links={
 tests:['Choosing a statistical test with examples in R and other software','https://stats.oarc.ucla.edu/other/mult-pkg/whatstat/'],
 size:['When to plan sample size','../book/clinical-question.html#observational-size'],
 fixed:['Check usable records and precision','../book/estimation-planning.html#dataset-reuse'],
 power:['Assess a fixed sample','../book/curves.html#available-sample'],
 results:['Appraise the conclusion','../book/reporting.html#appraise-conclusions'],
 chapter:['Study-design guide','../book/study-designs.html'],
 report:['Prepare a sample size calculation report','../book/reporting.html#activity-assumptions_report'],
 binary:['Two independent groups: binary outcome','../two_proportions/'],
 means:['Two independent groups: continuous outcome','../two_means/'],
 prevalence:['Estimate a population percentage','../book/estimation-planning.html#activity-prevalence'],
 pilot:['Pilot retention and precision','../book/estimation-planning.html#activity-pilot_feasibility'],
 cdc:['CDC: cohort and case-control design considerations','https://www.cdc.gov/field-epi-manual/php/chapters/design-conduct-analyze-field-studies.html'],
 consort:['SPIRIT–CONSORT: trial protocol and reporting guidance','https://www.consort-spirit.org/'],
 strobe:['STROBE: observational reporting guidance','https://www.strobe-statement.org/'],
 stard:['Bossuyt et al. (2015): STARD diagnostic-accuracy reporting','https://www.bmj.com/content/351/bmj.h5527'],
 riley:['Riley et al. (2020): prediction-model development sample size','https://www.bmj.com/content/368/bmj.m441'],
 tripod:['TRIPOD+AI: prediction-model reporting guidance','https://www.tripod-statement.org/'],
 paired:['Candel and van Breukelen (2023): trial designs and efficient planning','https://doi.org/10.1016/j.ajcnut.2023.02.013'],
 cluster:['Hayes and Bennett (1999): cluster-randomized trial sample size','https://doi.org/10.1093/ije/28.2.319']
};
function recommend(a){
 a=Object.fromEntries(fields.filter(f=>relevant(f,a)).map(f=>[f[0],a[f[0]]]));
 const r={title:'A more specific research question would help',why:[],decisions:[],planning:[],resources:['chapter','report']};
 const clustered=['clustered','both'].includes(a.structure),paired=['paired','matched','repeated','both'].includes(a.structure);
 const observational=()=>{
  const types={cohort:['Cohort study','You would identify a population and assess subsequent outcomes. Existing records can support a retrospective cohort when they establish this sequence.'],casecontrol:['Case-control study','Selection starts with outcome status, followed by assessment of earlier exposure. Controls should represent the population that produced the cases.'],snapshot:['Cross-sectional study','Exposure and outcome are assessed at a defined time. Establishing which came first may be difficult.']};
  if(types[a.sampling]){[r.title]=types[a.sampling];r.why.push(types[a.sampling][1]);}
  else {r.title='An observational comparison';r.decisions.push('A cohort follows an eligible population over time; a case-control study samples by outcome status; a cross-sectional study assesses a defined time. The sampling strategy should follow your question and available data.');}
  r.planning.push('Planning should match the association measure, event and exposure frequencies, confounder adjustment and intended analysis.');
  r.resources.push('cdc','strobe');
 };
 switch(a.aim){
 case 'treatment':
  if(a.allocation==='observed'){
   observational();r.title='Observational treatment comparison: '+r.title.toLowerCase();r.why.push('Treatment is determined outside the study. A cohort approach may suit a question about subsequent outcomes; eligibility and time zero should be comparable across groups.');
   r.decisions.push('Treatment selection and confounding need an explicit strategy. The sampling structure and timing determine the specific observational design.');r.resources.push('cdc','strobe');
  }else if(a.allocation==='nonrandom'){
   r.title='Nonrandomized intervention study';r.why.push('Researchers allocate the intervention without randomization.');r.decisions.push('A suitable concurrent comparison, controlled before–after design or interrupted time series may strengthen the design. The choice depends on the intervention, timing and available comparison data.');
  }else if(['individual','cluster'].includes(a.allocation)){
   r.title=a.allocation==='cluster'?'Cluster-randomized trial':'Individually randomized parallel-group trial';
   r.why.push(a.allocation==='cluster'?'Whole clusters would be randomized. Planning needs enough independent clusters.':'Random allocation can support a treatment-effect comparison when feasible, ethical and consistent with the intended question.');
   if(a.comparison==='crossover'){
    if(a.crossover==='yes'){r.title=a.allocation==='cluster'?'Cluster-randomized crossover trial':'Randomized crossover trial';r.why.push('The same participants or clusters receive treatments in successive periods. Treatment order should be randomized and period and carryover effects addressed.');}
    else {r.title='A parallel-group randomized trial may be more suitable';r.decisions.push('A crossover recommendation needs a sufficiently stable condition, reversible effects and adequate control of carryover. These requirements remain unresolved or are not met.');}
   }
   if(a.comparison==='beforeafter'){
    r.title='The proposed comparison and randomization need clarification';r.decisions.push('Before and after measurements alone do not define a randomized comparison. A concurrent randomized control group can help separate treatment effects from changes over time.');
   }
   r.resources.push('consort');
  }else {r.title='Treatment-comparison design still to be decided';r.decisions.push('Whether intervention allocation is feasible and ethical is the first decision. Randomization, observational comparison and nonrandomized intervention studies require different approaches to bias.');}
  if(['noninferiority','equivalence'].includes(a.claim)){r.planning.push(`${a.claim==='equivalence'?'Equivalence':'Noninferiority'} requires justified margins and a method matched to that hypothesis. The planned analysis should evaluate the specified margin directly.`);}
  else if(a.claim==='superiority')r.planning.push('A superiority comparison needs a justified target difference, outcome variability or event probabilities, and a planned analysis.');
  else r.decisions.push('The intended superiority, noninferiority or equivalence claim should be decided before selecting a calculation.');
  break;
 case 'association': observational();break;
 case 'prevalence':r.title='Cross-sectional prevalence study';r.why.push('The aim is to estimate the percentage with a condition at a defined time in a specified population.');r.decisions.push('Sampling and case definitions should support a representative estimate. Outcome-based case-control sampling does not directly estimate population prevalence.');r.planning.push('A desired confidence-interval width can guide sample size.');r.resources.push('strobe');if(a.structure==='independent'&&a.outcome==='binary')r.resources.push('prevalence');break;
 case 'incidence':r.title='Cohort study of incidence or risk';r.why.push('New events require an at-risk population and an observation period. A cohort can be assembled prospectively or from suitable existing records.');r.planning.push('Planning should account for event frequency, follow-up, censoring and the chosen measure: cumulative risk, incidence rate or time to event.');r.resources.push('cdc','strobe');break;
 case 'diagnostic':r.title='Diagnostic-accuracy study';r.why.push('The index test is compared with a reference assessment of the target condition in an appropriate clinical population.');if(a.reference!=='yes')r.decisions.push('The reference standard needs resolution before this design can provide interpretable sensitivity and specificity.');r.planning.push('Sensitivity requires enough reference-positive participants and specificity enough reference-negative participants. Sampling, verification and desired precision affect recruitment.');r.resources.push('stard');break;
 case 'prediction':r.title={develop:'Prediction-model development or updating study',validate:'External evaluation of a prediction model',compare:'Comparative prediction-model study'}[a.prediction]||'Prediction-model study';r.why.push('The aim concerns predictions for individuals. The target outcome, prediction time and intended population determine how data should be collected.');r.decisions.push('Predictors must be available at the intended prediction time. Development and evaluation data should avoid patient overlap; repeated recordings from one patient should stay together.');r.planning.push(a.prediction==='develop'?'Planning depends on candidate predictor parameters, outcome frequency, expected performance and overfitting.':'Planning should target precision of the intended performance measures; model comparisons on the same patients are paired.');r.resources.push('tripod');if(a.prediction==='develop')r.resources.push('riley');break;
 case 'feasibility':r.title='Pilot or feasibility study';r.why.push('Recruitment, retention, acceptability or another process is the primary objective. Randomization is useful when feasibility of trial procedures is part of the question.');r.planning.push('Prespecified feasibility outcomes, progression criteria and useful precision should guide the sample size.');r.resources.push('pilot');break;
 case 'qualitative':r.title='Qualitative study or mixed-methods component';r.why.push('Experiences and processes can be investigated through interviews, observations or other qualitative approaches.');r.planning.push('Sampling should fit the methodology, diversity of perspectives and information needed.');break;
 case 'synthesis':r.title='Evidence synthesis';r.why.push('A systematic review can organize existing evidence; meta-analysis is appropriate when studies and effect estimates can be combined meaningfully.');r.planning.push('The eligible evidence, heterogeneity, dependence between estimates and intended synthesis method determine what can be learned.');break;
 default:r.decisions.push('A clear population, question and intended outcome would allow a more informative design suggestion. PICO can help formulate a treatment-comparison question.');
 }
 if (['review','existing','mixed','completed'].includes(a.data)) {
  r.decisions.push('Check eligibility, selection, timing, missingness and permission to use the records. Are the exposure and outcome measurements suitable for the question?');
 }
 if(clustered||a.allocation==='cluster') {r.planning.push('Cluster dependence should enter both analysis and sample size planning through the number and sizes of clusters and their within-cluster correlation.');r.resources.push('cluster');}
 if(paired||a.comparison==='crossover') {r.planning.push('Paired or repeated observations require their correlation to be reflected in the analysis and planning. The number of measurements differs from the number of independent participants.');r.resources.push('paired');}
 if(a.outcome==='qualitative'&&!['qualitative','synthesis','unsure'].includes(a.aim))r.decisions.push('Qualitative material may complement this study, but the quantitative outcome and intended comparison still need definition.');
 if(a.structure==='unsure')r.decisions.push('The independent unit and any paired or clustered observations still need to be identified.');
 if(['time','count'].includes(a.outcome))r.planning.push('The calculation should match the time-to-event or count analysis, follow-up and distributional assumptions.');
 if(['prevalence','incidence','diagnostic'].includes(a.aim)&&['continuous','qualitative'].includes(a.outcome))r.decisions.push('The stated aim needs a defined event or condition. Clarify whether the primary outcome should instead be a continuous measurement or a qualitative question.');
 if (!['qualitative','synthesis','unsure'].includes(a.aim)) {
  if (a.data==='review' || a.data==='mixed') {
   r.planning.unshift('Decide how many records to sample or supplement before examining the association. Justify the target precision or power, the sampling method and any allowance for missing measurements.');
   r.resources.push('size');
  } else if (a.data==='existing') {
   r.planning.unshift('Explain how many usable records or events are available. For the new question, assess attainable precision or power at effects justified independently of the results. Treat any calculated requirement as a feasibility check.');
   r.resources.push('fixed','power');
  } else if (a.data==='completed') {
   r.planning=['Review how the sample was obtained, the methods originally planned and any deviations. Interpret the estimate and confidence interval against a meaningful threshold. Consider bias and confounding. Avoid recalculating power from the observed effect.'];
   r.resources=['results','size',...r.resources.filter(key=>!['report','binary','means','prevalence','pilot'].includes(key))];
  }
 }

 r.methods=analyses(a);
 if(r.methods.length)r.resources.push('tests');
 const simple=a.aim==='treatment'&&a.allocation==='individual'&&a.comparison==='parallel'&&a.structure==='independent'&&a.claim==='superiority'
  &&['binary','continuous'].includes(a.outcome)&&(!a.groups||a.groups==='two')&&(!a.adjust||a.adjust==='no')&&(!a.effect||a.effect==='difference');
 const ready=simple&&a.groups==='two'&&a.adjust==='no'&&(a.outcome==='continuous'||a.effect==='difference');
 if(a.data==='completed')r.fit='Appraisal only. Compare the planned method with the reported estimate and interval.';
 else if(a.data==='existing'){
  r.fit='Fixed sample. Assess attainable precision or power for a justified effect before analysis.';
  r.resources=r.resources.filter(k=>!['prevalence','pilot'].includes(k));
 }else if(simple){
  r.fit=(ready?'Core method available. ':'Possible starting point. ')+(a.outcome==='binary'?'The two proportions calculator assumes an unadjusted comparison of percentages.':'The two means calculator assumes a pooled two-sample t-test with a common SD.')+' Check that there are two independent groups with equal allocation. An adjusted model needs its own justification.';
  r.resources.push(a.outcome==='binary'?'binary':'means');
 }else if(r.resources.includes('prevalence'))r.fit='The prevalence activity uses a precision target for an independent sample. Check the sampling assumptions.';
 else if(r.resources.includes('pilot'))r.fit='The pilot example covers precision for retention. Check that this matches the feasibility outcome.';
 else if(a.aim==='qualitative')r.fit='Discuss the sampling strategy and the information needed for the qualitative analysis.';
 else if(a.aim==='synthesis')r.fit='Assess the available studies and the precision of the planned synthesis.';
 else if(!a.aim||!a.structure||!a.outcome||[a.aim,a.structure,a.outcome].includes('unsure'))r.fit='Still open. Specify the question, outcome and independent units to narrow the options.';
 else r.fit='Use a method tailored to this design. A simple two group calculation alone cannot establish the sample size for this analysis.';
 if(!['qualitative','synthesis','unsure'].includes(a.aim)){
  if(typeof a.definition!=='string'||!a.definition.trim())r.decisions.push('State the units or event rule and the assessment time.');
  if(!a.structure)r.decisions.push('Identify which observations are independent.');
  if(a.comparison==='parallel'&&a.groups==='one')r.decisions.push('A parallel comparison needs at least two groups. Clarify the number of groups before choosing the method.');
  if(a.comparison==='beforeafter'&&a.structure==='independent')r.decisions.push('Check whether the same people contribute both measurements. Independent samples at two times need a different analysis from paired data.');
  if(a.aim==='association'||a.allocation==='observed')r.decisions.push('Identify confounders before choosing adjustment variables. An unadjusted comparison alone may be misleading.');
 }
 r.resources=[...new Set(r.resources)];return r;
}
function analyses(a){
 const o=a.outcome, one=a.groups==='one', many=a.groups==='many', slope=a.groups==='gradient';
 const adjusted=['baseline','other'].includes(a.adjust);
 if(['qualitative','synthesis','unsure'].includes(a.aim)||!o||['qualitative','unsure'].includes(o))return [];
 const cluster=['clustered','both'].includes(a.structure)||a.allocation==='cluster';
 const paired=['paired','matched'].includes(a.structure)||a.comparison==='beforeafter';
 const caution=cluster||paired||a.structure==='repeated'?' Use an analysis and interval that account for dependence.':'';
 if(a.aim==='diagnostic')return ['Estimate sensitivity and specificity against a suitable reference standard, with separate confidence intervals.'+caution];
 if(a.aim==='prediction')return ['Assess calibration and discrimination with validation appropriate to the outcome. Plan around the model parameters and available events.'+caution];
 if(a.aim==='feasibility')return ['Estimate the feasibility measure and its uncertainty against proposed progression criteria.'+caution];
 if(a.aim==='prevalence')return o==='binary'?['Estimate the proportion meeting the case definition with a confidence interval.'+caution]:[];
 if(a.aim==='incidence')return ['Estimate risk over a defined period, an incidence rate per unit of person time or a survival curve, depending on follow-up.'+caution];
 if(a.sampling==='casecontrol'){
  if(a.effect&&['difference','ratio'].includes(a.effect))return ['Check the effect measure. In a conventional case-control sample, group risks cannot be estimated from the sample proportions alone. Consider an odds ratio analysis that respects the sampling design.'];
  if(o!=='binary')return ['Clarify how cases and controls were defined and whether the outcome is case status.'];
  return [a.structure==='matched'?'For matched sets consider conditional logistic regression to estimate the exposure odds ratio.':'For unmatched cases and controls consider logistic regression for an odds ratio. Sampling by outcome generally precludes estimating absolute risks directly.'+caution];
 }
 if(a.comparison==='parallel'&&one||a.comparison==='beforeafter'&&a.structure==='independent')return [];
 if(a.comparison==='crossover')return ['A crossover analysis should include treatment and period effects and account for repeated observations on participants. Check sequence, carryover and any cluster effects.'];
 if(cluster||a.structure==='repeated'||(paired&&many)){
  const model={continuous:'linear mixed model',binary:'mixed effects logistic model for conditional odds',count:'mixed effects count model with exposure time when appropriate',time:'survival model allowing for dependence',ordinal:'mixed effects ordinal model',nominal:'multinomial model for correlated data'}[o];
  if(o==='time')return ['Consider a survival model accounting for correlated event times. Define the independent units, censoring and repeated events.'];
  return ['Consider a '+model+'. Specify the independent units, relevant visits or clusters and how observations are correlated.',
   'For a population average contrast, consider generalized estimating equations with an appropriate outcome model and enough independent units.'];
 }
 if(paired){
  if(o==='continuous'){
   if(adjusted||slope)return ['Use a regression model accounting for the pairs and the prespecified covariates. For two treatment groups with a baseline measure, consider ANCOVA on the final score.'];
   const options=['For a single mean paired difference, a paired t-test uses the SD of within pair differences.'];
   if(a.structure!=='matched'&&!one&&a.comparison!=='beforeafter')options.push('For independent treatment groups each measured twice, compare changes between groups or model the final score adjusting for baseline. A paired test in each group cannot test the treatment contrast.');
   return options;
  }
  if(o==='binary'&&!adjusted&&!slope&&(!a.effect||['difference','unsure'].includes(a.effect)))return ['For two paired binary measurements, McNemar’s test compares marginal proportions using discordant pairs. For matched exposure odds consider conditional logistic regression.'];
  return ['Choose a model for the outcome that retains the pairing. Define the contrast between conditions and how each pair enters the analysis.'];
 }
 if(one){
  if(o==='continuous')return ['Estimate a mean with a confidence interval. A one-sample t-test can compare it with a specified value when observations are independent.'];
  if(o==='binary')return ['Estimate a proportion and confidence interval. Compare it with a prespecified benchmark using a one-sample proportion test if appropriate.'];
  return ['Define the population summary and desired precision before choosing an interval method.'];
 }
 if(o==='continuous'){
  if(adjusted)return ['Linear regression with group or exposure and prespecified covariates estimates an adjusted difference. For adjustment for baseline score this is ANCOVA. Plan using the residual variation.'];
  if(slope)return ['Linear regression estimates the mean change in outcome per exposure unit. Check linearity and residuals.'];
  if(many)return ['For independent groups consider one way ANOVA or linear regression with group indicators. Specify whether the primary test is global or concerns a particular contrast.'];
  return ['For two independent groups, a two-sample t-test compares means. A pooled test assumes a common variance. Welch’s test allows different variances.',
   'Linear regression with a group indicator estimates the same mean difference. With a common variance and conventional standard errors the test agrees with the pooled t-test. Include baseline score for an adjusted analysis (ANCOVA).'];
 }
 if(o==='binary'){
  const methods=[];
  if(!a.effect||['difference','unsure'].includes(a.effect)){
   if(!adjusted&&!many&&!slope)methods.push('For two independent groups, compare response percentages with a test of two proportions. Report their difference and confidence interval.');
   methods.push('For absolute differences, estimate risks under each condition using a suitable regression model and subtract the standardized risks.');
  }
  if(!a.effect||['ratio','unsure'].includes(a.effect))methods.push('For a risk ratio consider log-binomial regression or modified Poisson regression with robust standard errors.');
  if(!a.effect||['odds','unsure'].includes(a.effect))methods.push('Logistic regression models odds ratios and can include prespecified covariates.');
  return methods;
 }
 if(o==='time')return [adjusted||slope?'Consider Cox regression for a hazard ratio, checking proportional hazards and censoring.':'The log-rank test compares survival curves. A Cox model can estimate a hazard ratio under proportional hazards. Check censoring.'];
 if(o==='count')return ['Consider Poisson regression for event counts, with an offset for differing observation times. Check overdispersion and consider negative binomial regression.'];
 if(o==='ordinal')return ['Consider ordinal logistic regression if a common odds ratio across cut points is plausible.'];
 if(o==='nominal')return [adjusted||slope?'Consider multinomial logistic regression for category probabilities.':'For independent observations, a chi-square test can compare category distributions when expected counts are adequate. Multinomial logistic regression allows adjustment.'];
 return [];
}
const api={fields,relevant,recommend,links};
if(typeof module!=='undefined'&&module.exports)module.exports=api;
else root.DesignQuestionnaire=api;
})(typeof window!=='undefined'?window:globalThis);
