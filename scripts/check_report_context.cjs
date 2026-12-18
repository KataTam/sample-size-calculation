// Check the prompts and exported reports after switching data sources and designs.
const {chromium}=require('playwright'),assert=require('node:assert/strict');
const {saveReportPair}=require('./report_test_helpers.cjs');
const base=(process.argv[2]||'http://127.0.0.1:8769').replace(/\/$/,'');
(async()=>{
 const browser=await chromium.launch({headless:true,...(process.platform==='win32'?{channel:'msedge'}:{})});
 try{
  const page=await browser.newPage({viewport:{width:1440,height:1000},acceptDownloads:true}),errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  await page.goto(base+'/assumptions_report/');
  const select=(key,val)=>page.locator('#'+key).selectOption(val);
  const fields=async (shown,hidden=[])=>{
   for(const id of [...shown,...hidden])assert.equal(await page.locator('#field-'+id).evaluate(e=>e.hidden),hidden.includes(id),id);
  };
  await select('plan-basis','pain');
  assert(await page.locator('#study-settings').evaluate(el=>el.open),'Study settings open first');
  assert.match(await page.locator('#report').textContent(),/bmj.k3750/);
  await page.locator('#question').fill('Compare the two clinical strategies.');
  await page.locator('#advanced-plan > summary').click();
  await select('purpose','observed');
  await select('data_source','existing');
  await select('adjustment','weighting');
  await fields(['initiation','confounders','overlap','assumptions_adjustment','precision','source_counts'],['power','original','estimate']);
  assert.equal(await page.locator('#question').inputValue(),'Compare the two clinical strategies.');
  assert(await page.locator('#settings-changed').isVisible());
  assert.doesNotMatch(await page.locator('#report').textContent(),/neravixa|duloxetine|SPIRIT|bmj.k3750/i);
  await select('goal','fixed_both');
  await fields(['precision','power']);
  await select('timing','completed');
  await fields(['original','estimate','bias','confounders'],['assumptions_adjustment','power','precision','resources']);
  await page.evaluate(()=>document.querySelectorAll('.plan-section').forEach(e=>e.open=true));
  await page.locator('#estimate').fill('Difference 3 points, 95% confidence interval from 1 to 5.');
  const result=await saveReportPair(page,page,'#save','#save-word','completed-observational');
  assert.match(result.html,/Difference 3 points/);
  assert.match(result.html,/STROBE/);
  assert.doesNotMatch(result.html,/SPIRIT|neravixa|bmj.k3750/i);
  await select('timing','baseline');
  await select('data_source','mixed');
  await fields(['supplement','source_counts'],['estimate']);
  assert.doesNotMatch(await page.locator('#report').textContent(),/Difference 3 points/);
  await select('data_source','limited');
  await fields(['limited'],['supplement']);
  await select('data_source','');
  await select('purpose','association');
  await select('sampling','casecontrol');
  assert.match(await page.locator('label[for=exposure_mix]').textContent(),/controls/);
  for(const [purpose,shown,hidden] of [
   ['diagnostic',['accuracy','accuracy_n','test'],['power','exposure_mix','clinical']],
   ['prediction',['predict','model_size'],['accuracy','exposure_mix']],
   ['prevalence',['survey','precision'],['power','model_size']],
   ['incidence',['survey'],['power']],
   ['feasibility',['precision'],['clinical','power']],
   ['laboratory',['unit'],['survey']],
   ['qualitative',['counts'],['precision','power','clinical','method_sources']]
  ]){
   await select('purpose',purpose);
   await fields(shown,hidden);
   if(purpose==='prediction'){
    await select('prediction','validate');
    assert.match(await page.locator('label[for=model_size]').textContent(),/precisely/);
   }
  }
  await page.evaluate(()=>{
   localStorage.clear();
   localStorage.setItem('sample-size-design-questionnaire-v1',JSON.stringify({answers:{
    aim:'association',outcome:'time',groups:'two',data:'existing',structure:'clustered',sampling:'cohort',question:'Copied question'
   }}));
  });
  await page.reload();
  await page.locator('#question').fill('Preserved question');
  await page.locator('#my-study > summary').click();
  const settings=page.locator('#design-preview input[data-settings]');
  assert.equal(await settings.isChecked(),false);
  await settings.check();
  await page.locator('#copy-design').click();
  assert.equal(await page.locator('#question').inputValue(),'Preserved question');
  for(const [key,val] of Object.entries({purpose:'association',data_source:'existing',sampling:'cohort',outcome:'survival'}))
   assert.equal(await page.locator('#'+key).inputValue(),val);
  await fields(['cluster_details','survival_details','confounders']);
  assert.deepEqual(errors,[]);
  console.log('Report contexts, retained answers, questionnaire transfers and completed study downloads passed.');
 }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exit(1);});
