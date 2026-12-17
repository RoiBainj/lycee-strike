// ===== Décor 3D « Bac Pro CIEL » : objets modélisés avec Sculta, affiches humoristiques, physique des objets =====
// Purement visuel et local : aucune collision ajoutée pour le joueur ni les ennemis, rien n'est envoyé en multijoueur.
// <SCM>
// </SCM>
const PHX=(()=>{
const M4=new THREE.Matrix4(),M5=new THREE.Matrix4(),Q=new THREE.Quaternion(),V=new THREE.Vector3(),V2=new THREE.Vector3(),V3=new THREE.Vector3(),ONE=new THREE.Vector3(1,1,1),E=new THREE.Euler();
const MATV=new THREE.MeshStandardMaterial({vertexColors:true,roughness:.5,metalness:.05,envMap:typeof ENV!=='undefined'?ENV:null,envMapIntensity:.5});
const hsh=(a,b,c)=>{let h=(a*374761393+b*668265263+c*2147483647)|0;h=(h^(h>>>13))*1274126177|0;return((h^(h>>>16))>>>0)/4294967296};
// ---------- géométries ----------
function fin(g){g.computeBoundingBox();const bb=g.boundingBox,c=bb.getCenter(new THREE.Vector3()),h=bb.getSize(new THREE.Vector3()).multiplyScalar(.5);return{g,c,h}}
function scGeo(k){const o=SCM[k],b=atob(o.d),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);
 const dv=new DataView(u.buffer),n=u.length/10,P=new Float32Array(n*3),N=new Float32Array(n*3),C=new Float32Array(n*3),pal=o.c.map(h=>new THREE.Color(h));
 for(let i=0;i<n;i++){const q=i*10;for(let j=0;j<3;j++){P[i*3+j]=dv.getInt16(q+j*2,true)/2000;N[i*3+j]=dv.getInt8(q+6+j)/127}const c=pal[u[q+9]];C[i*3]=c.r;C[i*3+1]=c.g;C[i*3+2]=c.b}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(P,3));g.setAttribute('normal',new THREE.BufferAttribute(N,3));g.setAttribute('color',new THREE.BufferAttribute(C,3));return fin(g)}
// assemble des pièces colorées (géométrie, couleur, matrice) en une seule géométrie à couleurs de sommets
function colGeo(parts){let n=0;const gs=parts.map(([g0,col,m])=>{let g=g0.index?g0.toNonIndexed():g0.clone();if(m)g.applyMatrix4(m);n+=g.attributes.position.count;return[g,new THREE.Color(col)]});
 const P=new Float32Array(n*3),N=new Float32Array(n*3),C=new Float32Array(n*3);let o=0;
 for(const[g,c]of gs){const p=g.attributes.position.array,nn=g.attributes.normal.array;P.set(p,o*3);N.set(nn,o*3);for(let i=0;i<p.length/3;i++){C[(o+i)*3]=c.r;C[(o+i)*3+1]=c.g;C[(o+i)*3+2]=c.b}o+=p.length/3;g.dispose()}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(P,3));g.setAttribute('normal',new THREE.BufferAttribute(N,3));g.setAttribute('color',new THREE.BufferAttribute(C,3));return g}
