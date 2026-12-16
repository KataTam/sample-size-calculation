// Reproduce the reported preview failure and protect written report answers.
const {chromium}=require('playwright'),assert=require('node:assert/strict'),fs=require('node:fs');
const base=(process.argv[2]||'http://127.0.0.1:8769').replace(/\/$/,'');
(async()=>{
 const browser=await chromium.launch({headless:true,...(process.platform==='win32'?{channel:'msedge'}:{})});
 try{
  fs.mkdirSync('build/week6-checks',{recursive:true});
  const page=await browser.newPage({viewport:{width:1360,height:1000}}),errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  await page.goto(base+'/book/calculations.html',{waitUntil:'networkidle'});
  const figure=page.locator('.figure').filter({has:page.locator('[id="fig:normal-multiplier"]')});
  await figure.scrollIntoViewIfNeeded();
  const trigger=page.locator('a[href$="#fig:normal-multiplier"] + button').first();
  // Place the original partly in view, the condition that suppressed explicit previews.
  await figure.evaluate(el=>el.scrollIntoView({block:'center'}));
  assert(await figure.isVisible());
  await trigger.focus();await page.keyboard.press('Enter');
  assert(await page.locator('#reference-preview').isVisible());
  await page.keyboard.press('Escape');
  assert.equal(await page.locator('#reference-preview').isVisible(),false);
  assert(await trigger.evaluate(el=>el===document.activeElement));
  await trigger.click();await page.locator('#reference-preview button').click();
  assert.equal(await page.locator('#reference-preview').isVisible(),false);
  const quiz=page.locator('.chapter-quiz');
  for(const id of ['q11','w6-proportions','w6-means','w6-recruitment','smaller-benefit','changed-outcome']){
   assert.equal(await quiz.locator('fieldset[data-question="'+id+'"]').count(),1,'Chapter 2 application '+id);
  }
  await figure.screenshot({path:'build/week6-checks/normal-distances.png'});
  await page.goto(base+'/book/estimation-planning.html',{waitUntil:'networkidle'});
  const variability=page.locator('.figure').filter({has:page.locator('[id="fig:proportion-variability"]')});
  await variability.screenshot({path:'build/week6-checks/proportion-variability.png'});
  await page.goto(base+'/assumptions_report/',{waitUntil:'networkidle'});
  await page.locator('#question').fill('My retained question');
  await page.locator('#plan-basis').selectOption('pain');
  assert(await page.locator('#replace-plan-dialog').isVisible());
  await page.locator('#keep-plan').click();
  assert.equal(await page.locator('#question').inputValue(),'My retained question');
  assert.equal(await page.locator('#plan-basis').inputValue(),'own');
  await page.locator('#plan-basis').selectOption('pain');await page.keyboard.press('Escape');
  assert.equal(await page.locator('#question').inputValue(),'My retained question');
  for(const section of await page.locator('.plan-section').all()){
   await section.locator('summary').first().click();
   assert.equal(await page.locator('#question').inputValue(),'My retained question');
  }
  await page.reload();await page.locator('#resume-plan-button').click();
  assert.equal(await page.locator('#question').inputValue(),'My retained question');
  await page.locator('#plan-basis').selectOption('pain');await page.locator('#replace-plan').click();
  assert.match(await page.locator('#question').inputValue(),/neravixa/);
  await page.locator('#question').fill('Edited prepared example');
  await page.reload();await page.locator('#resume-plan-button').click();
  assert.equal(await page.locator('#question').inputValue(),'Edited prepared example');
  assert.equal(await page.locator('.plan-section').count(),4);
  const mobile=await browser.newPage({viewport:{width:390,height:844},hasTouch:true,isMobile:true});
  await mobile.goto(base+'/book/calculations.html',{waitUntil:'networkidle'});
  await mobile.locator('a[href$="#fig:normal-multiplier"] + button').first().tap();
  assert(await mobile.locator('#reference-preview').isVisible());
  await mobile.locator('#reference-preview button').tap();
  assert.equal(await mobile.locator('#reference-preview').isVisible(),false);
  assert.deepEqual(errors,[]);
  console.log('Week 6: explicit keyboard/touch previews, Chapter 2 applications, report cancellation, section changes and saved own/prepared answers passed.');
 }finally{await browser.close();}
})().catch(error=>{console.error(error);process.exit(1)});
