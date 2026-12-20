import assert from 'node:assert/strict';
import { pathToFileURL } from 'node:url';
const base=process.env.SMOKE_BASE_URL;
assert.match(base??'',/^http:\/\/127\.0\.0\.1:\d+$/,'isolated loopback only');
const {chromium}=await import(pathToFileURL(process.env.PLAYWRIGHT_MODULE).href);
const browser=await chromium.launch({headless:true});
try {
 for(const width of [390,1280]){
  const context=await browser.newContext({viewport:{width,height:844},serviceWorkers:'block'});
  await context.route('**/*',route=>new URL(route.request().url()).origin===base?route.continue():route.abort());
  await context.routeWebSocket('**/*',socket=>socket.close());
  const page=await context.newPage();page.setDefaultTimeout(20000);
  try{
   await page.goto(base+'/development-roadmap',{waitUntil:'domcontentloaded'});
   await page.getByRole('heading',{name:'40-phase development roadmap',exact:true}).waitFor();
   const image=page.getByRole('img',{name:/Classical oil painting of Lady Justice/});
   await image.waitFor();await page.waitForFunction(()=>Array.from(document.images).some(i=>i.alt.includes('Classical oil painting of Lady Justice')&&i.complete&&i.naturalWidth>0));
   assert.equal(await page.getByRole('link',{name:'Open academic phase 30',exact:true}).count(),1);
   assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth),true,'no document overflow');
   const search=page.locator('#lab-30');await search.getByRole('searchbox').fill('complaint');await search.getByRole('button',{name:'Search fictional records'}).click();await search.getByText('Complaint intake',{exact:true}).waitFor();
   await search.getByRole('searchbox').fill('section 531');await search.getByRole('button',{name:'Search fictional records'}).click();await search.getByText(/No eligible fictional record matches/).waitFor();
   const payment=page.locator('#lab-33');await payment.getByRole('button',{name:'Mock refund',exact:true}).click();await payment.getByText(/Refund rejected: no paid entitlement exists/).waitFor();
   await payment.getByRole('button',{name:'Mock verified payment',exact:true}).click();await payment.getByText(/State: paid/).waitFor();
   await payment.getByRole('button',{name:'Replay payment',exact:true}).click();await payment.getByText(/Accepted events: 1/).waitFor();
   await payment.getByRole('button',{name:'Mock refund',exact:true}).click();await payment.getByText(/State: refunded/).waitFor();
   await page.locator('#lab-38').getByRole('checkbox').check();
   await page.locator('#lab-37').getByRole('button',{name:'Verify the receipt, facts and forum',exact:true}).click();
   await page.locator('#lab-37').getByText(/Practice score: 100\/100/).waitFor();await page.locator('#lab-38').getByText(/1 attempts/).waitFor();
   const release=page.locator('#lab-40');await release.getByRole('button',{name:'Evaluate mock release'}).click();await release.getByText(/Mock NO-GO/).waitFor();
   console.log(`PASS Roman roadmap: original artwork, isolated interactive labs and ${width}px viewport`);
  }finally{await context.close();}
 }
}finally{await browser.close();}
