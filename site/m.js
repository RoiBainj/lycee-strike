// Lycée Strike : commandes tactiles (téléphone, tablette).
// Joystick à gauche pour se déplacer, glisser à droite pour viser, boutons pour tirer, sauter, recharger, viser, frapper, s'accroupir, acheter, pause.
(()=>{
const G=window.__ls;
if(!G||!(matchMedia('(pointer:coarse)').matches||('ontouchstart' in window&&navigator.maxTouchPoints>0)))return;
const X=window.__ls2||{};
const {keys,st}=G;
G.setFallback();
document.body.classList.add('touch');
const css=document.createElement('style');
css.textContent=`
body.touch{-webkit-user-select:none;user-select:none;-webkit-touch-callout:none;touch-action:manipulation}
#tc{position:fixed;inset:0;touch-action:none;display:none;-webkit-tap-highlight-color:transparent}
#tc .b{position:absolute;display:grid;place-items:center;border-radius:50%;background:#0006;border:2px solid #fff5;color:#fff;font:800 12px Figtree,sans-serif;text-transform:uppercase;letter-spacing:.04em;backdrop-filter:blur(3px);-webkit-backdrop-filter:blur(3px)}
#tc .b.on{background:#fff4;border-color:#fff}
#tc #tfire{width:92px;height:92px;right:calc(22px + env(safe-area-inset-right));bottom:calc(22px + env(safe-area-inset-bottom));background:#e6261fb0;border-color:#ffb3ae;font-size:14px}
#tc #tfire.on{background:#ff3b30}
#tc #tjump{width:62px;height:62px;right:calc(128px + env(safe-area-inset-right));bottom:calc(18px + env(safe-area-inset-bottom))}
#tc #trel{width:56px;height:56px;right:calc(40px + env(safe-area-inset-right));bottom:calc(126px + env(safe-area-inset-bottom))}
#tc #tzoom{width:56px;height:56px;right:calc(112px + env(safe-area-inset-right));bottom:calc(96px + env(safe-area-inset-bottom))}
#tc #tmel{width:56px;height:56px;right:calc(208px + env(safe-area-inset-right));bottom:calc(28px + env(safe-area-inset-bottom));background:#2f5fb0a0}
#tc #tcro{width:50px;height:50px;right:calc(186px + env(safe-area-inset-right));bottom:calc(100px + env(safe-area-inset-bottom));font-size:10px}
#tc #tgren{width:56px;height:56px;right:calc(24px + env(safe-area-inset-right));bottom:calc(198px + env(safe-area-inset-bottom));background:#f3ead2b0;color:#1a1a1a;font-size:11px}
#tc #tpow{width:62px;height:62px;right:calc(196px + env(safe-area-inset-right));bottom:calc(168px + env(safe-area-inset-bottom));background:#2a9d4ab0;border-color:#9dffb0;font-size:10px;display:none}
#tc #tpow.cd{background:#0006;border-color:#fff3;color:#fff8}
#tc #tact{width:78px;height:78px;left:50%;margin-left:-39px;bottom:calc(150px + env(safe-area-inset-bottom));background:#ffd400c0;color:#1a1a1a;border-color:#fff;font-size:11px;display:none}
#tc #tact.on{background:#fff}
#tc #tswap{width:56px;height:56px;right:calc(104px + env(safe-area-inset-right));bottom:calc(168px + env(safe-area-inset-bottom));display:none;font-size:11px}
#tc #tshop{position:absolute;left:50%;transform:translateX(-50%);bottom:calc(96px + env(safe-area-inset-bottom));display:none;gap:8px}
#tc #tshop .b{position:static;width:auto;height:48px;padding:0 14px;border-radius:24px;background:#ffd400d0;color:#1a1a1a;border-color:#fff;font-size:11px;white-space:nowrap}
#tc #tpause{width:44px;height:44px;border-radius:10px;left:calc(12px + env(safe-area-inset-left));top:calc(108px + env(safe-area-inset-top));font-size:18px}
#tc #jb{position:absolute;width:120px;height:120px;margin:-60px 0 0 -60px;border-radius:50%;border:2px solid #fff6;background:#0004;display:none;pointer-events:none}
#tc #jk{position:absolute;left:50%;top:50%;width:52px;height:52px;margin:-26px 0 0 -26px;border-radius:50%;background:#fffa;box-shadow:0 0 10px #0008}
#tc #jhint{position:absolute;left:calc(28px + env(safe-area-inset-left));bottom:calc(28px + env(safe-area-inset-bottom));width:110px;height:110px;border-radius:50%;border:2px dashed #fff4;display:grid;place-items:center;font:800 11px Figtree,sans-serif;color:#fffa;text-align:center;pointer-events:none}
#rot{position:fixed;inset:0;display:none;place-items:center;background:#0b1310ee;color:#f3ead2;font:20px Bungee,sans-serif;text-align:center;padding:24px;z-index:5}
body.touch .bar{bottom:auto;top:calc(8px + env(safe-area-inset-top));transform:scale(.6)}
body.touch #hp{left:calc(10px + env(safe-area-inset-left));transform-origin:top left}
body.touch #ammo{right:calc(10px + env(safe-area-inset-right));transform-origin:top right}
body.touch #feed{top:84px;font-size:12px}
body.touch #top{top:calc(6px + env(safe-area-inset-top))}
body.touch #top span{font-size:12px;padding:4px 9px}
body.touch #board{top:calc(76px + env(safe-area-inset-top));left:calc(64px + env(safe-area-inset-left));font-size:11px;padding:5px 9px;min-width:120px;max-height:40vh;overflow:hidden}
body.touch #keys{display:none}
body.touch #vhint{display:none!important}
body.touch #board{top:calc(104px + env(safe-area-inset-top));max-height:calc(100vh - 260px)}
@media (max-height:520px){
 body.touch #mmap{width:78px;height:78px;top:calc(6px + env(safe-area-inset-top));right:calc(124px + env(safe-area-inset-right))}
 body.touch.lefty #mmap{left:auto;top:calc(76px + env(safe-area-inset-top));right:calc(64px + env(safe-area-inset-right));width:90px;height:90px}
 body.touch #tuto{top:calc(44px + env(safe-area-inset-top));max-width:min(440px,46vw);padding:6px 14px}body.touch #tuto .tt{font-size:15px;margin:3px 0}body.touch #tuto .ts{font-size:11px}
 body.touch #feed{top:calc(90px + env(safe-area-inset-top))}}
@media (max-height:520px){body.touch h1{font-size:34px}body.touch #sub{font-size:14px;margin-bottom:10px}body.touch #heroes canvas{width:56px;height:56px}body.touch #heroes button{padding:6px}}`;
document.head.appendChild(css);
const css2=document.createElement('style');document.head.appendChild(css2);
const css3=document.createElement('style');css3.textContent='#tc.lefty{transform:scaleX(-1)}#tc.lefty .b,#tc.lefty #jhint{transform:scaleX(-1)}#tc.lefty #tshop .b{transform:scaleX(-1)}';document.head.appendChild(css3);
const SV=()=>(X.set?X.set():{})||{};let curSz=null;
const kh=document.getElementById('keys');
if(kh){const p=document.createElement('p');p.id='thelp';p.style.cssText='font-size:14px;color:#cfe0d7;margin:0 0 16px';p.textContent='Sur téléphone : pouce gauche pour avancer (pousse à fond pour courir), glisse à droite pour viser, gros bouton rouge pour tirer, bouton bleu pour frapper, bouton « Craie » pour lancer une grenade, bouton vert « Pouvoir » pour le pouvoir de ton perso. Joue à l’horizontale.';kh.after(p)}
const nt=document.getElementById('note');if(nt)nt.textContent='Escaliers : marche sur les marches jaunes pour monter, bleues pour descendre. Distributeur : approche-toi et touche « Acheter ».';
const tc=document.createElement('div');tc.id='tc';
tc.innerHTML='<div id="jhint">Glisse ici<br>pour bouger</div><div id="jb"><div id="jk"></div></div><div class="b" id="tfire">Tir</div><div class="b" id="tjump">Saut</div><div class="b" id="trel">Rech.</div><div class="b" id="tzoom">Viser</div><div class="b" id="tmel">Coup</div><div class="b" id="tcro">Accr.</div><div class="b" id="tgren">Craie</div><div class="b" id="tswap">Arme</div><div class="b" id="tpow">Pouvoir</div><div class="b" id="tact">Poser</div><div id="tshop"><div class="b" id="tbuy">Chargeur</div><div class="b" id="tbnade">Craie</div><div class="b" id="tbgun">Arme</div></div><div class="b" id="tpause" aria-label="Pause">❚❚</div>';
document.body.appendChild(tc);
const rot=document.createElement('div');rot.id='rot';rot.textContent='Tourne ton téléphone à l’horizontale pour jouer';document.body.appendChild(rot);
const $=id=>document.getElementById(id),jb=$('jb'),jk=$('jk'),jh=$('jhint');
let move=null,look=new Map(),fireId=null,zoomOn=false,hintGone=false;
const SENS=()=>0.0055*(X.sens?X.sens():1)*(G.zoomed()?0.45:1);
function setMove(dx,dy){const R=50,d=Math.hypot(dx,dy),k=d>R?R/d:1;jk.style.transform=`translate(${(SV().lefty?-dx:dx)*k}px,${dy*k}px)`;
 const dz=12;keys.KeyW=dy<-dz&&Math.abs(dy)>Math.abs(dx)*.45;keys.KeyS=dy>dz&&Math.abs(dy)>Math.abs(dx)*.45;keys.KeyA=dx<-dz&&Math.abs(dx)>Math.abs(dy)*.45;keys.KeyD=dx>dz&&Math.abs(dx)>Math.abs(dy)*.45;keys.ShiftLeft=keys.KeyW&&d>R*1.15}
function stopMove(){move=null;jb.style.display='none';keys.KeyW=keys.KeyS=keys.KeyA=keys.KeyD=keys.ShiftLeft=false}
function stopAll(){stopMove();look.clear();if(fireId!==null){fireId=null;G.setMouse(false);$('tfire').classList.remove('on')}keys.Space=false;$('tjump').classList.remove('on')}
function btn(t){return t&&t.closest?t.closest('.b'):null}
tc.addEventListener('touchstart',e=>{e.preventDefault();if(!st.on)return;
 for(const t of e.changedTouches){
  // panneau d'achats de la Sonnerie (sous la couche tactile)
  const sb=(document.elementsFromPoint?document.elementsFromPoint(t.clientX,t.clientY):[]).find(x=>x.classList&&x.classList.contains('buyb'));if(sb){if(X.sonBuy)X.sonBuy(+sb.dataset.i);continue}
  {const tu=document.getElementById('tuto');if(tu&&tu.classList.contains('on')){const r=tu.getBoundingClientRect();if(t.clientX>=r.left&&t.clientX<=r.right&&t.clientY>=r.top&&t.clientY<=r.bottom){if(X.tutoSkip)X.tutoSkip();continue}}}
  const b=btn(document.elementFromPoint(t.clientX,t.clientY));
  if(b&&b.id==='tact'){if(X.sonAct)X.sonAct(true);b.classList.add('on');b.dataset.t=t.identifier;continue}
  if(b&&b.id==='tfire'){fireId=t.identifier;G.setMouse(true);b.classList.add('on');look.set(t.identifier,{x:t.clientX,y:t.clientY});continue}
  if(b&&b.id==='tjump'){keys.Space=true;b.classList.add('on');b.dataset.t=t.identifier;continue}
  if(b&&b.id==='trel'){G.doReload();continue}
  if(b&&b.id==='tzoom'){zoomOn=!zoomOn;G.setZoom(zoomOn&&!!G.wpn.zoom);continue}
  if(b&&b.id==='tmel'){if(X.melee)X.melee();look.set(t.identifier,{x:t.clientX,y:t.clientY});continue}
  if(b&&b.id==='tcro'){keys.KeyC=!keys.KeyC;b.classList.toggle('on',!!keys.KeyC);continue}
  if(b&&b.id==='tbuy'){if(X.buy)X.buy();continue}
  if(b&&b.id==='tbnade'){if(X.buyNade)X.buyNade();continue}
  if(b&&b.id==='tbgun'){if(X.buyGun)X.buyGun();continue}
  if(b&&b.id==='tgren'){if(X.throwNade)X.throwNade();continue}
  if(b&&b.id==='tpow'){if(X.power)X.power();continue}
  if(b&&b.id==='tswap'){if(X.swapNext)X.swapNext();continue}
  if(b&&b.id==='tpause'){stopAll();G.pause();continue}
  const lf=!!SV().lefty;if(!move&&(lf?t.clientX>innerWidth*.58:t.clientX<innerWidth*.42)){move={id:t.identifier,x:t.clientX,y:t.clientY};jb.style.left=(lf?innerWidth-t.clientX:t.clientX)+'px';jb.style.top=t.clientY+'px';jb.style.display='block';jk.style.transform='';if(!hintGone){hintGone=true;jh.style.display='none'}continue}
  look.set(t.identifier,{x:t.clientX,y:t.clientY})}},{passive:false});
tc.addEventListener('touchmove',e=>{e.preventDefault();if(!st.on)return;
 for(const t of e.changedTouches){if(move&&t.identifier===move.id){setMove(t.clientX-move.x,t.clientY-move.y);continue}
  const l=look.get(t.identifier);if(!l)continue;const dx=t.clientX-l.x,dy=t.clientY-l.y;l.x=t.clientX;l.y=t.clientY;const s=SENS();
  st.yaw-=dx*s;st.pitch=Math.max(-1.5,Math.min(1.5,st.pitch-dy*s*(SV().inv?-1:1)));st.mdx=(st.mdx||0)+dx*.4;st.mdy=(st.mdy||0)+dy*.4}},{passive:false});
function end(e){e.preventDefault();for(const t of e.changedTouches){if(move&&t.identifier===move.id)stopMove();look.delete(t.identifier);
 if(t.identifier===fireId){fireId=null;G.setMouse(false);$('tfire').classList.remove('on')}
 const j=$('tjump');if(j.dataset.t==String(t.identifier)){keys.Space=false;j.classList.remove('on');j.dataset.t=''}
 const a=$('tact');if(a.dataset.t==String(t.identifier)){if(X.sonAct)X.sonAct(false);a.classList.remove('on');a.dataset.t=''}}}
tc.addEventListener('touchend',end,{passive:false});tc.addEventListener('touchcancel',end,{passive:false});
// plein écran + paysage au lancement (Android ; ignoré là où ce n'est pas possible)
document.getElementById('play').addEventListener('click',()=>{const d=document.documentElement;try{const p=d.requestFullscreen?d.requestFullscreen({navigationUI:'hide'}):d.webkitRequestFullscreen&&d.webkitRequestFullscreen();
 if(p&&p.then)p.then(()=>{try{screen.orientation.lock('landscape').catch(()=>{})}catch(e){}}).catch(()=>{})}catch(e){}});
document.addEventListener('visibilitychange',()=>{if(document.hidden&&st.on&&!st.dead){stopAll();G.pause()}});
let wasOn=null,buyOn=null;
(function sync(){const on=!!st.on;{const sv=SV(),z=Math.max(.7,Math.min(1.4,+sv.tsz||1));if(z!==curSz){curSz=z;css2.textContent='#tc>.b{zoom:'+z+'}#tc #tshop{zoom:'+z+'}'}tc.classList.toggle('lefty',!!sv.lefty);document.body.classList.toggle('lefty',!!sv.lefty)}if(on!==wasOn){wasOn=on;tc.style.display=on?'block':'none';if(!on){stopAll();keys.KeyC=false;$('tcro').classList.remove('on')}if(on){zoomOn=false;G.setZoom(false)}}
 $('tzoom').style.display=G.wpn.zoom?'grid':'none';rot.style.display=on&&innerHeight>innerWidth*1.1?'grid':'none';
 const nb=!!(on&&X.nearVend&&X.nearVend());if(nb!==buyOn){buyOn=nb;$('tshop').style.display=nb?'flex':'none'}
 if(nb&&X.price){$('tbuy').textContent='Chargeur · '+X.price();if(X.nprice)$('tbnade').textContent='Craie · '+X.nprice();if(X.gprice)$('tbgun').textContent=X.nextGun()+' · '+X.gprice()}
 {const h=on&&X.actHint?X.actHint():'',ta=$('tact');ta.style.display=h?'grid':'none';if(h){const t=h==='plant'?'Poser':'Désamorcer';if(ta.textContent!==t)ta.textContent=t}}
 $('tswap').style.display=on&&X.slots&&X.slots()>1?'grid':'none';
 {const hp=!!(on&&X.hasPower&&X.hasPower()),tp=$('tpow');tp.style.display=hp?'grid':'none';if(hp){const c=Math.ceil(st.pwCd||0),t=c>0?c+' s':'Pouvoir';if(tp.textContent!==t)tp.textContent=t;tp.classList.toggle('cd',c>0)}}
 requestAnimationFrame(sync)})();
})();
