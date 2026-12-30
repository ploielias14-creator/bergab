/* ---------- Replay ----------
   Aufgenommen werden 30-mal pro Sekunde die fertigen Stellungen von Fahrer und Fahrzeug, nicht die Tasten. So sieht jede Fahrt, jeder Trick und jeder Sturz genauso aus wie beim Fahren */
var RP=null;const RQ9={F:[],E:[],t:0,l:0,N:null,sig:'',neu:1},RPK=['s','u','y','v','vy','ph','yaw','pit','rol','g','air','dead','st','sv','mw','qa'],RPM=KEYB?7200:3600;
const rpWeg=()=>{RQ9.F=[];RQ9.E=[];RQ9.t=RQ9.l=0;RQ9.neu=1};
const rpN=()=>{const L=[];for(const o of[root,man])o.traverse(q=>L.push(q));return L};
{const b0=begin;begin=function(...a){rpWeg();return b0(...a)};const k0=buildBiker;buildBiker=function(...a){RQ9.neu=1;return k0(...a)};
 /* Geräusche, Staub und Trick-Namen kommen auf dieselbe Zeitleiste */
 const s0=snd;snd=function(n,v){if(mode==='play'&&!RP&&!BT&&n!=='click')RQ9.E.push({t:RQ9.t,k:'s',n,v});return s0(n,v)};const p0=puff;puff=function(n,v,c){if(mode==='play'&&!RP&&!BT&&RQ9.E.length<6000)RQ9.E.push({t:RQ9.t,k:'p',n,v,c});return p0(n,v,c)};
 const c0=clipEnd;clipEnd=function(n,p,f){if(mode==='play'&&!RP&&!BT)RQ9.E.push({t:RQ9.t,k:'t',n,p:p|0,f:f?1:0});return c0(n,p,f)}}
function rpAuf(dt){RQ9.t+=dt;if(RQ9.F.length&&RQ9.t-RQ9.l<.032)return;
 if(RQ9.neu){const s=JSON.stringify(look()),N=rpN();if(s!==RQ9.sig||!RQ9.N||N.length!==RQ9.N.length){const t=RQ9.t;rpWeg();RQ9.sig=s;RQ9.t=0}RQ9.N=N;RQ9.neu=0}
 RQ9.l=RQ9.t;const N=RQ9.N,n=N.length,d=new Float32Array(n*7+NBN*12),M=MP.sk.skeleton.boneMatrices;let p=0;for(const o of N){const a=o.position,q=o.quaternion;d[p]=a.x;d[p+1]=a.y;d[p+2]=a.z;d[p+3]=q.x;d[p+4]=q.y;d[p+5]=q.z;d[p+6]=q.w;p+=7}
 for(let b=0;b<NBN;b++)for(const j of nBM)d[p++]=M[b*16+j];const b=RPK.map(k=>+B[k]||0),f=B.dead?B.cr.p:B.P;
 RQ9.F.push({t:RQ9.t,d,b,T,z:time,P:[f.x,f.y,f.z],R:[B.P.x,B.P.y,B.P.z],gas:MXB?mxGas():0});if(RQ9.F.length>RPM+90){RQ9.F.splice(0,90);const a=RQ9.F[0].t;RQ9.E=RQ9.E.filter(e=>e.t>=a)}}
