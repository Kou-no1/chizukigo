function createTownGame({current,byId,r,sym,heading,storage,confirmReset,confirmRemove=()=>false}){
const W=6,H=5,KEY="chizukigo.town.v1",ids=new Set(current.map(s=>s.id));
const themes=[["plain","まちなか"],["river","川のある町"],["hill","山のふもと"]];
const examples=[{id:"example-school",name:"学校のある町",theme:"plain",mission:"school-town",cells:{8:"school",9:"koban",14:"post",3:"library",19:"hospital",25:"cityhall"}},{id:"example-nature",name:"自然のある町",theme:"river",mission:"nature-town",cells:{14:"rice",13:"field",8:"shrine",20:"orchard",23:"broadleaf",4:"conifer"}}];
const categories=[["shisetsu","まち・建物"],["tochi","土地・植物"],["meijirushi","目印"],["sokuryo","測量"]];
const missions=[
{id:"school-town",title:"学校のまわり",rules:[{id:"school",label:"学校を1つおこう"},{id:"koban",label:"学校のすぐ東（右）に交番をおこう",from:"school",dir:"east"},{id:"post",label:"学校のすぐ南（下）に郵便局をおこう",from:"school",dir:"south"}]},
{id:"nature-town",title:"自然のある町",rules:[{id:"rice",label:"田を1つおこう"},{id:"field",label:"田のすぐ西（左）に畑をおこう",from:"rice",dir:"west"},{id:"shrine",label:"田のすぐ北（上）に神社をおこう",from:"rice",dir:"north"}]},
{id:"safe-town",title:"安心できる町",rules:[{id:"hospital",label:"病院を1つおこう"},{id:"fire",label:"病院のすぐ北（上）に消防署をおこう",from:"hospital",dir:"north"},{id:"police",label:"病院のすぐ西（左）に警察署をおこう",from:"hospital",dir:"west"}]}];
function valid(x){return x&&Array.isArray(x.cells)&&x.cells.length===W*H&&x.cells.every(v=>v===null||ids.has(v))&&themes.some(t=>t[0]===x.theme)&&(x.mission==="free"||missions.some(m=>m.id===x.mission));}
const fresh=()=>({cells:Array(W*H).fill(null),theme:"plain",mission:"free"});
let town=fresh();try{const x=JSON.parse(storage.getItem(KEY));if(valid(x))town=x;}catch{}
let chosen="school",category="shisetsu",undo=[],announcement="",celebrate=false;
const completed=()=>{const m=missions.find(x=>x.id===town.mission);return !!m&&m.rules.every(matches);};
const clone=x=>({cells:x.cells.slice(),theme:x.theme,mission:x.mission});
function save(){try{storage.setItem(KEY,JSON.stringify(town));}catch{}}
function change(){undo.push(clone(town));if(undo.length>50)undo.shift();}
function matches(rule){const cells=town.cells;if(!rule.from)return cells.includes(rule.id);return cells.some((id,i)=>{if(id!==rule.from)return false;const x=i%W,y=Math.floor(i/W);const next=rule.dir==="east"&&x<W-1?i+1:rule.dir==="west"&&x>0?i-1:rule.dir==="south"&&y<H-1?i+W:rule.dir==="north"&&y>0?i-W:-1;return next>=0&&cells[next]===rule.id;});}
const select=(a,v,t,on)=>`<button class="choice ${on?"selected":""}" aria-pressed="${on}" data-action="${a}" data-value="${v}"><strong>${t}</strong></button>`;
function render(){
const mission=missions.find(m=>m.id===town.mission),complete=mission&&mission.rules.every(matches),palette=current.filter(s=>s.cat===category);
const counts=new Map();for(const id of town.cells)if(id)counts.set(id,(counts.get(id)||0)+1);
const name=chosen==="erase"?"消しゴム":byId(chosen).name;
const board=`<div class="town-grid theme-${town.theme}" role="group" aria-label="6列5行の地図">${town.cells.map((id,i)=>{const s=id?byId(id):null;return `<button class="town-cell ${s?"occupied":""}" data-action="town-cell" data-value="${i}" aria-label="${Math.floor(i/W)+1}行 ${i%W+1}列 ${s?s.name+"（タップして消す）":"空き"}">${s?sym(s,true):'<span class="cell-plus" aria-hidden="true">＋</span>'}</button>`;}).join("")}</div>`;
const missionBox=mission?`<div class="mission-check ${complete?"finished":""} ${celebrate&&complete?"celebrate":""}" aria-live="polite"><strong>${complete?"✓ ミッション達成！":"ミッション"}</strong>${mission.rules.map(rule=>`<p>${matches(rule)?"✓ ":"○ "}${rule.label}</p>`).join("")}</div>`:'<p class="town-hint">自由に記号を置いて、自分だけの町を作ろう。</p>';
return heading("まちづくり","空いているマスをタップして記号を置こう。置いた記号は、もう一度タップすると消せるよ。")+`<section class="panel town-controls"><h2>1. どんな地図を作る？</h2><div class="choices">${[["free","自由に作る"],...missions.map(m=>[m.id,m.title])].map(([id,t])=>select("town-mission",id,t,town.mission===id)).join("")}</div><h2>2. 地図の背景</h2><div class="choices">${themes.map(([id,t])=>select("town-theme",id,t,town.theme===id)).join("")}</div>${missionBox}<details class="town-examples"><summary>お手本の地図を見る</summary><p class="muted">お手本を選ぶと、今の地図が入れ替わるよ。「一つもどす」で元にもどせるよ。</p><div class="choices">${examples.map(ex=>select("town-example",ex.id,ex.name,false)).join("")}</div></details></section><div class="town-layout"><section class="panel town-palette"><div class="town-palette-head"><h2>3. 記号を選ぶ</h2><button class="secondary town-jump town-jump-top" data-action="town-jump" data-value="">地図へ ↓</button></div><div class="filters">${categories.map(([id,t])=>select("town-category",id,t,category===id)).join("")}</div><div class="palette-grid">${palette.map(s=>`<button class="palette-button ${chosen===s.id?"selected":""}" data-action="town-symbol" data-value="${s.id}" aria-pressed="${chosen===s.id}">${sym(s,true)}<span>${r(s)}</span></button>`).join("")}<button class="palette-button ${chosen==="erase"?"selected":""}" data-action="town-symbol" data-value="erase" aria-pressed="${chosen==="erase"}"><b class="eraser">×</b><span>消す</span></button></div><button class="secondary town-jump" data-action="town-jump" data-value="">地図におく ↓</button></section><section class="panel town-board"><div class="board-head"><div><h2>4. 地図におく</h2><p class="muted">選んだ記号：<strong>${name}</strong></p></div><div class="north" aria-label="上が北">北<br>↑</div></div>${board}<p class="town-delete-hint">置いた記号をタップすると、消すかどうかを確認できるよ。</p><button class="secondary town-palette-jump" data-action="town-palette-jump">記号をえらぶ ↑</button><p class="town-count">置いた記号：<strong>${town.cells.filter(Boolean).length} / ${W*H}</strong> こ</p><p class="town-status" aria-live="polite">${announcement}</p><div class="town-actions"><button class="secondary" data-action="town-undo" data-value="" ${!undo.length?"disabled":""}>一つもどす</button><button class="secondary" data-action="town-reset" data-value="">全部消す</button><button class="secondary" data-action="town-print" data-value="">印刷する</button></div><div class="town-legend"><h3>地図の凡例（置いた記号）</h3>${counts.size?`<div class="legend-list">${[...counts].map(([id,n])=>`<span>${sym(byId(id),true)}${r(byId(id))} × ${n}</span>`).join("")}</div>`:'<p class="muted">記号を置くと、ここに出るよ。</p>'}</div><p class="muted">地図はこの端末に自動保存されます。背景は学習用の架空の地図です。</p></section></div>`;
}
function act(a,v){
celebrate=false;
if(a==="town-example"){const ex=examples.find(x=>x.id===v);if(!ex)return false;if(town.cells.some(Boolean)&&!confirmReset())return false;change();town={cells:Array(W*H).fill(null),theme:ex.theme,mission:ex.mission};for(const [i,id] of Object.entries(ex.cells))if(ids.has(id))town.cells[Number(i)]=id;announcement="お手本の地図を表示したよ。";save();return true;}
if(a==="town-category"&&categories.some(x=>x[0]===v)){category=v;return true;}
if(a==="town-symbol"&&(v==="erase"||ids.has(v))){chosen=v;announcement=chosen==="erase"?"消したい場所をタップしてね。":byId(chosen).name+"を選んだよ。";return true;}
if(a==="town-theme"&&themes.some(t=>t[0]===v)){if(v!==town.theme){change();town.theme=v;save();}return true;}
if(a==="town-mission"&&(v==="free"||missions.some(m=>m.id===v))){if(v!==town.mission){change();town.mission=v;save();}return true;}
if(a==="town-cell"){
 const i=Number(v);if(typeof v!=="string"||!/^\d+$/.test(v)||!Number.isInteger(i)||i<0||i>=W*H)return false;
 const existing=town.cells[i];
 // Occupied cells are never silently overwritten. Cancel changes neither the map nor its undo/save history.
 if(existing){
  const symbol=byId(existing);if(!symbol||!confirmRemove(symbol,i))return false;
  change();town.cells[i]=null;announcement=symbol.name+"を消したよ。";save();return true;
 }
 if(chosen==="erase")return false;
 const before=completed();change();town.cells[i]=chosen;celebrate=!before&&completed();announcement=celebrate?"ミッション達成！":byId(chosen).name+"をおいたよ。";save();return true;
}
if(a==="town-undo"&&undo.length){town=undo.pop();announcement="一つ前にもどしたよ。";save();return true;}
if(a==="town-reset"&&town.cells.some(Boolean)&&confirmReset()){change();town.cells=Array(W*H).fill(null);announcement="地図を空にしたよ。";save();return true;}
return false;
}
return {render,act,matches,getState:()=>clone(town)};
}