const mt=(x,y,z,rx=0,ry=0,rz=0)=>new THREE.Matrix4().compose(new THREE.Vector3(x,y,z),new THREE.Quaternion().setFromEuler(new THREE.Euler(rx,ry,rz)),ONE);
const BX=(a,b,c)=>new THREE.BoxGeometry(a,b,c);
const GEO={};for(const k in SCM)GEO[k]=scGeo(k);
GEO.carton=fin(colGeo([[BX(.5,.4,.4),'#b98a52'],[BX(.51,.012,.09),'#d9c28e',mt(0,.2,0)],[BX(.012,.25,.09),'#d9c28e',mt(.25,.08,0)],[BX(.2,.1,.004),'#2a2a2a',mt(-.08,.02,.201)],[BX(.06,.06,.004),'#c62828',mt(.14,.05,.201)]]));
GEO.ball=fin(colGeo([[new THREE.SphereGeometry(.12,16,12),'#e0661c'],[new THREE.TorusGeometry(.121,.004,4,24),'#1a1a1a'],[new THREE.TorusGeometry(.121,.004,4,24),'#1a1a1a',mt(0,0,0,Math.PI/2)],[new THREE.TorusGeometry(.121,.004,4,24),'#1a1a1a',mt(0,0,0,0,Math.PI/2)]]));
GEO.roll=fin(colGeo([[new THREE.CylinderGeometry(.055,.055,.1,14),'#f4f4f0'],[new THREE.CylinderGeometry(.021,.021,.102,10),'#a77b4c']]));
GEO.laptop=fin(colGeo([[BX(.34,.02,.24),'#2b2d31'],[BX(.3,.004,.1),'#141518',mt(0,.011,-.04)],[BX(.34,.22,.012),'#2b2d31',mt(0,.115,-.125,-.25)],[BX(.31,.19,.004),'#3b8fd9',mt(0,.118,-.117,-.25)],[BX(.12,.012,.004),'#bfe7ff',mt(-.05,.16,-.108,-.25)],[BX(.18,.012,.004),'#9fd3a0',mt(.0,.12,-.118,-.25)]]));
GEO.oscillo=fin(colGeo([[BX(.36,.2,.28),'#3a4048'],[BX(.2,.14,.004),'#0d1a12',mt(-.06,.01,.141)],[BX(.18,.006,.003),'#46ff7a',mt(-.06,.0,.144,0,0,.2)],[BX(.18,.006,.003),'#ffe14a',mt(-.06,.035,.144,0,0,-.15)],...[0,1,2,3].map(i=>[new THREE.CylinderGeometry(.012,.012,.02,8),'#d9d9d9',mt(.09+(i%2)*.05,.05-(i>>1)*.06,.145,Math.PI/2)]),[BX(.04,.03,.004),'#c62828',mt(.11,-.08,.141)]]));
GEO.board=fin(colGeo([[BX(.2,.012,.13),'#13635a'],[BX(.05,.018,.05),'#1b1b1b',mt(.02,.012,0)],[BX(.03,.025,.04),'#c0c0c0',mt(-.08,.015,.03)],[BX(.12,.014,.012),'#1b1b1b',mt(0,.01,-.055)],[BX(.012,.014,.012),'#ff3030',mt(.08,.013,.05)],[new THREE.CylinderGeometry(.008,.008,.025,8),'#2a4fd0',mt(-.05,.018,-.02)]]));
GEO.multi=fin(colGeo([[BX(.09,.17,.035),'#f0b400'],[BX(.07,.04,.004),'#a8c4a0',mt(0,.045,.018)],[new THREE.CylinderGeometry(.022,.022,.006,12),'#1b1b1b',mt(0,-.02,.02,Math.PI/2)],[new THREE.TubeGeometry(new THREE.CatmullRomCurve3([new THREE.Vector3(-.02,-.085,0),new THREE.Vector3(-.06,-.1,.05),new THREE.Vector3(-.12,-.08,.12)]),8,.004,4),'#d62020'],[new THREE.TubeGeometry(new THREE.CatmullRomCurve3([new THREE.Vector3(.02,-.085,0),new THREE.Vector3(.07,-.1,.06),new THREE.Vector3(.13,-.08,.1)]),8,.004,4),'#1b1b1b']]));
// ---------- types d'objets (masse, rebond, forme) ----------
const TY={ext:{m:4,e:.25},bin:{m:3,e:.2},cone:{m:1,e:.3},duck:{m:.25,e:.55,sq:1},plant:{m:9,e:.1},carton:{m:2,e:.15},ball:{m:.6,e:.78,sph:1},roll:{m:.15,e:.4},laptop:{m:1.5,e:.2},oscillo:{m:3,e:.15},board:{m:.2,e:.3},multi:{m:.4,e:.3},router:{m:.8,e:.2}};
for(const k in TY){const G=GEO[k];TY[k].g=G;const h=G.h;TY[k].r=TY[k].sph?h.x:(h.x+h.y+h.z)/3*1.05;TY[k].rh=Math.max(h.x,h.z);TY[k].I=TY[k].m*(h.x*h.x+h.y*h.y+h.z*h.z)/3+1e-4}
const awake=[];
// ---------- construction par niveau ----------
function newLv(){return{b:[],pl:{}}}
function put(D,ty,x,y,z,yaw=0,pin=false){const T=TY[ty];const b={ty,T,p:new THREE.Vector3(x,y+T.g.h.y,z),q:new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0,1,0),yaw),v:new THREE.Vector3(),w:new THREE.Vector3(),pin,aw:0,sl:0,foam:0,lv:D.lv};(D.pl[ty]=D.pl[ty]||[]).push(b);D.b.push(b);return b}
function mtx(b){M4.compose(b.p,b.q,ONE);M5.makeTranslation(-b.T.g.c.x,-b.T.g.c.y,-b.T.g.c.z);return M4.multiply(M5)}
function finLv(D,grp){for(const ty in D.pl){const a=D.pl[ty],im=new THREE.InstancedMesh(TY[ty].g.g,MATV,a.length);im.frustumCulled=false;a.forEach((b,i)=>{b.im=im;b.i=i;im.setMatrixAt(i,mtx(b))});im.instanceMatrix.needsUpdate=true;grp.add(im)}}
// ---------- affiches : atlas 5×4 cases de 384×544 ----------
const PW=384,PH=544,AC=5,AR=4,ATL=document.createElement('canvas');ATL.width=PW*AC;ATL.height=PH*AR;
function wrap(g,t,x,y,mw,lh){const ws=t.split(' ');let l='',n=0;for(const w of ws){const s=l?l+' '+w:w;if(g.measureText(s).width>mw&&l){g.fillText(l,x,y+n*lh);n++;l=w}else l=s}g.fillText(l,x,y+n*lh);return n+1}
function fit(g,t,mw,max,min,font){let s=max;for(;s>min;s-=2){g.font=font.replace('#',s);let ok=true;for(const w of t.split(' '))if(g.measureText(w).width>mw)ok=false;if(ok)break}return s}
function face(g,id,x,y,s){const H=HEROES.find(h=>h.id===id);if(!H)return;const c=document.createElement('canvas');c.width=c.height=64;H.draw(c.getContext('2d'));g.save();g.imageSmoothingEnabled=false;g.drawImage(c,x,y,s,s);g.restore()}
const ICON={
 power:(g,x,y,s)=>{g.strokeStyle='#fff';g.lineWidth=s*.11;g.lineCap='round';g.beginPath();g.arc(x,y,s*.36,-Math.PI/2+.6,Math.PI*1.5-.6);g.stroke();g.beginPath();g.moveTo(x,y-s*.46);g.lineTo(x,y-s*.06);g.stroke()},
 bin:(g,x,y,s)=>{g.fillStyle='#7CFF6B';g.font='bold '+(s*.2|0)+'px monospace';g.textAlign='center';['01101','10010','00111','11000'].forEach((r,i)=>g.fillText(r,x,y-s*.3+i*s*.22))},
 e404:(g,x,y,s)=>{g.fillStyle='#fff';g.font='bold '+(s*.55|0)+'px sans-serif';g.textAlign='center';g.fillText('404',x,y+s*.18)},
 res:(g,x,y,s)=>{g.strokeStyle='#ccc';g.lineWidth=6;g.beginPath();g.moveTo(x-s*.6,y);g.lineTo(x+s*.6,y);g.stroke();g.fillStyle='#e8d3a6';g.beginPath();g.roundRect?g.roundRect(x-s*.38,y-s*.16,s*.76,s*.32,s*.12):g.rect(x-s*.38,y-s*.16,s*.76,s*.32);g.fill();['#6b3d1e','#111','#d32f2f','#d4af37'].forEach((c,i)=>{g.fillStyle=c;g.fillRect(x-s*.26+i*s*.15+(i===3?s*.06:0),y-s*.16,s*.07,s*.32)})},
 home:(g,x,y,s)=>{g.fillStyle='#fff';g.beginPath();g.moveTo(x-s*.4,y);g.lineTo(x,y-s*.38);g.lineTo(x+s*.4,y);g.fill();g.fillRect(x-s*.28,y,s*.56,s*.34);g.fillStyle='#1d6fb8';g.fillRect(x-s*.07,y+s*.12,s*.14,s*.22)},
 duck:(g,x,y,s)=>{g.fillStyle='#ffd21f';g.beginPath();g.ellipse(x,y+s*.12,s*.36,s*.22,0,0,7);g.fill();g.beginPath();g.arc(x+s*.18,y-s*.16,s*.17,0,7);g.fill();g.fillStyle='#ff7a12';g.beginPath();g.ellipse(x+s*.38,y-s*.14,s*.1,s*.05,0,0,7);g.fill();g.fillStyle='#111';g.beginPath();g.arc(x+s*.23,y-s*.2,s*.03,0,7);g.fill()},
 pi:(g,x,y,s)=>{g.fillStyle='#fff';g.font='bold '+(s*.8|0)+'px serif';g.textAlign='center';g.fillText('π',x,y+s*.25)},
 lock:(g,x,y,s)=>{g.strokeStyle='#fff';g.lineWidth=s*.08;g.beginPath();g.arc(x,y-s*.08,s*.2,Math.PI,0);g.stroke();g.fillStyle='#fff';g.fillRect(x-s*.3,y-s*.08,s*.6,s*.42);g.fillStyle='#c62828';g.fillRect(x-s*.04,y+s*.04,s*.08,s*.16)},
 wifi:(g,x,y,s)=>{g.strokeStyle='#fff';g.lineCap='round';g.lineWidth=s*.07;for(let i=1;i<4;i++){g.globalAlpha=i===1?1:.25;g.beginPath();g.arc(x,y+s*.25,s*.15*i,-Math.PI*.78,-Math.PI*.22);g.stroke()}g.globalAlpha=1;g.fillStyle='#fff';g.beginPath();g.arc(x,y+s*.25,s*.05,0,7);g.fill()},
 ohm:(g,x,y,s)=>{g.fillStyle='#fff';g.font='bold '+(s*.62|0)+'px serif';g.textAlign='center';g.fillText('Ω',x,y+s*.22)},
 ctrl:(g,x,y,s)=>{for(const[k,dx]of[['C',-.2],['V',.2]]){g.fillStyle='#eee';g.fillRect(x+dx*s-s*.15,y-s*.15,s*.3,s*.3);g.fillStyle='#333';g.font='bold '+(s*.2|0)+'px sans-serif';g.textAlign='center';g.fillText(k,x+dx*s,y+s*.07)}},
 ext:null};
