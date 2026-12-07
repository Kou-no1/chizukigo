/* Advanced geography lab. All distances and paths are calculated, not inferred from artwork. */
const GEO_DIRS={
 N:{dx:0,dy:-1,name:"北",yomi:"きた",arrow:"↑"},NE:{dx:1,dy:-1,name:"北東",yomi:"ほくとう",arrow:"↗"},
 E:{dx:1,dy:0,name:"東",yomi:"ひがし",arrow:"→"},SE:{dx:1,dy:1,name:"南東",yomi:"なんとう",arrow:"↘"},
 S:{dx:0,dy:1,name:"南",yomi:"みなみ",arrow:"↓"},SW:{dx:-1,dy:1,name:"南西",yomi:"なんせい",arrow:"↙"},
 W:{dx:-1,dy:0,name:"西",yomi:"にし",arrow:"←"},NW:{dx:-1,dy:-1,name:"北西",yomi:"ほくせい",arrow:"↖"}
};
const GEO_SCALES=[5000,10000,25000,50000],GEO_SCENES=["town","fields","hill","coast"];
function geoPath(origin,steps){
 if(!Number.isInteger(origin)||origin<0||origin>15||!Array.isArray(steps)||steps.length<1||steps.length>2)return null;
 let x=origin%4,y=Math.floor(origin/4),out=[origin];
 for(const step of steps){
  if(!Array.isArray(step))return null;
  const [d,n]=step,dir=GEO_DIRS[d];if(!Object.hasOwn(GEO_DIRS,d)||!Number.isInteger(n)||n<1||n>3)return null;
  for(let i=0;i<n;i++){x+=dir.dx;y+=dir.dy;if(x<0||x>3||y<0||y>3)return null;const cell=y*4+x;if(out.includes(cell))return null;out.push(cell);}
 }
 return out;
}
function geoDirection(from,to){
 if(!Number.isInteger(from)||!Number.isInteger(to)||from<0||from>15||to<0||to>15||from===to)return null;
 const dx=to%4-from%4,dy=Math.floor(to/4)-Math.floor(from/4);
 if(dx!==0&&dy!==0&&Math.abs(dx)!==Math.abs(dy))return null;
 return Object.keys(GEO_DIRS).find(k=>GEO_DIRS[k].dx===Math.sign(dx)&&GEO_DIRS[k].dy===Math.sign(dy))||null;
}
function geoDistance(cm,scale){
 if(!Number.isInteger(cm)||cm<1||cm>20||!GEO_SCALES.includes(scale))return null;
 return cm*scale/100;
}
function geoDistanceLabel(m){return m.toLocaleString("ja-JP")+" m";}
function geoTreasureQuestion(dir,anchor,scene,shuffle){
 const steps=[[dir,shuffle([1,2])[0]]],origins=Array.from({length:16},(_,i)=>i).filter(i=>geoPath(i,steps));
 const origin=shuffle(origins)[0],path=geoPath(origin,steps);return {kind:"treasure",anchor,scene,origin,steps,path,answer:String(path.at(-1))};
}
function geoScaleQuestion(scale,shuffle){
 const cm=shuffle([1,2,3,4,5,6])[0],m=geoDistance(cm,scale),unit=scale/100;
 const choices=[...new Set([m,m+unit,m+unit*2,m*10,Math.max(unit,m-unit)])].slice(0,4);
 return {kind:"scale",cm,scale,answer:String(m),options:shuffle(choices).map(String)};
}
function geoDirectionQuestion(dir,shuffle){
 const q=geoTreasureQuestion(dir,null,"town",shuffle);
 return {kind:"direction",origin:q.origin,target:Number(q.answer),answer:dir,options:Object.keys(GEO_DIRS)};
}
function geoExamQuestions(symbols,shuffle){
 const pool=symbols.filter(s=>!s.historical),chosen=shuffle(pool).slice(0,4);
 return [...chosen.map(s=>({kind:"symbol",symbol:s.id,answer:s.id,options:shuffle([s.id,...shuffle(pool.filter(x=>x.id!==s.id)).slice(0,3).map(x=>x.id)])})),...shuffle(Object.keys(GEO_DIRS)).slice(0,4).map(d=>geoDirectionQuestion(d,shuffle)),...GEO_SCALES.map(n=>geoScaleQuestion(n,shuffle))];
}
function geoValidPuzzle(p,symbols){
 return !!p&&typeof p.id==="string"&&/^p[1-9]\d{0,8}$/.test(p.id)&&GEO_SCENES.includes(p.scene)&&symbols.some(s=>s.id===p.anchor&&!s.historical)&&!!geoPath(p.origin,p.steps);
}
function geoCleanPuzzle(p){return {id:p.id,scene:p.scene,anchor:p.anchor,origin:p.origin,steps:p.steps.map(([d,n])=>[d,n])};}
function geoPuzzleBoard(p,symbols,shuffle){
 const path=geoPath(p.origin,p.steps);if(!path)return null;
 const board=Array(16).fill(null);board[p.origin]=p.anchor;
 const slots=shuffle(Array.from({length:16},(_,i)=>i).filter(i=>!path.includes(i))),others=shuffle(symbols.filter(s=>!s.historical&&s.id!==p.anchor)).slice(0,5);
 others.forEach((s,i)=>{board[slots[i]]=s.id;});
 return {board,path,target:path.at(-1)};
}
function createGeoLab({symbols,shuffle,storage,record=()=>{},now=()=>Date.now()}){
 const key="chizukigo.geo-lab.v1",pool=symbols.filter(s=>!s.historical),byId=id=>pool.find(s=>s.id===id);
 const validResult=x=>x&&Number.isInteger(x.score)&&x.score>=0&&x.score<=12&&Number.isFinite(x.date)&&x.date>=0&&x.date<=8640000000000000&&Array.isArray(x.parts)&&x.parts.length===3&&x.parts.every(n=>Number.isInteger(n)&&n>=0&&n<=4)&&x.parts.reduce((n,v)=>n+v,0)===x.score;
 let saved={puzzles:[],history:[],best:null,nextId:1},page="menu",session=null,draft=null,custom=null,persisted=true,notice="";
 try{const d=JSON.parse(storage.getItem(key));if(d&&typeof d==="object"){
  const seen=new Set();saved.puzzles=(Array.isArray(d.puzzles)?d.puzzles:[]).filter(p=>geoValidPuzzle(p,pool)&&!seen.has(p.id)&&seen.add(p.id)).slice(0,12).map(geoCleanPuzzle);
  saved.history=(Array.isArray(d.history)?d.history:[]).filter(validResult).slice(0,10).map(x=>({score:x.score,date:x.date,parts:x.parts.slice()}));
  if(validResult(d.best))saved.best={score:d.best.score,date:d.best.date,parts:d.best.parts.slice()};
  for(const h of saved.history)if(!saved.best||h.score>saved.best.score)saved.best={...h,parts:h.parts.slice()};
  const max=Math.max(0,...saved.puzzles.map(p=>+p.id.slice(1)));saved.nextId=Math.max(max+1,Number.isInteger(d.nextId)&&d.nextId>0&&d.nextId<=999999999?d.nextId:1);
 }}catch{}
 function persist(){try{storage.setItem(key,JSON.stringify(saved));persisted=true;}catch{persisted=false;}return persisted;}
 function open(){page="menu";session=null;custom=null;notice="";}
 function canLeave(){return !(page==="questions"&&session?.mode==="exam");}
 function setPage(p){page=p;notice="";}
 function start(mode){
  if(!["direction","scale","exam"].includes(mode))return false;
  let qs;if(mode==="direction")qs=shuffle(Object.keys(GEO_DIRS)).map((d,i)=>geoTreasureQuestion(d,shuffle(pool)[0].id,GEO_SCENES[i%4],shuffle));
  else if(mode==="scale")qs=shuffle([...GEO_SCALES,...GEO_SCALES]).map(n=>geoScaleQuestion(n,shuffle));
  else qs=geoExamQuestions(pool,shuffle);
  session={mode,qs,index:0,answers:Array(qs.length).fill(null),result:null};setPage("questions");return true;
 }
 function answer(value){
  if(page!=="questions"||!session)return false;
  const q=session.qs[session.index],opts=q.kind==="treasure"?Array.from({length:16},(_,i)=>String(i)).filter(i=>Number(i)!==q.origin):q.options;
  if(!opts.includes(value)||(session.mode!=="exam"&&session.answers[session.index]!==null))return false;
  session.answers[session.index]=value;return true;
 }
 function prev(){if(page!=="questions"||session?.mode!=="exam"||session.index===0)return false;session.index--;return true;}
 function next(){
  if(page!=="questions"||!session||session.answers[session.index]===null)return false;
  if(session.index<session.qs.length-1){session.index++;return true;}
  if(session.answers.includes(null))return false;
  const score=session.qs.reduce((n,q,i)=>n+Number(q.answer===session.answers[i]),0);
  const parts=["symbol","direction","scale"].map(k=>session.qs.reduce((n,q,i)=>n+Number(q.kind===k&&q.answer===session.answers[i]),0));
  session.result={score,parts,total:session.qs.length};
  if(session.mode==="exam"){
   const rec={score,parts,date:now()};if(!saved.best||score>saved.best.score)saved.best={...rec,parts:parts.slice()};
   saved.history=[rec,...saved.history].slice(0,10);persist();
   session.qs.forEach((q,i)=>{if(q.kind==="symbol")record(byId(q.symbol),q.answer===session.answers[i]);});
  }
  setPage("result");return true;
 }
 function newDraft(id){
  const p=id?saved.puzzles.find(x=>x.id===id):null;
  draft=p?geoCleanPuzzle(p):{id:"",scene:"town",anchor:"school",origin:5,steps:[["E",1]]};setPage("maker");return true;
 }
 function editDraft(action,value){
  if(page!=="maker"||!draft)return false;
  if(action==="scene"&&GEO_SCENES.includes(value))draft.scene=value;
  else if(action==="origin"&&/^(?:[0-9]|1[0-5])$/.test(value))draft.origin=Number(value);
  else if(action==="anchor"&&byId(value))draft.anchor=value;
  else if(action==="add-step"&&draft.steps.length===1)draft.steps.push(["N",1]);
  else if(action==="remove-step"&&draft.steps.length===2)draft.steps.pop();
  else if(action==="dir"||action==="length"){
   const [idx,v,...rest]=value.split(":");if(rest.length||!["0","1"].includes(idx)||!draft.steps[+idx])return false;
   if(action==="dir"&&Object.hasOwn(GEO_DIRS,v))draft.steps[+idx][0]=v;
   else if(action==="length"&&["1","2","3"].includes(v))draft.steps[+idx][1]=+v;else return false;
  }else return false;
  return true;
 }
 function saveDraft(){
  if(page!=="maker"||!draft||!geoPath(draft.origin,draft.steps))return false;
  const editing=saved.puzzles.some(p=>p.id===draft.id);
  if(!editing&&saved.puzzles.length>=12){notice="保存できる問題は12問までです。";return false;}
  if(!editing){let i=saved.nextId;if(i>999999999){i=1;while(saved.puzzles.some(p=>p.id==="p"+i))i++;}draft.id="p"+i;saved.nextId=i+1;}
  if(!geoValidPuzzle(draft,pool))return false;
  const p=geoCleanPuzzle(draft);saved.puzzles=editing?saved.puzzles.map(x=>x.id===p.id?p:x):[...saved.puzzles,p];persist();setPage("library");notice=persisted?"問題を保存したよ！":"この端末に保存できませんでした。今の画面でのみ利用できます。";return true;
 }
 function deletePuzzle(id){if(page!=="library"||!saved.puzzles.some(x=>x.id===id))return false;saved.puzzles=saved.puzzles.filter(p=>p.id!==id);persist();return true;}
 function playPuzzle(id){
  const p=saved.puzzles.find(x=>x.id===id);if(!p||page!=="library")return false;
  custom={p:geoCleanPuzzle(p),map:geoPuzzleBoard(p,pool,shuffle),phase:"anchor",wrong:[],mistakes:0,anchorMiss:false};setPage("custom");return true;
 }
 function customPick(v){
  if(page!=="custom"||!custom||custom.phase==="found"||!/^(?:[0-9]|1[0-5])$/.test(v))return false;
  const n=+v,c=custom;if(c.wrong.includes(n)||(c.phase==="anchor"&&!c.map.board[n]))return false;
  const anchor=c.phase==="anchor";
  if(n!==(anchor?c.p.origin:c.map.target)){c.wrong.push(n);c.mistakes++;if(anchor&&!c.anchorMiss){c.anchorMiss=true;record(byId(c.p.anchor),false);}return true;}
  if(anchor&&!c.anchorMiss)record(byId(c.p.anchor),true);c.phase=anchor?"direction":"found";c.wrong=[];return true;
 }
 function snapshot(){return {page,notice,persisted,saved:JSON.parse(JSON.stringify(saved)),session:session?JSON.parse(JSON.stringify(session)):null,draft:draft?JSON.parse(JSON.stringify(draft)):null,custom:custom?JSON.parse(JSON.stringify(custom)):null};}
 return {open,canLeave,setPage,start,answer,prev,next,newDraft,editDraft,saveDraft,deletePuzzle,playPuzzle,customPick,snapshot};
}
