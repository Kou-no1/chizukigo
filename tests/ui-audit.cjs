/* Final UI audit: actual Chromium touch geometry, responsive layout and real screenshots. */
const {chromium}=require("playwright"),assert=require("node:assert/strict"),http=require("node:http"),fs=require("node:fs"),path=require("node:path");
const ROOT=path.resolve(__dirname,".."),OUT=process.env.UI_REVIEW_DIR;
const mime={".html":"text/html;charset=utf-8",".js":"text/javascript;charset=utf-8",".css":"text/css;charset=utf-8",".svg":"image/svg+xml",".png":"image/png",".webp":"image/webp",".json":"application/json",".pdf":"application/pdf",".mp4":"video/mp4",".webmanifest":"application/manifest+json"};
const server=http.createServer((req,res)=>{try{const u=new URL(req.url,"http://localhost"),p=path.resolve(ROOT,"."+decodeURIComponent(u.pathname)+(u.pathname.endsWith("/")?"index.html":""));if(!p.startsWith(ROOT+path.sep))throw Error("path");res.writeHead(200,{"Content-Type":mime[path.extname(p)]||"application/octet-stream","Cache-Control":"no-cache"});res.end(fs.readFileSync(p));}catch{res.writeHead(404);res.end("Not found");}});
(async()=>{await new Promise(r=>server.listen(0,"127.0.0.1",r));const url="http://127.0.0.1:"+server.address().port+"/";let browser;const results=[];
try{
 browser=await chromium.launch({headless:true,args:["--no-sandbox"]});
 if(OUT)fs.mkdirSync(OUT,{recursive:true});
 for(const [width,height] of [[320,568],[390,844],[667,375],[768,1024],[1366,768]]){
  const context=await browser.newContext({viewport:{width,height},deviceScaleFactor:1,hasTouch:width<800,isMobile:width<800,locale:"ja-JP",reducedMotion:"reduce",serviceWorkers:"block"});
  const page=await context.newPage(),errors=[];page.on("pageerror",e=>errors.push(e.message));page.on("dialog",d=>d.accept());
  const click=async(a,v)=>page.locator('[data-action="'+a+'"]'+(v===undefined?"":'[data-value="'+v+'"]')).first().click();
  const verify=async(name,selectors=[],shot=null)=>{
   await page.evaluate(()=>document.fonts.ready);
   const metrics=await page.evaluate(({selectors})=>{
    const width=document.documentElement.clientWidth,scroll=document.documentElement.scrollWidth;
    const checks=selectors.map(sel=>{const els=[...document.querySelectorAll(sel)].filter(e=>!e.disabled&&e.getClientRects().length),boxes=els.map(e=>{const r=e.getBoundingClientRect();return {x:r.x,y:r.y,w:r.width,h:r.height};});
     const small=boxes.filter(b=>b.w<43.5||b.h<43.5);
     const outside=boxes.filter(b=>b.x<-.5||b.x+b.w>width+.5);
     let overlaps=0;for(let i=0;i<boxes.length;i++)for(let j=i+1;j<boxes.length;j++){const a=boxes[i],b=boxes[j];if(Math.min(a.x+a.w,b.x+b.w)-Math.max(a.x,b.x)>.7&&Math.min(a.y+a.h,b.y+b.h)-Math.max(a.y,b.y)>.7)overlaps++;}
     return {sel,count:boxes.length,small,outside,overlaps};
    });return {width,scroll,checks};
   },{selectors});
   assert.ok(metrics.scroll<=metrics.width+2,JSON.stringify({width,height,name,metrics}));assert.equal(errors.length,0,errors.join("\n"));
   for(const c of metrics.checks){assert.ok(c.count>0,JSON.stringify({name,c}));assert.equal(c.small.length,0,JSON.stringify({width,height,name,c}));assert.equal(c.outside.length,0,JSON.stringify({name,c}));assert.equal(c.overlaps,0,JSON.stringify({name,c}));}
   if(OUT&&shot&&[320,390,1366].includes(width)){
    if(shot!=="page")await page.locator(shot).first().scrollIntoViewIfNeeded();else await page.evaluate(()=>scrollTo(0,0));
    await page.evaluate(async()=>{await Promise.all([...document.images].filter(i=>i.getBoundingClientRect().bottom>0&&i.getBoundingClientRect().top<innerHeight).map(i=>i.decode().catch(()=>{})));});
    await page.screenshot({path:path.join(OUT,name+"-"+width+".png"),animations:"disabled",fullPage:false});
   }
   results.push({width,height,screen:name,touchTargets:metrics.checks.reduce((n,c)=>n+c.count,0)});
  };
  await page.goto(url);await page.locator(".home-menu-card").first().waitFor();assert.equal(await page.locator(".home-menu-card").count(),6);await verify("home",[".home-menu-card",".top-inner .brand,.top-actions a,.top-actions button"],"page");
  await click("book");await verify("book",[".book-card"],"page");await click("detail","school");await verify("detail",[],"page");await click("detail-back");assert.equal(await page.locator(".book-card").count(),28);await click("home");
  await click("setup");await verify("quiz-setup",[".choices button"]);await click("count","5");await click("start");await verify("quiz",[".answer"],"page");await click("quit");await click("home");
  await click("map");await verify("map-menu",[".map-mode-card"]);await click("race-ready","large");await click("race-start");await verify("race-large",[".race-marker"],".race-map");await click("map");await click("race-ready");await click("race-start");await verify("race",[".race-marker"],"page");await click("map");await click("map-practice");await verify("practice",[".map-marker"]);await click("home");
  await click("town");await verify("town",[".town-cell",".palette-button"],".town-grid");await click("town-cell","0");assert.equal(await page.locator(".town-cell.occupied").count(),1);await click("home");
  await click("adventure");await verify("adventure-menu",[],"page");await click("adventure-story");await verify("world",[".adventure-stage"],".adventure-world");await click("adventure-start","story:town");await verify("treasure",[".adventure-cell"],".adventure-board");await click("home");await click("adventure");await click("adventure-badges");await verify("badges",[],"page");await click("adventure");await click("adventure-notebook");await verify("notebook");await click("home");
  await click("geo");await verify("geo-menu",[".geo-mode"],"page");await click("geo-open","direction");await click("geo-start","direction");await verify("direction",[".geo-grid button"],".geo-grid");await click("geo-menu");await click("geo-open","scale");await click("geo-start","scale");await verify("scale",[".geo-answers .answer"],"page");await click("geo-menu");await click("geo-open","library");await click("geo-new");await verify("maker",[".geo-grid button",".geo-direction"],".geo-grid");await click("home");
  await click("classroom");await verify("classroom",[".class-card"],"page");await click("class-open","print-setup");await verify("print-setup",[".choices button"]);await click("class-make-sheet");await verify("worksheet",[]);await page.goto(url+"guide/");assert.equal(await page.locator(".official-guide-link").getAttribute("href"),"https://manabitane.jp/");assert.equal(await page.locator(".official-footer-link").getAttribute("target"),"_blank");await verify("guide",[".official-guide-link"],"page");await context.close();console.log("UI audit passed",width+"x"+height);
 }
 if(OUT)fs.writeFileSync(path.join(OUT,"audit.json"),JSON.stringify(results,null,2));
 console.log("UI audit:",results.length,"screen/viewport checks; no horizontal overflow, overlapping key controls or undersized tested controls.");
}finally{if(browser)await browser.close();await new Promise(r=>server.close(r));}})().catch(e=>{console.error(e);process.exitCode=1;});