// [fond, encre, accent, titre, texte, signature, perso ou icône]
const POS=[
 ['#1d6fb8','#fff','#ffd400','AS-TU ESSAYÉ DE L\'ÉTEINDRE ET DE LE RALLUMER ?','Solution officielle n°1 du Bac Pro CIEL depuis 1985.','— Le support technique','power'],
 ['#14213d','#fff','#7CFF6B','M. VIENNOT VOIT TOUT','Le réseau du lycée est surveillé. Oui, même ton onglet YouTube en cours.','— Service informatique','@viennot'],
 ['#f4a259','#222','#c0392b','NYLS : EMPLOYÉ DU MOIS AU SELF','Débit : 3 burgers/minute. Ping avec la cantine : 0 ms.','— Le chef cuisinier','@nyls'],
 ['#b71c1c','#fff','#ffe082','IN ENGLISH, PLEASE!','On ne dit pas « le ouifi ». On dit Wireless Fidelity. Oral today!','— Mme David','@david'],
 ['#e65100','#fff','#111','THIAGO, INSTALLATEUR WI-FI','Pose les bornes au plafond sans escabeau. Smash compris.','— Équipe réseau','@thiago'],
 ['#5d4037','#fff','#ffcc80','CONFÉRENCE DE M. BERTRAND','« Mon sac de rando et le protocole TCP/IP ». Durée estimée : 4 h 12.','Pause-pipi interdite','@bertrand'],
 ['#4a148c','#fff','#ffd400','π N\'EST PAS UN MOT DE PASSE','Même avec 3,14159 chiffres. Ajoute au moins une majuscule.','— M. Mazouz','@mazouz'],
 ['#1b5e20','#fff','#c8e6c9','UN CÂBLE QUI TRAÎNE = UNE CHUTE','Range tes RJ45. La PSE te remercie.','— Mme Mittaine','@mittaine'],
 ['#0d2a5c','#fff','#ffd400','CONTRÔLE D\'IDENTITÉ','Votre adresse MAC, s\'il vous plaît. Et votre IP aussi.','— Le Shérif','@sherif'],
 ['#37474f','#fff','#80deea','JP MANA, VÉTÉRAN','A connu le modem 56k. Il n\'en parle jamais. Jamais.','Respect.','@mana'],
 ['#111','#7CFF6B','#7CFF6B','IL Y A 10 TYPES DE GENS','Ceux qui comprennent le binaire, et les autres.','Bac Pro CIEL','bin'],
 ['#263238','#fff','#ff5252','ERREUR 404','Motivation introuvable. Réessayez après la récré.','Lundi, 8 h','e404'],
 ['#3e2723','#fff','#ffcc80','NE MANGEZ RIEN OU JE VOUS BRÛLE VOTRE GRANDE BARBE','Le code des résistances.','Électronique','res'],
 ['#0277bd','#fff','#b3e5fc','PING 127.0.0.1','On n\'est jamais mieux que chez soi. 0 paquet perdu.','Réseaux','home'],
 ['#fbc02d','#222','#d84315','LE CANARD DE DÉBOGAGE','Explique-lui ton code ligne par ligne. Il ne juge pas. (Ne lui tire pas dessus.)','Informatique','duck'],
 null,
 ['#212121','#fff','#ff1744','TON MOT DE PASSE : 123456 ?','Sérieusement ? Même le grille-pain de la salle des profs fait mieux.','Cybersécurité','lock'],
 ['#00695c','#fff','#ffd400','WI-FI DU LYCÉE : 1 BARRE','Mot de passe ? Demande à M. Viennot. Bon courage.','Réseaux','wifi'],
 ['#bf360c','#fff','#ffe0b2','LOI D\'OHM : U = R × I','Si ça fume, R était trop petit.','Électronique','ohm'],
 ['#283593','#fff','#90caf9','CTRL+C, CTRL+V','Compétence transversale. Hélas non évaluée au bac.','Informatique','ctrl']];
