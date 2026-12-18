const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const base=(process.argv[2]||'http://127.0.0.1:8769').replace(/\/$/,'');
let browser;
async function checkRoadmap(path) {
 const page=await browser.newPage({viewport:{width:1280,height:940},hasTouch:true});
 const errors=[];
 page.on('pageerror',e=>errors.push(e.message));
 await page.goto(base+path,{waitUntil:'networkidle'});
 const map=page.locator('.tutorial-roadmap'),tip=page.locator('#roadmap-tooltip');
 await map.evaluate(el=>el.scrollIntoView({block:'center'}));
 assert.equal(await map.locator('svg .map-link').count(),11);
 assert.equal(await map.locator('svg .map-core text').count(),6);
 assert.equal(await map.locator('.map-core[aria-description]').count(),3);
 assert.equal(await map.locator('.map-extension[aria-description]').count(),5);
 for(const link of await map.locator('a[aria-description]').all()){
  await link.hover();
  await tip.waitFor();
  assert.equal(await tip.innerText(),await link.getAttribute('aria-description'));
  assert.equal((await tip.innerText()).endsWith('?'),await link.evaluate(el=>el.classList.contains('map-extension')));
  const overlap=await tip.evaluate(t=>{
   const a=t.getBoundingClientRect();
   return [...document.querySelectorAll('.tutorial-roadmap .map-link')].some(l=>{
    const b=l.getBoundingClientRect();
    return a.left<b.right && a.right>b.left && a.top<b.bottom && a.bottom>b.top;
   });
  });
  assert(!overlap, 'The popup should leave neighbouring chapters accessible');
  await page.keyboard.press('Escape');
  assert.equal(await tip.isVisible(),false);
 }
 await page.mouse.move(1,1);
 const first=map.locator('.map-core').first(),last=map.locator('.map-extension').last();
 await first.focus();
 await page.keyboard.press('Tab');
 assert.equal(await map.locator('.map-core').nth(1).getAttribute('aria-describedby'),'roadmap-tooltip');
 await page.keyboard.press('Escape');
 assert.equal(await tip.isVisible(),false);
 await page.setViewportSize({width:360,height:800});
 await map.evaluate(el=>el.scrollIntoView({block:'center'}));
 await last.tap();
 await tip.locator('.tap-hint').waitFor();
 assert.equal(page.context().pages().length,1);
 const rect=await tip.boundingBox();
 assert(rect.x>=0 && rect.x+rect.width<=360 && rect.y>=0 && rect.y+rect.height<=800);
 await first.tap();
 assert.equal(page.context().pages().length,1);
 assert((await tip.innerText()).includes(await first.getAttribute('aria-description')));
 const [opened]=await Promise.all([page.waitForEvent('popup'),first.tap()]);
 assert.equal(page.context().pages().length,2);
 await opened.close();
 assert.deepEqual(errors,[]);
 await page.close();
}
(async()=>{
 fs.mkdirSync('build/browser-checks',{recursive:true});
 browser=await chromium.launch({headless:true,...(process.platform==='win32'?{channel:'msedge'}:{})});
 for (const path of ['/book/index.html','/book/Sample_size_open_module.html']) await checkRoadmap(path);
 const page=await browser.newPage({viewport:{width:1400,height:1000}}), errors=[];
 page.on('pageerror',e=>errors.push(e.message));
 await page.goto(base+'/');
 assert.equal(await page.locator('a.start-route').first().getAttribute('href'),'book/');
 // Bookdown initializes chapter collapsing after loading its navigation scripts.
 await page.goto(base+'/book/clinical-question.html',{waitUntil:'networkidle'});
 await page.waitForFunction(()=>getComputedStyle(document.querySelector('.sidebar-core-chapter > a')).backgroundColor==='rgb(219, 233, 251)');
 const chapterColors=await page.locator('.book-summary ul.summary > li[class*="sidebar-"]').evaluateAll(items=>items.map(item=>({
   level:item.dataset.level,background:getComputedStyle(item.querySelector(':scope > a')).backgroundColor
 })));
 assert.equal(chapterColors.length,8);
 assert(chapterColors.every(item=>/^\d+$/.test(item.level)),'Only chapter titles receive route colors');
 assert(chapterColors.filter(item=>Number(item.level)<=3).every(item=>item.background==='rgb(219, 233, 251)'));
 assert(chapterColors.filter(item=>Number(item.level)>3).every(item=>item.background==='rgb(231, 220, 246)'));
 assert.equal(await page.locator('.book-summary ul.summary > li > ul [class*="sidebar-"]').count(),0);
 const activityGroups=JSON.parse(fs.readFileSync('module/activity-contents.json','utf8'));
 for(const group of activityGroups) for(const activity of group.activities) {
  const section=page.locator('.book-summary li.chapter').filter({has:page.locator(':scope > a[href="'+group.chapter+'.html#'+activity.section+'"]')});
  const link=section.locator(':scope > .activity-toc > li > a[href="../'+activity.path+'"]');
  assert.equal(await link.count(),1,'Activity belongs to '+activity.section);
  assert.equal(await link.isVisible(),false,'Activities start collapsed until their section is selected');
 }
 assert(!(await page.locator('.book-summary a[href="calculations.html#adherence"]').isVisible()));
 await page.locator('.book-summary > nav > ul.summary > li.chapter > a[href="calculations.html"]').click();
 await page.waitForURL('**/calculations.html');
 assert(!(await page.locator('.book-summary a[href="calculations.html#adherence"]').isVisible()));
 await page.locator('.book-summary a[href="calculations.html#two-proportions"]').click();
 assert.equal(await page.locator('.book-summary a[href="calculations.html#adherence"]').count(),0,'Optional practice stays outside the chapter contents');
 assert.equal(await page.locator('#adherence').count(),0);
 assert.equal(await page.locator('#two-means [data-activity="pain_means_calculation"]').count(),1);
 await page.locator('.book-summary .activity-toc a[href="../book/calculations.html#calculate-sample-size"]').waitFor({state:'visible'});
 assert(!(await page.locator('.book-summary a[href="clinical-question.html#record-assumptions"]').isVisible()));
 await page.locator('.book-summary > nav > ul.summary > li.chapter > a[href="clinical-question.html"]').click();
 await page.waitForURL('**/clinical-question.html');
 await page.goto(base+'/book/study-designs.html',{waitUntil:'networkidle'});
 assert.equal(await page.locator('.book-summary a[href="study-designs.html#adherence"]').count(),0);
 assert.equal(await page.locator('#adherence').getAttribute('open'),null,'Optional probiotics practice starts collapsed');
 assert.equal(await page.locator('#adherence [data-activity="probiotics_calculation"]').count(),1);
 await page.goto(base+'/book/clinical-question.html',{waitUntil:'networkidle'});

 assert.equal(await page.locator('.book-summary ul.summary > li.chapter > a').first().evaluate(el=>getComputedStyle(el).fontSize),'14px');
 assert.equal(await page.locator('.book-summary .activity-toc a').first().evaluate(el=>getComputedStyle(el).fontSize),'13px');
 assert.match(await page.locator('.page-inner h2').first().innerText(), /The neuropathic pain trial: how many patients do you need\?/);
 assert.match(await page.locator('.page-inner h2 + p').first().innerText(), /How did the researchers in the paper your colleague read/i);
 const misconceptionContext=await page.locator('#misconception-pilot-effect').evaluate(el=>({
  before:el.previousElementSibling.textContent,after:el.nextElementSibling.textContent,
  consecutive:Array.from(document.querySelectorAll('details.misconception')).some(box=>box.nextElementSibling?.matches('details.misconception'))
 }));
 assert.match(misconceptionContext.before,/Estimates from small pilot studies can be highly uncertain/);
 assert.match(misconceptionContext.after,/clinical threshold is therefore 20 percentage points/);
 assert.equal(misconceptionContext.consecutive,false,'Misconceptions are separated by their relevant explanations');
 assert(await page.locator('table').first().isVisible());
 assert.equal(await page.locator('.page-inner p').first().evaluate(el=>getComputedStyle(el).fontWeight),'400');
 assert(Number(await page.locator('table th').first().evaluate(el=>getComputedStyle(el).fontWeight)) >= 600);
 assert(Number(await page.locator('.page-inner h1').evaluate(el=>getComputedStyle(el).fontWeight))>=500);
 assert(Number(await page.locator('details.misconception > summary').first().evaluate(el=>getComputedStyle(el).fontWeight))>=500);
 const answerWeights=await page.locator('details.model-answer > summary').evaluateAll(nodes=>nodes.map(el=>getComputedStyle(el).fontWeight));
 assert(answerWeights.length && answerWeights.every(weight=>weight==='400'),'Model answer controls use regular text');
 assert(!(await page.locator('.page-inner').innerText()).includes('analysable'));
 for(const pre of await page.locator('details.r-code-output pre').all()) assert.equal(await pre.isVisible(),false);
 // Immediately preceding/following figures and tables need no duplicate preview.
 const nearby=page.locator('.page-inner a[href*="fig:pain-pilot-patients"]').first();
 assert.equal(await nearby.getAttribute('data-reference-preview'),null);
 assert.equal(await nearby.evaluate(el=>el.nextElementSibling?.classList.contains('reference-preview-button')||false),false);
 await page.goto(base+'/book/estimation-planning.html');
 const previousTable=page.locator('.page-inner a[href*="tab:clinical-intervals"]').first();
 assert.equal(await previousTable.getAttribute('data-reference-preview'),null);
 // Keep cross-chapter preview coverage independent of editorial cross-references.
 // This fixture is injected only into the test response, never the published page.
 await page.route('**/book/simulation.html',async route=>{
  const response=await route.fetch();
  const body=(await response.text()).replace(/(<div id="simulation"[^>]*>)/,'$1<p><a href="curves.html#fig:power-curves">Power curves preview fixture</a></p>');
  await route.fulfill({response,body});
 });
 await page.goto(base+'/book/simulation.html');
 const cross=page.locator('a[data-reference-preview][href*="fig:power-curves"]').first();
 await cross.hover();await page.locator('#reference-preview:not([hidden]) img').waitFor();
 assert(await page.locator('#reference-preview img').evaluate(img=>img.complete&&img.naturalWidth>0));
 await page.keyboard.press('Escape');await page.locator('#reference-preview').waitFor({state:'hidden'});
 await cross.blur();await cross.focus();await page.locator('#reference-preview:not([hidden]) img').waitFor();
 await page.screenshot({path:'build/browser-checks/reference-preview.png'});
 await page.setViewportSize({width:390,height:844});
 await cross.locator('xpath=following-sibling::button[1]').click();
 assert(await page.locator('#reference-preview').evaluate(el=>{const r=el.getBoundingClientRect();return r.left>=0&&r.right<=innerWidth;}));
 await page.goto(base+'/book/feasibility.html#dataset-reuse');
 assert((await page.locator('#dataset-reuse').innerText()).includes('different question'));
 await page.goto(base+'/book/index.html');
 assert.equal(await page.locator('.page-inner #using-the-toolbar, .book-summary a[href*="using-the-toolbar"]').count(),0);
 const help=page.locator('.book-header a[aria-label="Help: using the toolbar"]');
 const before=page.url(); await help.click();
 const dialog=page.locator('#toolbar-help-dialog'); assert(await dialog.isVisible());
 assert.equal(page.url(),before); assert.equal(await dialog.locator('table').count(),1);
 await page.keyboard.press('Escape'); assert.equal(await dialog.isVisible(),false);
 assert(await help.evaluate(el=>document.activeElement===el));
 await page.setViewportSize({width:390,height:844}); await help.click();
 assert(await dialog.evaluate(el=>{const r=el.getBoundingClientRect();return r.left>=0&&r.right<=innerWidth&&r.height<=innerHeight;}));
 await dialog.locator('button').click(); assert.equal(await dialog.isVisible(),false);
 for(const ext of ['html','pdf']){const r=await page.request.get(base+'/book/Sample_size_open_module.'+ext);assert(r.ok());assert((await r.body()).length>1000);}
 for(const slug of ['clinical-question','power','calculations','curves','simulation','feasibility','exercises','study-designs','glossary','common-mistakes','appendix','references']) {
  await page.goto(base+'/book/'+slug+'.html');
  assert.equal(await page.locator('.chapter-downloads, .tutorial-downloads').count(),0);
 }
 const retired=await page.request.get(base+'/book/downloads/calculations.pdf');assert.equal(retired.status(),404);
 await page.route('**/book/Sample_size_open_module.html',async route=>{
  const response=await route.fetch();
  const body=(await response.text()).replace('<main>','<main><p><a href="#fig:power-curves">Distant figure preview fixture</a></p>');
  await route.fulfill({response,body});
 });
 await page.goto(base+'/book/Sample_size_open_module.html');
 const chapterCount=require('../module/chapter-order.json').length+5;
 assert.equal(await page.locator('.print-chapter').count(),chapterCount);
 assert.equal(await page.locator('.tutorial-contents > ol > li > a').count(),chapterCount);
 assert(await page.locator('main img').evaluateAll(images=>images.every(img=>img.src.startsWith('data:'))));
 assert((await page.locator('#refs').innerText()).includes('Julious'));
 assert(await page.locator('svg').count()>0);
 assert.equal(await page.locator('details.r-code-output pre').first().isVisible(),false);
 assert(await page.locator('table').first().isVisible());
 // In the complete HTML, a distant reference still previews its same-page target.
 const distant=page.locator('a[data-reference-preview][href="#fig:power-curves"]').first();
 await distant.hover();await page.locator('#reference-preview:not([hidden]) img').waitFor();
 await page.keyboard.press('Escape');await page.locator('#reference-preview').waitFor({state:'hidden'});
 await page.locator('[id="fig:power-curves"]').evaluate(el=>el.closest('.figure').scrollIntoView());
 await distant.dispatchEvent('focus');
 assert.equal(await page.locator('#reference-preview').isVisible(),false,'A visible original suppresses the duplicate preview');
 assert.deepEqual(errors,[]);
 console.log('READER TOOLS CHECK PASSED: case-first order, misconceptions beside their relevant explanations, raw output folded, visible summaries, hover/focus/cross-chapter/touch previews, reuse example, one complete HTML/PDF download pair, self-contained mathematical figures.');
 await browser.close();
})().catch(async e=>{console.error(e);if(browser)await browser.close();process.exit(1);});
