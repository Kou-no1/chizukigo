// Real Chromium smoke checks. Run via npm install --no-save --package-lock=false playwright
// then npx playwright install chromium && node tests/browser-smoke.cjs
const { chromium }=require("playwright"),assert=require("node:assert/strict"),http=require("node:http"),fs=require("node:fs"),path=require("node:path"),vm=require("node:vm");
const ROOT=path.resolve(__dirname,"..");
const data=vm.runInNewContext(fs.readFileSync(path.join(ROOT,"symbols.js"),"utf8")+"\nSYMBOLS");
const hasArt=data.every(s=>s.artReady);
const types={".html":"text/html; charset=utf-8",".js":"text/javascript; charset=utf-8",".css":"text/css; charset=utf-8",".svg":"image/svg+xml",".png":"image/png",".webp":"image/webp",".json":"application/json",".webmanifest":"application/manifest+json"};
const server=http.createServer((req,res)=>{try{const u=new URL(req.url,"http://localhost"),p=path.resolve(ROOT,"."+decodeURIComponent(u.pathname)+(u.pathname.endsWith("/")?"index.html":""));if(!p.startsWith(ROOT+path.sep))throw Error("not allowed");const b=fs.readFileSync(p);res.writeHead(200,{"Content-Type":types[path.extname(p)]||"application/octet-stream","Cache-Control":"no-cache"});res.end(b);}catch{res.writeHead(404);res.end("Not found");}});
(async()=>{await new Promise(r=>server.listen(0,"127.0.0.1",r));const url="http://127.0.0.1:"+server.address().port+"/";let browser;try{
 browser=await chromium.launch({headless:true,args:["--no-sandbox"]});
 for(const [width,height] of [[375,667],[768,1024],[1366,768]]){
  const context=await browser.newContext({viewport:{width,height},deviceScaleFactor:1});const page=await context.newPage();const errors=[];page.on("pageerror",e=>errors.push(e.message));page.on("dialog",d=>d.accept());
  const click=async(a,v)=>page.locator('[data-action="'+a+'"]'+(v===undefined?"":'[data-value="'+v+'"]')).first().click();
  const check=async()=>{const dims=await page.evaluate(()=>({client:document.documentElement.clientWidth,scroll:document.documentElement.scrollWidth}));assert.ok(dims.scroll<=dims.client+2,JSON.stringify({width,...dims}));assert.equal(errors.length,0,errors.join("\n"));};
  await page.goto(url);await page.locator('h1').waitFor();await check();
  await click("book");await page.locator(".book-card").first().waitFor();assert.equal(await page.locator(".book-card").count(),28);await check();
  if(hasArt){const thumbs=page.locator(".book-thumb");assert.equal(await thumbs.count(),28);for(const el of await thumbs.all()){await el.scrollIntoViewIfNeeded();await el.evaluate(im=>im.decode());}}
  await click("detail","school");if(hasArt)await page.locator(".detail-art").evaluate(im=>im.decode());await check();await click("home");
  await click("setup");await click("count","5");await click("start");for(let i=0;i<5;i++){await click("answer");await page.locator(".feedback").waitFor();await click("next");}await page.locator(".result").waitFor();await check();await click("home");
  // Preserve practice and verify all 28 timed targets, a wrong answer, saved best and reload.
  await click("map");await page.locator('[data-action="map-practice"]').waitFor();await click("map-practice");await page.locator(".practice-map").waitFor();const firstScene=await page.locator(".practice-map").getAttribute("data-scene");await click("map-answer");await page.locator(".feedback").waitFor();await click("map-next");assert.notEqual(await page.locator(".practice-map").getAttribute("data-scene"),firstScene);await check();await click("map");await click("race-ready");await click("race-start");
  const seen=new Set(),scenes=new Map();
  for(let i=0;i<28;i++){
    const target=await page.locator(".race-question ruby").evaluate(el=>el.firstChild.textContent);
    const id=data.find(s=>s.name===target).id;assert.ok(!seen.has(id));seen.add(id);
    assert.equal(await page.locator(".race-marker").count(),5);const scene=await page.locator(".race-map").getAttribute("data-scene");scenes.set(scene,(scenes.get(scene)||0)+1);
    if(i===0){const wrong=await page.locator(".race-marker").evaluateAll((els,answer)=>els.find(el=>!el.dataset.value.endsWith(":"+answer)).dataset.value,id);await click("race-pick",wrong);assert.equal(await page.locator(".race-marker.wrong").count(),1);assert.match(await page.locator(".race-misses").innerText(),/1回/);assert.match(await page.locator(".race-count").innerText(),/0 \/ 28/);await check();}
    await click("race-pick",i+":"+id);
  }
  assert.equal(seen.size,28);assert.equal(scenes.size,4);assert.ok([...scenes.values()].every(n=>n===7));await page.locator("#race-finish-time").waitFor();const saved=await page.evaluate(()=>JSON.parse(localStorage.getItem("chizukigo.map-race.v1")));assert.equal(saved.best.total,28);assert.equal(saved.best.misses,1);assert.equal(saved.history.length,1);assert.ok(saved.best.cs>=0);await check();
  const bestText=await page.locator(".race-ready-best b").innerText();await page.reload();await click("map");assert.equal(await page.locator(".best-time").innerText(),bestText);await click("race-ready");await click("race-start");await click("map");assert.equal(await page.locator(".race-history-row").count(),1);
  // Load a second historical time, equivalent to an existing user's older record.
  await page.evaluate(()=>{const k="chizukigo.map-race.v1",s=JSON.parse(localStorage.getItem(k));s.history.push({...s.best,cs:s.best.cs+500,date:s.best.date-86400000});localStorage.setItem(k,JSON.stringify(s));});
  await page.reload();await click("map");await page.locator(".race-trend-chart").waitFor();assert.equal(await page.locator(".race-trend-chart circle").count(),2);assert.equal(await page.locator(".best-time").innerText(),bestText);await page.locator(".explorer-rank").waitFor();await check();
  await click("race-ready","perfect");await click("race-start");
  const perfectTarget=await page.locator(".race-question ruby").evaluate(el=>el.firstChild.textContent);
  const perfectId=data.find(s=>s.name===perfectTarget).id;
  const perfectWrong=await page.locator(".race-marker").evaluateAll((els,id)=>els.find(el=>!el.dataset.value.endsWith(":"+id)).dataset.value,perfectId);
  await click("race-pick",perfectWrong);await page.locator(".weak-correct-symbol").waitFor();assert.equal(await page.evaluate(()=>localStorage.getItem("chizukigo.map-race.perfect.v1")),null);await click("map");
  await click("race-ready","large");await click("race-start");assert.equal(await page.locator(".large-race-map .race-marker").count(),12);
  const boxes=await page.locator(".large-race-map .race-marker").evaluateAll(els=>els.map(e=>{const r=e.getBoundingClientRect();return {x:r.x,y:r.y,w:r.width,h:r.height}}));
  assert.ok(boxes.every(b=>b.w>=48&&b.h>=48));for(let i=0;i<boxes.length;i++)for(let j=i+1;j<boxes.length;j++){const a=boxes[i],b=boxes[j];assert.ok(a.x+a.w<=b.x+0.5||b.x+b.w<=a.x+0.5||a.y+a.h<=b.y+0.5||b.y+b.h<=a.y+0.5,"overlapping markers");}
  await check();await click("map");await click("weak-ready");await page.locator(".weak-list").waitFor();await click("weak-start");const weakN=Number((await page.locator(".page-head p").innerText()).match(/\/ (\d+) 問/)[1]);assert.ok(weakN>=1&&weakN<=10);
  for(let i=0;i<weakN;i++){const name=await page.locator(".question ruby").evaluate(el=>el.firstChild.textContent);const id=data.find(s=>s.name===name).id;await click("map-answer",id);await click("map-next");}
  await page.locator(".finish-time").waitFor();assert.equal((await page.locator(".finish-time").innerText()).trim(),weakN+" / "+weakN);await check();await click("home");
  // Story, collection and free treasure search. Solve by reading the displayed symbols and directions.
  await click("adventure");await page.locator(".adventure-hero").waitFor();assert.equal(await page.locator(".adventure-owl").count(),1);assert.equal(await page.locator('[data-action="adventure-audio"]').innerText(),"効果音 OFF");await click("adventure-audio");await click("adventure-volume","80");assert.equal(await page.locator('[data-action="adventure-volume"][data-value="80"]').getAttribute("aria-pressed"),"true");await click("adventure-audio");await page.reload();await click("adventure");assert.equal(await page.locator('[data-action="adventure-volume"][data-value="80"]').getAttribute("aria-pressed"),"true");assert.equal(await page.locator('[data-action="adventure-audio"]').innerText(),"効果音 OFF");await click("adventure-notebook");assert.equal(await page.locator(".collection-card").count(),28);const discovered=await page.evaluate(()=>Object.values(JSON.parse(localStorage.getItem("chizukigo.progress.v2")).records).filter(x=>Number(x.correct)>0).length);assert.equal(await page.locator(".collection-locked").count(),28-discovered);await click("adventure");await click("adventure-badges");assert.equal(await page.locator(".adventure-badge").count(),8);await click("adventure");await click("adventure-story");assert.equal(await page.locator(".adventure-world .adventure-world-art").count(),1);assert.equal(await page.locator(".stage-locked").count(),3);await check();await click("adventure-start","story:town");assert.equal(await page.locator(".adventure-stage-banner").getAttribute("data-landscape"),"town");await check();
  const solveTreasure=async()=>{
    const name=await page.locator(".adventure-clue h2 ruby").evaluate(el=>el.firstChild.textContent);
    const symbol=data.find(s=>s.name===name);assert.ok(symbol);
    const origin=await page.locator(".adventure-cell").evaluateAll((els,svg)=>{const t=document.createElementNS("http://www.w3.org/2000/svg","svg");t.innerHTML=svg;return els.findIndex(el=>el.querySelector("svg")?.innerHTML===t.innerHTML);},symbol.svg);
    assert.ok(origin>=0);await click("adventure-pick",String(origin));assert.equal(await page.locator(".adventure-board").getAttribute("data-phase"),"direction");
    const steps=await page.locator(".adventure-step").allTextContents();let x=origin%4,y=Math.floor(origin/4);
    for(const line of steps){const m=line.match(/([北東南西]).*?(\d+)\s*マス/);assert.ok(m,line);const n=+m[2];if(m[1]==="北")y-=n;if(m[1]==="南")y+=n;if(m[1]==="東")x+=n;if(m[1]==="西")x-=n;}
    const target=y*4+x;assert.ok(target>=0&&target<16);await click("adventure-pick",String(target));await page.locator(".cell-treasure .chest-animated .chest-lid").waitFor();await check();await click("adventure-next");
  };
  for(let i=0;i<3;i++)await solveTreasure();await page.locator(".adventure-result").waitFor();await page.locator("#adventure-toast:not([hidden])").waitFor();assert.match(await page.locator("#adventure-toast").innerText(),/宝はっけん/);await click("adventure-story");assert.equal(await page.locator(".stage-locked").count(),2);await page.reload();await click("adventure");await click("adventure-story");assert.equal(await page.locator(".stage-locked").count(),2);await click("adventure");await click("adventure-free");await click("adventure-start","free:coast");await solveTreasure();await page.locator(".adventure-result").waitFor();const adventureRecord=await page.evaluate(()=>JSON.parse(localStorage.getItem("chizukigo.adventure.v1")));assert.equal(adventureRecord.completed.length,3);assert.equal(adventureRecord.freeClears,1);await click("home");
  await click("town");await click("town-cell","0");assert.equal(await page.locator(".town-cell.occupied").count(),1);await click("town-undo");assert.equal(await page.locator(".town-cell.occupied").count(),0);await check();await click("home");
  await click("classroom");await click("class-open","exam-setup");await click("class-kind","test");await click("class-count","5");await click("class-start");for(let i=0;i<5;i++){await click("class-pick");assert.equal(await page.locator(".feedback,.correct,.wrong").count(),0);await click("class-next");}await page.locator(".exam-result").waitFor();await check();await click("class-menu");
  await click("class-open","compare");await click("class-pair","4");assert.ok((await page.locator(".compare-grid").innerText()).includes("針葉樹林"));await check();await click("class-menu");
  await click("class-open","print-setup");await click("class-print-level","all");await click("class-print-count","all");await click("class-make-sheet");assert.equal(await page.locator(".worksheet").count(),6);await check();
  if(width===1366){const pdf=await page.pdf({preferCSSPageSize:true,printBackground:true});assert.ok(pdf.subarray(0,5).toString()==="%PDF-");}
  await click("home");
  await page.evaluate(async()=>{await navigator.serviceWorker.ready;});await page.waitForFunction(()=>!!navigator.serviceWorker.controller,{},{timeout:30000});
  await context.setOffline(true);await page.reload({waitUntil:"load"});await page.locator("h1").waitFor();await click("book");if(hasArt){await page.locator(".book-thumb").first().evaluate(im=>im.decode());}await check();await click("home");await click("map");assert.ok((await page.locator(".best-time").innerText())!=="--:--.--");await click("race-ready");await click("race-start");await page.locator(".race-marker").first().waitFor();assert.equal(await page.locator(".map-scene-art").count(),1);await check();await click("map");await click("adventure");await click("adventure-story");assert.equal(await page.locator(".stage-locked").count(),2);await click("adventure-start","story:fields");assert.equal(await page.locator(".adventure-cell").count(),16);await check();await context.close();
  console.log("Passed Chromium viewport",width,height,"offline navigation");
 }
 }finally{if(browser)await browser.close();await new Promise(r=>server.close(r));}})().catch(e=>{console.error(e);process.exitCode=1;});