function poster(g,i){const o=POS[i];
 if(!o){g.fillStyle='#c62828';g.fillRect(0,0,PW,PH);g.fillStyle='#fff';g.fillRect(24,24,PW-48,PH-48);g.fillStyle='#c62828';g.fillRect(36,36,PW-72,PH-72);
  g.fillStyle='#fff';g.textAlign='center';g.font='bold 40px sans-serif';g.fillText('EXTINCTEUR',PW/2,PH-80);
  g.fillStyle='#fff';g.fillRect(PW/2-40,120,80,250);g.beginPath();g.arc(PW/2,120,40,Math.PI,0);g.fill();g.fillRect(PW/2-20,60,40,30);g.fillRect(PW/2+10,60,70,14);g.fillRect(PW/2-60,90,30,170);return}
 let[bg,fg,ac,ti,tx,sig,pic]=o;const nb=t=>t.replace(/ ([:?!»=×])/g,'\u00a0$1').replace(/([«=×]) /g,'$1\u00a0');ti=nb(ti);tx=nb(tx);
 g.fillStyle=bg;g.fillRect(0,0,PW,PH);
 const gr=g.createRadialGradient(PW/2,PH*.4,40,PW/2,PH/2,PH*.75);gr.addColorStop(0,'rgba(255,255,255,.12)');gr.addColorStop(1,'rgba(0,0,0,.28)');g.fillStyle=gr;g.fillRect(0,0,PW,PH);
 g.fillStyle=ac;g.fillRect(0,0,PW,34);g.fillStyle=bg;g.font='bold 18px sans-serif';g.textAlign='left';g.fillText('BAC PRO CIEL',14,23);g.textAlign='right';g.fillText('Lycée Jules Haag',PW-14,23);
 g.textAlign='center';g.fillStyle=fg;const fs=fit(g,ti,PW-40,46,20,'900 #px Impact, Arial Black, sans-serif');g.font='900 '+fs+'px Impact, Arial Black, sans-serif';
 const nl=wrap(g,ti,PW/2,48+fs,PW-36,fs*1.05),ty=48+fs+nl*fs*1.05;
 const cy=ty+92;
 if(pic[0]==='@'){g.fillStyle=ac;g.beginPath();g.arc(PW/2,cy,86,0,7);g.fill();g.save();g.beginPath();g.arc(PW/2,cy,78,0,7);g.clip();face(g,pic.slice(1),PW/2-96,cy-80,192);g.restore()}
 else{g.fillStyle='rgba(0,0,0,.25)';g.beginPath();g.arc(PW/2,cy,80,0,7);g.fill();ICON[pic](g,PW/2,cy,150)}
 g.textAlign='center';g.fillStyle=fg;g.font='600 21px sans-serif';wrap(g,tx,PW/2,cy+120,PW-48,25);
 g.fillStyle=ac;g.font='italic bold 18px sans-serif';g.fillText(sig,PW/2,PH-22);
 // papier : grain et traces
 for(let k=0;k<900;k++){g.fillStyle=`rgba(${Math.random()<.5?'0,0,0':'255,255,255'},${Math.random()*.06})`;g.fillRect(Math.random()*PW,Math.random()*PH,2,2)}
 if(i%3===1){g.strokeStyle='rgba(0,0,0,.12)';g.lineWidth=2;g.beginPath();g.moveTo(0,PH/2);g.lineTo(PW,PH/2+4);g.stroke()}}
{const g=ATL.getContext('2d');for(let i=0;i<POS.length;i++){g.save();g.translate((i%AC)*PW,Math.floor(i/AC)*PH);g.beginPath();g.rect(0,0,PW,PH);g.clip();poster(g,i);g.restore()}}
const ATT=new THREE.CanvasTexture(ATL);ATT.anisotropy=typeof ANISO!=='undefined'?ANISO:1;
const PMAT=new THREE.MeshStandardMaterial({map:ATT,roughness:.75,metalness:0,side:THREE.DoubleSide});
const NPOS=POS.length;
// feuille légèrement gondolée, coin inférieur décollé ; (cx,cy,cz) centre sur le mur, (dx,dz) normale du mur
function paper(A,cell,cx,cy,cz,dx,dz,w,h,curl,flat){const rx=dz,rz=-dx,u0=(cell%AC)/AC,v1=1-Math.floor(cell/AC)/AR,du=1/AC,dv=1/AR,NX=5,NY=7,base=A.p.length/3;
 for(let j=0;j<=NY;j++)for(let i=0;i<=NX;i++){const u=i/NX,v=j/NY,c=flat?0:Math.max(0,(u-.55)/.45)*Math.max(0,(.4-v)/.4)*curl,d=.006+(flat?0:.004*Math.sin(v*5+u*3))+c*c*.12+c*.02,s=(u-.5)*w,y=cy+(v-.5)*h;
  A.p.push(cx+rx*s+dx*d,y,cz+rz*s+dz*d);A.n.push(dx,0,dz);A.u.push(u0+u*du,v1-dv+v*dv)}
 for(let j=0;j<NY;j++)for(let i=0;i<NX;i++){const a=base+j*(NX+1)+i,b=a+1,c=a+NX+2,d=a+NX+1;A.i.push(a,b,c,a,c,d)}}
function paperMesh(A,grp){if(!A.p.length)return;const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(A.p,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(A.u,2));g.setIndex(A.i);g.computeVertexNormals();
 const m=new THREE.Mesh(g,PMAT);grp.add(m)}
