const {test}=require('node:test');
const assert=require('node:assert/strict');
const {chromium}=require('playwright');
const url='http://127.0.0.1:8001/';
test('desktop and mobile: navigation, RTL, search, filters and reference guardrails',async()=>{
 const browser=await chromium.launch({headless:true});
 try {
 for(const viewport of [{width:1440,height:900},{width:390,height:844}]){
  const page=await browser.newPage({viewport});const errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  await page.goto(url);await page.locator('.hero').waitFor();
  assert.equal(await page.locator('html').getAttribute('dir'),'rtl');
  assert.equal(await page.locator('html').getAttribute('lang'),'ar');
  assert.equal(await page.locator('.stat').count(),4);
  assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
  await page.locator('nav a[href="#org"]').click();
  await page.locator('.tree').waitFor();
  assert.equal(await page.locator('.tree > .card').count(),4);
  assert.equal(await page.locator('.child').count(),9);
  await page.locator('a[href="#functions/ST"]').click();
  await page.locator('#structure').waitFor();
  assert.equal(await page.locator('#structure').inputValue(),'ST');
  assert.ok(await page.locator('#results .card').count()>0);
  await page.locator('#query').fill('التربصات');assert.ok(await page.locator('#results .card').count()>0);
  await page.locator('#query').fill('ZZZ-no-such-function');assert.equal(await page.locator('#results .card').count(),0);
  await page.locator('nav a[href="#legal"]').click();
  await page.locator('#rank').waitFor();
  assert.equal(await page.locator('#results .card').count(),22);
  await page.locator('#query').fill('12-125');assert.equal(await page.locator('#results .card').count(),1);
  await page.locator('#query').fill('');
  await page.locator('#rank').selectOption({label:'قانون'});assert.equal(await page.locator('#results .card').count(),3);
  await page.locator('nav a[href="#programs"]').click();
  await page.getByRole('heading',{name:'ميكاترونيك السيارات'}).waitFor();
  assert.equal(await page.locator('#specialty-results .specialty').count(),6);
  await page.locator('#specialty-branch').selectOption('TAG');assert.equal(await page.locator('#specialty-results .specialty').count(),2);
  await page.locator('#specialty-branch').selectOption('');
  await page.locator('#specialty-sector').selectOption('C');assert.equal(await page.locator('#specialty-results .specialty').count(),2);
  await page.locator('#specialty-sector').selectOption('');
  await page.locator('#specialty-query').fill('IAA0713');assert.equal(await page.locator('#specialty-results .specialty').count(),1);
  await page.locator('#specialty-results summary').click();assert.ok(await page.getByText('3060 ساعة إجمالية',{exact:true}).isVisible());
  await page.locator('#specialty-query').fill('');assert.equal(await page.locator('#specialty-results .specialty').count(),6);
  assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
  assert.ok((await page.locator('#view').textContent()).includes('BT IV'));
  assert.ok((await page.locator('#view').textContent()).includes('لا قرار مصادقة'));
  await page.locator('nav a[href="#quality"]').click();
  await page.getByRole('heading',{name:'حدود التغطية وجودة البيانات'}).waitFor();
  assert.ok((await page.locator('#view').textContent()).includes('D6 = 0'));
  assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
  await page.emulateMedia({media:'print'});assert.equal(await page.locator('aside').isVisible(),false);
  assert.deepEqual(errors,[]);await page.close();
 }
 }finally{await browser.close()}
});
