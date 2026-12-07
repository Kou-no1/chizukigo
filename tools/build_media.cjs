// Produce the downloadable vertical introduction and two-page A4 sample using actual app screens.
const {chromium}=require("playwright"),fs=require("node:fs"),path=require("node:path"),http=require("node:http"),assert=require("node:assert/strict"),{execFileSync}=require("node:child_process");
const ROOT=path.resolve(__dirname,".."),OUT=path.join(ROOT,"guide","media"),TMP=path.join(ROOT,".media-work");
fs.mkdirSync(OUT,{recursive:true});fs.mkdirSync(TMP,{recursive:true});
const mime={".html":"text/html; charset=utf-8",".js":"text/javascript; charset=utf-8",".css":"text/css; charset=utf-8",".svg":"image/svg+xml",".png":"image/png",".webp":"image/webp",".json":"application/json",".pdf":"application/pdf",".mp4":"video/mp4",".webmanifest":"application/manifest+json"};
const server=http.createServer((req,res)=>{try{const u=new URL(req.url,"http://localhost"),p=path.resolve(ROOT,"."+decodeURIComponent(u.pathname)+(u.pathname.endsWith("/")?"index.html":""));if(!p.startsWith(ROOT+path.sep))throw Error("path");res.writeHead(200,{"Content-Type":mime[path.extname(p)]||"application/octet-stream","Cache-Control":"no-cache"});res.end(fs.readFileSync(p));}catch{res.writeHead(404);res.end("Not found");}});
const esc=s=>s.replace(/[&<>"]/g,x=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[x]));
const cover="data:image/webp;base64,"+fs.readFileSync(path.join(ROOT,"assets/cover.webp")).toString("base64");
(async()=>{await new Promise(r=>server.listen(0,"127.0.0.1",r));const url="http://127.0.0.1:"+server.address().port+"/";let browser;
try{
browser=await chromium.launch({headless:true,args:["--no-sandbox"]});
const ctx=await browser.newContext({viewport:{width:420,height:790},deviceScaleFactor:2,serviceWorkers:"block",locale:"ja-JP",reducedMotion:"reduce"});
const page=await ctx.newPage(),errors=[];page.on("pageerror",e=>errors.push(e.message));page.on("dialog",d=>d.accept());
const click=async(a,v)=>page.locator('[data-action="'+a+'"]'+(v===undefined?"":'[data-value="'+v+'"]')).first().click();
const settle=async()=>{await page.evaluate(async()=>{await document.fonts.ready;await Promise.all([...document.images].filter(i=>i.getBoundingClientRect().top<innerHeight).map(i=>i.decode().catch(()=>{})));});await page.waitForTimeout(100);};
const take=async(name,target)=>{if(target)await page.locator(target).first().scrollIntoViewIfNeeded();else await page.evaluate(()=>scrollTo(0,0));await settle();const b=await page.screenshot({type:"png",animations:"disabled"});fs.writeFileSync(path.join(TMP,name+".png"),b);return "data:image/png;base64,"+b.toString("base64");};
await page.goto(url);await page.locator(".cover-art").evaluate(im=>im.decode());
const home=await take("home");
await click("book");await page.locator(".book-thumb").first().evaluate(im=>im.decode());const book=await take("book");
await click("detail","school");await page.locator(".detail-art").evaluate(im=>im.decode());const detail=await take("detail");
await click("home");await click("setup");await click("count","5");await click("start");const quiz=await take("quiz");
const correct=await page.evaluate(()=>{const q=document.querySelector(".question-symbol .symbol");if(!q)return null;const t=document.createElementNS("http://www.w3.org/2000/svg","svg");for(const s of SYMBOLS){t.innerHTML=s.svg;if(t.innerHTML===q.innerHTML)return s.id;}return null;});
assert.ok(correct);await click("answer",correct);await page.locator(".feedback.good").waitFor();const feedback=await take("feedback",".feedback");
await click("quit");await click("home");await click("town");await click("town-mission","school-town");await click("town-symbol","school");await click("town-cell","8");const town1=await take("town1",".town-board");
await click("town-symbol","koban");await click("town-cell","9");await click("town-symbol","post");await click("town-cell","14");const town2=await take("town2",".town-board");
await click("home");await click("classroom");const classroom=await take("classroom");await click("class-open","print-setup");await click("class-make-sheet");const print=await take("print",".worksheet");
assert.equal(errors.length,0,errors.join("\n"));
const frame=await browser.newPage({viewport:{width:1080,height:1920},deviceScaleFactor:1});
const scenes=[
{t:4,h:"地図記号を、\nまちの冒険に。",c:"小学校社会科の無料Web教材",hero:true},
{t:4,h:"イラスト図鑑",c:"水彩イラストで全29題材を知ろう",image:book,n:"01　知る"},
{t:3,h:"意味と由来を学ぶ",c:"記号と実際の場所がつながる",image:detail,n:"02　理解する"},
{t:3,h:"クイズに挑戦！",c:"記号から名前・名前から記号",image:quiz,n:"03　覚える"},
{t:2,h:"答え合わせ",c:"間違えた記号もくり返し復習",image:feedback,n:"03　覚える"},
{t:3,h:"自分の町を作ろう",c:"記号を選んで地図に置く",image:town1,n:"04　使う"},
{t:3,h:"方位も学べる",c:"東西南北のミッションに挑戦",image:town2,n:"04　使う"},
{t:3,h:"授業にも家庭にも",c:"検定・比較学習・A4プリント",image:classroom,n:"05　もっと学ぶ"},
{t:2,h:"プリントも作れる",c:"問題と解答を印刷・PDF保存",image:print,n:"05　もっと学ぶ"},
{t:4,h:"地図記号たんけん隊",c:"無料・登録不要　今すぐ遊んでみよう",hero:true,last:true}
];
const concat=[];
for(let i=0;i<scenes.length;i++){
 const s=scenes[i],head=s.h.split("\n").map(esc).join("<br>");
 const content=s.hero?'<div class="hero-image"><img src="'+cover+'"></div><div class="hero-copy">'+head+'</div><div class="hero-sub">'+esc(s.c)+'</div><div class="url">manabitane.jp/chizukigo/</div>':'<div class="topline">'+esc(s.n)+'</div><h1>'+head+'</h1><div class="device"><img src="'+s.image+'"></div><div class="caption">'+esc(s.c)+'</div>';
 const html='<!doctype html><meta charset="utf-8"><style>*{box-sizing:border-box}html,body{margin:0;width:1080px;height:1920px;overflow:hidden}body{font-family:"Noto Sans CJK JP","Noto Sans JP",sans-serif;color:#173d55;background:#faf8f1}.brand{position:absolute;left:64px;top:70px;font-size:33px;font-weight:800;letter-spacing:1px}.brand span{color:#a74630}.topline{position:absolute;left:65px;top:146px;font-size:30px;font-weight:800;color:#a74630}h1{position:absolute;left:64px;right:64px;top:193px;margin:0;font-size:65px;line-height:1.25;font-weight:900}.device{position:absolute;left:174px;top:307px;width:732px;height:1384px;background:#173d55;padding:13px;border-radius:36px;box-shadow:0 12px 28px #173d5533;overflow:hidden}.device img{display:block;width:706px;height:1358px;object-fit:contain;border-radius:23px;background:#faf8f1}.caption{position:absolute;left:52px;right:52px;top:1720px;padding:24px 14px;background:#173d55;border-radius:22px;color:white;text-align:center;font-size:37px;font-weight:800;line-height:1.5}.hero-image{position:absolute;left:0;right:0;top:250px;height:900px;overflow:hidden}.hero-image img{width:100%;height:100%;object-fit:cover;object-position:40% 50%}.hero-copy{position:absolute;left:58px;right:58px;top:1182px;font-weight:900;font-size:'+(s.last?'60':'85')+'px;line-height:1.25}.hero-sub{position:absolute;left:60px;right:60px;top:1485px;color:#506673;font-size:39px;line-height:1.5;font-weight:700}.url{position:absolute;left:60px;right:60px;top:1695px;background:#245a75;color:white;padding:26px 18px;border-radius:18px;font-size:39px;text-align:center;font-weight:800}</style><body><div class="brand">まなびたね <span>／ 社会</span></div>'+content+'</body>';
 await frame.setContent(html);await frame.evaluate(async()=>{await document.fonts.ready;await Promise.all([...document.images].map(i=>i.decode()));});const file="frame-"+String(i).padStart(2,"0")+".png";await frame.screenshot({path:path.join(TMP,file)});concat.push("file '"+file+"'\nduration "+s.t);
}
concat.push("file 'frame-"+String(scenes.length-1).padStart(2,"0")+".png'");
fs.writeFileSync(path.join(TMP,"concat.txt"),concat.join("\n")+"\n");
const output=path.join(OUT,"introduction.mp4");
execFileSync("ffmpeg",["-hide_banner","-loglevel","error","-y","-f","concat","-safe","0","-i",path.join(TMP,"concat.txt"),"-f","lavfi","-i","anullsrc=channel_layout=stereo:sample_rate=48000","-c:v","libx264","-preset","fast","-crf","21","-vf","fps=30,format=yuv420p","-c:a","aac","-b:a","96k","-shortest","-t",String(scenes.reduce((n,x)=>n+x.t,0)),"-movflags","+faststart",output],{stdio:"inherit"});
const meta=JSON.parse(execFileSync("ffprobe",["-v","error","-show_streams","-show_format","-of","json",output],{encoding:"utf8"}));const v=meta.streams.find(s=>s.codec_type==="video");assert.equal(v.width,1080);assert.equal(v.height,1920);assert.equal(v.codec_name,"h264");assert.ok(+meta.format.duration>=30&&+meta.format.duration<=32);assert.ok(fs.statSync(output).size<25*1024*1024);
const pdfPage=await browser.newPage({viewport:{width:1100,height:900},locale:"ja-JP",serviceWorkers:"block"});await pdfPage.goto(url+"guide/worksheet.html");await pdfPage.evaluate(()=>document.fonts.ready);assert.equal(await pdfPage.locator(".sheet").count(),2);assert.equal(await pdfPage.locator(".question").count(),20);await pdfPage.pdf({path:path.join(ROOT,"guide","worksheet.pdf"),preferCSSPageSize:true,printBackground:true});
const pdfInfo=execFileSync("pdfinfo",[path.join(ROOT,"guide","worksheet.pdf")],{encoding:"utf8"});assert.match(pdfInfo,/Pages:\s+2\b/);assert.match(pdfInfo,/Page size:.*A4/);
execFileSync("pdftoppm",["-r","100","-png",path.join(ROOT,"guide","worksheet.pdf"),path.join(TMP,"worksheet")]);
console.log("Created",output,meta.format.duration+" seconds,",fs.statSync(output).size,"bytes; A4 PDF 2 pages");
for(const width of [375,768,1366]){await pdfPage.setViewportSize({width,height:900});await pdfPage.goto(url+"guide/");await pdfPage.locator("h1").waitFor();const dimensions=await pdfPage.evaluate(()=>({w:document.documentElement.clientWidth,s:document.documentElement.scrollWidth}));assert.ok(dimensions.s<=dimensions.w+2,JSON.stringify(dimensions));await pdfPage.locator(".cover").evaluate(im=>im.decode());console.log("Guide viewport",width,"OK");}
}finally{if(browser)await browser.close();await new Promise(r=>server.close(r));}})().catch(e=>{console.error(e);process.exitCode=1;});