const rpDa=()=>RQ9.F.length>45&&!BT&&!hOn;
/* Zwei Bilder mischen. Bei einem Neustart springt der Fahrer, dann wird nicht gemischt */
const rpQ=new THREE.Quaternion,rpQ2=new THREE.Quaternion;
function rpI(t){const F=RP.F;let a=0,b=F.length-1;while(b-a>1){const m=(a+b)>>1;F[m].t<=t?a=m:b=m}return a}
function rpSetz(t){const F=RP.F,i=rpI(t),a=F[i],e=F[Math.min(F.length-1,i+1)];let k=e===a?0:clamp((t-a.t)/(e.t-a.t),0,1);const spr9=Math.hypot(a.R[0]-e.R[0],a.R[1]-e.R[1],a.R[2]-e.R[2])>4;if(spr9)k=k<1?0:1;const m=(x,y)=>x+(y-x)*k,x=a.d,y=e.d;let p=0;
 for(const o of RP.N){o.position.set(m(x[p],y[p]),m(x[p+1],y[p+1]),m(x[p+2],y[p+2]));rpQ.set(x[p+3],x[p+4],x[p+5],x[p+6]);o.quaternion.copy(rpQ).slerp(rpQ2.set(y[p+3],y[p+4],y[p+5],y[p+6]),k);p+=7}
 const S0=MP.sk.skeleton,M=S0.boneMatrices;for(let b=0;b<NBN;b++){for(const j of nBM){M[b*16+j]=m(x[p],y[p]);p++}M[b*16+3]=M[b*16+7]=M[b*16+11]=0;M[b*16+15]=1}if(S0.boneTexture)S0.boneTexture.needsUpdate=true;
 RPK.forEach((q,j)=>{const u=a.b[j],w=e.b[j];B[q]=q==='ph'||q==='yaw'||q==='pit'||q==='rol'?u+wrap(w-u)*k:q==='g'||q==='qa'?(k<.5?u:w):q==='dead'?(u&&w?m(u,w):k<.5?u:w):m(u,w)});
 B.P.set(m(a.R[0],e.R[0]),m(a.R[1],e.R[1]),m(a.R[2],e.R[2]));B.cr.p.set(m(a.P[0],e.P[0]),m(a.P[1],e.P[1]),m(a.P[2],e.P[2]));T=m(a.T,e.T);time=m(a.z,e.z);RP.gas=m(a.gas,e.gas);root.visible=man.visible=true;return spr9}
/* Kameras */
const RPC=[['auto','Automatisch'],['folg','Verfolger'],['seite','Seite'],['vorn','Von vorn'],['rand','Streckenrand'],['drohne','Drohne'],['helm','Helm'],['frei','Frei']];
/* Der Regisseur: Vor jedem Sprung wechselt das Bild, dazwischen kommt der Verfolger oder ein Filmer am Rand */
function rpRegie(F){const L=[],J=[];let s=null;for(const f of F){const up=!f.b[9]||f.b[11]>0;if(up&&s==null)s=f.t;if(!up&&s!=null){if(f.t-s>.5)J.push([s-.7,f.t+.7]);s=null}}if(s!=null)J.push([s-.7,F[F.length-1].t]);const A=['seite','rand','vorn','drohne'];let n=0,t=F[0].t;const add=(k,a,b)=>{if(b-a>.05)L.push({k,a,b})},boden=(a,b)=>{let q=a,i=0;while(b-q>.05){const l=b-q<6?b-q:i%2?3.6:4;add(i%2?(n+i)%4===1?'seite':'rand':'folg',q,q+l);q+=l;i++}};
 for(const[a,b]of J){const v=Math.max(a,t);if(b<=t)continue;if(v-t<1.2&&L.length&&L[L.length-1].b-L[L.length-1].a<5)L[L.length-1].b=v;else boden(t,v);const c=Math.min(b,v+6);add(A[n++%4],v,c);if(b>c)boden(c,b);t=b}boden(t,F[F.length-1].t+.1);return L}
const rpSchnitt=()=>{let q=RP.L[0];for(const l of RP.L)if(l.a<=RP.t)q=l;return q};
/* Fester Platz am Streckenrand: Mitte des Abschnitts, ein paar Meter daneben, die Kamera schwenkt und zoomt mit */
function rpRand(a,b){const id=a.toFixed(2);if(RP.rd&&RP.rd.id===id)return RP.rd;const f=RP.F[rpI((a+b)/2)],[s,u,,,,ph]=f.b,z=Math.floor(a*7)%2?1:-1;let best=null;for(const w of[6,-6,8.5,-8.5,4.5]){const o=w*z,q=new V3;let S9,U9;if(W.open){S9=s-Math.sin(ph)*o;U9=u+Math.cos(ph)*o}else{S9=clamp(s,3,W.n-3);U9=u*.4+o}W.pos(S9,U9,q);q.y=Math.max(W.H(S9,U9),f.b[2]-1.5)+1.7;
  const fr=rpFrei(q,f)+(Math.abs(w)>8?.1:0);if(!best||fr>best.fr+.01)best={id,q,fr}}return RP.rd=best}
