// One answer set, one report, and the two starting points remain distinct.
const {chromium}=require('playwright'),assert=require('node:assert/strict'),fs=require('node:fs');
const {saveReportPair}=require('./report_test_helpers.cjs');
const base=(process.argv[2]||'http://127.0.0.1:8769').replace(/\/$/,'');
(async()=>{
 const browser=await chromium.launch({headless:true,...(process.platform==='win32'?{channel:'msedge'}:{})});
 try{
  const context=await browser.newContext({viewport:{width:1440,height:1000},acceptDownloads:true}),page=await context.newPage(),errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  await page.goto(base+'/assumptions_report/');
  assert.equal(await page.locator('#plan-basis').inputValue(),'own');
  for(const input of await page.locator('textarea').all())assert.equal(await input.inputValue(),'');
  const form=await page.locator('.form-pane').boundingBox(),report=await page.locator('#report-pane').boundingBox();
  assert(report.x>=form.x+form.width,'Report is on the right');
  assert.equal(await page.locator('#progress,.section-progress,.section-review,#supporting-study-plan').count(),0);
  await page.locator('#question').fill('Does the intervention improve recovery in adults?');
  await page.locator('#plan-section-2').evaluate(el=>el.open=true);
  await page.locator('#references').fill('Example Author. (2026). A study-specific evidence source.');
  const own=await saveReportPair(page,page,'#save','#save-word','unified-own-report');
  assert.match(own.html,/study-specific evidence source/);
  assert.doesNotMatch(own.html,/neravixa|duloxetine|56 analyzable/);
  assert.equal(own.model.title,'Sample size calculation report');
  await page.locator('#plan-basis').selectOption('pain');if(await page.locator('#replace-plan-dialog').isVisible())await page.locator('#replace-plan').click();
  await page.waitForFunction(()=>/R \d+\.\d+\.\d+/.test(document.getElementById('software').value));
  assert.equal(await page.locator('#references').inputValue(),'');
  const teaching=await saveReportPair(page,page,'#save','#save-word','unified-teaching-report');
  for(const field of ['question','clinical','planning','variation','power','counts','software','recruitment','sensitivity']){
   const answer=await page.locator('#'+field).inputValue();
   const count=teaching.model.blocks.filter(b=>b.runs?.map(r=>r.text).join('').includes(answer)).length;
   assert.equal(count,1,field+' appears once');
  }
  const text=teaching.model.blocks.map(b=>b.runs?.map(r=>r.text).join('')).join('\n');
  assert.match(text,/55\.68382.*56.*112/);
  assert.match(text,/59 per group \(118 total\)/);
  assert.match(text,/Prepared using.*Tamasi \(2026\)/);
  assert.doesNotMatch(text,/\b(you|your|we|our|I would)\b|Section review|source version|marked ready|Supporting study plan|Guidance behind|Teaching materials:/i);
  assert.equal(teaching.model.blocks.filter(b=>b.type==='heading'&&b.runs[0]?.text==='References').length,1);
  const chapter=await context.newPage();
  await chapter.goto(base+'/book/reporting.html');
  const exampleFields=await chapter.locator('.annotated-report [data-report-field]').evaluateAll(nodes=>nodes.map(p=>[p.dataset.reportField,p.textContent.trim()]));
  const appFields=await page.locator('#report [data-report-field]').evaluateAll(nodes=>nodes.map(p=>[p.dataset.reportField,p.textContent.trim()]));
  assert.equal(appFields.length,exampleFields.length);
  for(const [id,answer] of appFields){
   const annotated=exampleFields.find(([key])=>key===id);
   assert(annotated&&annotated[1].endsWith(answer),'Example 3.1 matches the report answer for '+id);
  }
  assert(await chapter.locator('.annotated-report [data-report-field]').evaluateAll(nodes=>
    nodes.length>0 && nodes.every(el=>el.parentElement.tagName==='P' && el.parentElement.querySelectorAll('[data-report-field]').length===1)),
    'Each labeled report entry has its own paragraph');
  const tableIds=await chapter.locator('.page-inner table').evaluateAll(tables=>
    tables.map(table=>table.querySelector('caption [id^="tab:"]')?.id));
  assert.deepEqual(tableIds,['tab:planning-assumptions','tab:two-pain-trials','tab:report-evidence','tab:report-sensitivity']);
  assert.equal(await chapter.locator('#appraise-conclusions table [id="tab:two-pain-trials"]').count(),1);
  assert.equal(await chapter.locator('[id="tab:report-annotations"]').count(),1,'The old table link remains available');
  assert.equal(await chapter.locator('#report-error-activity .spot-part').count(),4,'The review follows the same four report sections');
  await chapter.close();
  await page.locator('#study-settings').evaluate(el=>el.open=true);
  await page.locator('#outcome').selectOption('continuous');
  assert.match(await page.locator('#question').inputValue(),/mean improvement in pain scores/);
  assert.match(await page.locator('#sensitivity').inputValue(),/58\.4%.*90\.3%.*99\.1%.*64\.4%/);
  assert.match(await page.locator('#resources').inputValue(),/15 patients per month.*128 participants/);
  assert.match(await page.locator('#conclusion').inputValue(),/mean difference of three points/);
  const means=await saveReportPair(page,page,'#save','#save-word','unified-means-report');
  assert.match(means.html,/60 analyzable patients per group/);
  assert.doesNotMatch(means.html,/55\.68382|56 analyzable|percentage points|118 total/);
  await page.locator('#question').fill('My edited research question');
  await page.locator('#outcome').selectOption('binary');
  assert.equal(await page.locator('#question').inputValue(),'My edited research question');
  assert.match(await page.locator('#counts').inputValue(),/55\.68382/);
  await page.locator('#outcome').selectOption('continuous');
  page.once('dialog',dialog=>dialog.accept());
  await page.locator('#example').click();
  assert.equal(await page.locator('#outcome').inputValue(),'continuous');
  assert.match(await page.locator('#sensitivity').inputValue(),/64\.4%/);
  await page.locator('#outcome').selectOption('binary');
  await page.locator('#study-settings').evaluate(el=>el.open=false);
  fs.mkdirSync('build/unified-report',{recursive:true});
  await page.locator('main').scrollIntoViewIfNeeded();
  await page.screenshot({path:'build/unified-report/teaching-desktop.png'});
  await page.locator('#plan-basis').selectOption('own');if(await page.locator('#replace-plan-dialog').isVisible())await page.locator('#replace-plan').click();
  for(const input of await page.locator('textarea').all())assert.equal(await input.inputValue(),'');
  assert.doesNotMatch(await page.locator('#report').innerText(),/neravixa|duloxetine/);
  await page.setViewportSize({width:800,height:900});
  await page.evaluate(()=>{document.body.classList.add('tutorial-embedded');document.body.dataset.inlineEngine='assumptions_report';});
  const inlineForm=await page.locator('.form-pane').boundingBox(),inlineReport=await page.locator('#report-pane').boundingBox();
  assert(inlineReport.x>=inlineForm.x+inlineForm.width,'Embedded report is also on the right');
  assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
  await page.setViewportSize({width:400,height:850});
  await page.locator('#preview').click();
  assert(await page.locator('#report-pane').isVisible());
  assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
  await page.locator('#preview').click();
  assert(await page.locator('#question').isVisible());
  assert.deepEqual(errors,[]);
  console.log('Unified report: both starting points, single answers, right-hand preview, neutral exports, references and mobile navigation passed.');
 }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exit(1);});
