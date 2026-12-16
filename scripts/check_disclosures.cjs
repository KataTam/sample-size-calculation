// Run against the author's loopback preview: node scripts/check_disclosures.cjs [base URL]
const {chromium} = require('playwright');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const base = (process.argv[2] || 'http://127.0.0.1:8769').replace(/\/$/, '');
let browser;

(async () => {
  browser = await chromium.launch({channel: 'msedge', headless: true});
  const page = await browser.newPage({viewport: {width: 1400, height: 1000}});
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  fs.mkdirSync('build/browser-checks', {recursive: true});
  await page.goto(base + '/book/clinical-question.html');
  assert.equal(await page.locator('.learning-goals li').count(), 4);
  const misconception = page.locator('#misconception-pilot-effect');
  assert.equal(await misconception.getAttribute('open'), null);
  assert.equal(await misconception.locator('p').isVisible(), false);
  assert.equal(await misconception.evaluate(el => getComputedStyle(el).backgroundColor), 'rgb(255, 231, 172)');
  await misconception.locator('summary').click();
  assert.equal(await misconception.locator('p').isVisible(), true);
  await misconception.locator('summary').press('Enter');
  assert.equal(await misconception.locator('p').isVisible(), false);
  await misconception.locator('summary').press('Space');
  assert.equal(await misconception.locator('p').isVisible(), true);
  await misconception.locator('summary').press('Space');

  assert.equal(await page.locator('.figure img').first().isVisible(), true);
  await page.evaluate(() => document.querySelector('.book').classList.add('color-theme-2'));
  assert.equal(await misconception.evaluate(el => getComputedStyle(el).backgroundColor), 'rgb(73, 59, 32)');
  await page.evaluate(() => document.querySelector('.book').classList.remove('color-theme-2'));
  await misconception.scrollIntoViewIfNeeded();
  await page.screenshot({path: 'build/browser-checks/misconceptions-desktop.png'});
  await page.setViewportSize({width: 390, height: 844});
  if (await page.locator('.book').evaluate(el => el.classList.contains('with-summary'))) {
    await page.getByRole('link', {name: 'Toggle Sidebar', exact: true}).click();
    await page.waitForTimeout(500);
  }
  await misconception.scrollIntoViewIfNeeded();
  assert.equal(await misconception.evaluate(el => { const r = el.getBoundingClientRect(); return r.left >= 0 && r.right <= innerWidth; }), true);
  await page.screenshot({path: 'build/browser-checks/misconceptions-mobile.png'});

  const chapters = require('../module/chapter-order.json').map(c=>c.id);
  let misconceptions=0;
  for (const chapter of [...chapters, 'exercises', 'glossary', 'common-mistakes']) {
    await page.goto(base + '/book/' + chapter + '.html');
    assert.equal(await page.locator('.learning-goals').count(), Number(chapters.includes(chapter)), chapter);
    if(chapters.includes(chapter))assert(await page.locator('.learning-goals li').count() >= 2);
    misconceptions+=await page.locator('details.misconception').count();
    for (const element of await page.locator('details.misconception, details.r-code-output').all()) {
      assert.equal(await element.getAttribute('open'), null);
    }
  }

  await page.goto(base + '/book/reporting.html');
  assert.match(await page.locator('#activity-assumptions_report [data-inline-dedicated]').getAttribute('href'), /assumptions_report\/\?activity=assumptions_report$/);
  await page.locator('#sample-size-report-methods > summary').click();
  const code = page.locator('#sample-size-report-methods details.r-code-output').first();
  assert.equal(await code.getAttribute('open'), null);
  assert.equal(await code.locator('pre').first().isVisible(), false);
  const output = page.locator('pre:not(.sourceCode):not(.r)').first();
  assert.equal(await output.isVisible(), false);
  const savedOutput = await output.innerText();
  await code.locator('summary').click();
  assert.equal(await code.locator('pre').first().isVisible(), true);
  await code.locator('summary').press('Enter');
  assert.equal(await code.locator('pre').first().isVisible(), false);
  assert.equal(await output.innerText(), savedOutput);
  assert.equal(await output.isVisible(), false);
  await page.setViewportSize({width: 1400, height: 1000});
  await page.goto(base + '/book/exercises.html');
  const discharge = page.locator('#misconception-percentage-points');
  assert.equal(await discharge.isVisible(), false);
  await page.locator('summary').filter({hasText: 'Show the calculation and interpretation'}).click();
  assert.equal(await discharge.isVisible(), true);
  assert.equal(await discharge.locator('p').isVisible(), false);
  await discharge.locator('summary').click();
  assert.equal(await discharge.locator('p').isVisible(), true);

  await page.goto(base + '/book/Sample_size_open_module.html');
  assert.equal(await page.locator('#tutorial-index .learning-goals').count(), 2);
  for(const chapter of chapters)assert.equal(await page.locator('#tutorial-'+chapter+' .learning-goals ul').count(), 1, chapter);
  assert(misconceptions>=13);
  assert.equal(await page.locator('details.misconception').count(), misconceptions);
  for (const element of await page.locator('details.misconception').all()) {
    assert.equal(await element.getAttribute('open'), null);
  }
  await page.locator('details.r-code-output').first().waitFor();
  const sourceBlocks = page.locator('pre.r');
  assert(await sourceBlocks.count() > 20);
  for (const source of await sourceBlocks.all()) assert.equal(await source.isVisible(), false);
  const standaloneOutput = page.locator('pre:not(.r):not(.sourceCode)').first();
  assert.equal(await standaloneOutput.isVisible(), false);
  await page.locator('details.r-code-output summary').first().click();
  await sourceBlocks.first().waitFor({state: 'visible'});
  await page.waitForFunction(() => !document.querySelector('.collapsing'));
  await page.locator('details.r-code-output summary').first().click();
  await sourceBlocks.first().waitFor({state: 'hidden'});
  assert.equal(await standaloneOutput.isVisible(), false);
  const report = page.locator('#activity-assumptions_report');
  await report.locator('[data-inline-start]').click();
  await report.locator('iframe[src*="assumptions_report"]').waitFor();
  assert.equal(page.url(), base + '/book/Sample_size_open_module.html');
  // RStudio can serve a knit result below /rmd_output/ rather than /book/.
  // Test the unassembled render there, not only the site's rewritten links.
  const previewURL = base + '/rmd_output/preview/tutorial.html';
  await page.route(previewURL, route => route.fulfill({
    contentType: 'text/html', body: fs.readFileSync('docs/book/Sample_size_open_module.html', 'utf8')
  }));
  await page.goto(previewURL);
  const activity = page.locator('#activity-assumptions_report');
  const liveReport = 'https://katatam.github.io/sample-size-calculation/assumptions_report/?activity=assumptions_report';
  assert.equal(await activity.locator('[data-inline-dedicated]').getAttribute('href'), liveReport);
  await page.route(liveReport, route=>route.fulfill({contentType:'text/html',body:'<p>Report activity</p>'}));
  await Promise.all([page.waitForURL(liveReport), activity.locator('[data-inline-start]').click()]);
  assert.deepEqual(errors, []);
  console.log('Disclosure checks passed for all chapters, keyboard controls, folded R code and output, nested exercise answers, mobile layout, complete HTML and inline activity links.');
  await browser.close();
})().catch(async error => { console.error(error); if (browser) await browser.close(); process.exitCode = 1; });
