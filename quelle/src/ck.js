/* ---------- Eigene Checkpoints: selbst setzen, nach Sturz oder Zurücksetzen dort weiterfahren ----------
   Je Karte einer. Gemerkt werden Platz, Richtung und Tempo, damit man einen Sprung immer wieder gleich anfahren kann */
const ckM=new Map;let ckX=0,ckR=-9,ckF=null;
const ckN=()=>cur.open?'welt':cur.len&&!cur.map&&!cur.day?cur.n:'',ckRen=()=>!!(W.open&&CD);
function ckDa(){if(!cur||!W||CO)return null;let c=ckM.get(cur);const k=ckN();if(!c&&k&&S.ck&&S.ck[k]){const q=S.ck[k];if(Array.isArray(q)&&q.length===5&&q.every(Number.isFinite)){c={u:q[0],s:q[1],ph:q[2],v:q[3],n:q[4]};ckM.set(cur,c)}}if(!c)return null;return(cur.open||(cur.len?c.n===Math.round(W.n):c.w===W))?c:null}
function ckSetz(){if(mode!=='play'||B.done)return;if(ckRen())return toast('Im Drag-Race geht kein Checkpoint');if(CO)return toast('Im Contest gibt es keine eigenen Checkpoints');if(B.dead||!B.g||B.gr||!rsOk())return toast('Checkpoint geht nur am Boden');
 const c={u:B.u,s:B.s,ph:B.ph,v:Math.max(0,B.v),n:cur.open?0:Math.round(W.n),w:W,sc:score,r:W.open?oRun:null,l:W.open&&oRun?oRun.l:0,m:W.open&&mR?[mR,mR.n,mR.l,mR.q]:null};ckM.set(cur,c);const k=ckN();if(k){S.ck=S.ck||{};S.ck[k]=[c.u,c.s,c.ph,c.v,c.n].map(x=>Math.round(x*1000)/1000);save()}snd('coin');buzz(30);pop('Checkpoint gesetzt')}
function ckWeg(){if(!ckDa())return false;ckM.delete(cur);const k=ckN();if(k&&S.ck)delete S.ck[k];save();toast('Checkpoint gelöscht');return true}
/* Zurück zum Checkpoint. Wer weiter vorn einsteigt, als er in dieser Fahrt war, fährt ohne Rekord */
function ckZu(){const c=ckDa();if(!c||ckRen())return false;const neuW=c.w!==W,v=T-ckR<1?0:c.v;ckR=T;B.fall=0;
 if(W.open){if(oRun){if(c.r===oRun){oRun.l=c.l;oRun.off=oRun.nb=0}else oRun=null}if(mR){const m=c.m;if(m&&m[0]===mR&&m[1]===mR.n){mR.l=m[2];mR.q=m[3];mR.off=0}else mR=null}oAt(c.u,c.s,c.ph,v)}
 else{if((neuW||!cur.len)&&!ckX){ckX=1;toast('Vom Checkpoint aus zählen Rekorde nicht')}if(!neuW)score=Math.min(score,c.sc);spawn(c.s,v);Object.assign(B,{u:c.u,y:W.H(c.s,c.u),ph:c.ph,yaw:c.ph});place();stream()}
 cam.yaw=B.ph;cam.y=B.y;B.safe=1.2;flow=0;return true}
/* Fähnchen und Ring an der Stelle, Knopf leuchtet solange einer gesetzt ist */
function ckBild(){const c=mode==='play'||mode==='pause'?ckDa():null;if(c&&!ckF){ckF=new THREE.Group;const st=new THREE.Mesh(merge([[cyl(.035,.035,2.3,8),'#f4f4f0',[0,1.15,0]],[sph(.07,8,6),'#ffd21f',[0,2.33,0]]]),new THREE.MeshLambertMaterial({vertexColors:true})),fa=ckF.fa=new THREE.Mesh(new THREE.PlaneGeometry(.95,.58,6,1).translate(.475,0,0),new THREE.MeshBasicMaterial({color:'#ffb800',side:THREE.DoubleSide,toneMapped:false})),ri=ckF.ri=new THREE.Mesh(new THREE.RingGeometry(.8,.95,32).rotateX(-PI/2),new THREE.MeshBasicMaterial({color:'#ffd21f',transparent:true,opacity:.8,depthWrite:false,side:THREE.DoubleSide,toneMapped:false}));st.position.x=fa.position.x=1.15;fa.position.y=1.98;ri.position.y=.1;ckF.add(st,fa,ri);SC.add(ckF)}
 $('bk').classList.toggle('on',!!c);if(!ckF)return;ckF.visible=!!c;if(!c)return;if(ckF.c!==c||ckF.w!==W){ckF.c=c;ckF.w=W;const h=(s,u)=>W.H(s,u);if(W.open)ckF.position.set(c.u,h(c.s,c.u),c.s);else{W.pos(c.s,c.u,ckF.position);ckF.position.y=h(c.s,c.u)}ckF.rotation.y=c.ph}
 const P=ckF.fa.geometry.attributes.position;for(let i=0;i<P.count;i++)P.setZ(i,Math.sin(T*6-P.getX(i)*5)*.09*P.getX(i));P.needsUpdate=true;ckF.ri.scale.setScalar(1+.08*Math.sin(T*4))}
/* Tippen setzt, lange halten löscht */
{const b=$('bk');let t=0;b.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();clearTimeout(t);t=setTimeout(()=>{t=0;if(!ckWeg())ckSetz()},550)});b.addEventListener('pointerup',e=>{e.preventDefault();if(t){clearTimeout(t);t=0;ckSetz()}});b.addEventListener('pointercancel',()=>{clearTimeout(t);t=0});b.onclick=e=>{if(!e.detail)ckSetz()}}
