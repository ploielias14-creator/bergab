/* ---------- Potato-Modus: ganz einfache Grafik für Wheelie-Stadt und Oberwelt ----------
   Alles lässt sich ohne Neuaufbau wieder zurückstellen: Materialien werden getauscht, Feinheiten ausgeblendet */
const PTW=230,PTP=.8,PTN=170;let potO=0,potN=0,potZ=null;const potC=new Map;
/* Eine einfache Farbe je Mesh. Eingefärbte Mengen brauchen ein eigenes Material */
function potMat(o){const m=o.material,vc=m===MGo||!!m.vertexColors,k=m.uuid+(o.instanceColor?'i':'');let q=potC.get(k);if(!q){q=new THREE.MeshLambertMaterial({color:m===MGo?'#ffffff':m.color,map:m.map||null,vertexColors:vc,side:m.side,polygonOffset:m.polygonOffset,polygonOffsetFactor:m.polygonOffsetFactor,polygonOffsetUnits:m.polygonOffsetUnits});q.toneMapped=m.toneMapped;potC.set(k,q)}return q}
/* Gelände: Wiese, Erde am Trail und Fels als feste Farbe je Ecke statt im Shader */
function potFarb(g){const a=g.attributes;if(a.color||!a.aZ)return;const n=a.position.count,c=new Float32Array(n*3);for(let i=0;i<n;i++){const e=ss(1.6,.2,a.aT.getX(i)),f=ss(.82,.66,a.normal.getY(i))*(1-e);for(let k=0;k<3;k++)c[i*3+k]=mix(mix(a.aZ.array[i*3+k],a.aQ.array[i*3+k],f),a.aP.array[i*3+k],e)}g.setAttribute('color',new THREE.BufferAttribute(c,3))}
function potWelt(){potN=OG.children.length;OG.traverse(o=>{if(!o.isMesh||o.isSkinnedMesh||o.mP||Array.isArray(o.material))return;const m=o.material;if(!m.isMeshPhongMaterial||m.transparent)return;let p=o.parent;while(p&&p!==OG){if(p.bot9)return;p=p.parent}if(m===MGo)potFarb(o.geometry);o.mP=m;o.material=potMat(o)})}
/* Andere Fahrer als Klötzchen-Figur, folgt der Neigung des Bikes und steigt damit auch in den Wheelie */
const potKl=new THREE.MeshLambertMaterial({vertexColors:true});
function potFig(b){const l=b.l,F=(k,d)=>(COL[l[k]]||COL[d])[1],mo=b.mx&&!isS(b.mx),sc=isS(b.mx),r=b.mx===9?.035:sc?.07:mo?.33:.35,w=b.mx===9?.2:sc?.33:mo?.7:.6,h=sc?.12:mo?.88:.86,L=[],dk='#1b1d22',f=F('fc',7),t=F('jc',0),P=(g,c,p,q)=>L.push([g,c,p,q||[0,0,0]]);
 for(const z of[-w,w])P(cyl(r,r,mo?.14:.07,9),dk,[0,r,z],[0,0,PI/2]);
 if(b.mx===9)P(box(.2,.03,.8),f,[0,.1,0]);else if(sc){P(box(.15,.05,.62),f,[0,.12,0]);P(box(.05,.85,.05),f,[0,.5,.33],[-.12,0,0]);P(box(.55,.05,.05),dk,[0,.93,.28])}
 else{P(box(mo?.24:.08,mo?.34:.12,mo?.75:.8),f,[0,mo?.66:.6,0]);P(box(.2,.08,mo?.7:.28),dk,[0,h,-.28]);P(box(.07,.75,.07),dk,[0,.68,w-.08],[-.35,0,0]);P(box(.72,.05,.05),dk,[0,1.06,.42])}
 const y=sc?.17:mo?.62:.4,H=sc?.95:1.02;for(const s of[-1,1]){P(box(.15,H-y,.17),'#2b2f36',[s*.14,(H+y)/2,-.08],[sc?0:-.18,0,0]);P(box(.1,.1,.55),t,[s*.27,H+.3,.18],[.5,0,0])}
 P(box(.4,.56,.26),t,[0,H+.24,-.08],[.35,0,0]);P(box(.28,.3,.32),F('hc',10),[0,H+.68,.08]);P(box(.24,.1,.05),dk,[0,H+.68,.25]);
 const m=new THREE.Mesh(merge(L),potKl);m.castShadow=false;return m}
function potR(r){const a=r.N[0],e=r.N[10];if(!r.p9){r.p9=potFig(r.b);r.p9.bot9=1;a.parent.add(r.p9)}if(!r.p9.visible||a.visible){r.p9.visible=true;a.visible=e.visible=false}
 let s=0,c=0;for(const n in r.P)s+=r.w[n]||0;s=s||1;a.position.set(0,0,0);for(const n in r.P){const w=(r.w[n]||0)/s;if(w<.004)continue;const[p,q]=r.P[n].q[0];a.position.addScaledVector(p,w);c+=w;if(c===w)a.quaternion.copy(q);else a.quaternion.slerp(q,w/c)}r.p9.position.copy(a.position);r.p9.quaternion.copy(a.quaternion)}
/* Läuft vor jedem Bild und schaltet nur um, wenn sich etwas geändert hat */
function potTick(){const on=S.set.pot&&W.open&&OG&&!hOn&&mode!=='build'&&mode!=='garage'?1:0;if(on!==potO){potO=on;$('c').classList.toggle('pot',!!on);sun.castShadow=!on;sky.visible=!on;SN.visible=!on;CA.far=on?PTW+20:3200;
  if(on){potWelt();potZ=pr}else{setGfx(gq);if(potZ&&potZ<pr){pr=potZ;size()}SC.fog.near=W.open?350:50;SC.fog.far=W.open?3400:W.t.eins?520:W.t.giga?390:250;
   if(OG){OG.traverse(o=>{if(o.mP){o.material=o.mP;o.mP=null}if(o.fw)o.visible=true});oGrass.visible=true;if(cDet)cDet.visible=true;if(GW)for(const m of[...GW.bal,GW.vog,GW.fal,GW.blu,GW.wa9].filter(Boolean))m.visible=true}
   for(const r of RI)if(r.p9){r.p9.visible=false;r.N[0].visible=r.N[10].visible=true}}}
 if(!on)return;if(pr>PTP){pr=PTP;size()}SC.fog.near=70;SC.fog.far=PTW;if(OG.children.length!==potN)potWelt();oGrass.visible=false;if(cDet)cDet.visible=false;if(GW&&GW.G===OG)for(const m of[...GW.bal,GW.vog,GW.fal,GW.blu,GW.st,GW.glu,GW.fen,...GW.feu])m.visible=false}
function potUm(){S.set.pot=S.set.pot?0:1;save();potTick();if(cur.open&&OG)draw(.001)}
const potT=()=>'Potato-Modus: '+(S.set.pot?'an':'aus');