// ---------- baie serveur : voyants qui clignotent ----------
const RKC=document.createElement('canvas');RKC.width=64;RKC.height=128;const RKE=document.createElement('canvas');RKE.width=64;RKE.height=128;
{const g=RKC.getContext('2d');g.fillStyle='#16181c';g.fillRect(0,0,64,128);for(let y=4;y<124;y+=10){g.fillStyle='#2a2e35';g.fillRect(4,y,56,8);g.fillStyle='#0c0d10';for(let x=8;x<40;x+=4)g.fillRect(x,y+2,2,4)}g.strokeStyle='#555';g.strokeRect(1,1,62,126)}
const RKT=new THREE.CanvasTexture(RKC),RKET=new THREE.CanvasTexture(RKE);
function rackLeds(){const g=RKE.getContext('2d');g.fillStyle='#000';g.fillRect(0,0,64,128);for(let y=4;y<124;y+=10)for(let k=0;k<4;k++){if(Math.random()<.45){g.fillStyle=k===3&&Math.random()<.3?'#ff8a00':Math.random()<.2?'#4aa3ff':'#3dff6a';g.fillRect(44+k*4,y+3,2,2)}}RKET.needsUpdate=true}
rackLeds();
const RKM=new THREE.MeshStandardMaterial({map:RKT,emissiveMap:RKET,emissive:new THREE.Color('#ffffff'),emissiveIntensity:1.6,roughness:.4,metalness:.4});
const RKS=new THREE.MeshStandardMaterial({color:'#1b1d22',roughness:.5,metalness:.5});
// ---------- construction ----------
const CAMS=[];
function build(lv){const L=LV[lv],G=L.g,D=newLv();D.lv=lv;L.ph=D;const bits=[],A={p:[],n:[],u:[],i:[]},grp=L.grp;
 const fl=(x,z)=>{const c=G[z]&&G[z][x];return c&&!isSolid(c)},floorAt=(x,z)=>{const c=G[z]&&G[z][x];return c==='.'||c==='D'||c==='G'};
 const free=(x,z,r)=>canStand(x,z,r,lv),[vx,vz]=L.vend||[0,0];
 const addPoster=(cx,cz,dx,dz,cell,fr,hh)=>{const rx=dz,rz=-dx,c2=POS[cell%NPOS]?cell%NPOS:0,y=1.55,at=(s,yy,d)=>mt(cx+rx*s+dx*d,yy,cz+rz*s+dz*d,0,Math.atan2(dx,dz),0);
  paper(A,c2,cx,y,cz,dx,dz,.7,.99,fr?0:.9+hh,fr);
  if(fr){for(const[a,b,c,d]of[[0,.525,.78,.035],[0,-.525,.78,.035],[.375,0,.035,1.08],[-.375,0,.035,1.08]])bits.push([BX(c,d,.03),'#3b2a1a',at(a,y+b,.015)])}
  else for(const q of[-1,1])bits.push([BX(.07,.025,.004),'#efe6c8',mt(cx+rx*q*.31+dx*.012,y+.47,cz+rz*q*.27+dz*.012,0,Math.atan2(dx,dz),q*.4)])};
 // couloir : murs nord (z=4, face vers +z) et sud (z=7, face vers -z)
 for(let x=3;x<=28;x++)for(const z of[4,7]){const ch=G[z][x],nz=z===4?5:6;if(!floorAt(x,nz))continue;const dz=z===4?1:-1,wz=(z===4?5:7)*S,cx=(x+.5)*S;
  if(Math.hypot(cx-vx,wz-vz)<2.2)continue;
  if(ch==='e'){put(D,'ext',cx,.72,wz+dz*.11,dz>0?0:Math.PI,true);paper(A,15,cx,1.72,wz,0,dz,.26,.34,0,true);continue}
  if(ch!=='#')continue;const h=(x*7+z*13+lv*5)%17,hh=hsh(x,z,lv);
  const nearDoor=G[z][x-1]==='D'||G[z][x+1]==='D'||G[nz][x-1]==='D'||G[nz][x+1]==='D';
  // affiche (pas là où le décor plaqué met déjà une affiche)
  if(h%3!==1&&hh<.55)addPoster(cx,wz,0,dz,Math.floor(hsh(x+3,z,lv+11)*NPOS),hsh(x,lv,z)<.35,hh);
  else if(hh>.9&&!nearDoor)put(D,'bin',cx,0,wz+dz*.3,hsh(z,x,lv)*6);
  else if(hh>.84&&hh<=.9&&!nearDoor)put(D,'plant',cx,0,wz+dz*.32,hsh(z,x,lv)*6);
  // bornes Wi-Fi sur une petite étagère
  if(x%9===4&&z===7){bits.push([BX(.36,.025,.22),'#d9d9d9',mt(cx,2.6,wz+dz*.11)]);bits.push([BX(.02,.12,.18),'#bdbdbd',mt(cx,2.53,wz+dz*.09)]);put(D,'router',cx,2.613,wz+dz*.12,dz>0?0:Math.PI,true)}}
 // chemin de câbles au plafond du couloir, câbles RJ45 qui pendouillent
 {let x0=-1;const runs=[];for(let x=2;x<=30;x++){const ok=x<30&&floorAt(x,5);if(ok&&x0<0)x0=x;if(!ok&&x0>=0){runs.push([x0,x-1]);x0=-1}}
  const ty=WH-.32,tz=5*S+.42,CC=['#1e63c6','#e8c530','#c62828','#2e9a4a','#9e9e9e'];
  for(const[a,b]of runs){const X0=a*S,X1=(b+1)*S,Lx=X1-X0,mx=(X0+X1)/2;
   bits.push([BX(Lx,.02,.42),'#9aa0a6',mt(mx,ty,tz)],[BX(Lx,.07,.015),'#9aa0a6',mt(mx,ty+.035,tz-.21)],[BX(Lx,.07,.015),'#9aa0a6',mt(mx,ty+.035,tz+.21)]);
   for(let x=X0+.4;x<X1;x+=S)bits.push([BX(.015,WH-ty,.015),'#777',mt(x,(WH+ty)/2,tz-.15)],[BX(.015,WH-ty,.015),'#777',mt(x,(WH+ty)/2,tz+.15)]);
   CC.forEach((col,k)=>{const pts=[],zc=tz-.14+k*.07;for(let x=X0+.05;x<=X1-.05+1e-6;x+=Math.min(1.2,(X1-X0-.1)/2)){const lp=hsh(x*3|0,k,lv)<.07&&x>X0+1&&x<X1-1;pts.push(new THREE.Vector3(x,ty+.025+k*.006+(hsh(x|0,k,7)*.02),zc+(hsh(k,x|0,lv)-.5)*.05));
     if(lp){const dp=.45+hsh(k,lv,x|0)*.35;for(let t=1;t<=9;t++){const u=t/10;pts.push(new THREE.Vector3(x+u*1.1,ty+.02-dp*Math.pow(Math.sin(Math.PI*u),1.3),zc+.22*Math.sin(Math.PI*u)))}pts.push(new THREE.Vector3(x+1.15,ty+.03,zc));x+=1.1}}
    if(pts.length>1)bits.push([new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts),Math.max(8,pts.length*8),.013,6),col])})}}
 // caméras de surveillance (cybersécurité) : elles suivent le joueur
 for(const tx of[4,17,27]){let x=tx;while(x<29&&G[4][x]!=='#')x++;if(x>=29||!floorAt(x,5))continue;const m=new THREE.Mesh(GEO.cam.g,MATV);const p=new THREE.Vector3((x+.5)*S,WH-.55,5*S+.01);m.position.copy(p);grp.add(m);CAMS.push({m,lv,p,base:0,yaw:0})}
 // salles
 for(const r of L.rooms){const X0=r.x0*S,X1=(r.x1+1)*S,Z0=r.z0*S,Z1=(r.z1+1)*S,k=r.k,N=r.s==='N',far=N?Z0:Z1,sg=N?1:-1;
  const desks=L.obst.filter(b=>b[0]>=X0-.01&&b[1]<=X1+.01&&b[2]>=Z0-.01&&b[3]<=Z1+.01&&Math.abs(b[1]-b[0]-.66)<.02&&Math.abs(b[3]-b[2]-1.44)<.02);
  const rnd=(i)=>hsh(r.x0*13+i,r.z0+lv*7,i*3+k.charCodeAt(0));
  const floorSpot=(i,r0=.3)=>{for(let t=0;t<30;t++){const x=X0+.6+rnd(i*31+t)*(X1-X0-1.2),z=Z0+.6+rnd(i*17+t+5)*(Z1-Z0-1.2);if(free(x,z,r0))return[x,z]}return null};
  if(k==='A'||k==='B'){desks.forEach((d,i)=>{const x=(d[0]+d[1])/2,z=(d[2]+d[3])/2,q=rnd(i);
    if(k==='A'){if(q<.55)put(D,'laptop',x,.755,z+.2*(rnd(i+9)-.5),Math.PI*(N?1:0)+(rnd(i+3)-.5)*.5,true);else if(q<.7)put(D,'duck',x,.755,z,rnd(i+4)*6)}
    else{if(q<.4)put(D,'oscillo',x,.755,z-.25,Math.PI*(N?1:0),true);if(q>.25&&q<.75)put(D,'board',x,.755,z+.35,rnd(i+2)*6,true);if(q>.6)put(D,'multi',x+.1,.755,z+.05,rnd(i+7)*6,true);if(q>.88)put(D,'duck',x-.1,.755,z-.4,rnd(i+8)*6)}});
   if(k==='A'){const near=N?Z1:Z0,dr=r.doors.map(d=>(d+.5)*S);let rx=0,rz=0;for(const[cx,cz]of[[X1-.45,far+sg*.95],[X0+.45,far+sg*.95],[X1-.45,near-sg*.6],[X0+.45,near-sg*.6],[X1-.45,(Z0+Z1)/2],[X0+.45,(Z0+Z1)/2]])if(free(cx,cz,.45)&&dr.every(d=>Math.abs(d-cx)>1.6||Math.abs(near-cz)>1.6)){rx=cx;rz=cz;break}if(rx){const fs=rx>(X0+X1)/2?-1:1;const rk=new THREE.Group(),bd=new THREE.Mesh(new THREE.BoxGeometry(.6,1.9,.7),RKS),fr=new THREE.Mesh(new THREE.PlaneGeometry(.52,1.8),RKM);
     fr.position.set(.301*fs,0,0);fr.rotation.y=fs*Math.PI/2;rk.add(bd,fr);rk.position.set(rx,.95,rz);grp.add(rk);L.obst.push([rx-.3,rx+.3,rz-.35,rz+.35,1.9])}}}
  if('rABkwo'.includes(k)){let n=0;for(const[wx,dx]of[[r.x0-1,1],[r.x1+1,-1]])for(let z=r.z0;z<=r.z1&&n<2;z++){const ch=G[z]&&G[z][wx],h=(wx*7+z*13+lv*5)%17;if(ch!=='#'||h%9===3||h%4===2||hsh(wx,z,lv+5)>.45)continue;
    const nx=wx+dx;if(!fl(nx,z))continue;addPoster(dx>0?(wx+1)*S:wx*S,(z+.5)*S,dx,0,Math.floor(hsh(z,wx,lv+2)*NPOS),hsh(z,lv,wx)<.4,hsh(wx,z,lv));n++}}
  if(k==='r'||k==='A'||k==='B'||k==='k'){const s=floorSpot(1,.35);if(s)put(D,'bin',s[0],0,s[1],rnd(2)*6)}
  if(k==='w'){for(let i=0;i<6;i++){const s=floorSpot(10+i,.4);if(s)put(D,'carton',s[0],0,s[1],rnd(i)*6)}for(let i=0;i<2;i++){const s=floorSpot(30+i,.3);if(s)put(D,'cone',s[0],0,s[1],rnd(i+40)*6)}}
  if(k==='o'){const s=floorSpot(3,.4);if(s)put(D,'plant',s[0],0,s[1],0);const s2=floorSpot(4,.4);if(s2)put(D,'carton',s2[0],0,s2[1],rnd(5)*6)}
  if(k==='s'){for(let i=0;i<3;i++){const s=floorSpot(50+i,.2);if(s)put(D,'roll',s[0],0,s[1],rnd(i)*6)}}
  if(k==='y'){for(let i=0;i<10;i++){const s=floorSpot(60+i,.3);if(s)put(D,'ball',s[0],0,s[1])}const lx=X0+(X1-X0)*.62;for(let i=0;i<5;i++)if(free(lx+i*1.4,(Z0+Z1)/2+2.5,.25))put(D,'cone',lx+i*1.4,0,(Z0+Z1)/2+2.5,0)}}
 // couloir : quelques cônes vers l'escalier A, un canard caché
 for(const[cx,cz]of[[2.5*S,5.25*S],[2.75*S,6.8*S]])if(free(cx,cz,.3))put(D,'cone',cx,0,cz,hsh(lv,cx|0,1)*6);
 {const x=(8+Math.floor(hsh(lv,3,9)*16)+.5)*S,z=(hsh(lv,5,2)<.5?5.15:6.85)*S;if(free(x,z,.2))put(D,'duck',x,0,z,hsh(lv,1,1)*6)}
 finLv(D,grp);paperMesh(A,grp);
 if(bits.length){const m=new THREE.Mesh(colGeo(bits),MATV);grp.add(m)}}
