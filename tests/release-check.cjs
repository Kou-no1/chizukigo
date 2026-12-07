const assert=require("node:assert/strict"),fs=require("node:fs"),vm=require("node:vm"),crypto=require("node:crypto");
const raw=fs.readFileSync("symbols.js","utf8");
const data=vm.runInNewContext(raw+"\nSYMBOLS");
const cover=vm.runInNewContext(raw+"\nCOVER_READY");
assert.equal(data.length,29);
assert.equal(data.filter(s=>s.artReady===true).length,29,"Every illustrated subject must be registered");
assert.equal(cover,true,"Cover must be registered");
const manifest=JSON.parse(fs.readFileSync("assets/manifest.json","utf8"));
assert.equal(manifest.length,30);
const expected=new Map([["cover","assets/cover.webp"],...Array.from(data,s=>[s.id,s.art])]);
const seen=new Set();
for(const item of manifest){assert.equal(item.path,expected.get(item.id));const b=fs.readFileSync(item.path);assert.equal(b.length,item.bytes);const h=crypto.createHash("sha256").update(b).digest("hex");assert.equal(h,item.sha256);assert.ok(!seen.has(h));seen.add(h);expected.delete(item.id);}
assert.equal(expected.size,0);
console.log("Release assets: 30 verified files");
