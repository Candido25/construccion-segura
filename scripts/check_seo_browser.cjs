const {chromium}=require('playwright');
const assert=require('node:assert/strict');
(async()=>{
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH || '/usr/bin/chromium',headless:true,args:['--no-sandbox']});
const context=await browser.newContext({viewport:{width:390,height:844}});
await context.route(/https:\/\/.*/,route=>route.abort());
const page=await context.newPage();let errors=[];page.on('pageerror',e=>errors.push(e.message));
for(const path of ['','nosotros.html','contacto.html','servicios.html','visita-tecnica-obra-lima.html','saneamiento-fisico-legal.html','biblioteca-tecnica.html','app/']){
const r=await page.goto((process.env.SITE_URL || 'http://127.0.0.1:5500/')+path);assert.equal(r.status(),200);await page.waitForTimeout(300);
assert.equal(await page.locator('h1').count(),1,path);assert(await page.locator('h1').innerText());
assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),path+' overflow');
console.log('HTTP, H1, mobile width OK:',path||'/');}
await page.goto((process.env.SITE_URL || 'http://127.0.0.1:5500/')+'contacto.html?email=private@example.test#secret');
assert.equal(await page.locator('script[data-analytics-loader]').count(),0);
await page.getByRole('button',{name:'Aceptar analítica'}).click();
const config=await page.evaluate(()=>Array.from(window.dataLayer).map(x=>Array.from(x)).find(x=>x[0]==='config'));
assert(!JSON.stringify(config).includes('private'));assert(!JSON.stringify(config).includes('secret'));
await page.locator('a[data-track="whatsapp_contact"]').evaluate(el=>el.addEventListener('click',e=>e.preventDefault()));
await page.locator('a[data-track="whatsapp_contact"]').click();
let events=await page.evaluate(()=>Array.from(window.dataLayer).map(x=>Array.from(x)).filter(x=>x[0]==='event'));
assert(events.some(x=>x[1]==='generate_lead'));assert(!JSON.stringify(events).includes('Nombre'));assert(!JSON.stringify(events).includes('wa.me'));
await page.getByRole('button',{name:'Configurar cookies'}).click();await page.getByRole('button',{name:'Solo necesarias'}).click();
const before=events.length;await page.locator('a[data-track="whatsapp_contact"]').click();
assert.equal(await page.evaluate(()=>Array.from(window.dataLayer).filter(x=>x[0]==='event').length),before);
console.log('Consent, conversion, payload privacy, revocation OK');console.log('Browser errors:',JSON.stringify(errors));assert.equal(errors.length,0);
await page.screenshot({path:process.env.SEO_SCREENSHOT || '/tmp/seo-mobile-contact.png',fullPage:true});await browser.close();
})().catch(e=>{console.error(e);process.exit(1)});
