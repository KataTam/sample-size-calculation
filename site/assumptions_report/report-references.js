/* References for the report format. Original software: MIT. */
(() => {
  'use strict';
  const references = [
    ['Cook, J. A., Julious, S. A., Sones, W., Hampson, L. V., Hewitt, C., Berlin, J. A., Ashby, D., Emsley, R., Fergusson, D. A., Walters, S. J., Wilson, E. C. F., MacLennan, G., Stallard, N., Rothwell, J. C., Bland, M., Brown, L., Ramsay, C. R., Altman, D. G., & Vale, L. D. (2018). DELTA² guidance on choosing the target difference and undertaking and reporting the sample size calculation for a randomised controlled trial. BMJ, 363, k3750.', 'https://doi.org/10.1136/bmj.k3750'],
    ['Richardson, W. S., Wilson, M. C., Nishikawa, J., & Hayward, R. S. A. (1995). The well-built clinical question: A key to evidence-based decisions. ACP Journal Club, 123(3), A12–A13.', 'https://doi.org/10.7326/ACPJC-1995-123-3-A12'],
    ['SPIRIT–CONSORT Group. (2025). SPIRIT 2025 and CONSORT 2025 statements.', 'https://www.consort-spirit.org/'],
    ['Tamasi, K. (2026). How many participants are enough? [Teaching materials and software]. GitHub.', 'https://github.com/KataTam/sample-size-calculation'],
    ['University Medical Center Groningen. (n.d.). Statistical analysis plan: Template 8A.35851 (Version 3), section 4.1.', 'https://umcg.zenya.work/document/2f52710d-3ebc-495e-a4dc-6dee95742c78']
  ];
  function guidance(v) {
    const list=[];
    const add=(name,url)=>list.push([name,url]);
    if(ReportStudy.obs(v)||['prevalence','incidence'].includes(v.purpose)||v.study_type==='single'&&!v.purpose&&!ReportStudy.pilot(v)){
      add('STROBE. Reporting observational studies.','https://www.strobe-statement.org/');
      if(!ReportStudy.done(v))add('SPIROS. Observational study protocols.','https://www.maastrichtuniversity.nl/spiros-responsible-reporting');
      if(ReportStudy.obs(v))add('AHRQ. Study size planning.','https://www.ncbi.nlm.nih.gov/books/NBK126183/');
      if(['prevalence','incidence'].includes(v.purpose))add('STROBE EPIC. Prevalence and incidence.','https://pubmed.ncbi.nlm.nih.gov/42475690/');
      if(v.purpose==='observed')add('HARPER. Observational treatment comparisons.','https://pmc.ncbi.nlm.nih.gov/articles/PMC9771861/');
      if(ReportStudy.obs(v)&&v.adjustment==='weighting')add('Austin. Planning for propensity score weighting.','https://pmc.ncbi.nlm.nih.gov/articles/PMC9293235/');
    } else if(!v.purpose&&!ReportStudy.pilot(v)) {
      list.push(references[1],references[2],references[4]);
      if(!ReportStudy.done(v)&&!ReportStudy.fixed(v))list.push(references[0]);
    }
    if(ReportStudy.records(v)&&(ReportStudy.obs(v)||ReportStudy.descriptive(v))&&(['routine','administrative'].includes(v.origin)||['registry','several'].includes(v.origin)&&v.routine_data==='yes'))add('RECORD. For routinely collected health records.','https://pmc.ncbi.nlm.nih.gov/articles/PMC4595218/');
    if(ReportStudy.pilot(v))add('CONSORT extension for randomized pilot trials.','https://www.bmj.com/content/355/bmj.i5239');
    if(v.purpose==='diagnostic')add('STARD. Diagnostic accuracy.','https://pmc.ncbi.nlm.nih.gov/articles/PMC5128957/');
    if(v.purpose==='prediction'){
      add('TRIPOD+AI. Prediction models.','https://pmc.ncbi.nlm.nih.gov/articles/PMC11019967/');
      if(['validate','compare'].includes(v.prediction))add('Riley et al. External validation.','https://www.bmj.com/content/384/bmj-2023-074821');
      if(['develop','update'].includes(v.prediction))add('Riley et al. Prediction model development.','https://www.bmj.com/content/368/bmj.m441');
    }
    if(v.purpose==='laboratory')add('ARRIVE 2.0. Experimental units and sample size in animal research.','https://arriveguidelines.org/arrive-guidelines/sample-size');
    if(v.purpose==='qualitative')add('SRQR. Qualitative research.','https://equator-network.org/reporting-guidelines/srqr/');
    if(v.purpose==='synthesis')add('PRISMA. Evidence synthesis.','https://www.prisma-statement.org/');
    const features=AdvancedPlan.selected(v);
    if(features.has('simulation'))add('ADEMP. Evaluating methods by simulation.','https://doi.org/10.1002/sim.8086');
    if(!v.purpose && v.study_type!=='single'){
      if(features.has('factorial'))add('Factorial trial guidance.','https://pmc.ncbi.nlm.nih.gov/articles/PMC11791685/');
      if(features.has('crossover'))add('CONSORT crossover extension.','https://pmc.ncbi.nlm.nih.gov/articles/PMC6667942/');
      if(features.has('margins'))add('Noninferiority and equivalence.','https://pubmed.ncbi.nlm.nih.gov/23268518/');
      if(features.has('multiple'))add('FDA. Multiple endpoints.','https://www.fda.gov/regulatory-information/search-fda-guidance-documents/multiple-endpoints-clinical-trials');
      if(features.has('interim'))add('Adaptive designs CONSORT extension.','https://pmc.ncbi.nlm.nih.gov/articles/PMC7298968/');
      if(features.has('clustered'))add('CONSORT extension for cluster randomization.','https://www.bmj.com/content/345/bmj.e5661');
    }
    return list;
  }
  function append(article, value) {
    const section=document.createElement('section');section.id='report-references';
    const heading=document.createElement('h3');heading.textContent='References';section.append(heading);
    const credit=document.createElement('p');
    credit.textContent='Prepared using the report app in Tamasi (2026).';
    section.append(credit);
    const seen=new Set();
    function entries(title,rows,fold=false){
      const unique=rows.filter(([t])=>{if(!t||seen.has(t))return false;seen.add(t);return true;});
      if(!unique.length)return;
      const parent=fold?document.createElement('details'):section;
      const subtitle=document.createElement(fold?'summary':'p');subtitle.textContent=title;parent.append(subtitle);
      if(fold)section.append(parent);
      for(const [text,url] of unique.sort((a,b)=>a[0].localeCompare(b[0],'en',{sensitivity:'base'}))){
        const p=document.createElement('p');p.textContent=text;
        if(url){const a=document.createElement('a');a.href=url;a.textContent=url;p.append(' ',a);}
        parent.append(p);
      }
    }
    const split=s=>(s||'').split(/\n\s*\n|\n(?=\S)/).map(s=>[s.trim()]);
    entries('Evidence for study assumptions',split(value.references));
    if(!ReportStudy.narrative(value))entries('Statistical methods',split(value.method_sources));
    entries('Report tool',[references[3]]);
    entries('Suggested reading for this design',guidance(value),true);
    article.append(section);
  }
  window.ReportReferences={append};
})();