// bannière du gymnase
function banner(){const L=LV[3];if(!L)return;const r=L.rooms.find(r=>r.k==='y');if(!r)return;const c=document.createElement('canvas');c.width=1024;c.height=256;const g=c.getContext('2d');
 const gr=g.createLinearGradient(0,0,1024,0);gr.addColorStop(0,'#0d47a1');gr.addColorStop(1,'#00acc1');g.fillStyle=gr;g.fillRect(0,0,1024,256);g.fillStyle='#ffd400';g.fillRect(0,0,1024,14);g.fillRect(0,242,1024,14);
 g.fillStyle='#fff';g.textAlign='center';g.font='900 96px Impact, Arial Black, sans-serif';g.fillText('BAC PRO CIEL',512,108);
 g.font='bold 30px sans-serif';g.fillStyle='#e0f7fa';g.fillText('Cybersécurité · Informatique et réseaux · ÉLectronique',512,160);
 g.font='italic bold 28px sans-serif';g.fillStyle='#ffd400';g.fillText('On répare tout. Sauf ta vie sociale.',512,212);
 const m=new THREE.Mesh(new THREE.PlaneGeometry(9,2.25,12,1),new THREE.MeshStandardMaterial({map:new THREE.CanvasTexture(c),roughness:.8,side:THREE.DoubleSide}));
 const p=m.geometry.attributes.position;for(let i=0;i<p.count;i++)p.setZ(i,Math.sin((p.getX(i)/9+.5)*Math.PI*4)*.05);m.geometry.computeVertexNormals();
 m.position.set((r.x0+r.x1+1)/2*S,GH-2,r.z0*S+.1);L.grp.add(m)}
