/* Optional, locally synthesized effects. No network, microphone or external audio assets. */
function createAdventureAudio({storage,makeContext=()=>{const A=window.AudioContext||window.webkitAudioContext;return A?new A():null;}}){
 const key="chizukigo.adventure.audio.v1",levels=[25,50,80];let enabled=false,volume=50,context=null,nodes=[];
 try{const s=JSON.parse(storage.getItem(key));if(s){enabled=s.enabled===true;if(levels.includes(s.volume))volume=s.volume;}}catch{}
 const persist=()=>{try{storage.setItem(key,JSON.stringify({enabled,volume}));}catch{}};
 function stop(){for(const n of nodes){try{n.stop();}catch{}try{n.disconnect();}catch{}}nodes=[];}
 function toggle(){enabled=!enabled;if(!enabled)stop();persist();return enabled;}
 function setVolume(v){if(!levels.includes(v))return false;volume=v;persist();return true;}
 const patterns={anchor:[[660,0,.09],[880,.08,.12]],wrong:[[330,0,.13]],treasure:[[523,0,.13],[659,.10,.13],[784,.20,.16],[1047,.32,.27]],stage:[[659,0,.12],[784,.10,.12],[1047,.20,.3]],preview:[[660,0,.13],[880,.11,.19]]};
 function play(kind){
  if(!enabled||!patterns[kind])return false;
  try{
   context=context||makeContext();if(!context||context.state==="closed")return false;stop();
   if(context.state==="suspended")context.resume().catch(()=>{});
   const base=context.currentTime+.02;
   for(const [freq,offset,duration] of patterns[kind]){
    const o=context.createOscillator(),g=context.createGain(),t=base+offset;
    o.type="sine";o.frequency.setValueAtTime(freq,t);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(Math.max(.0002,.075*volume/100),t+.015);g.gain.exponentialRampToValueAtTime(.0001,t+duration);
    o.connect(g);g.connect(context.destination);o.start(t);o.stop(t+duration+.02);nodes.push(o);o.onended=()=>{try{o.disconnect();g.disconnect();}catch{}nodes=nodes.filter(x=>x!==o);};
   }return true;
  }catch{stop();return false;}
 }
 return {snapshot:()=>({enabled,volume,levels:levels.slice()}),toggle,setVolume,play,stop};
}
/* Seed with existing achievements so upgrades and reloads never celebrate old badges again. */
function createAdventureBadgeTracker(initial){
 const seen=new Set(initial.filter(b=>b.earned).map(b=>b.id));let pending=[];
 function update(badges){for(const b of badges){if(b.earned&&!seen.has(b.id)){seen.add(b.id);pending.push({id:b.id,name:b.name});}}}
 function take(){const out=pending.slice();pending=[];return out;}
 return {update,take};
}
function adventureGuideIcon(){
 return '<svg class="adventure-owl" viewBox="0 0 100 100" aria-hidden="true" focusable="false"><ellipse cx="50" cy="90" rx="28" ry="5" fill="#173d55" opacity=".13"/><path d="M22 31L17 15 35 23Q50 14 65 23L83 15 78 31Q88 42 86 61Q85 83 50 88Q15 83 14 61Q12 42 22 31Z" fill="#9e724a" stroke="#694d37" stroke-width="2"/><path d="M21 51Q2 61 19 76L31 69M79 51Q98 61 81 76L69 69" fill="#806047" stroke="#694d37" stroke-width="2"/><ellipse cx="50" cy="68" rx="22" ry="18" fill="#e9cf9e"/><path d="M20 35Q34 21 50 37Q66 21 80 35L78 53Q66 68 50 52Q34 68 22 53Z" fill="#f8eccf" stroke="#694d37" stroke-width="1.5"/><circle cx="35" cy="44" r="10" fill="#fffdf7"/><circle cx="65" cy="44" r="10" fill="#fffdf7"/><circle cx="35" cy="44" r="5" fill="#223e4e"/><circle cx="65" cy="44" r="5" fill="#223e4e"/><circle cx="33.5" cy="42.5" r="1.6" fill="#fff"/><circle cx="63.5" cy="42.5" r="1.6" fill="#fff"/><path d="M45 52L50 59 55 52Z" fill="#d29b45"/><path d="M29 26Q31 7 50 7Q69 7 71 26Z" fill="#254c63" stroke="#173d55" stroke-width="2"/><path d="M21 25Q50 21 79 25L79 30Q50 35 21 30Z" fill="#3d6d83" stroke="#173d55" stroke-width="1.5"/><circle cx="50" cy="23" r="5" fill="#f2d893"/><path d="M32 65L50 71 68 65 65 80 50 85 35 80Z" fill="#b2573b"/><circle cx="50" cy="74" r="9" fill="#fff5d6" stroke="#8f6a38" stroke-width="2"/><path d="M50 67L54 75 50 73 46 75Z" fill="#b2573b"/><path d="M42 88h-8m24 0h8" stroke="#75552f" stroke-width="3" stroke-linecap="round"/></svg>';
}
function adventureWorldArt(){
 return '<svg class="adventure-world-art" viewBox="0 0 760 540" preserveAspectRatio="none" aria-hidden="true" focusable="false"><defs><pattern id="worldPaper" width="22" height="22" patternUnits="userSpaceOnUse"><path d="M2 17h5m10-12h3" stroke="#9c8b60" stroke-width=".8" opacity=".15"/></pattern></defs><rect width="760" height="540" fill="#f2e9d3"/><rect width="760" height="540" fill="url(#worldPaper)"/><path d="M0 344Q65 285 118 370T244 402Q335 426 315 540H0Z" fill="#c9e0df"/><path d="M0 345Q65 285 118 370T244 402Q335 426 315 540" fill="none" stroke="#9cbfbe" stroke-width="3"/><path d="M0 10Q132 78 180 36T368 0L324 137Q204 99 130 163T0 155Z" fill="#d8dfbb"/><path d="M470 540Q473 410 565 398T760 309V540Z" fill="#d2dfc2"/><g fill="none" stroke="#b2c39f" stroke-width="2" opacity=".7"><path d="M480 525Q520 457 580 469T760 371M505 540Q558 477 613 489T760 401M530 540Q584 499 641 511T760 435"/></g><g fill="#b6c7a2" stroke="#849e83" stroke-width="1.5"><path d="M670 329l22-45 22 45zM706 347l18-38 18 38zM32 37l16-30 16 30zM70 58l22-42 22 42z"/></g><g fill="none" stroke-linecap="round"><path d="M183 124Q380 85 577 124Q667 260 577 402Q380 451 183 402" stroke="#fff8e7" stroke-width="18"/><path d="M183 124Q380 85 577 124Q667 260 577 402Q380 451 183 402" stroke="#b58147" stroke-width="3.5" stroke-dasharray="6 11"/></g><g transform="translate(380 263)"><circle r="32" fill="#fff8e7" stroke="#af9161" stroke-width="2"/><path d="M0-25L7 5 0 2-7 5Z" fill="#a74630"/><path d="M0 25L7-5 0-2-7-5Z" fill="#245a75"/><path d="M-24 0H24" stroke="#af9161"/><circle r="3" fill="#173d55"/></g></svg>';
}
