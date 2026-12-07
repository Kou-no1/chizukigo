const {test}=require("node:test"),assert=require("node:assert/strict"),fs=require("node:fs"),vm=require("node:vm");const data=vm.runInNewContext(fs.readFileSync("symbols.js","utf8")+"\nSYMBOLS"),make=vm.runInNewContext(fs.readFileSync("town.js","utf8")+"\ncreateTownGame");function env(){let v;return {current:data.filter(s=>!s.historical),byId:id=>data.find(s=>s.id===id),r:s=>s.name,sym:()=>"",heading:t=>t,storage:{getItem:()=>v,setItem:(k,x)=>v=x},confirmReset:()=>true,confirmRemove:()=>true}}test("29 unique IDs and four-option pools",()=>{assert.equal(data.length,29);assert.equal(new Set(data.map(s=>s.id)).size,29);assert.equal(data.filter(s=>!s.historical).length,28);for(const l of [1,2,3])assert.ok(data.filter(s=>s.lv===l&&!s.historical).length>=4);for(const s of data){assert.ok(s.svg&&s.name&&s.yomi&&s.desc);assert.ok(s.confuse.every(id=>data.some(x=>x.id===id)));if(s.artReady)assert.ok(fs.existsSync(s.art))}});test("app parses",()=>assert.doesNotThrow(()=>new vm.Script(fs.readFileSync("app.js","utf8"))));test("place erase undo save",()=>{const e=env(),g=make(e);g.act("town-cell","0");assert.equal(g.getState().cells[0],"school");g.act("town-symbol","erase");g.act("town-cell","0");assert.equal(g.getState().cells[0],null);g.act("town-undo","");assert.equal(make(e).getState().cells[0],"school")});test("mission and boundary",()=>{const g=make(env());g.act("town-mission","school-town");g.act("town-cell","5");g.act("town-symbol","koban");g.act("town-cell","6");assert.equal(g.matches({id:"koban",from:"school",dir:"east"}),false);g.act("town-symbol","school");g.act("town-cell","8");g.act("town-symbol","koban");g.act("town-cell","9");g.act("town-symbol","post");g.act("town-cell","14");assert.ok(g.render().includes("ミッション達成"));assert.equal(g.act("town-cell","30"),false);assert.equal(g.act("town-symbol","factory"),false)});
test("town sample and undo",()=>{const e=env(),g=make(e);g.act("town-cell","0");assert.equal(g.act("town-example","example-school"),true);assert.equal(g.getState().cells[8],"school");assert.ok(g.render().includes("ミッション達成"));g.act("town-undo","");assert.equal(g.getState().cells[0],"school");assert.equal(g.getState().cells[8],null);});
test("asset registration flags must have real WebP bytes",()=>{const crypto=require("node:crypto");const cover=vm.runInNewContext(fs.readFileSync("symbols.js","utf8")+"\nCOVER_READY");const paths=[...data.filter(s=>s.artReady).map(s=>s.art),...(cover?["assets/cover.webp"]:[])];const hashes=new Set();for(const p of paths){const b=fs.readFileSync(p);assert.ok(b.length>1000);assert.equal(b.subarray(0,4).toString(),"RIFF");assert.equal(b.subarray(8,12).toString(),"WEBP");const hash=crypto.createHash("sha256").update(b).digest("hex");assert.ok(!hashes.has(hash));hashes.add(hash);}});

test("asset dimensions reflect actual WebP headers when registered",()=>{
  const assetManifest=fs.existsSync("assets/manifest.json")?JSON.parse(fs.readFileSync("assets/manifest.json","utf8")):[];
  const map=new Map(assetManifest.map(m=>[m.id,m]));
  for(const s of data.filter(s=>s.artReady)){
    assert.ok(Number.isInteger(s.artWidth)&&s.artWidth>=300);
    assert.ok(Number.isInteger(s.artHeight)&&s.artHeight>=200);
    assert.equal(map.get(s.id)?.width,s.artWidth);
    assert.equal(map.get(s.id)?.height,s.artHeight);
    assert.equal(map.get(s.id)?.path,s.art);
  }
});
test("Asset status tracks each original symbol exactly once",()=>{
  const status=JSON.parse(fs.readFileSync("docs/asset-status.json","utf8"));
  const planned=[...status.individual,...status.gridCrop,...status.panoramaPreview,...status.pending];
  assert.equal(new Set(planned).size,29);
  assert.deepEqual([...planned].sort(),Array.from(data,s=>s.id).sort());
  assert.equal(status.individual.length,13);
  assert.equal(status.panoramaPreview.length,6);
  assert.equal(status.gridCrop.length,10);
  assert.equal(status.pending.length,0);
});

test("all current records have normalized enlarged symbols",()=>{assert.equal(data.filter(s=>!s.historical).length,28);for(const s of data){assert.ok(s.svg.includes("<"));assert.ok(!/https?:|<script|onload=/.test(s.svg));}});

test("occupied cells ask confirmation regardless of palette choice; cancel never writes or changes undo",()=>{
 const e=env(),asked=[];let allowed=false,writes=0;
 const set=e.storage.setItem;e.storage.setItem=(k,v)=>{writes++;set(k,v)};
 e.confirmRemove=(symbol,index)=>{asked.push([symbol.id,index]);return allowed};
 const g=make(e);assert.equal(g.act("town-cell","0"),true);assert.equal(writes,1);
 g.act("town-symbol","post");
 assert.equal(g.act("town-cell","0"),false);assert.equal(g.getState().cells[0],"school");assert.equal(writes,1);
 assert.deepEqual(asked,[["school",0]]);
 allowed=true;assert.equal(g.act("town-cell","0"),true);assert.equal(g.getState().cells[0],null);assert.equal(make(e).getState().cells[0],null);
 assert.equal(g.act("town-undo",""),true);assert.equal(g.getState().cells[0],"school");
 assert.equal(g.act("town-undo",""),true);assert.equal(g.getState().cells[0],null);
 assert.equal(g.act("town-cell","0"),true);assert.equal(g.getState().cells[0],"post");
 g.act("town-symbol","erase");allowed=false;assert.equal(g.act("town-cell","0"),false);assert.equal(g.getState().cells[0],"post");
 const count=writes;assert.equal(g.act("town-cell","1"),false);assert.equal(writes,count);
 allowed=true;assert.equal(g.act("town-cell","0"),true);assert.equal(g.getState().cells[0],null);
});
test("confirmed single deletion updates mission completion, legend, persisted map and undo",()=>{
 const e=env(),g=make(e);g.act("town-example","example-school");
 assert.ok(g.render().includes("ミッション達成！"));
 const other=g.getState().cells[9];
 assert.equal(g.act("town-cell","8"),true);assert.equal(g.getState().cells[8],null);assert.equal(g.getState().cells[9],other);
 assert.ok(!g.render().includes("ミッション達成！"));assert.equal(make(e).getState().cells[8],null);
 assert.ok(g.act("town-undo",""));assert.ok(g.render().includes("ミッション達成！"));assert.equal(g.getState().cells[8],"school");
});
