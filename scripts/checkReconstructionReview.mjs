import { chromium } from '@playwright/test';
import { mkdir, writeFile } from 'node:fs/promises';
import assert from 'node:assert/strict';
const base = process.env.RECONSTRUCTION_REVIEW_URL || 'http://127.0.0.1:4173/reconstruction/';
const dir='docs/yard-reconstruction/validation';
await mkdir(dir,{recursive:true});
const browser=await chromium.launch({channel:'chrome',headless:true});
try {
 const page=await browser.newPage({viewport:{width:1280,height:900}});const errors=[];
 page.on('pageerror',e=>errors.push(e.message));page.on('response',r=>{if(r.status()>=400)errors.push(`${r.status()} ${r.url()}`)});
 await page.goto(base,{waitUntil:'networkidle'});
 await page.getByRole('heading',{level:1}).waitFor();
 const checks=[];
 for(const value of ['019','007','038','044','049','053']){
  await page.locator('#view').selectOption(value);
  await page.locator('#view-image').evaluate(im=>im.decode());
  checks.push({view:value,loaded:await page.locator('#view-image').evaluate(im=>im.naturalWidth>0 && im.src.endsWith('view-'+document.getElementById('view').value+'.jpg'))});
 }
 assert(checks.every(x=>x.loaded));
 const media=await page.locator('video').evaluate(async v=>{await new Promise((resolve,reject)=>{if(v.readyState>=1)return resolve();v.addEventListener('loadedmetadata',resolve,{once:true});v.addEventListener('error',reject,{once:true})});await v.play();await new Promise(r=>setTimeout(r,600));v.pause();return {duration:v.duration,width:v.videoWidth,height:v.videoHeight,currentTime:v.currentTime,error:v.error?.message??null}});
 assert(media.currentTime>0 && media.width===768 && !media.error);
 await page.locator('#view').selectOption('019');
 await page.locator('details').evaluate(d=>d.open=true);
 for(const im of await page.locator('img').all()){await im.scrollIntoViewIfNeeded();await im.evaluate(el=>el.decode());}
 await page.locator('details').evaluate(d=>d.open=false);
 await page.evaluate(()=>scrollTo(0,0));
 await page.screenshot({path:`${dir}/desktop.png`,fullPage:true});
 await page.setViewportSize({width:390,height:844});
 const noOverflow=await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth);
 assert(noOverflow);await page.screenshot({path:`${dir}/mobile.png`,fullPage:true});assert.equal(errors.length,0);
 const report={base,browser:'Google Chrome (Playwright channel chrome)',views:checks,video:media,mobileNoOverflow:noOverflow,errors};
 await writeFile(`${dir}/local-browser.json`,JSON.stringify(report,null,2)+'\n');console.log(JSON.stringify(report));
} finally {await browser.close()}
