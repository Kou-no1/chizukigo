const MAP_RACE_MODES={
  standard:{id:"standard",name:"全28問 タイムアタック",key:"chizukigo.map-race.v1",options:5,perfect:false},
  perfect:{id:"perfect",name:"ノーミスチャレンジ",key:"chizukigo.map-race.perfect.v1",options:5,perfect:true},
  large:{id:"large",name:"大きな地図チャレンジ",key:"chizukigo.map-race.large.v1",options:12,perfect:false}
};
const MAP_EXPLORER_RANKS=[
  {name:"見習いたんけん家",limit:null,stars:0},
  {name:"たんけん家",limit:Infinity,stars:1},
  {name:"地図の達人",limit:18000,stars:2},
  {name:"上級たんけん家",limit:12000,stars:3},
  {name:"地図マスター",limit:9000,stars:4},
  {name:"伝説のたんけん家",limit:6000,stars:5}
];
function mapExplorerRank(best){
  let i=0;
  if(best&&Number.isFinite(best.cs)&&best.cs>=0){i=1;for(let j=2;j<MAP_EXPLORER_RANKS.length;j++)if(best.cs<=MAP_EXPLORER_RANKS[j].limit)i=j;}
  return {current:MAP_EXPLORER_RANKS[i],next:MAP_EXPLORER_RANKS[i+1]||null};
}
function mapWeakTargets(symbols,stats,limit=10){
  return symbols.filter(s=>!s.historical).map(s=>{
    const r=stats(s.id)||{},tries=Math.max(0,Math.floor(Number(r.tries)||0)),correct=Math.max(0,Math.min(tries,Math.floor(Number(r.correct)||0))),errors=tries-correct;
    return {s,errors,rate:tries?errors/tries:0,lastWrong:r.last==="wrong"};
  }).filter(x=>x.errors>0&&(x.lastWrong||x.rate>=.25))
    .sort((a,b)=>Number(b.lastWrong)-Number(a.lastWrong)||b.rate-a.rate||b.errors-a.errors||a.s.id.localeCompare(b.s.id))
    .slice(0,Math.max(0,limit)).map(x=>x.s);
}
function mapRacePositions(count){
  if(count===12)return Array.from({length:12},(_,i)=>[14+(i%4)*24,19+Math.floor(i/4)*31]);
  return [[21,25],[72,20],[46,49],[77,76],[20,78]];
}

function createMapRace({symbols,shuffle,clock,wallClock,storage,mode="standard"}){
  const pool=symbols.filter(s=>!s.historical), total=pool.length;
  const config=MAP_RACE_MODES[mode]||MAP_RACE_MODES.standard, key=config.key, optionCount=config.options;
  const signature=pool.map(s=>s.id).sort().join(",");
  const validRecord=x=>!!x&&x.total===total&&Number.isSafeInteger(x.cs)&&x.cs>=0&&Number.isSafeInteger(x.misses)&&x.misses>=0&&x.misses<=total*(optionCount-1)&&(!config.perfect||x.misses===0)&&Number.isFinite(x.date)&&x.date>=0&&x.date<=8640000000000000;
  const clean=x=>({cs:x.cs,misses:x.misses,date:x.date,total:x.total});
  const faster=(a,b)=>!b||a.cs<b.cs||(a.cs===b.cs&&a.misses<b.misses);
  let best=null,history=[],run=null,result=null,persisted=true;
  try{
    const stored=JSON.parse(storage.getItem(key));
    if(stored&&stored.signature===signature){
      if(validRecord(stored.best))best=clean(stored.best);
      history=Array.isArray(stored.history)?stored.history.filter(validRecord).slice(0,10).map(clean):[];
      for(const h of history)if(faster(h,best))best=clean(h);
    }
  }catch{}
  function persist(){try{storage.setItem(key,JSON.stringify({signature,best,history}));persisted=true;}catch{persisted=false;}}
  function start(){
    if(run||total<optionCount)return false;
    const order=shuffle(pool);
    const questions=order.map(target=>({target,options:shuffle([target,...shuffle(pool.filter(s=>s.id!==target.id)).slice(0,optionCount-1)])}));
    run={questions,index:0,misses:0,wrong:[],started:clock(),last:"start"};result=null;return true;
  }
  function elapsed(){return run?Math.max(0,Math.floor((clock()-run.started)/10)):result?.cs??0;}
  function pick(value){
    if(!run||typeof value!=="string")return {kind:"ignored"};
    const q=run.questions[run.index];
    const [round,id,...rest]=value.split(":");
    if(rest.length||round!==String(run.index)||!q.options.some(s=>s.id===id)||run.wrong.includes(id))return {kind:"ignored"};
    if(id!==q.target.id){
      const firstMistake=run.wrong.length===0;
      run.wrong.push(id);run.misses++;run.last="wrong";
      if(config.perfect){
        result={failed:true,total,completed:run.index,cs:elapsed(),misses:run.misses,target:q.target,picked:q.options.find(s=>s.id===id)};
        run=null;return {kind:"failed",target:q.target,firstMistake};
      }
      return {kind:"wrong",target:q.target,firstMistake};
    }
    const firstTry=run.wrong.length===0;
    const target=q.target;
    if(run.index===total-1){
      const rec={cs:elapsed(),misses:run.misses,date:wallClock(),total};
      const previousBest=best?clean(best):null;
      const newBest=faster(rec,best);
      if(newBest)best=clean(rec);
      history=[clean(rec),...history].slice(0,10);
      result={...rec,newBest,previousBest};
      run=null;persist();return {kind:"finished",target,firstTry};
    }
    run.index++;run.wrong=[];run.last="correct";
    return {kind:"correct",target,firstTry};
  }
  function abandon(){if(!run)return false;run=null;result=null;return true;}
  function snapshot(){
    const q=run?.questions[run.index];
    return {total,mode:config.id,optionCount,running:!!run,index:run?.index??0,completed:run?.index??(result?(result.failed?result.completed:total):0),target:q?.target??null,options:q?q.options.slice():[],wrong:run?run.wrong.slice():[],misses:run?.misses??result?.misses??0,last:run?.last??"",cs:elapsed(),best:best?clean(best):null,history:history.map(clean),result:result?{...result,previousBest:result.previousBest?clean(result.previousBest):null}:null,persisted};
  }
  return {start,pick,abandon,elapsed,snapshot,isRunning:()=>!!run};
}

function formatMapRaceTime(cs){
  const t=Math.max(0,Math.floor(Number(cs)||0)),minutes=Math.floor(t/6000),seconds=Math.floor(t/100)%60,hundredths=t%100;
  return `${String(minutes).padStart(2,"0")}:${String(seconds).padStart(2,"0")}.${String(hundredths).padStart(2,"0")}`;
}

function mapRaceTrend(history){
  const points=Array.isArray(history)?history.filter(x=>x&&Number.isSafeInteger(x.cs)&&x.cs>=0).slice(0,10).reverse():[];
  if(!points.length)return null;
  const min=Math.min(...points.map(p=>p.cs)),max=Math.max(...points.map(p=>p.cs));
  const padding=Math.max(100,Math.ceil((max-min)*.12));
  const lo=Math.max(0,min-padding),hi=Math.max(lo+100,max+padding);
  const x=i=>points.length===1?195:82+i*242/(points.length-1),y=cs=>24+(cs-lo)/(hi-lo)*104;
  return {points:points.map((p,i)=>({...p,x:x(i),y:y(p.cs)})),lo,hi,delta:points[0].cs-points[points.length-1].cs};
}