/* Wie frei ist die Sicht? Boden zwischen Kamera und Fahrer zählt */
function rpBod(q,f){const s=f?f.b[0]:B.s,u=f?f.b[1]:B.u,px=f?f.R[0]:B.P.x,pz=f?f.R[2]:B.P.z,x=q.x-px,z=q.z-pz;if(W.open)return W.H(s+z,u+x);const A=W.lerp(W.A,s),a=Math.sin(A),c=Math.cos(A);return W.H(clamp(s+x*a+z*c,1,W.n-2),u+x*c-z*a)}
const rpZ=new V3;function rpFrei(q,f){let n=0;for(let i=1;i<7;i++){rpZ.set(mix(q.x,f.R[0],i/7),0,mix(q.z,f.R[2],i/7));if(rpBod(rpZ,f)<mix(q.y,f.R[1]+1,i/7))n++}return n/6}
function rpCam(F,dt){if(RP.aus||RP.kn==='helm'){if(CA.view&&CA.view.enabled)CA.clearViewOffset()}else CA.setViewOffset(innerWidth,innerHeight,0,innerHeight*.1,innerWidth,innerHeight);const l=RP.k==='auto'?rpSchnitt():null,k=RP.kn=l?l.k:RP.k,id=l?k+l.a:k,hart=RP.id!==id||RP.sp;RP.id=id;RP.sp=0;const w=hart?1:Math.min(1,dt*3.2),h=pt?1.35:1;RP.y=hart||RP.y==null?B.ph:RP.y+wrap(B.ph-RP.y)*w;RP.fy=hart||RP.fy==null?F.y:RP.fy+(F.y-RP.fy)*(hart?1:Math.min(1,dt*9));
 if(k==='folg'){if(hart){cam.yaw=B.ph;cam.y=F.y}return}if(k==='helm'){if(!B.dead)return}
 const P=CA.position,set=(a,d,y)=>P.set(F.x+Math.sin(a)*d,RP.fy+y,F.z+Math.cos(a)*d);let fov=pt?64:50,zy=.95;if(l&&hart)RP.sd=Math.floor(l.a*3)%2?1:-1;const sd=RP.sd||1;
 if(k==='seite')set(RP.y+sd*(PI/2+.12),4.9*h,1.35);else if(k==='vorn'||k==='helm')set(RP.y+sd*.42,4.9*h,1.15);else if(k==='drohne')set(RP.y+PI+Math.sin((RP.t)*.33)*1.1,8.2*h,5.6);else if(k==='frei'){const c=Math.cos(RP.e);set(RP.a,RP.d*c,.9+Math.sin(RP.e)*RP.d)}
 else{const t0=l?l.a:Math.floor(RP.t/3.4)*3.4,q=rpRand(t0,l?l.b:Math.min(t0+3.4,RP.F[RP.F.length-1].t));P.copy(q.q);if(RP.rid!==q.id){RP.rid=q.id;RP.zf=0}const d=P.distanceTo(F);if(d>48)set(RP.y+PI/2,5*h,1.35);fov=clamp(2*Math.atan((pt?3.6:2.7)/(d>48?5.5:d))*180/PI,16,pt?82:66)}
 let g=rpBod(P)+(k==='frei'?.25:.7);if(P.y<g)P.y=g;if(k!=='rand')for(let i=1;i<5;i++){rpZ.set(mix(P.x,F.x,i/5),0,mix(P.z,F.z,i/5));const y=rpBod(rpZ)+.35,s=mix(P.y,F.y+1,i/5);if(s<y)P.y+=Math.min(4,(y-s)/(1-i/5))}
 RP.zf=hart||!RP.zf?fov:RP.zf+(fov-RP.zf)*Math.min(1,dt*4);CA.fov=RP.zf;CA.lookAt(F.x,RP.fy+zy,F.z)}
/* ---------- Bedienung ---------- */
const rpM=()=>RP.M,rpZeit=s=>Math.floor(s/60)+':'+String(Math.floor(s%60)).padStart(2,'0');
function rpAuffe(von){if(!rpDa())return;RQ9.neu=1;const N=rpN();if(!RQ9.N||N.length!==RQ9.N.length||JSON.stringify(look())!==RQ9.sig){toast('Für diese Fahrt gibt es kein Replay');return}
 const F=RQ9.F,o=B;RP={F,N,t:F[0].t,an:1,v:1,k:'auto',von,B0:o,T0:T,z0:time,cam:{...cam},M:RQ9.E.filter(e=>e.k==='t'&&e.t>=F[0].t),ei:0,L:rpRegie(F),a:B.ph+2.4,e:.2,d:pt?6.5:5,p:new Map,sp:1,aus:0};
 B={...o,P:new V3,cb:{p:new V3,v:new V3,a:0,r:0},cr:{p:new V3,v:new V3,a:0,r:0},tw:o.tw.map(()=>0),safe:0,tr:-1,bxA:0};mode='replay';hush();$('over').hidden=$('hud').hidden=$('pad').hidden=true;$('pops').replaceChildren();$('toast').hidden=true;if(ghM)ghM.visible=false;SK.visible=false;for(const q of pa)if(q)q.t=9;$('rp').hidden=false;$('rp').classList.remove('aus');rpBild();rpSetz(RP.t);stream()}
