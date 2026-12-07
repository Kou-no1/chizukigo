/* A fictional 4×4 practice map. North is always up. Mission IDs are stable. */
const ADVENTURE_STAGES=[
 {id:"town",name:"まちのぼうけん",story:"町の目印を見つけて、はじめての宝をさがそう。",art:"school",missions:[
  {id:"town-1",anchor:"school",steps:[["E",1]]},{id:"town-2",anchor:"post",steps:[["S",2]]},{id:"town-3",anchor:"koban",steps:[["N",1],["W",1]]}]},
 {id:"fields",name:"田園のぼうけん",story:"田や畑のある広い地図を読みとこう。",art:"rice",missions:[
  {id:"fields-1",anchor:"rice",steps:[["W",2]]},{id:"fields-2",anchor:"field",steps:[["N",2]]},{id:"fields-3",anchor:"orchard",steps:[["E",1],["S",1]]}]},
 {id:"hill",name:"山のぼうけん",story:"森と測量の目印をたよりに、山の宝へ。",art:"broadleaf",missions:[
  {id:"hill-1",anchor:"conifer",steps:[["N",3]]},{id:"hill-2",anchor:"triangulation",steps:[["W",2],["S",1]]},{id:"hill-3",anchor:"castle",steps:[["E",2],["N",1]]}]},
 {id:"coast",name:"海辺のぼうけん",story:"灯台や港を見つけて、最後の宝を発見しよう。",art:"lighthouse",missions:[
  {id:"coast-1",anchor:"lighthouse",steps:[["S",3]]},{id:"coast-2",anchor:"port",steps:[["W",1],["N",2]]},{id:"coast-3",anchor:"windmill",steps:[["E",1],["S",2]]}]}
];
const ADVENTURE_DIRS={N:{dx:0,dy:-1,label:"北（上）",yomi:"きた"},E:{dx:1,dy:0,label:"東（右）",yomi:"ひがし"},S:{dx:0,dy:1,label:"南（下）",yomi:"みなみ"},W:{dx:-1,dy:0,label:"西（左）",yomi:"にし"}};
function adventurePath(origin,steps){
 if(!Number.isInteger(origin)||origin<0||origin>=16||!Array.isArray(steps)||!steps.length)return null;
 let x=origin%4,y=Math.floor(origin/4),cells=[origin];
 for(const step of steps){if(!Array.isArray(step))return null;const [dir,n]=step,d=ADVENTURE_DIRS[dir];if(!d||!Number.isInteger(n)||n<1||n>3)return null;
  for(let i=0;i<n;i++){x+=d.dx;y+=d.dy;if(x<0||x>=4||y<0||y>=4)return null;cells.push(y*4+x);}
 }
 return cells;
}
function makeAdventureBoard(mission,symbols,shuffle){
 const pool=symbols.filter(s=>!s.historical),anchor=pool.find(s=>s.id===mission.anchor);
 if(!anchor)throw Error("Unknown adventure anchor");
 const origins=Array.from({length:16},(_,i)=>i).filter(i=>{const p=adventurePath(i,mission.steps);return p&&new Set(p).size===p.length;});
 if(!origins.length)throw Error("No legal adventure path");
 const origin=shuffle(origins)[0],path=adventurePath(origin,mission.steps),target=path[path.length-1],board=Array(16).fill(null);
 board[origin]=anchor.id;
 const candidates=shuffle(pool.filter(s=>s.id!==anchor.id)).slice(0,5),slots=shuffle(Array.from({length:16},(_,i)=>i).filter(i=>!path.includes(i)));
 candidates.forEach((s,i)=>{board[slots[i]]=s.id;});
 return {origin,target,path,board};
}
function createMapAdventure({symbols,shuffle,storage,record=()=>{}}){
 const key="chizukigo.adventure.v1",ids=new Set(ADVENTURE_STAGES.flatMap(s=>s.missions.map(m=>m.id))),byId=id=>symbols.find(s=>s.id===id);
 const completed=new Set();let freeClears=0,session=null,persisted=true;
 try{const s=JSON.parse(storage.getItem(key));if(s){for(const id of Array.isArray(s.completed)?s.completed:[])if(ids.has(id))completed.add(id);if(Number.isSafeInteger(s.freeClears)&&s.freeClears>=0)freeClears=s.freeClears;}}catch{persisted=false;}
 function save(){try{storage.setItem(key,JSON.stringify({completed:[...completed],freeClears}));persisted=true;}catch{persisted=false;}}
 const stageDone=i=>ADVENTURE_STAGES[i]?.missions.every(m=>completed.has(m.id))||false;
 const unlocked=i=>Number.isInteger(i)&&i>=0&&i<ADVENTURE_STAGES.length&&(i===0||ADVENTURE_STAGES.slice(0,i).every((_,j)=>stageDone(j)));
 function load(index){const m=session.stage.missions[index];session.index=index;session.mission=m;session.map=makeAdventureBoard(m,symbols,shuffle);session.phase="anchor";session.wrong=[];session.anchorMiss=false;session.feedback="";}
 function start(stageId,mode="story"){
  const i=ADVENTURE_STAGES.findIndex(s=>s.id===stageId);
  if(i<0||!["story","free"].includes(mode)||(mode==="story"&&!unlocked(i)))return false;
  const stage=ADVENTURE_STAGES[i],resume=mode==="story"?stage.missions.findIndex(m=>!completed.has(m.id)):shuffle([0,1,2])[0];
  session={stage,stageIndex:i,mode,index:0,found:0};load(resume<0?0:resume);return true;
 }
 function pick(raw){
  if(!session||!["anchor","direction"].includes(session.phase)||typeof raw!=="string"||!/^(?:[0-9]|1[0-5])$/.test(raw))return "ignored";
  const p=Number(raw),s=session,m=s.map;
  if(s.wrong.includes(p)||(s.phase==="anchor"&&!m.board[p]))return "ignored";
  if(s.phase==="anchor"){
   if(p!==m.origin){if(!s.anchorMiss){s.anchorMiss=true;record(byId(s.mission.anchor),false);}s.wrong.push(p);s.feedback="wrong-anchor";return "wrong";}
   if(!s.anchorMiss)record(byId(s.mission.anchor),true);
   s.phase="direction";s.wrong=[];s.feedback="anchor-found";return "anchor";
  }
  if(p!==m.target){s.wrong.push(p);s.feedback="wrong-direction";return "wrong";}
  s.phase="found";s.wrong=[];s.feedback="treasure";s.found++;
  if(s.mode==="story")completed.add(s.mission.id);else freeClears=Math.min(Number.MAX_SAFE_INTEGER,freeClears+1);
  save();return "treasure";
 }
 function next(){if(!session||session.phase!=="found")return "ignored";if(session.mode==="free"){session.phase="result";return "result";}
  if(session.index===session.stage.missions.length-1){session.phase="result";return "result";}load(session.index+1);return "next";
 }
 function snapshot(){return {completed:[...completed],clearedStages:ADVENTURE_STAGES.filter((_,i)=>stageDone(i)).length,freeClears,persisted,stages:ADVENTURE_STAGES.map((s,i)=>({id:s.id,unlocked:unlocked(i),completed:s.missions.filter(m=>completed.has(m.id)).length})),session:session?{...session,map:{...session.map,path:session.map.path.slice(),board:session.map.board.slice()},wrong:session.wrong.slice()}:null};}
 return {start,pick,next,snapshot,abandon:()=>{session=null;}};
}
function adventureCollection(symbols,stats){
 return symbols.filter(s=>!s.historical).map(s=>({symbol:s,found:Number(stats(s.id)?.correct)>0}));
}
function adventureBadges({found,total,standard,perfect,large,story,free}){
 return [
  {id:"first",icon:"✧",name:"はじめの発見",desc:"記号を1種類正解",earned:found>=1},
  {id:"ten",icon:"▤",name:"記号コレクター",desc:"記号を10種類正解",earned:found>=10},
  {id:"all",icon:"★",name:"地図記号ずかん完成",desc:"現行の全記号を正解",earned:total>0&&found===total},
  {id:"race",icon:"⏱",name:"タイムアタッカー",desc:"通常タイムアタック完走",earned:!!standard},
  {id:"perfect",icon:"☆",name:"ノーミス名人",desc:"ノーミスチャレンジ完走",earned:!!perfect},
  {id:"large",icon:"▦",name:"地図さがし名人",desc:"大きな地図チャレンジ完走",earned:!!large},
  {id:"treasure",icon:"◆",name:"宝はっけん！",desc:"宝探しを1問クリア",earned:story.completed.length+free>=1},
  {id:"story",icon:"♛",name:"冒険のマスター",desc:"4ステージの全12ミッションをクリア",earned:story.clearedStages===4}
 ];
}
