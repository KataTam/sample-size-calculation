const {chromium}=require('playwright');
const {saveReportPair}=require('./report_test_helpers.cjs');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const base=process.argv[2] || 'http://127.0.0.1:8769';
const bank=JSON.parse(fs.readFileSync('site/quiz/questions.json','utf8'));
(async()=>{
 const forms=JSON.parse(fs.readFileSync('data/pilot-forms.json','utf8'));
 for(const form of Object.values(forms)){
  assert(form.questions.every(q=>q.required===false),'All session questions are optional');
  assert(!form.questions.some(q=>/how confident/i.test(q.title)||bank.questions.some(item=>item.question===q.title)));
 }
 assert.deepEqual(bank.chapter_checks,Object.keys(bank.chapters),'Every chapter has a quiz');
 assert.equal(new Set(bank.questions.map(q=>q.id)).size,bank.questions.length);
 for(const q of bank.questions){
  assert.equal(q.options.length,4);
  assert.equal(new Set(q.options).size,4);
  assert(q.answer>=0 && q.answer<4);
  const [file,anchor]=q.link.split('#');
  assert(fs.readFileSync('_site/book/'+file,'utf8').includes(`id="${anchor}"`),'Missing feedback target '+q.link);
 }
 const browser=await chromium.launch({headless:true,...(process.platform==='win32'?{channel:'msedge'}:{})});
 try{
  const page=await browser.newPage({viewport:{width:1200,height:950}});
  const errors=[];page.on('pageerror',e=>errors.push(e.message));
  for(const ch of bank.chapter_checks){
   await page.goto(base+'/quiz/?chapter='+ch);
   await page.waitForFunction(()=>!document.getElementById('start').disabled);
   assert.equal(await page.locator('#chapter').inputValue(),ch);
   await page.locator('#route').selectOption('all');
   await page.locator('#start').click();
   assert.equal(await page.locator('fieldset').count(),bank.questions.filter(q=>q.chapter===ch&&q.chapter_check!==false && !q.inline_check).length);
   assert.equal(await page.locator('#questions .quiz-level').count(),0,'Chapter name is not repeated under each question');
   assert(!/\b(Core|Advanced)\b/.test(await page.locator('#quiz').innerText()));
   assert.equal(await page.locator('#results').isVisible(),false);
  }
  await page.evaluate(()=>localStorage.removeItem('sample-size-cumulative-quiz-v2'));
  await page.goto(base+'/quiz/');
  await page.waitForFunction(()=>!document.getElementById('start').disabled);
  await page.locator('#start').click();
  const cumulative=bank.questions.filter(q=>q.chapter_check===false);
  const core=cumulative.filter(q=>q.level==='core');
  const chapterTexts=new Set(bank.questions.filter(q=>q.chapter_check!==false && !q.inline_check).map(q=>q.question));
  assert(cumulative.every(q=>!chapterTexts.has(q.question)),'Cumulative quiz uses distinct questions');
  const order=await page.locator('fieldset').evaluateAll(xs=>xs.map(x=>x.dataset.question));
  assert.notDeepEqual(order,core.map(q=>q.id),'Fresh cumulative attempts shuffle question order');
  await page.reload();
  await page.locator('fieldset').first().waitFor();
  assert.deepEqual(await page.locator('fieldset').evaluateAll(xs=>xs.map(x=>x.dataset.question)),order,'Reload preserves question order');
  assert.equal(await page.locator('fieldset').count(),core.length);
  await page.locator('button[type=submit]').click();
  assert.equal(await page.locator('#results').isVisible(),false,'No score is shown for an empty attempt');
  assert.equal(await page.locator('#quiz [required]').count(),0);
  await page.locator('fieldset').first().locator('input').first().check();
  await page.locator('button[type=submit]').click();
  assert.match(await page.locator('#score').innerText(),/of 1 correct.*skipped/);
  assert.equal(await page.locator('#review details.quiz-answer').count(),1);
  await page.reload();await page.locator('#continue').click();
  assert.equal(await page.locator('#questions input:checked').count(),1);
  assert.deepEqual(await page.locator('fieldset').evaluateAll(xs=>xs.map(x=>x.dataset.question)),order);
  for(const [i,q] of core.entries())await page.locator(`input[name="${q.id}"][value="${i<2?(q.answer+1)%4:q.answer}"]`).check();
  await page.locator('button[type=submit]').click();
  assert((await page.locator('#score').innerText()).startsWith(`${core.length-2} of ${core.length} correct`));
  assert.equal(await page.locator('#review a').count(),core.length);
  await page.locator('#retry').click();
  assert.equal(await page.locator('fieldset').count(),2);
  for(const q of core.slice(0,2))await page.locator(`input[name="${q.id}"][value="${q.answer}"]`).check();
  await page.locator('button[type=submit]').click();
  assert((await page.locator('#score').innerText()).includes('2 of 2 correct'));
  assert.equal(await page.locator('#retry').isVisible(),false);
  await page.locator('#again').click();
  await page.locator('#route').selectOption('all');
  await page.locator('#start').click();
  assert.equal(await page.locator('fieldset').count(),cumulative.length);
  assert(!/\b(Core|Advanced)\b/.test(await page.locator('#quiz').innerText()));
  for(const q of cumulative)await page.locator(`input[name="${q.id}"][value="${q.answer}"]`).check();
  await page.locator('button[type=submit]').click();
  assert((await page.locator('#score').innerText()).includes('100%'));
  fs.mkdirSync('build/browser-checks',{recursive:true});
  await page.screenshot({path:'build/browser-checks/quiz-results.png'});
  await page.setViewportSize({width:390,height:844});
  await page.goto(base+'/quiz/?chapter=power');
  await page.waitForFunction(()=>!document.getElementById('start').disabled);
  assert.equal(await page.locator('#chapter').inputValue(),'clinical-question','Former power chapter links open the merged chapter check');
  await page.locator('#start').click();
  await page.screenshot({path:'build/browser-checks/quiz-mobile.png'});
  assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
  await page.goto(base+'/assumptions_report/');
  await page.locator('#plan-section-2 > summary').click();
  await page.locator('#software').fill('Pooled score test; R 4.5.1; recorded source commit and saved input file');
  await page.locator('#preview').click();
  assert((await page.locator('#report').innerText()).includes('R 4.5.1'));
  const {html}=await saveReportPair(page,page,'#download','#download-word','study-plan-quiz');
  assert(html.includes('recorded source commit'));
  assert.deepEqual(errors,[]);
  console.log('Quiz: all chapter filters, core/advanced coverage, partial answers, scores, feedback anchors, retry and mobile layout passed.');
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exit(1)});