function rpZu(){if(!RP)return;const r=RP;RP=null;hush();SK.visible=true;B=r.B0;T=r.T0;time=r.z0;Object.assign(cam,r.cam);RQ9.neu=1;mode=r.von;$('rp').hidden=true;$('over').hidden=false;if(mode==='pause')$('hud').hidden=false;joint.on=0;rdT.on=0;stream();draw(0)}
function rpSpr(t){const F=RP.F;RP.t=clamp(t,F[0].t,F[F.length-1].t);RP.sp=1;RP.rd=null;RP.ei=RQ9.E.findIndex(e=>e.t>=RP.t);if(RP.ei<0)RP.ei=RQ9.E.length;for(const q of pa)if(q)q.t=9;$('rpn').textContent='';rpSetz(RP.t);if(!W.open){let a=B.s;for(const c of[...chunks.keys()])if(Math.abs(c*CH-a)>420)drop(c);stream()}}
function rpAn(x){RP.an=x;if(x&&RP.t>=RP.F[RP.F.length-1].t-.05)rpSpr(RP.F[0].t);if(!x)hush();rpBild()}
function rpTrick(r){const L=rpM().map(e=>e.t-1.6),t=RP.t;const q=r>0?L.find(x=>x>t+.15):[...L].reverse().find(x=>x<t-.9);rpSpr(q==null?r>0?t+5:RP.F[0].t:q)}
function rpBild(){const F=RP.F,a=F[0].t,n=F[F.length-1].t-a;$('rpk').innerHTML=RPC.map(c=>`<button data-c="${c[0]}" class="${RP.k===c[0]?'on':''}" aria-pressed="${RP.k===c[0]}">${c[1]}</button>`).join('');$('rpp').setAttribute('aria-label',RP.an?'Pause':'Abspielen');$('rpp').innerHTML=RP.an?'<svg viewBox="0 0 24 24"><path d="M5 3h5v18H5zM14 3h5v18h-5z"/></svg>':'<svg viewBox="0 0 24 24"><path d="M6 3l15 9-15 9z"/></svg>';$('rpv').textContent=({.25:'¼',.5:'½',1:'1',2:'2'})[RP.v]+'×';$('rpm').innerHTML=rpM().map(e=>`<i class="${e.f?'f':''}" style="left:${((e.t-a)/n*100).toFixed(2)}%"></i>`).join('');$('rpr').max=n.toFixed(2)}
function rpFrame(raw){const F=RP.F,e=F[F.length-1].t;if(RP.an&&!RP.zi){const v=RP.t+raw*RP.v;while(RP.ei<RQ9.E.length&&RQ9.E[RP.ei].t<=v){const q=RQ9.E[RP.ei++];if(q.k==='s'&&!B.zz)snd(q.n,q.v);else if(q.k==='p')puff(q.n,q.v,q.c);else if(q.k==='t'){$('rpn').textContent=q.n+(q.p?'  +'+num(q.p):'');RP.nt=RP.t+2}}RP.t=v;if(v>=e){RP.t=e;rpAn(0)}}if(RP.nt&&(RP.t>RP.nt||RP.t<RP.nt-4)){$('rpn').textContent='';RP.nt=0}
 if(rpSetz(RP.t))RP.sp=1;const x=RP.t-F[0].t;if(!RP.zi)$('rpr').value=x;$('rpt').textContent=rpZeit(x)+' / '+rpZeit(e-F[0].t);$('rpr').setAttribute('aria-valuetext',rpZeit(x));
 if(rg){const o=RP.an&&B.g&&!B.dead&&!S.mute;rg.gain.value=o?clamp(B.v/15,0,1)*.12:0;rg.f.frequency.value=190+B.v*16;if(wg)wg.gain.value=RP.an&&!S.mute?clamp(B.v/16,0,1)*(B.g?.035:.09):0}draw(RP.an?raw*RP.v:.0001)}
