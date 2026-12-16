const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const base=process.argv[2]||'http://127.0.0.1:8769';
(async()=>{
 const browser=await chromium.launch({headless:true,...(process.platform==='win32'?{channel:'msedge'}:{})});
 const page=await browser.newPage({viewport:{width:1280,height:900}});
 const errors=[];page.on('pageerror',e=>errors.push(e.message));
 // Precision is introduced in the dedicated estimation chapter.
 for(const path of ['/book/estimation-planning.html','/book/Sample_size_open_module.html']) {
  console.log("Checking",path); await page.goto(base+path);
  const repeated = await page.evaluate(() => {
    const seen = new Map(), duplicates = [];
    document.querySelectorAll('[data-glossary-term]').forEach(link => {
      const chapter = link.closest('.print-chapter') || link.closest('.section.level1') || link.closest('.page-inner, .main-container, main');
      if (!seen.has(chapter)) seen.set(chapter,new Set());
      const terms=seen.get(chapter), term=link.dataset.glossaryTerm;
      if(terms.has(term)) duplicates.push(term);
      terms.add(term);
    });
    return duplicates;
  });
  assert.deepEqual(repeated,[], 'Glossary terms should be linked only once per chapter');
  const chapter=page.locator(path.includes('Sample_size_open_module')?'#tutorial-estimation-planning':'#estimation-planning');
  for(const id of ['margin-of-error','precision']){
   const link=chapter.locator('a[data-glossary-term="'+id+'"]');
   assert.equal(await link.count(),1,id+' has one glossary link in the chapter');
   assert((await link.getAttribute('href')).endsWith('#'+id));
   assert(await link.evaluate(el=>el.classList.contains('glossary-definition-link')));
   assert.equal(await link.evaluate(el=>getComputedStyle(el).textDecorationStyle),'dashed');
   assert.equal(await link.evaluate(el=>getComputedStyle(el,'::after').content),'"?"');
   await link.hover();await page.locator('#glossary-tooltip:not([hidden])').waitFor();
   assert.match(await page.locator('#glossary-tooltip').innerText(),id==='precision'?/narrower (?:confidence )?interval/:/5 percentage points/);
   await page.keyboard.press('Escape');
  }
  const term=page.locator('a[data-glossary-term="full-width"]:not(.no-glossary-tooltip)').first();
  await term.hover();await page.locator('#glossary-tooltip:not([hidden])').waitFor();
  assert((await page.locator('#glossary-tooltip').innerText()).includes('upper'));
  await page.keyboard.press('Escape');assert(await page.locator('#glossary-tooltip').isHidden());
  await term.focus();assert(await page.locator('#glossary-tooltip').isVisible());
  const bounds=await page.locator('#glossary-tooltip').boundingBox();
  await page.mouse.move(bounds.x+10,bounds.y+10);await page.waitForTimeout(250);
  assert(await page.locator('#glossary-tooltip').isVisible());
  await page.keyboard.press('Escape');
  await term.evaluate(el=>el.blur());await page.setViewportSize({width:390,height:844});await term.focus();
  assert(await page.locator('#glossary-tooltip').evaluate(el=>{let r=el.getBoundingClientRect();return r.left>=0&&r.right<=innerWidth}));
  assert((await term.getAttribute('href')).includes('#full-width'));
  assert.equal(await page.locator('pre a[data-glossary-term]').count(),0);
  await page.setViewportSize({width:1280,height:900});
 }
 await page.goto(base+'/book/clinical-question.html');
 const groupDifference=page.locator('a[data-glossary-term="between-group-differences"]');
 await groupDifference.hover();
 assert.match(await page.locator('#glossary-tooltip').innerText(),/individual patient/i);
 await page.keyboard.press('Escape');
 for (const [box,id] of [['q6','alpha'],['q7','beta']]) {
  const inline=page.locator('#sample-size-question-'+box+' > summary[data-glossary-hint="'+id+'"]');
  assert.equal(await inline.locator('a').count(),0,'Disclosure headings contain no nested controls');
  assert((await page.locator('a[data-glossary-term="'+id+'"]').getAttribute('href')).endsWith('#'+id));
  await inline.hover();assert(await page.locator('#glossary-tooltip').isVisible());
  await page.keyboard.press('Escape');
  await inline.focus();assert(await page.locator('#glossary-tooltip').isVisible());
  await page.keyboard.press('Escape');
 }
 await groupDifference.hover();
 await page.screenshot({path:'build/browser-checks/glossary-tooltip.png'});
 const definitions=JSON.parse(fs.readFileSync('data/glossary-terms.json','utf8'));
 const additions={
  'clinical-question':['pilot-study','randomized-superiority-trial','census','observational-study','prospective-study','retrospective-study'],
  calculations:['lasagnas-law'],
  reporting:['equivalence','computational-reproducibility'],
  'estimation-planning':['prevalence-definition','coverage-probability'],
  curves:['underpowered-study','success-criterion'],
  simulation:['differential-dropout','operating-characteristics'],
  'study-designs':['feasibility-study','cluster-randomized-trial','noninferiority','noninferiority-margin','sample-size-re-estimation-definition'],
  appendix:['replication','open-science','statistical-analysis-plan']
 };
 for(const [chapter,ids] of Object.entries(additions)){
  await page.goto(base+'/book/'+chapter+'.html');
  for(const id of ids){
   const term=page.locator('a[data-glossary-term="'+id+'"]');
   assert.equal(await term.count(),1,id);
   assert((await term.getAttribute('href')).endsWith('glossary.html#'+id),id);
   if(!await term.isVisible())await term.evaluate(el=>{
    for(let d=el.closest('details');d;d=d.parentElement.closest('details'))d.open=true;
   });
   await term.hover();
   const tooltip=page.locator('#glossary-tooltip:not([hidden])');
   await tooltip.waitFor();
   assert.equal(await tooltip.locator('p').innerText(),definitions.find(t=>t.id===id).definition);
   await page.keyboard.press('Escape');
   await term.focus();
   assert(await tooltip.isVisible());
   await page.keyboard.press('Escape');
  }
 }
 await page.goto(base+'/book/glossary.html');
 for(const entry of definitions) assert.equal(await page.locator('[id="'+entry.id+'"]').count(),1,entry.id);
 await page.goto(base+'/book/calculations.html');
 const recruitment = page.locator('.chapter-end-nav a').last();
 assert.equal(new URL(await recruitment.getAttribute('href'),page.url()).hash,'');
 assert(new URL(await recruitment.getAttribute('href'),page.url()).pathname.endsWith('/reporting.html'));
 await page.goto(base+'/book/calculations.html');
 assert.equal(await page.locator('.core-next').count(),0);
 await page.goto(base+'/book/Sample_size_open_module.html');
 assert.equal(await page.locator('.chapter-end-nav').count(),0);
 assert((await page.locator('a[href="#tutorial-calculations"]').count())>0);
 assert.deepEqual(errors,[]);
 await browser.close();console.log('Glossary checks passed: all term anchors, hover, focus, Escape, hoverable popup, narrow-screen bounds, standalone HTML and code exclusions.');
})().catch(e=>{console.error(e);process.exit(1)});
