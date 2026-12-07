function createClassroom({current,byId,r,sym,artImg,storage,shuffle,optionsFor,confirmLeave,print,speak,stopSpeech,now=()=>new Date()}){
const KEY="chizukigo.classroom.v1",LEVELS=[["1","入門"],["2","基本"],["3","発展"],["all","全種類"]];
const P=[["rice","field","水がある田と、野菜などを育てる畑。縦の線とVの形に注目。"],["cityhall","townhall","二重丸と一重丸を見比べよう。"],["koban","police","交番は交差した線。警察署はその周りに丸がある。"],["shrine","temple","鳥居の形と、まんじの形。"],["broadleaf","conifer","丸みのある形と、先がとがった形。"],["triangulation","benchmark","三角形と四角形。位置と高さを測る目印。"],["orchard","tea","実を表した丸と、三つの点。"]];
const fresh=()=>({best:{},history:[]});
let saved=fresh();try{const x=JSON.parse(storage.getItem(KEY));if(x&&x.best&&typeof x.best==="object"&&Array.isArray(x.history))saved=x;}catch{}
let page="menu",kind="cert",lv="1",mode="mixed",count="10",exam=null,pair=0,printLv="1",printType="read",printCount="10",sheet=[],showKey=true;
const label=v=>LEVELS.find(x=>x[0]===v)?.[1]||"全種類";
const save=()=>{try{storage.setItem(KEY,JSON.stringify(saved))}catch{}};
const pool=l=>current.filter(s=>l==="all"||String(s.lv)===l);
const button=(a,v,t,cls="secondary",extra="")=>`<button class="${cls}" data-action="class-${a}" data-value="${v}" ${extra}>${t}</button>`;
const choice=(a,v,t,on,sub="")=>button(a,v,`<strong>${t}</strong>${sub?`<small>${sub}</small>`:""}`,"choice"+(on?" selected":""),`aria-pressed="${on}"`);
const head=(title,sub="")=>`<div class="page-head classroom-head">${button("menu","","← 授業メニュー","back")}<h1 tabindex="-1">${title}</h1>${sub?`<p>${sub}</p>`:""}</div>`;
const date=()=>{const d=now();return `${d.getFullYear()}年${d.getMonth()+1}月${d.getDate()}日`};
function canLeave(){return page!=="exam"||!exam||exam.done||confirmLeave();}
function leave(){if(!canLeave())return false;page="menu";exam=null;stopSpeech();return true;}
function open(p){stopSpeech();if(!canLeave())return false;page=["menu","exam-setup","compare","print-setup","records"].includes(p)?p:"menu";if(p==="exam-setup"){kind="cert";lv="1";}return true;}
function begin(){
 const p=pool(lv),n=kind==="cert"||count==="all"?p.length:Math.min(+count,p.length);
 if(n<1)return false;
 const qs=shuffle(p).slice(0,n).map((s,i)=>({s,mode:mode==="mixed"?(i%2?"name2sym":"sym2name"):mode,opts:optionsFor(s,p)}));
 exam={kind,lv,qs,index:0,answers:Array(n).fill(null),done:false};page="exam";return true;
}
function finish(){
 if(!exam||exam.done||exam.answers.some(x=>x===null))return false;
 const n=exam.qs.length,score=exam.qs.filter((q,i)=>q.s.id===exam.answers[i]).length;
 const result={kind:exam.kind,lv:exam.lv,n,score,date:date(),passed:exam.kind==="cert"&&score*5>=n*4};
 exam.done=true;exam.result=result;saved.history=[result,...saved.history].slice(0,40);
 if(result.kind==="cert"&&result.passed){const old=saved.best[result.lv];if(!old||result.score>=old.score)saved.best[result.lv]=result;}
 save();page="exam-result";return true;
}
function menu(){return `<div class="page-head"><button class="back" data-action="home">← ホーム</button><h1 tabindex="-1">授業・家庭学習</h1><p>覚えた記号をためしたり、プリントを作ったりしよう。</p></div><div class="class-menu">${[["exam-setup","地図記号検定・テスト","実力をたしかめる","◎"],["compare","にた記号くらべ","ちがいを見つける","⇄"],["print-setup","プリントメーカー","問題と解答を印刷","▤"],["records","検定のきろく","認定証を見たり印刷したりする","☆"]].map(([v,t,d,i])=>button("open",v,`<span class="class-glyph" aria-hidden="true">${i}</span><span><strong>${t}</strong><small>${d}</small></span><span aria-hidden="true">→</span>`,"class-card")).join("")}</div>`;}
function examSetup(){const p=pool(lv);return head("地図記号検定・テスト","答え合わせは最後にまとめて行います。")+`<section class="panel"><h2>1. どちらにする？</h2><div class="choices">${choice("kind","cert","検定",kind==="cert","レベルの全記号・8割以上で合格")}${choice("kind","test","テスト",kind==="test","問題数を選んで実力確認")}</div></section><section class="panel"><h2>2. レベル</h2><div class="choices">${LEVELS.filter(x=>kind==="test"||x[0]!=="all").map(([v,t])=>choice("level",v,t,lv===v,`${pool(v).length}種類`)).join("")}</div></section><section class="panel"><h2>3. 問題の出し方</h2><div class="choices">${[["mixed","ミックス"],["sym2name","記号 → 名前"],["name2sym","名前 → 記号"]].map(([v,t])=>choice("mode",v,t,mode===v)).join("")}</div>${kind==="test"?`<h2>4. 問題数</h2><div class="choices">${[["5","5問"],["10","10問"],["all","全問"]].map(([v,t])=>choice("count",v,t,count===v)).join("")}</div>`:""}</section><div class="start-row"><span>${kind==="cert"||count==="all"?p.length:Math.min(+count,p.length)}問・ヒントなし・時間制限なし</span>${button("start","","はじめる →","primary")}</div>`;}
function examView(){const q=exam.qs[exam.index],ans=exam.answers[exam.index],n=exam.qs.length;return `<div class="quiz-head">${button("menu","","← やめる","back")}<strong>${exam.kind==="cert"?"検定":"テスト"} ${exam.index+1} / ${n} 問</strong></div><div class="progress" role="progressbar" aria-valuemin="0" aria-valuemax="${n}" aria-valuenow="${exam.answers.filter(Boolean).length}"><i style="width:${exam.answers.filter(Boolean).length/n*100}%"></i></div><h1 class="question" tabindex="-1">${q.mode==="sym2name"?"この記号は なに？":`${r(q.s)} の記号は どれ？`}</h1>${q.mode==="sym2name"?`<div class="question-symbol">${sym(q.s,true)}</div>`:""}<div class="answers ${q.mode==="name2sym"?"figure":""}">${q.opts.map((s,i)=>button("pick",s.id,`<span class="option-no">${i+1}</span>${q.mode==="sym2name"?r(s):sym(s,true)}${ans===s.id?'<span class="mark">✓</span>':""}`,"answer"+(ans===s.id?" exam-picked":""),`aria-pressed="${ans===s.id}" ${q.mode==="name2sym"?`aria-label="選択肢 ${i+1}"`:""}`)).join("")}</div><div class="exam-nav">${button("prev","","← 前の問題","secondary",exam.index===0?"disabled":"")}${button("next","",exam.index===n-1?"提出する":"次の問題 →","primary",ans===null?"disabled":"")}</div><p class="muted exam-note">提出するまで正解は表示されません。答えを選び直せます。</p>`;}
function result(){const a=exam.result,wrong=exam.qs.map((q,i)=>({q,picked:byId(exam.answers[i])})).filter(x=>x.q.s.id!==x.picked?.id);return head("けっか")+`<section class="panel exam-result"><span class="eyebrow">${label(a.lv)} ${a.kind==="cert"?"検定":"テスト"}</span><div class="score">${a.score}<span> / ${a.n}</span></div><h2>${a.kind==="cert"?(a.passed?"合格！":"もう一度ちょうせんしよう"):"おつかれさま！"}</h2><p>${Math.round(a.score/a.n*100)}% 正解${a.kind==="cert"?"（合格：80%以上）":""}</p>${a.passed?button("certificate",a.lv,"認定証をみる","primary"):""}</section>${wrong.length?`<section class="panel"><h2>見直そう</h2>${wrong.map(({q,picked})=>`<div class="review-item">${sym(q.s)}<div><strong>${r(q.s)}</strong><p>選んだ答え：${picked?.name||"未回答"}</p><p>${q.s.desc}</p></div></div>`).join("")}</section>`:""}<div class="result-actions">${button("open","exam-setup","もう一度ちょうせん","primary")}${button("open","compare","にた記号をくらべる")}</div>`;}
function records(){return head("検定のきろく","この端末だけに保存される学習記録です。")+`<section class="panel"><h2>レベル別の認定証</h2><div class="choices">${LEVELS.slice(0,3).map(([v,t])=>{const a=saved.best[v];return a?button("certificate",v,`${t}　✓ 合格<br><small>${a.score} / ${a.n}</small>`,"choice selected"): `<div class="choice"><strong>${t}</strong><small>まだ認定されていません</small></div>`;}).join("")}</div></section><section class="panel"><h2>最近の記録</h2>${saved.history.length?saved.history.map(x=>`<div class="history-row"><span>${label(x.lv)} ${x.kind==="cert"?"検定":"テスト"}<small>${x.date}</small></span><strong>${x.score} / ${x.n}${x.passed?"　合格":""}</strong></div>`).join(""):"<p>まだ記録がありません。</p>"}</section>`;}
function certificate(){const a=saved.best[lv];if(!a)return records();return head("認定証")+`<div class="print-controls">${button("print","","印刷・PDF保存","primary")}</div><article class="cert-sheet print-page"><div class="cert-emblem">✧</div><p>まなびたね　地図記号たんけん隊</p><h2>地図記号検定 認定証</h2><strong class="cert-level">${label(lv)} 合格</strong><div class="cert-name">なまえ：　　　　　　　　　　</div><p>あなたは地図記号検定 ${label(lv)} に合格しました。</p><p>${a.score} / ${a.n} 問正解　${a.date}</p><p class="muted">アプリ内の学習達成記録です。公的な資格・検定ではありません。</p></article>`;}
function compare(){const [a,b,hint]=P[pair],s=[byId(a),byId(b)];return head("にた記号くらべ","形のちがいをよく見よう。")+`<div class="choices compare-choices">${P.map(([a,b],i)=>choice("pair",String(i),`${byId(a).name}・${byId(b).name}`,i===pair)).join("")}</div><div class="compare-grid">${s.map(x=>`<section class="panel compare-card"><h2>${r(x)}</h2><div class="symbol-tile">${sym(x)}</div>${artImg(x,"compare-art")}<p>${x.desc}</p>${button("speak",x.id,"▶ 読み上げ")}</section>`).join("")}</div><section class="panel"><h2>ちがいのポイント</h2><p>${hint}</p>${button("stop","","読み上げを止める")}</section>`;}
function printSetup(){return head("プリントメーカー","A4の用紙向け。印刷画面からPDF保存もできます。")+`<section class="panel"><h2>1. 内容</h2><div class="choices">${[["read","名前を書こう","記号から名前を答える"],["draw","記号をかこう","名前から記号をかく"],["reference","図鑑シート","記号・名前・由来をまとめる"]].map(([v,t,d])=>choice("print-type",v,t,printType===v,d)).join("")}</div></section><section class="panel"><h2>2. レベル</h2><div class="choices">${LEVELS.map(([v,t])=>choice("print-level",v,t,printLv===v,`${pool(v).length}種類`)).join("")}</div></section><section class="panel"><h2>3. 問題・記号の数</h2><div class="choices">${[["5","5こ"],["10","10こ"],["all","全種類"]].map(([v,t])=>choice("print-count",v,t,printCount===v)).join("")}</div></section>${button("make-sheet","","プレビューを作る","primary")}`;}
function makeSheet(){const p=pool(printLv);sheet=shuffle(p).slice(0,printCount==="all"?p.length:Math.min(+printCount,p.length));page="sheet";showKey=true;return true;}
function sheetView(){const title=printType==="read"?"地図記号の名前を書こう":printType==="draw"?"地図記号をかこう":"地図記号ずかん";const group=(xs,size)=>Array.from({length:Math.ceil(xs.length/size)},(_,i)=>xs.slice(i*size,(i+1)*size));
const pages=(key)=>group(sheet,printType==="reference"?6:10).map((items,pg)=>`<article class="print-page worksheet"><header><span>まなびたね　地図記号たんけん隊</span><h2>${key?"解答　":""}${title}</h2><p>${label(printLv)}　${pg+1}ページ　${key?"":'なまえ：　　　　　　　　　　日付：　　　　　'}</p></header><div class="worksheet-grid ${printType==="reference"?"reference-grid":""}">${items.map((s,i)=>{const no=pg*(printType==="reference"?6:10)+i+1;return `<div class="worksheet-item"><b>${no}.</b>${printType==="reference"?`<div class="worksheet-symbol">${sym(s)}</div><div><strong>${r(s)}</strong><p>${s.desc}</p></div>`:printType==="read"?`<div class="worksheet-symbol">${sym(s,!key)}</div><div class="worksheet-answer">${key?r(s):'<span class="writing-line"></span>'}</div>`:`<strong>${r(s)}</strong><div class="drawing-box">${key?sym(s):""}</div>`}</div>`;}).join("")}</div><footer>出典：国土地理院「地図記号一覧」を参考にした学習用拡大略図</footer></article>`).join("");
return head("プリントのプレビュー")+`<div class="print-controls">${button("print","","印刷・PDF保存","primary")}${button("make-sheet","","問題を入れかえる")}${button("open","print-setup","設定を変える")}${printType!=="reference"?button("toggle-key","",showKey?"解答を付ける ✓":"解答を付けない","secondary",`aria-pressed="${showKey}"`):""}</div><div class="print-stack">${pages(false)}${showKey&&printType!=="reference"?pages(true):""}</div>`;}
function render(){return ({menu,"exam-setup":examSetup,exam:examView,"exam-result":result,records,certificate,compare,"print-setup":printSetup,sheet:sheetView}[page]||menu)();}
function act(a,v){
 if(a==="open")return open(v);
 if(a==="menu")return open("menu");
 if(a==="kind"&&["cert","test"].includes(v)){kind=v;if(kind==="cert"&&lv==="all")lv="1";return true;}
 if(a==="level"&&LEVELS.some(x=>x[0]===v)&&(kind==="test"||v!=="all")){lv=v;return true;}
 if(a==="mode"&&["mixed","sym2name","name2sym"].includes(v)){mode=v;return true;}
 if(a==="count"&&["5","10","all"].includes(v)){count=v;return true;}
 if(a==="start"&&page==="exam-setup")return begin();
 if(a==="pick"&&page==="exam"&&exam.qs[exam.index].opts.some(x=>x.id===v)){exam.answers[exam.index]=v;return true;}
 if(a==="prev"&&page==="exam"&&exam.index>0){exam.index--;return true;}
 if(a==="next"&&page==="exam"&&exam.answers[exam.index]!==null){if(exam.index<exam.qs.length-1){exam.index++;return true;}return finish();}
 if(a==="pair"&&Number.isInteger(+v)&&+v>=0&&+v<P.length){stopSpeech();pair=+v;return true;}
 if(a==="speak"&&byId(v)){speak(byId(v));return false;}
 if(a==="stop"){stopSpeech();return false;}
 if(a==="certificate"&&saved.best[v]){lv=v;page="certificate";return true;}
 if(a==="print-type"&&["read","draw","reference"].includes(v)){printType=v;return true;}
 if(a==="print-level"&&LEVELS.some(x=>x[0]===v)){printLv=v;return true;}
 if(a==="print-count"&&["5","10","all"].includes(v)){printCount=v;return true;}
 if(a==="make-sheet"&&["print-setup","sheet"].includes(page))return makeSheet();
 if(a==="toggle-key"&&page==="sheet"){showKey=!showKey;return true;}
 if(a==="print"&&["sheet","certificate"].includes(page)){print();return false;}
 return false;
}
return {render,act,open,canLeave,leave,getPage:()=>page,getState:()=>({page,exam:exam?JSON.parse(JSON.stringify(exam)):null,sheet:sheet.map(x=>x.id),saved:JSON.parse(JSON.stringify(saved))})};
}