function rpTast(e){if(!RP)return;const c=e.code;if(c==='Tab'||e.ctrlKey||e.metaKey)return;e.stopImmediatePropagation();if((c==='Space'||c==='Enter')&&e.target.closest?.('#rp button'))return;if(/^(Arrow|Space|Escape|Key|Digit|Enter)/.test(c))e.preventDefault();if(c==='Escape'||c==='KeyP')return RP.aus?rpAus(0):rpZu();if(c==='Space'&&!e.repeat)return rpAn(RP.an?0:1);if(c==='ArrowLeft')return rpSpr(RP.t-2);if(c==='ArrowRight')return rpSpr(RP.t+2);if(e.repeat)return;if(c==='ArrowUp')return rpTrick(-1);if(c==='ArrowDown')return rpTrick(1);if(c==='KeyV')return rpKam(RPC[(RPC.findIndex(q=>q[0]===RP.k)+1)%RPC.length][0]);if(c==='KeyT')return rpTempo();if(c==='KeyU')return rpAus(!RP.aus);const n=/^Digit([1-8])$/.exec(c);if(n)rpKam(RPC[n[1]-1][0])}
function rpKam(k){if(k==='frei'&&RP.k!=='frei'){const F=B.dead?B.cr.p:B.P,x=CA.position.x-F.x,z=CA.position.z-F.z,y=CA.position.y-F.y-.9;RP.a=Math.atan2(x,z);RP.d=clamp(Math.hypot(x,y,z),2.5,14);RP.e=clamp(Math.asin(clamp(y/RP.d,-1,1)),-.2,1.4)}RP.k=k;RP.sp=k!=='frei';RP.rd=null;rpBild();$('rpk').querySelector('.on')?.scrollIntoView({block:'nearest',inline:'center'})}
function rpTempo(){RP.v={1:.5,.5:.25,.25:2,2:1}[RP.v];rpBild()}
function rpAus(x){RP.aus=x;$('rp').classList.toggle('aus',!!x)}
addEventListener('keydown',rpTast,true);
$('rpx').onclick=rpZu;$('rpp').onclick=()=>rpAn(RP.an?0:1);$('rpa').onclick=()=>rpTrick(-1);$('rpb').onclick=()=>rpTrick(1);$('rpv').onclick=rpTempo;$('rpo').onclick=()=>rpAus(1);$('rpk').onclick=e=>{const b=e.target.closest('[data-c]');if(b)rpKam(b.dataset.c)};
$('rpr').oninput=e=>{RP.zi=1;rpSpr(RP.F[0].t+ +e.target.value)};for(const n of['change','pointerup','pointercancel'])$('rpr').addEventListener(n,()=>{if(RP)RP.zi=0});
/* Ziehen dreht die Kamera, zwei Finger oder das Mausrad holen den Fahrer heran */
{const f=$('rp'),los=e=>{if(!RP)return;RP.p.delete(e.pointerId)};f.addEventListener('pointerdown',e=>{if(!RP||e.target.closest('button,input,#rpu'))return;RP.p.set(e.pointerId,[e.clientX,e.clientY,0])});
 f.addEventListener('pointermove',e=>{const o=RP&&RP.p.get(e.pointerId);if(!o)return;const n=[e.clientX,e.clientY,o[2]+Math.abs(e.clientX-o[0])+Math.abs(e.clientY-o[1])];if(n[2]>8||RP.p.size>1){if(RP.k!=='frei')rpKam('frei');if(RP.p.size===1){RP.a-=(n[0]-o[0])*.008;RP.e=clamp(RP.e+(n[1]-o[1])*.005,-.2,1.4)}else{const q=[...RP.p].find(([k])=>k!==e.pointerId)[1],D=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);RP.d=clamp(RP.d*D(o,q)/Math.max(20,D(n,q)),2.2,16)}}RP.p.set(e.pointerId,n)});
 f.addEventListener('pointerup',e=>{const o=RP&&RP.p.get(e.pointerId);if(o&&o[2]<8&&RP.aus)rpAus(0);los(e)});f.addEventListener('pointercancel',los);f.addEventListener('wheel',e=>{if(!RP||e.target.closest('#rpu'))return;if(RP.k!=='frei')rpKam('frei');RP.d=clamp(RP.d*Math.exp(e.deltaY*.001),2.2,16)},{passive:true})}
