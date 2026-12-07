/* Schematic practice maps, not real geographic data. All maps use the same
   marker positions and hit areas. Backgrounds are independent of target IDs. */
const MAP_SCENES=[
  {id:"town",name:"まちの地図",svg:
    '<rect width="600" height="360" fill="#f1eddf"/>'+
    '<g fill="#dce8d5" stroke="#c8d6c0" stroke-width="1.5"><rect x="8" y="8" width="138" height="86" rx="7"/><rect x="424" y="235" width="168" height="117" rx="8"/><rect x="265" y="11" width="96" height="64" rx="5"/></g>'+
    '<path d="M-20 280 Q114 224 208 261 T390 241 T640 174" fill="none" stroke="#b9dce7" stroke-width="43"/>'+
    '<g fill="#d4c9b8" stroke="#c5b9a5" stroke-width="1"><rect x="21" y="122" width="49" height="29"/><rect x="80" y="119" width="54" height="34"/><rect x="21" y="166" width="54" height="40"/><rect x="89" y="166" width="45" height="42"/><rect x="192" y="13" width="39" height="43"/><rect x="248" y="106" width="49" height="30"/><rect x="310" y="107" width="44" height="32"/><rect x="375" y="96" width="44" height="36"/><rect x="442" y="19" width="45" height="32"/><rect x="503" y="18" width="65" height="37"/><rect x="445" y="111" width="50" height="28"/><rect x="512" y="112" width="59" height="26"/><rect x="256" y="311" width="54" height="31"/><rect x="326" y="306" width="50" height="36"/></g>'+
    '<path d="M-10 102H612 M156-8L189 368 M388-12L407 372 M-10 300L615 204" stroke="#c8bca4" stroke-width="17" fill="none"/><path d="M-10 102H612 M156-8L189 368 M388-12L407 372 M-10 300L615 204" stroke="#fffdf6" stroke-width="12" fill="none"/>'+
    '<g fill="#bbd2b6" stroke="#a7c09f" stroke-width="1"><circle cx="30" cy="30" r="9"/><circle cx="59" cy="34" r="10"/><circle cx="105" cy="28" r="11"/><circle cx="462" cy="318" r="12"/><circle cx="500" cy="287" r="11"/><circle cx="541" cy="323" r="12"/></g>'},
  {id:"fields",name:"田園の地図",svg:
    '<rect width="600" height="360" fill="#efe9d5"/>'+
    '<g fill="#dce7c3" stroke="#c0d1aa" stroke-width="1.4"><rect x="7" y="7" width="144" height="84"/><rect x="163" y="7" width="118" height="84"/><rect x="292" y="7" width="154" height="84"/><rect x="459" y="7" width="134" height="84"/><rect x="12" y="107" width="122" height="102"/><rect x="149" y="106" width="120" height="101"/><rect x="363" y="108" width="114" height="89"/><rect x="490" y="108" width="101" height="89"/><rect x="8" y="254" width="143" height="98"/><rect x="164" y="248" width="130" height="104"/><rect x="319" y="248" width="143" height="104"/><rect x="477" y="245" width="115" height="107"/></g>'+
    '<g stroke="#b6cda7" stroke-width="1.2" opacity=".72"><path d="M21 23H136M21 39H136M21 55H136M21 71H136M307 23H432M307 39H432M307 55H432M307 71H432M25 270H136M25 287H136M25 304H136M25 321H136M25 337H136M335 264H447M335 280H447M335 296H447M335 312H447M335 328H447"/></g>'+
    '<path d="M320-15Q279 78 305 144T326 248T278 380" stroke="#b4d9e7" stroke-width="29" fill="none"/>'+
    '<path d="M-10 98H610 M-10 228H610 M154-10L157 370 M468-10L473 370" stroke="#c9bea3" stroke-width="13" fill="none"/><path d="M-10 98H610 M-10 228H610 M154-10L157 370 M468-10L473 370" stroke="#fffdf7" stroke-width="8" fill="none"/>'+
    '<g fill="#d1c3ac" stroke="#bfb095"><rect x="180" y="125" width="32" height="23"/><rect x="219" y="125" width="27" height="22"/><rect x="181" y="159" width="38" height="28"/><rect x="508" y="270" width="29" height="22"/><rect x="548" y="272" width="29" height="20"/></g>'},
  {id:"hill",name:"山の地図",svg:
    '<rect width="600" height="360" fill="#eae9d9"/>'+
    '<path d="M0 0H600V97Q475 155 367 73T0 180Z" fill="#d4e3cd"/><path d="M0 235Q130 167 242 238T600 195V360H0Z" fill="#dce8d3"/>'+
    '<g fill="none" stroke="#c4bda9" stroke-width="1.4" opacity=".85"><path d="M-30 58Q85-34 180 23T385 23T630 65"/><path d="M-20 86Q90-8 180 47T385 50T630 92"/><path d="M-20 113Q96 19 180 74T385 76T630 119"/><path d="M-20 140Q95 46 180 100T385 104T630 146"/><path d="M-20 319Q100 237 211 299T420 288T630 310"/><path d="M-20 345Q100 262 211 325T420 314T630 336"/></g>'+
    '<path d="M510-20Q470 60 509 110T461 207T512 380" fill="none" stroke="#b9dce8" stroke-width="24"/>'+
    '<path d="M-20 185Q80 131 195 170T365 174T620 126M230-15Q182 82 234 166T206 380" stroke="#c8bca5" stroke-width="15" fill="none"/><path d="M-20 185Q80 131 195 170T365 174T620 126M230-15Q182 82 234 166T206 380" stroke="#fffdf7" stroke-width="10" fill="none"/>'+
    '<g fill="#c1d6bb" opacity=".8"><circle cx="49" cy="36" r="14"/><circle cx="77" cy="54" r="11"/><circle cx="118" cy="18" r="13"/><circle cx="345" cy="307" r="14"/><circle cx="382" cy="336" r="12"/><circle cx="555" cy="287" r="13"/></g>'},
  {id:"coast",name:"海辺の地図",svg:
    '<rect width="600" height="360" fill="#eee9da"/>'+
    '<path d="M392 0Q415 53 465 75T462 161Q440 224 489 263T465 360H600V0Z" fill="#c2e0e9" stroke="#a9cedb" stroke-width="2"/>'+
    '<g fill="#dce7ce" stroke="#c7d7c0"><rect x="9" y="9" width="138" height="67" rx="7"/><rect x="14" y="255" width="130" height="96" rx="6"/><rect x="263" y="271" width="120" height="82" rx="7"/></g>'+
    '<path d="M462 103L534 103L534 115L462 115 M470 220L550 220L550 231L470 231" fill="#e1d9c7" stroke="#c1b8a6" stroke-width="1.4"/>'+
    '<path d="M-15 92Q180 112 409 79 M-15 235Q178 212 466 189 M156-10L181 372 M300-10L330 371" stroke="#c6baa2" stroke-width="16" fill="none"/><path d="M-15 92Q180 112 409 79 M-15 235Q178 212 466 189 M156-10L181 372 M300-10L330 371" stroke="#fffdf7" stroke-width="11" fill="none"/>'+
    '<g fill="#d3c5b2" stroke="#c2b29f" stroke-width="1"><rect x="28" y="127" width="50" height="29"/><rect x="93" y="127" width="45" height="29"/><rect x="28" y="172" width="50" height="33"/><rect x="93" y="172" width="45" height="33"/><rect x="200" y="19" width="57" height="45"/><rect x="205" y="133" width="57" height="37"/><rect x="348" y="111" width="58" height="38"/><rect x="351" y="235" width="56" height="28"/></g>'+
    '<g fill="none" stroke="#a8cedb" stroke-width="1.5"><path d="M520 44h55M533 55h53M518 294h53M535 305h49"/></g>'}
];
function mapSceneForRound(index,total){
  const n=Math.max(1,Number(total)||1),i=Math.max(0,Math.min(n-1,Math.floor(Number(index)||0)));
  return MAP_SCENES[Math.min(MAP_SCENES.length-1,Math.floor(i*MAP_SCENES.length/n))];
}
function practiceMapScene(previousId,shuffle){
  return shuffle(MAP_SCENES.filter(s=>s.id!==previousId))[0]||MAP_SCENES[0];
}
function renderMapScene(scene){
  return '<svg class="map-scene-art" aria-hidden="true" focusable="false" viewBox="0 0 600 360" preserveAspectRatio="none">'+scene.svg+'</svg>';
}