// ---------- physique ----------
function wake(b){b.pin=false;b.sl=0;if(!b.aw){b.aw=1;awake.push(b)}}
function push(b,J,at){wake(b);const T=b.T;b.v.addScaledVector(J,1/T.m);if(at){V3.copy(at).sub(b.p).cross(J).multiplyScalar(1/T.I);b.w.add(V3)}}
let sndT=0;
function bonk(b,s){if(b.lv!==st.lv||sndT>0)return;const d=Math.hypot(b.p.x-P.x,b.p.z-P.z);const vol=Math.min(1,s/6)*Math.max(0,1-d/18);if(vol<.06)return;sndT=.06;
 if(b.T.sq&&typeof sbPlay==='function'&&sbPlay('pop',.5*vol))return;sfx(b.ty==='ball'?'land':b.ty==='ext'||b.ty==='oscillo'?'swap':'land',vol*.8)}
const CN=[];for(let i=0;i<8;i++)CN.push(new THREE.Vector3());
function step(b,dt){const L=LV[b.lv],T=b.T,h=T.g.h,m=T.m,ceil=cellAt(b.p.x,b.p.z,b.lv)==='y'?GH:WH;
 b.v.y-=15*dt;
 if(b.foam>0){b.foam-=dt;V.set(.75,.55,0).applyQuaternion(b.q);b.v.addScaledVector(V,24*dt);b.v.y+=5*dt;b.w.y+=(Math.random()-.4)*30*dt;b.w.x+=(Math.random()-.5)*12*dt;
  if(b.lv===st.lv&&Math.random()<.7){V2.set(-.105-T.g.c.x,.15-T.g.c.y,.02-T.g.c.z).applyQuaternion(b.q).add(b.p);V2.y+=b.lv*LH;V.multiplyScalar(-1);puff(V2,'#f4f4f4',.45+Math.random()*.35,V)}}
 b.p.addScaledVector(b.v,dt);
 const wl=b.w.length();if(wl>1e-5){Q.setFromAxisAngle(V.copy(b.w).multiplyScalar(1/wl),wl*dt);b.q.premultiply(Q).normalize()}
 // points de la boîte tournée (coins) ou bas de la sphère, et emprise au sol selon l'orientation
 let nc=0,minY=1e9,maxY=-1e9,ex=h.x,ez=h.x;if(T.sph){CN[0].set(0,-h.x,0);nc=1;minY=b.p.y-h.x;maxY=b.p.y+h.x}
 else{ex=0;ez=0;for(let i=0;i<8;i++){CN[i].set(i&1?h.x:-h.x,i&2?h.y:-h.y,i&4?h.z:-h.z).applyQuaternion(b.q);nc=8;const y=b.p.y+CN[i].y;if(y<minY)minY=y;if(y>maxY)maxY=y;ex=Math.max(ex,Math.abs(CN[i].x));ez=Math.max(ez,Math.abs(CN[i].z))}ex*=.9;ez*=.9}
 // murs de la grille
 for(const ax of['x','z'])for(const s of[-1,1]){const rh=ax==='x'?ex:ez,px=ax==='x'?b.p.x+s*rh:b.p.x,pz=ax==='z'?b.p.z+s*rh:b.p.z;if(!blocks(px,pz,b.lv))continue;
  const c=Math.floor((ax==='x'?px:pz)/S)*S;b.p[ax]=s>0?c-rh-.002:c+S+rh+.002;if(b.v[ax]*s>0){bonk(b,Math.abs(b.v[ax]));b.v[ax]*=-T.e-.1;b.w.multiplyScalar(.75)}}
 const rh=Math.max(ex,ez);
 // meubles : on se pose dessus, ou on rebondit sur le côté
 let gy=0;for(const o of L.obst){const top=o[4]||.8;if(b.p.x<o[0]-rh||b.p.x>o[1]+rh||b.p.z<o[2]-rh||b.p.z>o[3]+rh)continue;
  if(minY>=top-.15){if(b.p.x>o[0]-rh*.3&&b.p.x<o[1]+rh*.3&&b.p.z>o[2]-rh*.3&&b.p.z<o[3]+rh*.3)gy=Math.max(gy,top);continue}
  const pl=[b.p.x-(o[0]-rh),(o[1]+rh)-b.p.x,b.p.z-(o[2]-rh),(o[3]+rh)-b.p.z],k=pl.indexOf(Math.min(...pl)),ax=k<2?'x':'z',s=k%2?1:-1;b.p[ax]+=s*pl[k];if(b.v[ax]*s<0){bonk(b,Math.abs(b.v[ax]));b.v[ax]*=-T.e}}
 let grounded=false;
 if(minY<gy){grounded=true;const e=b.v.y<-1.2?T.e:0;let J=0;
  for(let i=0;i<nc;i++){const r=CN[i];if(b.p.y+r.y>=gy+.001&&!T.sph)continue;
   const vx=b.v.x+b.w.y*r.z-b.w.z*r.y,vy=b.v.y+b.w.z*r.x-b.w.x*r.z,vz=b.v.z+b.w.x*r.y-b.w.y*r.x;if(vy>=0)continue;
   const iI=1/T.I,kn=1/m+iI*(r.x*r.x+r.z*r.z),j=-(1+e)*vy/kn*.6;J=Math.max(J,-vy);
   b.v.y+=j/m;b.w.x+=-r.z*j*iI;b.w.z+=r.x*j*iI;
   // frottement
   const vt=Math.hypot(vx,vz);if(vt>1e-4){const rt=(r.x*vx+r.z*vz)/vt,kt=1/m+iI*(r.x*r.x+r.y*r.y+r.z*r.z-rt*rt),jt=Math.min(vt/kt,(T.sph?.25:.55)*j)/vt;const fx=-vx*jt,fz=-vz*jt;
    b.v.x+=fx/m;b.v.z+=fz/m;b.w.x+=(r.y*fz)*iI;b.w.y+=(r.z*fx-r.x*fz)*iI;b.w.z+=(-r.y*fx)*iI}}
  if(J>2.2)bonk(b,J);b.p.y+=gy-minY;
  if(T.sph){b.w.x=b.v.z/h.x;b.w.z=-b.v.x/h.x;b.v.x*=1-dt*.35;b.v.z*=1-dt*.35}else b.w.multiplyScalar(1-dt*1.5)}
 if(maxY>ceil){b.p.y-=maxY-ceil;if(b.v.y>0)b.v.y*=-.3}
 b.v.multiplyScalar(1-dt*.08);b.w.multiplyScalar(1-dt*.25);
 // entre objets
 for(const o of L.ph.b){if(o===b)continue;const dx=b.p.x-o.p.x,dy=b.p.y-o.p.y,dz=b.p.z-o.p.z,rr=T.r+o.T.r,d2=dx*dx+dy*dy+dz*dz;if(d2>=rr*rr||d2<1e-8)continue;
  const d=Math.sqrt(d2),nx=dx/d,ny=dy/d,nz=dz/d,pen=rr-d,stat=o.pin&&!o.aw,ma=stat?1:o.T.m/(m+o.T.m);
  b.p.x+=nx*pen*ma;b.p.y+=ny*pen*ma;b.p.z+=nz*pen*ma;if(!stat){o.p.x-=nx*pen*(1-ma);o.p.y-=ny*pen*(1-ma);o.p.z-=nz*pen*(1-ma)}
  const rv=(b.v.x-o.v.x)*nx+(b.v.y-o.v.y)*ny+(b.v.z-o.v.z)*nz;if(rv<0){const j=-(1.3)*rv/(1/m+(stat?0:1/o.T.m));b.v.x+=nx*j/m;b.v.y+=ny*j/m;b.v.z+=nz*j/m;
   if(!stat){if(j/o.T.m>.4)wake(o);o.v.x-=nx*j/o.T.m;o.v.y-=ny*j/o.T.m;o.v.z-=nz*j/o.T.m}if(-rv>2)bonk(b,-rv)}}
 if(b.p.y<-3||!isFinite(b.p.y)){b.p.set((Math.floor(b.p.x/S)+.5)*S,1,(Math.floor(b.p.z/S)+.5)*S);b.v.set(0,0,0);b.w.set(0,0,0)}
 // repos
 if(grounded&&b.foam<=0&&b.v.lengthSq()<.06&&b.w.lengthSq()<.2){b.v.multiplyScalar(1-dt*4);b.w.multiplyScalar(1-dt*4);b.sl+=dt;if(b.sl>.5){b.v.set(0,0,0);b.w.set(0,0,0);b.aw=0}}else b.sl=Math.max(0,b.sl-dt*2);
 b.im.setMatrixAt(b.i,mtx(b));b.im.instanceMatrix.needsUpdate=true}
