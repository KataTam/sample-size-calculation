/* Optional planning aid. Teaching material CC BY-SA 4.0, code MIT. */
window.StudySizing=(()=>{
  'use strict';
  const labels={
    eligible:'Eligible participants or units',excluded:'Excluded or missing',usable:'Available for analysis',
    first:'First group',second:'Reference group',target:'Desired margin of error',actual:'Attainable margin of error',
    wanted:'Target power (%)',achieved:'Attainable power (%)',
    se:'Planning standard error in outcome units',effect:'Absolute difference to detect',
    a:'Category 1, exposed',b:'Category 1, reference',c:'Category 2, exposed',d:'Category 2, reference',
    p:'Category 1, assumed outcome percentage',q:'Category 2, assumed outcome percentage'
  };
  const selects={
    method:['Calculation method',{'':'Choose a method',strata:'Adjusted percentage difference in two categories',se:'Use a planning standard error for a difference'}],
    include:['Calculated result',{'':'Keep in working notes',yes:'Include calculation in report'}]
  };
  const counts=['eligible','excluded','usable','first','second','a','b','c','d'];
  const keys=[...Object.keys(labels),...Object.keys(selects)];
  const names=keys.map(k=>'num_'+k);
  const choices=Object.fromEntries(Object.entries(selects).map(([k,[,opts]])=>['num_'+k,Object.keys(opts)]));
  const hasData=v=>names.some(k=>v[k]);
  const example=()=>Object.fromEntries(Object.entries({eligible:200,excluded:20,usable:180,first:72,second:108,
    target:10,method:'strata',a:18,b:72,c:54,d:36,p:60,q:40,include:'yes'}).map(([k,v])=>['num_'+k,String(v)]));
  const byId=id=>document.getElementById(id);
  function inputs(group,list){
    const row=document.createElement('div');row.className='number-row';
    for(const k of list){
      const label=document.createElement('label'),select=selects[k],el=document.createElement(select?'select':'input');
      el.name=el.id='num_'+k;label.htmlFor=el.id;
      if(select){
        label.textContent=select[0];
        for(const [key,text] of Object.entries(select[1]))el.add(new Option(text,key));
      }else{
        el.type='text';el.inputMode=counts.includes(k)?'numeric':'decimal';el.maxLength=24;
        label.textContent=labels[k];
      }
      label.append(el);row.append(label);
    }
    group.append(row);
  }
  function init(){
    const known=document.createElement('details');known.id='known-numbers';
    known.innerHTML='<summary>Known counts and exclusions (optional)</summary><p>Count each independent unit once. Use mutually exclusive exclusions and enter group counts only for two separate groups.</p>';
    inputs(known,['eligible','excluded','usable','first','second']);
    byId('plan-section-0').append(known);
    const targets=document.createElement('details');targets.id='target-numbers';
    targets.innerHTML='<summary>Numerical targets (optional)</summary><p>Use the same units for both margins, such as percentage points. A margin is half the interval width. Enter power as a percentage.</p>';
    inputs(targets,['target','wanted']);byId('plan-section-1').append(targets);
    const guide=document.createElement('div');guide.id='sizing-help';
    guide.innerHTML=`<p id="sizing-intro"></p>
      <details id="simple-help"><summary>How can I obtain a preliminary estimate?</summary><p id="simple-text"></p><p id="simple-link"></p></details>
      <details id="adjustment-help"><summary>How can I account for confounding?</summary>
        <p>Suppose 72 of 180 patients report sleep difficulties. Compare them with the other 108 within two equally frequent categories of baseline pain. Assume relief in 60% of patients with milder pain and 40% with more severe pain, regardless of sleep.</p>
        <p>If both pain categories contain 36 patients with sleep difficulties and 54 without, the expected 95% margin is 14.6 percentage points. With counts of 18 and 72 in one category and 54 and 36 in the other, it rises to 16.3 points. The smaller groups leave fewer comparable patients.</p>
        <p>Check how exposure and potential confounders are distributed. A universal allowance for confounding cannot represent these differences. <a href="../book/study-designs.html#observational-planning">Work through the adjustment in Chapter 7</a>.</p></details>
      <details id="other-help"><summary>What if my analysis needs a different method?</summary>
        <p>State which assumption the simpler calculation misses. Record available counts, the intended analysis and the question that still needs a method. For an adjusted model, matching, weighting or clustering, seek statistical advice on an appropriate calculation or simulation.</p>
        <p>In a simulation, generate data reflecting exposure, covariates, missing values and dependence. Fit the planned model each time. Summarize interval widths or the proportion meeting the decision rule. <a href="../book/simulation.html#simulation-reproducibility">Document the simulation</a> and consult the <a href="../book/study-designs.html#report-situations">guide for other situations</a>.</p></details>
      <details id="size-tool"><summary>Try a calculation with a fixed sample</summary>
        <p>For independent observations and a difference on an additive scale. This normal approximation uses a 95% interval or a two sided 5% test with a constant planning standard error. Use a design specific method for sparse events, ratios, dependent data or changing variance.</p>
        <div id="size-method"></div><p id="size-instruction"></p><div id="size-inputs"></div>
        <output id="size-result" aria-live="polite"></output><div id="size-include"></div></details>
      <details id="attained-numbers"><summary>Compare numerical results with targets (optional)</summary><p>Enter the margin or power obtained outside this form. These values are checked against the targets above.</p></details>
      <p class="note" role="status" id="number-issues"></p>`;
    inputs(guide.querySelector('#size-method'),['method']);
    inputs(guide.querySelector('#size-inputs'),['a','b','c','d','p','q','se','effect']);
    inputs(guide.querySelector('#size-include'),['include']);
    inputs(guide.querySelector('#attained-numbers'),['actual','achieved']);
    byId('plan-section-2').querySelector('summary').after(guide);
  }
  // Standard normal CDF, Abramowitz and Stegun 26.2.17. Invert the two tail
  // rejection probability by bisection. The standard error stays fixed.
  function cdf(x){
    const a=Math.abs(x),t=1/(1+0.2316419*a);
    const tail=Math.exp(-a*a/2)/Math.sqrt(2*Math.PI)*t*(0.319381530+t*(-0.356563782+t*(1.781477937+t*(-1.821255978+1.330274429*t))));
    return x<0?tail:1-tail;
  }
  const z=1.959963984540054;
  const power=d=>cdf(d-z)+cdf(-d-z);
  function detect(target){
    let lo=0,hi=16;
    for(let i=0;i<60;i++){
      const m=(lo+hi)/2;
      if(power(m)<target)lo=m;else hi=m;
    }
    return hi;
  }
  const fmt=x=>Number(x.toPrecision(4)).toString();
  const pc=x=>x.toFixed(1);
  function result(v){
    const s=ReportStudy,issues=[],n={},use={},summary=[];
    const quant=!s.narrative(v);
    const compare=v.study_type==='comparison';
    const regular=quant&&!s.done(v)&&!s.pilot(v);
    const strata=regular&&s.obs(v)&&compare&&v.outcome==='binary'&&v.sampling!=='casecontrol'
      &&['model',''].includes(v.adjustment)&&!AdvancedPlan.complex(v);
    const tool=regular&&s.fixed(v)&&compare&&['continuous','binary'].includes(v.outcome)
      &&!['prediction','diagnostic'].includes(v.purpose)&&v.sampling!=='casecontrol'&&!AdvancedPlan.complex(v)
      &&!['matching','weighting'].includes(v.adjustment);
    const method=tool?v.num_method:'',binary=method==='strata'&&strata;
    const precision=regular&&s.precision(v),mde=regular&&v.goal==='fixed_mde',test=regular&&s.power(v);
    for(const k of counts.slice(0,5))use[k]=quant&&(compare||!['first','second'].includes(k));
    for(const k of ['a','b','c','d','p','q'])use[k]=binary;
    Object.assign(use,{target:precision,actual:precision,wanted:test||mde,achieved:test,se:method==='se',effect:test&&(binary||method==='se'),method:tool,include:tool});
    for(const k of Object.keys(labels)){
      const raw=(v['num_'+k]||'').trim().replace(',','.');
      if(!use[k]||!raw)continue;
      const val=Number(raw);
      if(!/^(?:\d+(?:\.\d*)?|\.\d+)$/.test(raw)||!Number.isFinite(val)||val<0||
          (counts.includes(k)&&!Number.isSafeInteger(val))||
          (['p','q','wanted','achieved'].includes(k)&&val>100)||
          (['target','se','a','b','c','d','p','q'].includes(k)&&val===0)||
          (['p','q'].includes(k)&&val===100)){
        issues.push('Check the value for “'+labels[k]+'”.');continue;
      }
      n[k]=val;
    }
    if(n.usable>n.eligible)issues.push('The analysis count ('+n.usable+') exceeds the eligible count ('+n.eligible+'). Check both counts.');
    if(n.excluded>n.eligible)issues.push('Exclusions exceed the eligible count.');
    if(n.usable+n.excluded!==n.eligible&&[n.eligible,n.excluded,n.usable].every(Number.isFinite))issues.push('Check that the eligible count minus exclusions equals the analysis count.');
    if(Number.isFinite(n.first+n.second)&&n.usable!==undefined&&n.first+n.second!==n.usable)issues.push('The two group counts do not add up to the analysis count.');
    if(n.actual>n.target)issues.push('The attainable margin exceeds the desired margin.');
    if(n.achieved<n.wanted)issues.push('The attainable power falls below the target.');
    let se,description='',margin,achieved;
    if(binary&&[n.a,n.b,n.c,n.d,n.p,n.q].every(Number.isFinite)){
      const N=n.a+n.b+n.c+n.d,u=(n.a+n.b)/N,P=n.p/100,Q=n.q/100;
      if((n.first!==undefined&&n.first!==n.a+n.c)||(n.second!==undefined&&n.second!==n.b+n.d)||(n.usable!==undefined&&n.usable!==N))issues.push('The four category counts disagree with the recorded group or analysis totals.');
      const minimum=Math.min(Math.min(n.a,n.b)*Math.min(P,1-P),Math.min(n.c,n.d)*Math.min(Q,1-Q));
      if(minimum<5)issues.push('Some expected counts are below five. Assess sparse data with a suitable method before interpreting this approximation.');
      se=100*Math.sqrt(u*u*P*(1-P)*(1/n.a+1/n.b)+(1-u)**2*Q*(1-Q)*(1/n.c+1/n.d));
      description='Within the two categories the exposed and reference counts are '+n.a+' and '+n.b+', then '+n.c+' and '+n.d+'. The assumed outcome percentages are '+n.p+'% and '+n.q+'% respectively, equal across exposure groups within each category. Weighting each difference by its category share gives a planning standard error of '+fmt(se)+' percentage points.';
    }else if(method==='se'&&n.se){
      se=n.se;description='The planning standard error is '+fmt(se)+' outcome units.';
    }
    const units=binary?' percentage points':' outcome units',show=binary?pc:fmt;
    if(se>0&&Number.isFinite(se)){
      summary.push(description);
      if(precision){
        margin=z*se;
        summary.push('The approximate 95% interval has a margin of '+show(margin)+units+' and a full width of '+show(2*margin)+units+'.');
        if(n.target!==undefined)summary.push('This '+(margin>n.target?'exceeds':'meets')+' the desired margin of '+n.target+units+'.');
        if(margin>n.target)issues.push('The calculated margin exceeds the desired margin.');
      }
      if(test&&n.effect!==undefined){
        achieved=100*power(n.effect/se);
        if(binary&&n.effect>100)issues.push('An absolute difference in percentages cannot exceed 100 percentage points.');
        else summary.push('For an absolute difference of '+n.effect+units+', approximate power is '+pc(achieved)+'% at a two sided 5% level.');
        if(achieved<n.wanted)issues.push('Calculated power falls below the target.');
      }
      if(mde){
        if(n.wanted>5&&n.wanted<100){
          const minimum=detect(n.wanted/100)*se;
          summary.push('At '+n.wanted+'% power and a two sided 5% level, the approximate minimum detectable difference is '+show(minimum)+units+'.');
          if(binary&&minimum>100)issues.push('This difference exceeds the possible range for two percentages.');
        }else issues.push('Enter a target power above 5% and below 100% in Numerical targets to calculate a detectable difference.');
      }
      if(mde||test)summary.push('This normal approximation holds the standard error constant as the difference changes.');
    }
    const complete=summary.length>0&&(!test||n.effect!==undefined)&&(!mde||n.wanted>5&&n.wanted<100);
    const conflict=issues.some(x=>/counts|Check the value|Check that|disagree|exceeds the eligible|cannot exceed|exceeds the possible/.test(x));
    const message=summary.join(' ');
    if(n.first>n.usable||n.second>n.usable)issues.push('A group count exceeds the analysis count.');
    const report=v.num_include==='yes'&&complete&&!conflict&&!(n.first>n.usable||n.second>n.usable)?message:'';
    if(tool&&v.num_include==='yes'&&!report)issues.push('The optional calculation is incomplete or inconsistent and has been left out of the report.');
    return {use,tool,strata,quant,regular,precision,test,mde,issues,message,report};
  }
  function update(v,calc){
    const s=ReportStudy,{use,tool,strata,quant,regular,precision,test,mde,issues,message}=calc;
    for(const k of keys)byId('num_'+k).parentElement.hidden=!use[k];
    byId('known-numbers').hidden=!use.eligible;
    byId('known-numbers').querySelector('summary').textContent=s.records(v)||s.fixed(v)?'Known counts and exclusions (optional)':'Planned counts and exclusions (optional)';
    byId('target-numbers').hidden=!precision&&!test&&!mde;
    byId('attained-numbers').hidden=!precision&&!test;
    byId('size-tool').hidden=!tool;
    byId('num_method').querySelector('[value=strata]').disabled=!strata;
    byId('size-instruction').textContent=v.num_method==='strata'?strata?
      'Use two categories of a baseline characteristic. Enter exposed and reference counts within each, then an assumed outcome percentage per category, common to both exposure groups. Weight each category by its share of the sample. Sum the four binomial variances of the percentages, each multiplied by the square of its category weight. The square root is the planning standard error. Express differences and margins in percentage points.':
      'This stratified calculation does not apply to the current settings. Choose another method.':
      'Obtain a standard error for the planned difference from independent evidence or a design specific calculation. Use consistent units throughout. For a detectable difference, enter the desired power in Numerical targets.';
    byId('size-result').textContent=message||'Add the inputs for the selected method to see a planning estimate.';
    byId('number-issues').hidden=!issues.length;
    byId('number-issues').textContent=issues.join(' ');
    byId('sizing-help').hidden=!quant||s.done(v);
    byId('sizing-intro').textContent=s.fixed(v)?'Precision depends on usable counts, outcome variability and the planned analysis. Compare what the data support with the criterion chosen above.':'Use the procedure that matches the planned analysis. Record assumptions, software and rounding so someone else can reproduce the assessment.';
    byId('adjustment-help').hidden=!s.obs(v);
    const link=byId('simple-link');link.replaceChildren();
    function add(label,path){
      const a=document.createElement('a');a.textContent=label;a.href='../book/'+path;
      if(link.childNodes.length)link.append(' · ');
      link.append(a);
    }
    const simple=['binary','continuous'].includes(v.outcome)&&!AdvancedPlan.complex(v)&&
      !['prediction','diagnostic','laboratory','incidence'].includes(v.purpose)&&v.sampling!=='casecontrol';
    const single=v.study_type==='single',binary=v.outcome==='binary';
    let text='Check the design specific requirements and identify what a simpler method would omit.';
    if(s.pilot(v)){
      text='Base the justification on a feasibility measure and criteria for proceeding.';
      add('Feasibility example','study-designs.html#pilot-feasibility');
    }else if(simple&&single){
      text='Start from one independent sample. Specify a confidence level and useful margin in the original units.';
      add(binary?'One percentage':'One mean','estimation-planning.html#activity-'+(binary?'prevalence':'mean_precision'));
    }else if(simple){
      text='For two independent groups, start with the rates or means and variability. The teaching calculators assume equal group sizes and an unadjusted analysis. Label any such approximation as preliminary when these assumptions differ.';
      add(binary?'Two proportions':'Two means','calculations.html#activity-'+(binary?'pain_calculation':'pain_means_calculation'));
    }
    if(s.fixed(v)||v.goal==='unsure'){
      add('Precision with existing data','estimation-planning.html#dataset-reuse');
      add('Power with a fixed sample','curves.html#available-sample');
    }
    add('Guide for each design','study-designs.html#report-situations');
    byId('simple-text').textContent=text;
  }
  return {names,choices,init,hasData,example,result,update};
})();
