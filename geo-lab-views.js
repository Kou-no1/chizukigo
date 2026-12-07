/* Button-first geography lab UI. No student names or personal details are collected. */
function createGeoLabView({lab,symbols,r,sym,btn,heading,confirmAction=()=>true}){
 const pool=symbols.filter(s=>!s.historical),byId=id=>pool.find(s=>s.id===id);
 const labels={direction:"八方位の上級ぼうけん",scale:"縮尺の距離チャレンジ",exam:"地図の総合検定"};
 const head=(title,sub="")=>'<div class="page-head">'+btn("geo-menu","← 地図ラボ","back")+'<h1 tabindex="-1">'+title+'</h1>'+(sub?'<p>'+sub+'</p>':"")+'</div>';
 const button=(a,v,t,on=false,cls="choice")=>'<button class="'+cls+(on?" selected":"")+'" data-action="geo-'+a+'" data-value="'+v+'" aria-pressed="'+on+'">'+t+'</button>';
 const directionName=d=>'<ruby>'+GEO_DIRS[d].name+'<rt>'+GEO_DIRS[d].yomi+'</rt></ruby>';
 const compassOrder=["NW","N","NE","W",null,"E","SW","S","SE"];
 const compassMiddle='<div class="geo-compass-center" aria-hidden="true">＋</div>';
 const directionButtons=(a,prefix,active)=>'<div class="geo-directions" role="group" aria-label="八方位">'+compassOrder.map(d=>d?button(a,prefix+d,'<span>'+GEO_DIRS[d].arrow+'</span>'+directionName(d),active===d,"geo-direction"):compassMiddle).join("")+'</div>';
 const north='<div class="geo-north" aria-label="上が北">北 ↑　東 →</div>';
 const sceneName=id=>MAP_SCENES.find(s=>s.id===id)?.name||"まちの地図";
 const sceneArt=id=>renderMapScene(MAP_SCENES.find(s=>s.id===id)||MAP_SCENES[0]);
 function board({scene="town",origin,target=null,path=[],action=null,picked=null,showAnswer=false,items=null,anchor=null,wrong=[],phase="direction",locked=false}){
  return '<div class="geo-map-head"><small>学習用の地図</small>'+north+'</div><div class="geo-grid">'+sceneArt(scene)+Array.from({length:16},(_,i)=>{
   const here=i===origin,goal=i===target,route=showAnswer&&path.includes(i),chosen=String(i)===String(picked),item=items?.[i]?byId(items[i]):here&&anchor?byId(anchor):null,miss=wrong.includes(i),markOrigin=here&&phase!=="anchor",disabled=locked||miss||(action==="answer"&&here)||(phase==="anchor"&&!item);
   const body=item?sym(item,true)+(markOrigin?'<small>出発</small>':""):goal?'<b class="geo-destination">'+(showAnswer?"◆":"B")+'</b>':markOrigin?'<b>A</b>':'<span aria-hidden="true">·</span>';
   const cls='geo-cell'+(markOrigin?" origin":"")+(goal?" destination":"")+(route?" route":"")+(chosen?" chosen":"")+(miss?" missed":"");
   const aria=(Math.floor(i/4)+1)+"行 "+(i%4+1)+"列"+(markOrigin?"、出発地点":"")+(goal?(showAnswer?"、宝箱":"、B"):"")+(item?"、記号あり":"");
   return action?'<button class="'+cls+'" data-action="geo-'+action+'" data-value="'+i+'" aria-label="'+aria+'" '+(disabled?"disabled":"")+'>'+body+'</button>':'<div class="'+cls+'" aria-label="'+aria+'">'+body+'</div>';
  }).join("")+'</div>';
 }
 const stepsText=steps=>'<div class="geo-steps">'+steps.map(([d,n],i)=>'<span>'+ (i+1)+'　'+directionName(d)+' '+GEO_DIRS[d].arrow+' へ '+n+' マス</span>').join("")+'</div>';
 function menu(s){return heading("地図ラボ","八方位・縮尺・地図記号を組み合わせて、さらに地図の力を伸ばそう。")+'<div class="geo-mode-grid">'+[
 ["direction","🧭",labels.direction,"斜めをふくめた8つの方位を読んで宝をさがす。"],
 ["scale","↔",labels.scale,"縮尺から実際の距離を計算。8問の練習。"],
 ["library","◆","宝さがし問題メーカー","自分で地図と経路を作って遊ぼう。"],
 ["exam","◎",labels.exam,"地図記号・八方位・縮尺の全12問。"]
 ].map(([id,ic,t,d])=>'<button class="geo-mode" data-action="geo-open" data-value="'+id+'"><span aria-hidden="true">'+ic+'</span><div><strong>'+t+'</strong><p>'+d+'</p></div><b aria-hidden="true">→</b></button>').join("")+'</div><section class="panel geo-summary"><h2>総合検定の自己ベスト</h2><strong>'+ (s.saved.best?s.saved.best.score+" / 12":"まだ記録なし")+'</strong><p>合格の目安は10問以上。端末内に最近10件を保存。</p></section><p class="muted">縮尺は画面の大きさではなく、問題に書かれた地図上の長さを使います。公的な資格・検定ではありません。</p>';}
 function ready(mode){const sub=mode==="direction"?"北東・南東・南西・北西も含めた8問。上を北として、斜めは隣の斜めのマスを1マスと数えます。":mode==="scale"?"地図上の長さと縮尺から、実際の距離（m）を答えよう。式と解説も見られます。":"地図記号4問、八方位4問、縮尺4問。提出するまで正解は表示されません。10問以上で合格。";return head(labels[mode],sub)+'<section class="panel geo-ready"><h2>'+ (mode==="exam"?"12問に挑戦！":"8問に挑戦！")+'</h2>'+(mode==="direction"?'<div class="geo-directions geo-compass">'+compassOrder.map(d=>d?'<div><span>'+GEO_DIRS[d].arrow+'</span>'+directionName(d)+'</div>':compassMiddle).join("")+'</div>':mode==="scale"?'<div class="geo-example"><strong>例：1:10,000 で 2 cm</strong><p>2 × 10,000 = 20,000 cm</p><p>20,000 ÷ 100 = 200 m</p></div>':'<p>答えは選び直せます。時間制限なし。</p>')+btn("geo-start","はじめる","primary",mode)+'</section>';}
 function explanation(q){if(q.kind==="scale"){const m=Number(q.answer);return q.cm+' × '+q.scale.toLocaleString("ja-JP")+' = '+(q.cm*q.scale).toLocaleString("ja-JP")+' cm。100 cm = 1 m なので、実際の距離は '+geoDistanceLabel(m)+'。';}if(q.kind==="direction")return "Aから見てBは "+GEO_DIRS[q.answer].name+" の方位です。";if(q.kind==="symbol")return byId(q.symbol).name+"："+byId(q.symbol).desc;return "出発地点から "+q.steps.map(([d,n])=>GEO_DIRS[d].name+"へ"+n+"マス").join("、")+" 進むと宝の場所です。";}
 function question(s){
  const e=s.session,q=e.qs[e.index],ans=e.answers[e.index],exam=e.mode==="exam",revealed=!exam&&ans!==null,ok=ans===q.answer;
  const base='<div class="quiz-head">'+btn("geo-menu","← やめる","back")+'<strong>'+(e.index+1)+' / '+e.qs.length+' 問</strong></div><div class="progress" role="progressbar" aria-label="回答数" aria-valuemin="0" aria-valuemax="'+e.qs.length+'" aria-valuenow="'+e.answers.filter(x=>x!==null).length+'"><i style="width:'+e.answers.filter(x=>x!==null).length/e.qs.length*100+'%"></i></div>';
  let body="";
  if(q.kind==="treasure")body='<h1 class="geo-question" tabindex="-1">宝箱はどこ？</h1><p class="geo-prompt">'+r(byId(q.anchor))+' から進もう。</p>'+stepsText(q.steps)+board({scene:q.scene,origin:q.origin,anchor:q.anchor,action:"answer",target:revealed?Number(q.answer):null,path:q.path,picked:ans,showAnswer:revealed,locked:revealed});
  else if(q.kind==="direction")body='<h1 class="geo-question" tabindex="-1">Aから見てBはどの方位？</h1>'+board({origin:q.origin,target:q.target})+directionButtons("answer","",ans);
  else if(q.kind==="scale")body='<h1 class="geo-question" tabindex="-1">実際の距離は何m？</h1><div class="geo-scale-diagram"><div><small>縮尺</small><strong>1 : '+q.scale.toLocaleString("ja-JP")+'</strong></div><div class="geo-scale-line"><i></i><b>'+q.cm+' cm</b><i></i></div><p>地図上の長さ（模式図・実寸ではない）</p></div><div class="answers geo-answers">'+q.options.map(v=>button("answer",v,geoDistanceLabel(Number(v)),ans===v,"answer")).join("")+'</div>';
  else body='<h1 class="geo-question" tabindex="-1">この地図記号は何？</h1><div class="question-symbol">'+sym(byId(q.symbol),true)+'</div><div class="answers geo-answers">'+q.options.map(v=>button("answer",v,r(byId(v)),ans===v,"answer")).join("")+'</div>';
  return '<div class="geo-play">'+base+body+(revealed?'<div class="geo-feedback '+(ok?"good":"bad")+'" role="status"><strong>'+(ok?"○ せいかい！":"× 答えをたしかめよう")+'</strong><p>'+explanation(q)+'</p></div>':"")+'<div class="geo-question-nav">'+(exam?'<button class="secondary" data-action="geo-prev" '+(e.index===0?"disabled":"")+'>← 前の問題</button>':"")+'<button class="primary" data-action="geo-next" '+(ans===null?"disabled":"")+'>'+(e.index===e.qs.length-1?(exam?"提出する":"けっかを見る"):"次の問題 →")+'</button></div>'+(exam?'<p class="muted">提出まで正解は表示されません。</p>':"")+'</div>';
 }
 function result(s){const e=s.session,a=e.result;if(!a)return menu(s);const exam=e.mode==="exam",wrong=e.qs.map((q,i)=>({q,i})).filter(x=>x.q.answer!==e.answers[x.i]);return head(labels[e.mode]+"のけっか")+'<section class="panel geo-summary"><h2>'+(exam?(a.score>=10?"合格！":"もう一度ちょうせんしよう"):"よくがんばったね！")+'</h2><strong class="geo-result-score">'+a.score+' / '+a.total+'</strong>'+(exam?'<div class="geo-parts">'+["地図記号","八方位","縮尺"].map((t,i)=>'<div><span>'+t+'</span><b>'+a.parts[i]+' / 4</b></div>').join("")+'</div><p>'+ (s.persisted?"✓ 検定記録を保存したよ":"保存できませんでした。この画面だけで確認できます。")+'</p><p class="muted">アプリ内の検定です。公的な認定ではありません。</p>':"")+'</section>'+(wrong.length?'<section class="panel"><h2>ふりかえり</h2>'+wrong.map(({q,i})=>'<div class="geo-review"><strong>第'+(i+1)+'問</strong><p>'+explanation(q)+'</p></div>').join("")+'</section>':"")+'<div class="result-actions">'+btn("geo-start","もう一度","primary",e.mode)+btn("geo-menu","地図ラボへ")+'</div>'+(exam?history(s):"");}
 function history(s){return '<section class="panel"><h2>さいきんの検定記録</h2>'+(s.saved.history.length?s.saved.history.map(h=>'<div class="geo-history-row"><span>'+new Date(h.date).toLocaleDateString("ja-JP")+'</span><strong>'+h.score+' / 12'+(h.score>=10?"　合格":"")+'</strong></div>').join(""):"<p>まだ記録がありません。</p>")+'</section>';}
 function library(s){return head("宝さがし問題メーカー","自分で目印と方位を決めて、友だちに遊んでもらおう。")+ '<section class="panel"><h2>作った問題 '+s.saved.puzzles.length+' / 12</h2>'+(s.notice?'<p role="status">'+s.notice+'</p>':"")+btn("geo-new","＋ 新しい問題を作る","primary")+'</section><div class="geo-puzzle-list">'+s.saved.puzzles.map((p,i)=>'<article class="panel geo-puzzle-card"><div class="geo-puzzle-icon">'+sym(byId(p.anchor))+'</div><div><h2>問題 '+(i+1)+'　'+sceneName(p.scene)+'</h2><p>'+r(byId(p.anchor))+' から '+p.steps.length+' つの指示</p><div class="geo-puzzle-actions">'+btn("geo-play","遊ぶ","primary",p.id)+btn("geo-edit","編集","secondary",p.id)+btn("geo-delete","削除","secondary",p.id)+'</div></div></article>').join("")+'</div><p class="muted">問題はこの端末に保存します。12問まで。友だちと同じ端末で遊べます。</p>';}
 function maker(s){const d=s.draft,path=geoPath(d.origin,d.steps),sceneChoices=GEO_SCENES.map(id=>button("scene",id,sceneName(id),id===d.scene)).join("");return head("宝さがし問題を作る","目印・出発マス・進む方向を決めよう。")+ '<section class="panel geo-maker"><div class="geo-puzzle-actions">'+btn("geo-open","← 作った問題の一覧","secondary","library")+'</div><h2>1. 地図と目印</h2><div class="choices">'+sceneChoices+'</div><div class="geo-anchor-current">'+sym(byId(d.anchor))+'<strong>'+r(byId(d.anchor))+'</strong>'+btn("geo-palette","目印をえらぶ")+'</div><h2>2. 出発地点</h2><p>地図をタップして、目印を置くマスを決めよう。</p>'+board({scene:d.scene,origin:d.origin,anchor:d.anchor,action:"origin",target:path?path.at(-1):null,path:path||[],showAnswer:!!path})+'<h2>3. 進む方向とマスの数</h2>'+d.steps.map(([dir,n],i)=>'<div class="geo-maker-step"><strong>指示 '+(i+1)+'</strong>'+directionButtons("dir",i+":",dir)+'<div class="choices geo-lengths">'+[1,2,3].map(v=>button("length",i+":"+v,v+" マス",v===n)).join("")+'</div></div>').join("")+'<div class="geo-puzzle-actions">'+(d.steps.length===1?btn("geo-add-step","＋ 指示を追加"):btn("geo-remove-step","2つ目の指示を消す"))+'</div><p class="geo-path-status '+(path?"valid":"invalid")+'" role="status">'+(path?"✓ 宝箱までの道ができたよ！":"地図からはみ出すか、同じマスを通っています。出発地点や指示を変えてね。")+'</p><button class="primary" data-action="geo-save" '+(!path?"disabled":"")+'>問題を保存する</button>'+ (s.notice?'<p role="status">'+s.notice+'</p>':"")+'</section>';}
 function palette(s){return '<div class="page-head">'+btn("geo-palette-back","← 問題作りにもどる","back")+'<h1 tabindex="-1">目印をえらぶ</h1></div>'+'<div class="geo-palette">'+pool.map(x=>button("choose-anchor",x.id,sym(x,true)+r(x),s.draft.anchor===x.id,"geo-palette-button")).join("")+'</div>';}
 function custom(s){const c=s.custom,p=c.p,m=c.map,found=c.phase==="found",marked=c.phase!=="anchor";return head("作った問題で宝さがし")+'<section class="panel geo-custom"><h2>'+(marked?"2. 方位を読もう":"1. 目印をさがそう")+'</h2><p>'+r(byId(p.anchor))+(marked?" から進もう！":" を見つけよう！")+'</p>'+(marked?stepsText(p.steps):"")+board({scene:p.scene,origin:p.origin,items:m.board,action:"custom-pick",phase:c.phase,wrong:c.wrong,target:found?m.target:null,path:m.path,showAnswer:found,locked:found})+'<p class="geo-path-status" role="status">'+(found?"◆ 宝箱を発見！":c.wrong.length?"もう一度たしかめよう。":"地図をタップしてね。")+'</p>'+(found?btn("geo-open","作った問題へ","primary","library"):"")+'</section>';}
 function render(){const s=lab.snapshot();if(s.page.startsWith("ready-"))return ready(s.page.slice(6));return ({menu:()=>menu(s),questions:()=>question(s),result:()=>result(s),library:()=>library(s),maker:()=>maker(s),palette:()=>palette(s),custom:()=>custom(s)}[s.page]||(()=>menu(s)))();}
 function act(a,v){
  const s=lab.snapshot();if(a==="menu"){if(!lab.canLeave()&&!confirmAction("検定をやめますか？ 今回の記録は保存されません。"))return false;lab.open();return true;}
  if(a==="open"&&["direction","scale","exam","library"].includes(v)){lab.setPage(v==="library"?v:"ready-"+v);return true;}
  if(a==="start")return lab.start(v);
  if(a==="answer")return lab.answer(v);
  if(a==="next")return lab.next();
  if(a==="prev")return lab.prev();
  if(a==="new"&&s.page==="library")return lab.newDraft();
  if(a==="edit"&&s.page==="library"&&s.saved.puzzles.some(x=>x.id===v))return lab.newDraft(v);
  if(a==="palette-back"&&s.page==="palette"){lab.setPage("maker");return true;}
  if(a==="palette"&&s.page==="maker"){lab.setPage("palette");return true;}
  if(a==="choose-anchor"&&s.page==="palette"&&byId(v)){lab.setPage("maker");return lab.editDraft("anchor",v);}
  if(["scene","origin","dir","length","add-step","remove-step"].includes(a))return lab.editDraft(a,v);
  if(a==="save"){lab.saveDraft();return true;}
  if(a==="delete"&&s.page==="library"&&confirmAction("この問題を削除しますか？"))return lab.deletePuzzle(v);
  if(a==="play")return lab.playPuzzle(v);
  if(a==="custom-pick")return lab.customPick(v);
  return false;
 }
 return {render,act,page:()=>lab.snapshot().page};
}