// le joueur et les ennemis bousculent les objets au sol
function shove(lv,x,z,vx,vz,r,feet){const L=LV[lv];if(!L||!L.ph)return;for(const b of L.ph.b){if(b.pin)continue;const dx=b.p.x-x,dz=b.p.z-z,d=Math.hypot(dx,dz),R=b.T.rh*.85+r;
 if(d>=R||b.p.y-b.T.g.h.y>feet+.5)continue;const nx=d>1e-4?dx/d:1,nz=d>1e-4?dz/d:0,sp=Math.max(2,Math.hypot(vx,vz)*1.25),cur=b.v.x*nx+b.v.z*nz;
 if(cur<sp){wake(b);const k=(sp-cur);b.v.x+=nx*k;b.v.z+=nz*k;b.v.y+=Math.min(1.5,k*.18);b.w.x+=nz*k*1.6;b.w.z-=nx*k*1.6}b.p.x+=nx*(R-d)*.5;b.p.z+=nz*(R-d)*.5}}
let rkT=0;
return{
 build(){for(let l=0;l<NL;l++)build(l);banner()},
 tick(dt){if(dt<=0)return;sndT-=dt;
  rkT-=dt;if(rkT<=0){rkT=.22;rackLeds()}
  const vl=st.lv;shove(vl,P.x,P.z,st.vx,st.vz,.34,st.y-1.7);for(const e of st.enemies)if(e.lv===vl&&e.visible!==false)shove(vl,e.position.x,e.position.z,(e.userData.kb&&e.userData.kb.x)||0,(e.userData.kb&&e.userData.kb.z)||0,.4,0);
  const n=Math.min(3,Math.ceil(dt/.017)),h=dt/n;for(let s=0;s<n;s++)for(const b of awake)if(b.aw)step(b,h);
  for(let i=awake.length-1;i>=0;i--)if(!awake[i].aw)awake.splice(i,1);
  for(const c of CAMS){if(c.lv!==vl)continue;const dx=P.x-c.p.x,dz=P.z-c.p.z,d=Math.hypot(dx,dz);let t=d<22?Math.atan2(dx,dz):Math.sin(performance.now()/2400)*.9;t=Math.max(-1.25,Math.min(1.25,t));c.yaw+=(t-c.yaw)*Math.min(1,dt*3);c.m.rotation.set(0,c.yaw,0)}},
 // balle tirée : renvoie true si un objet est touché avant le mur
 shot(o,dir,maxD){const l=st.lv,L=LV[l];if(!L||!L.ph)return;const off=l*LH;let best=null,bt=maxD;
  for(const b of L.ph.b){V.set(b.p.x-o.x,b.p.y+off-o.y,b.p.z-o.z);const t=V.dot(dir);if(t<0||t>bt)continue;const d2=V.lengthSq()-t*t,r=b.T.r;if(d2<r*r){bt=t;best=b}}
  if(!best)return;const hp=o.clone().addScaledVector(dir,bt);const k=Math.min(9,2.2*(WP().dmg||26)/26+(WP().cd>.3?2:0));
  sparks(hp,dir.clone().negate());hp.y-=off;push(best,V2.copy(dir).multiplyScalar(k*Math.min(2.5,best.T.m)).add(V3.set(0,k*.35*Math.min(2.5,best.T.m),0)),hp);bonk(best,5);
  if(best.ty==='ext'&&!best.used){best.used=1;best.foam=2.2;msg('Extincteur percé !',900)}
  if(best.T.sq){hp.y+=off;ftxt(hp,'COIN !','#ffd21f',22)}},
 blast(p,lv,R,F){const L=LV[lv];if(!L||!L.ph)return;const y=p.y-lv*LH;for(const b of L.ph.b){const dx=b.p.x-p.x,dy=b.p.y-y,dz=b.p.z-p.z,d=Math.hypot(dx,dy,dz);if(d>R)continue;
  const f=F*(1-d/R)*Math.min(3,b.T.m),n=d>1e-3?1/d:0;V2.set(dx*n,dy*n+.8,dz*n).multiplyScalar(f);V3.set(b.p.x+(Math.random()-.5)*.2,b.p.y+(Math.random()-.5)*.2,b.p.z+(Math.random()-.5)*.2);push(b,V2,V3);
  if(b.ty==='ext'&&!b.used&&d<R*.6){b.used=1;b.foam=2}}}}
})();
PHX.build();
// accès de débogage (tests dans le navigateur)
if(/[?&]debug/.test(location.search))try{window.__D={P,st,cam,LV,PHX,S,LH,keys,R,scene,showLevels,render}}catch(e){}
