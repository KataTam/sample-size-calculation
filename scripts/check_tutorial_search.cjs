const {chromium} = require('playwright');
const assert = require('node:assert/strict');
const base = process.argv[2] || 'http://127.0.0.1:8769';
(async () => {
  const browser = await chromium.launch({headless:true, ...(process.platform === 'win32' ? {channel:'msedge'} : {})});
  try {
    const page = await browser.newPage();
    await page.goto(`${base}/book/common-mistakes.html`);
    const boxes = page.locator('.page-inner details.misconception');
    assert.equal(await boxes.count(), 15);
    assert.equal(await boxes.evaluateAll(nodes => nodes.filter(n => n.open).length), 0);
    assert.equal(await page.locator('.page-inner h2').count(), 0);
    assert.equal(await page.locator('.summary a[href*="common-mistakes.html#"]').count(), 0);
    await boxes.first().locator('summary').click();
    assert(await boxes.first().locator('p').isVisible());
    await page.goto(`${base}/book/index.html`);
    await page.locator('a[aria-label="Search"], a[title="Search"]').first().click();
    const input = page.locator('#search-box');
    await input.fill('Monte Carlo');
    const results = page.locator('#tutorial-search-results a');
    await results.first().waitFor();
    const urls = await results.evaluateAll(nodes => nodes.map(n => n.getAttribute('href')));
    assert(urls.some(u => u.startsWith('simulation.html#')));
    assert(urls.some(u => u.startsWith('glossary.html#')));
    assert(await results.first().locator('.search-chapter').isVisible());
    assert(await page.locator('#tutorial-search-results mark').count()>0,'Query words highlighted in results');
    assert(await page.locator('.tutorial-search-status').evaluate(el=>el.nextElementSibling===null),'Count below results');
    assert(await input.evaluate(el=>{const r=el.getBoundingClientRect();return r.width>150&&r.height>=44;}),'Query remains legible');
    await input.fill('20% better');
    await page.locator('#tutorial-search-results a[href*="does-20-better"]').waitFor();
    await page.locator('#tutorial-search-results a[href*="does-20-better"]').click();
    await page.waitForURL('**/common-mistakes.html#does-20-better-mean-20-percentage-points');
    assert(await page.locator('#does-20-better-mean-20-percentage-points').evaluate(n => n.open));
    await page.goto(`${base}/book/clinical-question.html`);
    const pico = page.locator('.page-inner p').filter({hasText:'Begin by defining your research question'});
    assert(await pico.locator('a[href*="ref-richardson1995"]').count());
    assert.equal(await page.locator('.planning-assumptions').count(),0);
    await page.goto(`${base}/book/reporting.html`);
    const chapterLinks=await page.locator('.planning-assumptions a[href]').evaluateAll(links=>links.map(a=>new URL(a.href).pathname));
    for (const chapter of ['clinical-question','calculations','curves'])
      assert(chapterLinks.some(path=>path.endsWith('/'+chapter+'.html')), 'Report table links to '+chapter);
    assert.equal(await page.locator('#model-answer-protocol-counts').count(),0);
    await page.goto(`${base}/book/calculations.html`);
    assert.equal(await page.locator('#model-answer-protocol-counts').count(),1);
    console.log('Reference-page disclosures, PICO citation, whole-tutorial search and anchored results verified.');
  } finally { await browser.close(); }
})().catch(e => {console.error(e); process.exit(1);});
