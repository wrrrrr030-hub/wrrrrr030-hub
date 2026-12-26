const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const http = require('node:http');
const {chromium} = require('playwright');
const folder = path.resolve(__dirname,'../reviewer-demo');
const mime = {'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8'};
const server = http.createServer((req,res)=>{
  const url=new URL(req.url,'http://localhost');
  const file=path.resolve(folder, '.'+(url.pathname==='/'?'/index.html':url.pathname));
  if(!file.startsWith(folder+path.sep)||!fs.existsSync(file)){res.writeHead(404);res.end();return;}
  res.writeHead(200,{'Content-Type':mime[path.extname(file)]||'application/octet-stream'});res.end(fs.readFileSync(file));
});
(async()=>{
  await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
  const base='http://127.0.0.1:'+server.address().port;
  const browser=await chromium.launch({headless:true,args:['--no-sandbox']});
  try {
    for(const [width,height,scheme] of [[1440,1000,'light'],[390,844,'light'],[360,800,'dark']]){
      const context=await browser.newContext({viewport:{width,height},colorScheme:scheme});
      const page=await context.newPage();
      const errors=[],requests=[],blocked=[];
      page.on('pageerror',e=>errors.push(String(e)));
      page.on('request',r=>requests.push([r.method(),r.url()]));
      await page.route('**/*',r=>{if(!r.request().url().startsWith(base+'/')){blocked.push(r.request().url());return r.abort();}return r.continue();});
      await context.addInitScript(()=>{
        const fail=()=>{throw new Error('Unexpected persistent state access')};
        for(const key of ['getItem','setItem','removeItem','clear','key']) Object.defineProperty(Storage.prototype,key,{value:fail});
        Object.defineProperty(window,'indexedDB',{get:fail});
        Object.defineProperty(document,'cookie',{get:fail,set:fail});
        Object.defineProperty(navigator,'serviceWorker',{get:fail});
      });
      await page.goto(base+'/#listening');
      assert.equal(await page.locator('#listening').isVisible(),true);
      assert.equal(await page.locator('#writing').isVisible(),false);
      await page.getByRole('button',{name:/^B More visitors/}).focus();
      await page.keyboard.press('Enter');
      assert.match(await page.locator('#option-evidence').innerText(),/remain ↔ stay/);
      assert.equal(await page.locator('#s3').evaluate(el=>el.classList.contains('selected')),true);
      assert.equal(await page.locator('#original-answer').innerText(),'A');
      if(width<=1000){
        await page.getByRole('button',{name:/View linked evidence/}).click();
        assert.equal(await page.evaluate(()=>document.activeElement.id),'option-evidence');
        await page.getByRole('button',{name:/Return to question/}).click();
        assert.equal(await page.evaluate(()=>document.activeElement.id),'question-panel');
      }
      await page.getByRole('button',{name:'Missed paraphrase'}).click();
      assert.match(await page.locator('#next-action').innerText(),/practise recognising/);
      await page.getByText('Optional deeper review',{exact:true}).click();
      await page.getByLabel('Your reflection (optional)').fill('Synthetic reflection');
      assert.equal(await page.locator('#listen-note').inputValue(),'Synthetic reflection');
      assert.equal(await page.locator('#product-link').getAttribute('href'),'https://wrrrrr030-hub.github.io/ielts-listening-lab/');
      assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true,'listening overflow '+width);
      await page.screenshot({path:'demo-listening-'+width+'-'+scheme+'.png',fullPage:true});
      await page.getByRole('button',{name:'Reset walkthrough'}).click();
      assert.equal(await page.locator('#listen-note').inputValue(),'');
      assert.equal(await page.locator('#deep-review').getAttribute('open'),null);
      await page.getByRole('link',{name:'Writing Lab',exact:true}).click();
      assert.equal(await page.locator('#writing').isVisible(),true);
      assert.equal(await page.locator('#listening').isVisible(),false);
      await page.getByRole('button',{name:'Inspect the change'}).click();
      assert.match(await page.locator('#change-reason').innerText(),/precise amount/);
      await page.getByRole('button',{name:/Find matching knowledge/}).click();
      assert.equal(await page.locator('#result-count').innerText(),'1 expression');
      assert.equal(await page.locator('#knowledge-title').innerText(),'Percentage-point change');
      await page.getByRole('button',{name:'Keep in demo notebook'}).click();
      assert.match(await page.locator('#saved-status').innerText(),/Percentage-point change/);
      await page.getByLabel('Search expressions').fill('not matching anything');
      assert.equal(await page.locator('#knowledge-title').innerText(),'No matching expression');
      assert.equal(await page.locator('#save-knowledge').isDisabled(),true);
      await page.getByLabel('Search expressions').fill('');
      await page.getByRole('button',{name:'Compare values'}).click();
      assert.equal(await page.locator('#knowledge-title').innerText(),'Compare two values');
      await page.getByRole('button',{name:'Compare my version'}).click();
      assert.match(await page.locator('#rewrite-status').innerText(),/Write a new sentence first/);
      await page.getByLabel('A new version').fill('Sports accounted for 6% in 2007, down from 19% in 1997.');
      await page.getByRole('button',{name:'Compare my version'}).click();
      assert.match(await page.locator('#new-draft').innerText(),/Sports accounted for 6%/);
      assert.equal(await page.locator('#original-draft').innerText(),'The share of sports decreased a lot from 19% to 6%.');
      assert.equal(await page.locator('#product-link').getAttribute('href'),'https://wrrrrr030-hub.github.io/ielts-writing-lab/');
      assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true,'writing overflow '+width);
      await page.screenshot({path:'demo-writing-'+width+'-'+scheme+'.png',fullPage:true});
      await page.reload();
      assert.equal(await page.locator('#saved-status').innerText(),'Nothing kept yet.');
      assert.equal(await page.locator('#rewrite').inputValue(),'');
      assert.equal(await page.locator('#rewrite-result').isVisible(),false);
      assert.deepEqual(errors,[]);
      assert.deepEqual(blocked,[]);
      assert.ok(requests.every(([method,url])=>method==='GET'&&url.startsWith(base+'/')));
      assert.deepEqual(await context.cookies(),[]);
      await context.close();
      console.log('PASS desktop/mobile workflow, keyboard evidence, layout, reset/reload, unchanged original, no storage/network writes:',width,scheme);
    }
  } finally {await browser.close();server.close();}
})().catch(error=>{console.error(error);server.close();process.exitCode=1;});
