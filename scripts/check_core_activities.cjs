/* Core workload, relocated practice and shared report state across both views. */
const {chromium}=require('playwright'),assert=require('node:assert/strict'),fs=require('node:fs');
const base=(process.argv[2]||'http://127.0.0.1:8769').replace(/\/$/,'');
(async()=>{
 const menu=JSON.parse(fs.readFileSync('module/activity-contents.json','utf8'));
 const core=menu.filter(x=>x.route==='Core material');
 assert.equal(core.length,3);assert.equal(core.flatMap(ch=>ch.activities).length,4);
 assert.equal(core.find(ch=>ch.chapter==='calculations').activities.length,2);
 const browser=await chromium.launch({headless:true,...(process.platform==='win32'?{channel:'msedge'}:{})});
 try{
  const context=await browser.newContext({viewport:{width:1360,height:1000}}),page=await context.newPage(),errors=[];
  page.on('pageerror',e=>errors.push(e.message));

  await page.goto(base+'/');
  assert.equal(await page.locator('a[href*="critical-appraisal.pdf"]').count(),0);
  for (const chapter of core) {
   await page.goto(`${base}/book/${chapter.chapter}.html`);
   assert.equal(await page.locator('.chapter-recap li').count(),3);
   assert.equal(await page.locator('.perspective,.reading-paper,.report-prompt').count(),0);
   if(chapter.chapter!=='reporting'){
    const ethics=chapter.chapter==='clinical-question';
    const art=page.locator(ethics?'.teaching-illustration.ritual':'.teaching-illustration.coin');
    const caption=art.locator('p.caption');
    assert.match(await caption.innerText(),ethics?/Figure 1\.2: The ritual of sample size calculation/:/Figure 2\.3: The statistical test used to power a study/);
    const credit=art.locator('.illustration-credit');
    assert.equal(await credit.evaluate(el=>el.open),false);
    assert.equal(await credit.locator('summary').innerText(),'Image credits');
    await credit.locator('summary').click();
    assert.match(await credit.innerText(),/Katalin Tamási.*OpenAI.*Codex, 2026/);
    assert.equal(await credit.locator('a').getAttribute('href'),'https://creativecommons.org/licenses/by-sa/4.0/');
    const prose=await page.locator('.page-inner').innerText();
    if(ethics){
     assert.match(prose,/prepared for ethical approval and subsequently forgotten/);
     assert.doesNotMatch(prose,/tries out all or part of a planned main study/);
     assert.equal(await page.locator('#measuring-relief details.model-answer').count(),2);
     assert.doesNotMatch(prose,/researcher in the cartoon|cartoon leaves out|mean pain scores instead/i);
    }else{
     assert.match(prose,/two-sample t-test comparing mean improvement, they should plan to use that test for the primary comparison/);
     assert.doesNotMatch(prose,/What if the paper reports only the percentage of patients who improved/);
    }
   }
   for(const img of await page.locator('.teaching-illustration img').all()) assert(await img.evaluate(el=>el.naturalWidth>300 && el.alt.length>35));
  }
  assert.equal(await page.locator('#reading-a-publication > ol > li').count(),5);
  assert(await page.locator('.page-inner a[href*="critical-appraisal.pdf"]').count());
  const checklist=page.locator('#reading-a-publication details').filter({has:page.locator('.appraisal-list')});
  assert.equal(await checklist.locator('.appraisal-list li').count(),14);
  assert(await checklist.locator('.appraisal-list').isHidden());
  await checklist.locator('summary').click();
  assert(await checklist.locator('.appraisal-list').isVisible());
  assert.match(await page.locator('#complete-calculation-report').innerText(), /question most critically/);
  const conclusion=await page.locator('#appraise-conclusions').innerText();
  const publication=await page.locator('#pain-publication').innerText();
  assert.match(publication,/insufficient evidence of a difference/);
  assert.match(publication,/−8 to 32 percentage points/);
  assert.equal(await page.locator('#colleague-review .spot-choice[data-error=true]').count(),1);
  assert.equal(await page.locator('#published-report-review').count(),0);
  assert.equal(await page.locator('.teaching-illustration').count(),0,'The reporting chapter has no additional illustrations');
  assert.match(conclusion,/colleague’s claim/);
  assert.match(await page.locator('#colleague-review .spot-answer-key').textContent(),/Establishing equivalence requires prespecified limits/);
  assert.match(conclusion,/11\.9 to 46\.1[\s\S]+21\.3 to 38\.7/);
  const studyIntervals=page.locator('#appraise-conclusions img[src*="two-pain-intervals"]');
  assert.match(await studyIntervals.getAttribute('alt'),/30\.4 percentage points/);
  assert.equal(await page.locator('#appraise-conclusions .model-answer[open]').count(),0);
  assert.match(await page.locator('[data-report-field="sensitivity"]').innerText(),/56 analyzable.*58\.1%.*90\.2%.*99\.3%.*76\.1%.*58\.1%.*illustrative/s);
  assert.deepEqual(await page.locator('#sample-size-report-methods table tbody tr td:last-child').allTextContents(),['58.1%','90.2%','99.3%','76.1%','58.1%']);
  assert.match(await page.locator('[data-report-field="conclusion"]').first().innerText(),/clinical threshold of 20 percentage points[\s\S]*58%/);
  await page.goto(base+'/book/calculations.html#calculate-sample-size');
  const choice=page.locator('#calculate-sample-size');
  assert.equal(await choice.locator('[data-inline-start][href*="activity=pain_calculation"]').count(),1);
  assert.equal(await choice.locator('[data-inline-dedicated][href*="activity=pain_calculation"]').count(),1);
  assert.equal(await choice.locator('a[href*="activity=rehabilitation_calculation"]').count(),0);
  assert.equal(await page.locator('#rehabilitation,#adherence').count(),0);
  for (const attr of ['data-inline-start','data-inline-dedicated'])
   assert.equal(await page.locator('#two-means ['+attr+'][href*="activity=pain_means_calculation"]').count(),1);
  assert.equal(await page.locator('h2').filter({hasText:'Activity: Calculate a sample size'}).count(),0);
  const normalFigure=page.locator('[id="fig:normal-multiplier"]').locator('..');
  assert.equal(await normalFigure.locator('img').count(),1);
  assert.match(await page.locator('#two-means').innerText(),/normal approximation gives 59 patients per group after rounding\. The planned two-sample t-test uses the pooled standard deviation to estimate the common standard deviation and requires 60 patients per group/);
  const zLink=page.locator('a[data-glossary-term="z-value"]').first();
  await zLink.hover();
  await page.locator('#glossary-tooltip').waitFor({state:'visible'});
  assert.match(await page.locator('#glossary-tooltip').innerText(),/standard normal/);
  assert.equal(await page.locator('#discharge-error-activity').count(),0);
  await page.goto(base+'/book/study-designs.html');
  assert.equal(await page.locator('#rehabilitation > summary').innerText(),'Additional practice: rehabilitation');
  assert.equal(await page.locator('#rehabilitation').getAttribute('open'),null);
  assert.equal(await page.locator('#rehabilitation [data-inline-start][href*="activity=rehabilitation_calculation"]').count(),1);
  assert.equal(await page.locator('#rehabilitation [data-inline-dedicated][href*="activity=rehabilitation_calculation"]').count(),1);
  await page.goto(base+'/book/reporting.html#check-reporting');
  assert.equal(await page.locator('.chapter-quiz#quiz-reporting').count(),1);
  assert.equal(await page.locator('#report-error-activity .spot-choice[data-error=true]').count(),4);
  for(const [old,target] of [['calculations.html#discharge','exercises.html#discharge'],['feasibility.html#recruitment-error-activity','study-designs.html#recruitment-error-activity'],['feasibility.html#treatment-switching','study-designs.html#treatment-switching']]){
   await page.goto(base+'/book/'+old);await page.waitForURL('**/book/'+target);await page.waitForLoadState('domcontentloaded');
   assert.equal(await page.locator('[id="'+target.split('#')[1]+'"]').count(),1);
  }
  await page.goto(base+'/assumptions_report/');
  const openGroups=()=>page.locator('.plan-section').evaluateAll(nodes=>nodes.forEach(n=>n.open=true));
  await openGroups();
  assert.equal(await page.locator('textarea:visible').count(),14);
  assert(await page.locator('#method_sources').isVisible());
  const coreFields=await page.locator('textarea:visible').evaluateAll(nodes=>nodes.map(n=>n.name));
  for(const name of coreFields)await page.locator('#'+name).fill('My '+name+' answer');
  assert.equal(await page.locator('#evidence_review').inputValue(),'');
  await page.locator('#advanced-plan > summary').click();
  await page.locator('#evidence_review').waitFor({state:'visible'});
  await page.locator('#evidence_review').fill('Evidence note to preserve across views');
  await page.locator('#advanced-plan > summary').click();
  await page.locator('#evidence_review').waitFor({state:'hidden'});
  assert.equal(await page.locator('#evidence_review').inputValue(),'Evidence note to preserve across views');
  assert.match(await page.locator('#calculation-summary').innerText(),/Evidence note to preserve/);
  await page.reload();
  await page.locator('#resume-plan-button').click();await openGroups();
  for(const name of coreFields)assert.equal(await page.locator('#'+name).inputValue(),'My '+name+' answer');
  // An extension link opens its prompts while keeping saved work available for explicit restoration.
  await page.goto(base+'/assumptions_report/?level=advanced&stage=calculation');
  await page.waitForFunction(()=>document.querySelector('[name=plan_level]').value==='advanced');
  assert.equal(await page.locator('#question').inputValue(),'');
  assert.equal(await page.locator('#resume-plan').isVisible(),true);
  await page.locator('#resume-plan-button').click();
  assert.equal(await page.locator('[name=plan_level]').inputValue(),'advanced');
  assert.equal(await page.locator('#question').inputValue(),'My question answer');
  assert.equal(await page.locator('#evidence_review').inputValue(),'Evidence note to preserve across views');
  assert.equal(await page.locator('#resume-plan').isVisible(),false);
  await page.goto(base+'/quiz/?chapter=reporting');
  await page.waitForFunction(()=>!document.getElementById('start').disabled);
  assert.equal(await page.locator('#chapter').inputValue(),'reporting');
  await page.locator('#start').click();
  assert(await page.locator('#questions fieldset').count()>0);
  fs.mkdirSync('build/core-route',{recursive:true});await page.screenshot({path:'build/core-route/report-review.png',fullPage:true});
  assert.deepEqual(errors,[]);
  console.log('Four core activities, calculation choice, four-error check, relocated links, optional practice and shared report-state preservation passed.');
 }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exit(1);});
