// The same review content must work with pointer, keyboard, print and no script.
const {chromium}=require('playwright'),assert=require('node:assert/strict'),fs=require('node:fs');
const base=(process.argv[2]||'http://127.0.0.1:8769').replace(/\/$/,'');
const cases={discharge:'exercises',recruitment:'study-designs',report:'reporting',software:'appendix',estimation_report:'estimation-planning',fujimoto_report:'appendix',colleague:'reporting',son_power:'curves'};
const bank=JSON.parse(fs.readFileSync('data/error-activities.json','utf8'));
(async()=>{
 const browser=await chromium.launch({headless:true,...(process.platform==='win32'?{channel:'msedge'}:{})});
 try{
  fs.mkdirSync('build/error-reviews',{recursive:true});
  const page=await browser.newPage({viewport:{width:1350,height:1000}}),errors=[];
  page.on('pageerror',e=>{errors.push(e.message);console.error(page.url(),e.stack);});
  const axe=process.env.AXE_PATH||require.resolve('axe-core/axe.min.js');
  for(const [name,chapter] of Object.entries(cases)){
   const item=bank[name],parts=item.segments.filter(x=>typeof x.error==='boolean'),count=parts.filter(x=>x.error).length;
   assert(count>0&&count<parts.length,'Include appropriate passages as well as errors');
   await page.goto(`${base}/book/${chapter}.html#${item.id}`,{waitUntil:'networkidle'});
   const root=page.locator('#'+item.id),popup=root.locator('.spot-popover');
   if(name==='fujimoto_report')await page.locator('#published-report-review').evaluate(el=>el.open=true);
   await root.locator('.spot-reset').click();
   if(item.review_mode==='judgment'){
    const forms=root.locator('.spot-judgment');assert.equal(await forms.count(),parts.length);
    for(let i=0;i<parts.length;i++){
     const f=forms.nth(i);assert.equal(await f.locator('.spot-judgment-feedback').isVisible(),false);
     await f.locator('input[value="'+String(parts[i].error)+'"]').check();
     await f.locator('textarea').fill('My reason for passage '+i);
     await f.locator('button[type="submit"]').click();
     assert(await f.locator('.spot-judgment-feedback').isVisible());
     assert.match(await f.locator('.spot-judgment-result').innerText(),/agrees/);
    }
    assert.equal(await root.locator('.spot-status').innerText(),`${parts.length} of ${parts.length} passages checked. ${parts.length} judgments correct.`);
    await page.reload({waitUntil:'networkidle'});
    assert.equal(await root.locator('.spot-judgment textarea').first().inputValue(),'My reason for passage 0');
    const first=root.locator('.spot-judgment').first();
    await first.locator('input[value="'+String(!parts[0].error)+'"]').check();
    assert.equal(await first.locator('.spot-judgment-feedback').isVisible(),false);
    await first.locator('button').click();assert.match(await first.locator('.spot-judgment-result').innerText(),/Review your judgment/);
    if(name==='estimation_report'){
     assert(await root.evaluate(el=>Boolean(document.querySelector('#activity-mean_precision').compareDocumentPosition(el)&Node.DOCUMENT_POSITION_FOLLOWING)));
     const calculation=root.locator('.spot-judgment .spot-calculation').first();await calculation.locator('summary').click();assert.match(await calculation.innerText(),/62 \/ 0\.80 = 77\.5/);
    }
    await page.addScriptTag({path:axe});assert.deepEqual(await page.evaluate(async id=>(await axe.run('#'+id)).violations,item.id),[]);
    await root.locator('.spot-reset').click();assert.equal(await first.locator('textarea').inputValue(),'');
    continue;
   }
   assert.equal(await root.locator('.spot-choice[role="button"]').count(),parts.length);
   const rendered=await root.locator('.spot-choice').evaluateAll(nodes=>nodes.map(n=>n.childNodes[0].textContent));
   const normalizeQuotes=text=>text.replace(/[‘’]/g,"'").replace(/[“”]/g,'"');
   assert.deepEqual(rendered.map(normalizeQuotes),parts.map(x=>normalizeQuotes(x.text)),'Rendered passages preserve their source text and symbols');
   if(['report','discharge'].includes(name))assert.equal(await root.locator(':scope > .spot-text').count(),parts.length,'Report passages remain separated into readable paragraphs');
   assert.equal(await root.locator('.spot-found').count(),0);
   const correct=root.locator('.spot-choice[data-error="false"]').first();
   await correct.click();await popup.waitFor({state:'visible'});
   assert((await popup.innerText()).includes(parts.find(x=>!x.error).feedback_title||'This part is appropriate.'));
   if(name==='estimation_report'){
    assert.equal(parts.length,4);
    assert(await root.evaluate(el=>Boolean(document.querySelector('#activity-mean_precision').compareDocumentPosition(el)&Node.DOCUMENT_POSITION_FOLLOWING)),'Published example follows the population-mean activity');
    const calculation=popup.locator('.spot-calculation');
    assert.equal(await calculation.evaluate(el=>el.open),false);
    await calculation.locator('summary').click();
    assert.match(await calculation.innerText(),/62 \/ 0\.80 = 77\.5/);
    assert(await calculation.locator('p').isVisible());
   }
   const progress=found=>count===1?`${found} of 1 problem area found.`:`${found} of ${count} problem areas found.`;
   assert.equal(await root.locator('.spot-status').innerText(),progress(0));
   await page.keyboard.press('Escape');
   await popup.waitFor({state:'hidden'});assert(await correct.evaluate(el=>el===document.activeElement));
   const wrong=root.locator('.spot-choice[data-error="true"]').first();
   await wrong.focus();await page.keyboard.press('Enter');
   await popup.waitFor({state:'visible'});assert((await popup.innerText()).includes(parts.find(x=>x.error).feedback_title||'This part needs correction.'));
   assert.equal(await root.locator('.spot-status').innerText(),progress(1));
   assert(await popup.locator('a').getAttribute('href'));
   await popup.locator('.spot-close').click();
   await wrong.hover();await popup.waitFor({state:'visible'});
   await popup.hover();assert(await popup.isVisible(),'Revealed explanation remains hoverable');
   await page.keyboard.press('Escape');await popup.waitFor({state:'hidden'});
   await wrong.click();assert.equal(await root.locator('.spot-status').innerText(),progress(1));
   await page.keyboard.press('Escape');
   await page.reload({waitUntil:'networkidle'});assert.equal(await root.locator('.spot-found').count(),1);
   await root.locator('.spot-reset').click();assert.equal(await root.locator('.spot-found').count(),0);
   await page.addScriptTag({path:axe});
   const violations=await page.evaluate(async id=>(await axe.run('#'+id)).violations,item.id);
   assert.deepEqual(violations,[],`${name}: accessibility`);
  }
  await page.goto(`${base}/book/reporting.html#report-error-activity`,{waitUntil:'networkidle'});
  const report=page.locator('#report-error-activity');
  for(const theme of [0,1,2]){
   await page.locator('.book').evaluate((el,n)=>{el.classList.remove('color-theme-1','color-theme-2');if(n)el.classList.add('color-theme-'+n);},theme);
   const first=report.locator('.spot-judgment').first();
   await first.locator('input[value="false"]').check();await first.locator('button').click();
   await page.addScriptTag({path:axe});
   assert.deepEqual(await page.evaluate(async()=>(await axe.run('#report-error-activity')).violations),[],`theme ${theme}`);
   await page.screenshot({path:`build/error-reviews/report-theme-${theme}.png`});
   await page.keyboard.press('Escape');
  }
  await page.goto(base+'/book/Sample_size_open_module.html',{waitUntil:'networkidle'});
  assert.equal(await page.locator('.spot-activity[data-spot-ready]').count(),Object.keys(bank).length,'Complete HTML rebinds all reviews');
  const complete=page.locator('#report-error-activity .spot-judgment').first();
  await complete.locator('input[value="false"]').check();await complete.locator('button').click();
  assert(await complete.locator('.spot-judgment-feedback').isVisible());
  await page.locator('#published-report-review').evaluate(el=>el.open=false);
  await page.evaluate(()=>window.dispatchEvent(new Event('beforeprint')));
  await page.evaluate(()=>window.dispatchEvent(new Event('beforeprint')));
  await page.emulateMedia({media:'print'});
  assert.equal(await page.locator('.spot-popover:visible').count(),0);
  assert.equal(await page.locator('.spot-print-marker:visible').count(),Object.values(bank).reduce((n,x)=>n+x.segments.filter(s=>typeof s.error==='boolean').length,0));
  for(const details of await page.locator('.spot-answer-key').all())assert(await details.evaluate(el=>el.open));
  assert(await page.locator('#published-report-review').evaluate(el=>el.open),'Nested published review is visible when printed');
  await page.evaluate(()=>window.dispatchEvent(new Event('afterprint')));
  await page.emulateMedia({media:'screen'});
  assert.equal(await page.locator('#published-report-review').evaluate(el=>el.open),false,'Printing restores the reader\'s collapsed view');
  const mobile=await browser.newPage({viewport:{width:390,height:844},hasTouch:true,isMobile:true});
  await mobile.goto(base+'/book/reporting.html#report-error-activity',{waitUntil:'networkidle'});
  const mobileForm=mobile.locator('#report-error-activity .spot-judgment').first();
  await mobileForm.locator('input[value="false"]').tap();await mobileForm.locator('button').tap();
  assert(await mobileForm.locator('.spot-judgment-feedback').isVisible());
  assert(await mobile.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
  await mobile.screenshot({path:'build/error-reviews/report-mobile.png'});
  const offline=await browser.newPage({javaScriptEnabled:false});
  await offline.goto(base+'/book/reporting.html#report-error-activity');
  await offline.locator('#report-error-activity .spot-answer-key > summary').click();
  assert(await offline.locator('#report-error-activity .spot-answer-key li').first().isVisible());
  assert.equal(await offline.locator('#report-error-activity .spot-tools').isVisible(),false);
  assert.deepEqual(errors,[]);
  console.log(`Error reviews passed: ${Object.keys(bank).length} banks, appropriate/error choices, calculation disclosure, progress, persistence/reset, keyboard, hover, touch, themes, links, standalone HTML, print and no-script answers.`);
 }finally{await browser.close();}
})().catch(error=>{console.error(error);process.exit(1)});
