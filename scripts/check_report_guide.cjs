// Exercise the live controls used by a student working with a fixed study.
const assert=require('node:assert/strict');
const {chromium}=require('playwright');
const {saveReportPair}=require('./report_test_helpers.cjs');
const base=(process.argv[2]||'http://127.0.0.1:8769').replace(/\/$/,'');
(async()=>{
 const browser=await chromium.launch({headless:true,...(process.platform==='win32'?{channel:'msedge'}:{})});
 try{
  const p=await browser.newPage({viewport:{width:1366,height:900},acceptDownloads:true});
  const errors=[];
  p.on('pageerror',err=>errors.push(err.message));
  p.on('dialog',d=>d.accept());
  const el=id=>p.locator('#'+id);
  const set=(id,x)=>el(id).selectOption(x);
  const num=(id,x)=>el('num_'+id).fill(String(x));
  const open=async id=>{if(!await el(id).evaluate(e=>e.open))await el(id).locator(':scope > summary').click();};
  const all=async()=>{for(const i of [0,1,2,3])await open('plan-section-'+i);};
  const report=()=>el('report').textContent();
  const result=()=>el('size-result').textContent();
  await p.goto(base+'/assumptions_report/');
  assert(await el('purpose').isVisible());
  await set('plan-basis','cohort');
  await all();
  const count=await p.locator('#fields textarea:visible').count();
  assert(count>=12&&count<=15,count);
  assert.equal(await el('goal').inputValue(),'fixed');
  assert.match(await result(),/8\.333.*16\.3.*32\.7.*10 percentage/);
  assert.match(await report(),/cohort study.*sample|observational cohort study/is);
  assert.doesNotMatch(await report(),/RECORD\.|neravixa|The assessment focuses on assessing/);
  const sample=await saveReportPair(p,p,'#save','#save-word','observational-cohort');
  assert.match(sample.html,/16\.3 percentage points.*32\.7 percentage points/);
  assert.match(sample.html,/Suggested reading for this design/);
  assert.doesNotMatch(sample.html,/RECORD\.|Clinical threshold:|Research question:/);
  await open('saved-work');
  const pending=p.waitForEvent('download');await el('save-work').click();
  const work=await pending;
  await num('usable',240);
  assert.match(await el('number-issues').textContent(),/240.*200/);
  assert.doesNotMatch(await report(),/8\.333/);
  await num('usable',180);
  for(const [k,n] of Object.entries({a:36,b:54,c:36,d:54}))await num(k,n);
  assert.match(await result(),/14\.6 percentage points/);
  assert.doesNotMatch(await report(),/16\.3 percentage points/);
  await el('restore').setInputFiles(await work.path());
  await p.waitForFunction(()=>document.querySelector('#num_a').value==='18');
  assert.match(await report(),/16\.3 percentage points/);
  await set('goal','fixed_both');await num('effect',15);await num('wanted',80);
  assert.match(await result(),/16\.3.*43\.7%/);
  assert.doesNotMatch(await report(),/43\.7%/,'Changed goal requires explicit inclusion');
  await set('goal','fixed_mde');
  assert.match(await result(),/80%.*23\.3 percentage points/);
  await num('wanted',90);assert.match(await result(),/27\.0 percentage points/);
  await num('wanted',100);assert.match(await el('number-issues').textContent(),/below 100/);
  await num('wanted',80);
  await set('num_include','yes');
  assert.match(await report(),/23\.3 percentage points/);
  await el('conclusion').fill('Review this assumption.');
  await set('timing','completed');
  assert.equal(await el('goal').inputValue(),'appraisal');
  assert.match(await el('changed-list').textContent(),/Conclusion|Interpretation/);
  assert(await el('estimate').isVisible());
  assert(await el('size-tool').isHidden());
  assert.doesNotMatch(await report(),/23\.3 percentage points/);
  await set('origin','registry');await set('routine_data','yes');
  assert.match(await report(),/RECORD\./);
  await set('origin','research');
  assert.doesNotMatch(await report(),/RECORD\./);
  await set('origin','administrative');assert.match(await report(),/RECORD\./);
  await set('timing','baseline');await set('goal','fixed');
  await open('attained-numbers');await num('actual',15);
  assert.match(await el('number-issues').textContent(),/attainable margin exceeds/);
  await open('plan-review');
  assert.match(await el('plan-review').innerText(),/Questions you may wish to revisit/);
  assert.doesNotMatch(await el('plan-review').innerText(),/still to complete/);
  await p.setViewportSize({width:375,height:812});
  for(const key of ['simple-help','adjustment-help','other-help'])await open(key);
  assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
  for(const a of await p.locator('#sizing-help a,#goal-help a').all()){
    const valid=await a.evaluate(async a=>{
      const url=new URL(a.href),r=await fetch(url);
      return r.ok && Boolean(new DOMParser().parseFromString(await r.text(),'text/html').getElementById(url.hash.slice(1)));
    });
    assert(valid,await a.getAttribute('href'));
  }
  // Design-specific prose and the existing-data question also apply outside the example.
  await set('plan-basis','own');await el('replace-plan').click();
  await el('question').fill('Keep this question.');
  for(const [type,marker] of [['incidence',/new events/],['prevalence',/population percentage/],['diagnostic',/diagnostic test/],
    ['prediction',/predicted/],['feasibility',/decision about proceeding/],['laboratory',/experiment/],
    ['qualitative',/qualitative study/],['synthesis',/eligible studies/],['observed',/clinical care/],['association',/association/]]){
    await set('purpose',type);
    assert.match(await report(),marker);
    assert.match(await report(),/Keep this question/);
    assert.doesNotMatch(await report(),/This study concerns|The assessment focuses on assessing/);
  }
  assert.deepEqual(errors,[]);
  console.log('Cohort report, context changes, named review items, numerical checks, links and exports passed.');
 }finally{await browser.close();}
})().catch(err=>{console.error(err);process.exit(1);});
