/* ---------- Mehrspieler mit Freunden ----------
   Jeder Spieler hat einen festen Code. Wer den Code eines anderen eingibt, schickt eine Anfrage. Erst wenn der andere annimmt, sehen sich beide.
   Die Geräte reden direkt miteinander, ein öffentlicher Vermittler (PeerJS) stellt nur den Kontakt her. In der privaten Version auf claude.ai läuft es über den Raum der Seite.
   Jede Freundschaft hat ein gemeinsames Geheimnis. Beide beweisen beim Verbinden, dass sie es kennen, ohne es zu verraten */
const NV=3,NAB='ABCDEFGHJKMNPQRSTUVWXYZ23456789',NPR='slopestorm-',nZu=n=>[...crypto.getRandomValues(new Uint8Array(n))].map(b=>NAB[b%31]).join(''),
 nId=s=>{s=String(s).toUpperCase().replace(/[^A-Z0-9]/g,'');return s.length===8&&[...s].every(c=>NAB.includes(c))?s:''},nCo=i=>i.slice(0,4)+'-'+i.slice(4),
 nNa=s=>String(s??'').replace(/[^\p{L}\p{N} ._-]/gu,'').replace(/\s+/g,' ').trim().slice(0,14),nTk=t=>typeof t==='string'&&/^[A-Z0-9]{24}$/.test(t);
/* SHA-256, denn crypto.subtle fehlt auf manchen Seiten */
const nSha=(()=>{const K=[],H=[];for(let p=2;K.length<64;p++){let o=1;for(let i=2;i*i<=p;i++)if(p%i===0){o=0;break}if(o){const f=x=>(x-Math.floor(x))*4294967296|0;if(H.length<8)H.push(f(Math.sqrt(p)));K.push(f(Math.cbrt(p)))}}
 return s=>{const b=[...new TextEncoder().encode(s)],l=b.length*8,h=[...H],r=(x,n)=>x>>>n|x<<32-n;b.push(128);while(b.length%64!==56)b.push(0);for(let i=7;i>=0;i--)b.push(i>3?0:l>>>i*8&255);
  for(let o=0;o<b.length;o+=64){const w=[];for(let i=0;i<64;i++)if(i<16)w[i]=b[o+i*4]<<24|b[o+i*4+1]<<16|b[o+i*4+2]<<8|b[o+i*4+3];else{const x=w[i-15],y=w[i-2];w[i]=w[i-16]+(r(x,7)^r(x,18)^x>>>3)+w[i-7]+(r(y,17)^r(y,19)^y>>>10)|0}
   let[a,q,c,d,e,f,g,j]=h;for(let i=0;i<64;i++){const t=j+(r(e,6)^r(e,11)^r(e,25))+(e&f^~e&g)+K[i]+w[i]|0,u=(r(a,2)^r(a,13)^r(a,22))+(a&q^a&c^q&c)|0;j=g;g=f;f=e;e=d+t|0;d=c;c=q;q=a;a=t+u|0}[a,q,c,d,e,f,g,j].forEach((v,i)=>h[i]=h[i]+v|0)}
  return h.map(v=>(v>>>0).toString(16).padStart(8,'0')).join('')}})();
/* Liste der Freunde im Spielstand, bei jedem Laden geprüft: f Freunde, o gesendete Anfragen, r offene Anfragen an mich, b blockiert */
function nS(){let d=S.net;if(d&&d.ok9)return d;const L=(a,g)=>{const s=new Set;return(Array.isArray(a)?a:[]).filter(q=>q&&nId(q.i)===q.i&&nTk(q.t)&&!s.has(q.i)&&s.add(q.i)).slice(0,g).map(q=>({i:q.i,n:nNa(q.n)||nCo(q.i),t:q.t}))};
 if(!d||typeof d!=='object')d={};d={i:nId(d.i||'')||nZu(8),n:nNa(d.n),on:d.on?1:0,f:L(d.f,60).map(q=>({...q,...nFx((Array.isArray(d.f)?d.f:[]).find(x=>x&&x.i===q.i))})),o:L(d.o,20),r:L(d.r,20),b:(Array.isArray(d.b)?d.b:[]).filter(i=>nId(i)===i).slice(0,200)};Object.defineProperty(d,'ok9',{value:1});S.net=d;return d}
/* Was über einen Freund gespeichert bleibt: s Favorit, z zuletzt gesehen, g gemeinsame Fahrten, p sein Profil */
const nPro=p=>{if(!p||typeof p!=='object')return null;const z=(v,m)=>Number.isFinite(v)&&v>=0?Math.min(m,Math.round(v)):0;return{s:z(p.s,999),f:z(p.f,1e9),v:z(p.v,9999),b:(Array.isArray(p.b)?p.b:[]).slice(0,60).map(q=>z(q,36e5))}},
 nFx=q=>({s:q.s?1:0,z:Number.isFinite(q.z)&&q.z>0?Math.min(q.z,Date.now()):0,g:q.g>0?Math.min(9999,q.g|0):0,p:nPro(q.p)}),
 /* eigenes Profil: Sterne, Follower, viral, Bestzeiten je Strecke in Hundertsteln */
 nPf=()=>({k:'pf',s:Object.values(S.best).reduce((a,b)=>a+(b&&b.st||0),0),f:FN.fol|0,v:FN.vi|0,b:TR.map((t,i)=>!t.day&&S.best[i]&&S.best[i].time?Math.round(S.best[i].time*100):0)});
const nF=i=>nS().f.find(q=>q.i===i),nWeg=(L,i)=>{const k=L.findIndex(q=>q.i===i);if(k>=0)L.splice(k,1)};
/* Verbindungen: NC alle offenen, NL je Freund die geprüfte */
let NTZ=null,NZ='',NC=new Set,NL=new Map,nWa=new Map,nSq=0,nLt=0,nStT='',nR=null,nTo=null,nBn=null;
const nOn=()=>!!NTZ&&NZ==='da';
function nVer(c){if(c.zu)return;c.zu=1;NC.delete(c);if(NL.get(c.i)===c){NL.delete(c.i);const f9=nF(c.i);if(f9&&c.ok){f9.z=Date.now();save()}nRigWeg(c);if(nOn()&&c.ok)nInfo(c.n+' ist offline');if(nR)nRaus(c.i)}try{c.close()}catch(e){}nUi()}
const nSend=(c,o)=>{if(!c.zu)try{c.send(o)}catch(e){nVer(c)}},nAn=(o,w)=>{for(const c of NL.values())if(!w||c.st&&c.st.w===w)nSend(c,o)};
/* c: {send,close,mir (ich habe angerufen),i (Code des anderen)} */
function nNeuC(c){c.t0=performance.now();c.z=nZu(16);c.mz=0;c.mt=0;c.B=[];NC.add(c);nSend(c,{k:'hi',v:NV,i:nS().i,n:nS().n,z:c.z})}
const nBe=(c,t)=>nSend(c,{k:'be',h:nSha(t+'|'+c.rz+'|'+nS().i)});
function nHoer(c,o){if(c.zu||!o||typeof o!=='object'||Array.isArray(o))return;/* Wer viel zu viel schickt, fliegt raus */const T0=performance.now();if(T0-c.mt>1000){c.mt=T0;c.mz=0}if(++c.mz>150)return nVer(c);
 const d=nS(),i=c.i;
 if(o.k==='hi'){if(c.hi||nId(o.i)!==i||i===d.i||d.b.includes(i)||typeof o.z!=='string'||!/^[A-Z0-9]{16}$/.test(o.z))return nVer(c);c.hi=1;c.rz=o.z;c.n=nNa(o.n)||nCo(i);const f=nF(i),a=d.o.find(q=>q.i===i);
  if(o.v!==NV){if((f||a)&&!c.v9){c.v9=1;nWa.set(i,{alt:1,z:Date.now()+6e4,n:9});nInfo(c.n+' hat eine andere Spielversion. Ladet beide die neueste')}return nVer(c)}
  if(f){f.n=c.n;save();nBe(c,f.t)}else if(a){a.n=c.n;save();nSend(c,{k:'an',t:a.t});nBe(c,a.t);nUi()}return}
 if(!c.hi)return;
 if(o.k==='be'){const f=nF(i),a=d.o.find(q=>q.i===i),q=f||a;if(!q){if(!d.r.some(r=>r.i===i))nSend(c,{k:'un'});return}if(typeof o.h!=='string'||o.h!==nSha(q.t+'|'+c.z+'|'+i))return;if(!f){nWeg(d.o,i);d.f.push({i,n:c.n,t:a.t});save();nInfo(c.n+' hat deine Anfrage angenommen!');snd('win')}if(d.r.some(r=>r.i===i)){nWeg(d.r,i);save();nUi()}if(!c.ok)nLive(c);return}
 if(o.k==='an'){if(!nTk(o.t))return;const f=nF(i),a=d.o.find(q=>q.i===i);if(f&&f.t===o.t)return nBe(c,f.t);
  if(a){/* Beide haben sich gleichzeitig gefragt, dann sind sie Freunde. Es gilt das Geheimnis vom kleineren Code */const t=d.i<i?a.t:o.t;nWeg(d.o,i);nWeg(d.r,i);d.f.push({i,n:c.n,t});save();nBe(c,t);return nUi()}
  const r=d.r.find(q=>q.i===i);if(r){r.t=o.t;r.n=c.n}else{if(d.r.length>=20)return;d.r.push({i,n:c.n,t:o.t});nBanner(c.n+' möchte dein Freund sein',[['Annehmen',()=>nJa(i)],['Später',()=>{}]]);snd('coin')}save();return nUi()}
 if(o.k==='no'){if(d.o.some(q=>q.i===i)){nWeg(d.o,i);save();nInfo(c.n+' hat die Anfrage abgelehnt');nUi()}return}
 if(o.k==='un'){if(nF(i)&&!c.ok)nWa.set(i,{un:1,z:Date.now()+3e5,n:9});return nUi()}
 /* Ab hier nur noch geprüfte Freunde */if(!c.ok||NL.get(i)!==c)return;
 if(o.k==='p')return nPose(c,o);
 if(o.k==='pf'){const f=nF(i),p=nPro(o);if(!f||!p)return;/* Rekord verloren? */const a=f.p;f.p=p;save();if(a)for(let t=0;t<TR.length;t++){const m=S.best[t]&&S.best[t].time,n=p.b[t];if(m&&n&&n<a.b[t]&&n<m*100&&a.b[t]>=m*100){nInfo(c.n+' war auf '+TR[t].n+' schneller als du: '+fmt(n/100));break}}return nUi()}
 if(o.k==='st'){const w=String(o.w||'').slice(0,24);if(!/^(O|T\d{1,2}([@-]\d{1,8})?)?$/.test(w))return;const L={};if(o.l&&typeof o.l==='object')for(const k of Object.keys(o.l).slice(0,120))if(/^[a-z][a-z0-9]{0,4}$/i.test(k)){const v=o.l[k];if(Number.isInteger(v)&&v>=-1&&v<1000)L[k]=v;else if(k==='t1'&&typeof v==='string')L[k]=nNa(v)}
  const mx=Number.isInteger(o.x)&&o.x>=0&&o.x<=11?o.x:0,lk=mx+JSON.stringify(L);if(c.st&&c.st.w!==w){c.B=[];if(nR)nR.los&&w!==nR.w&&nRaus(i)}if(!c.st||c.st.lk!==lk)c.neu=1;c.st={w,l:L,x:mx,lk,o:['menu','haus','map','weg'].includes(o.o)?o.o:''};return nUi()}
 if(o.k==='ein'){if(!c.st||!c.st.w)return;if(T0-(c.te||-1e5)<8000)return;c.te=T0;nBanner(c.n+' lädt dich ein: '+nOrt(c.st),[['Mitfahren',()=>nMit(i)],['Später',()=>{}]]);return snd('coin')}
 if(o.k==='em'){if(!(o.e>=0&&o.e<NEM.length)||T0-(c.tg||-1e5)<700)return;c.tg=T0;return nGruss(c,o.e|0)}
 if(o.k==='weg'){nWeg(d.f,i);save();nInfo(c.n+' hat die Freundschaft beendet');c.ok=0;return nVer(c)}
 if(typeof o.k==='string'&&o.k[0]==='r')nRenn(c,o)}
function nLive(c){const a=NL.get(c.i);if(a&&a!==c&&!a.zu){/* Doppelt verbunden: Haben beide gleichzeitig angerufen, bleibt der Anruf vom kleineren Code. Sonst gilt der neuere */const g=Math.abs(a.t0-c.t0)<1e4&&!!a.mir!==!!c.mir,mk=x=>!!x.mir===(nS().i<x.i);if(g&&mk(a)){c.ok=0;return nVer(c)}a.ok=0;nVer(a)}
 c.ok=1;NL.set(c.i,c);nWa.delete(c.i);const f=nF(c.i);if(f){nBe(c,f.t);f.z=Date.now();save()}nSend(c,nPf());nStT='';nStand();nInfo(c.n+' ist online');nUi()}
/* ---------- Vermittler ---------- */
function nStart(){const d=nS();if(NTZ||!d.on||!d.n)return;NZ='geht';nUi();const n=NTZ={};let r=0;const peer=()=>{if(NTZ!==n)return;if(!window.Peer||!window.RTCPeerConnection){NZ='nie';return nUi()}
  const P=n.P=new window.Peer(NPR+d.i,{debug:0,...(window.NETZ||{})}),auf=(k,mir)=>{const c={i:nId(k.peer.slice(NPR.length)),mir,send:o=>{const b=k.dataChannel;if(k.open&&!(o.k==='p'&&b&&b.bufferedAmount>6e4))k.send(o)},close:()=>k.close()};if(!k.peer.startsWith(NPR)||!c.i||nS().b.includes(c.i)||NC.size>40)return k.close();
   k.on('open',()=>{clearTimeout(k.uh);if(NTZ!==n)return k.close();if(mir)nWa.set(c.i,{z:Date.now()+3e4,n:1});nNeuC(c)});k.on('data',o=>nHoer(c,o));k.on('close',()=>nVer(c));k.on('error',()=>nVer(c));k.on('iceStateChanged',s=>{if(s==='failed'||s==='closed')nVer(c)})};
  P.on('open',()=>{if(NTZ!==n)return;NZ='da';r=0;for(const k of nWa.values())if(!k.un)k.z=0;nTakt();nUi()});P.on('connection',k=>auf(k,0));
  P.on('disconnected',()=>{if(NTZ===n&&!P.destroyed){if(NZ==='da')NZ='geht';nUi();setTimeout(()=>{if(NTZ===n&&!P.destroyed)try{P.reconnect()}catch(e){}},2e3+Math.min(3e4,1e3*2**r++))}});
  P.on('error',e=>{if(NTZ!==n)return;if(e.type==='peer-unavailable'){const i=nId(String(e.message).split(NPR)[1]?.slice(0,8)||'');if(i)nAus(i);return}if(e.type==='unavailable-id')NZ='doppelt';else if(e.type==='browser-incompatible'){NZ='nie';return nUi()}else if(e.type==='network'||e.type==='server-error'||e.type==='socket-error'||e.type==='socket-closed')NZ='netz';if(P.destroyed||e.type==='unavailable-id'){try{P.destroy()}catch(x){}setTimeout(peer,Math.min(6e4,4e3*2**r++))}nUi()});
  n.ruf=i=>{const k=P.connect(NPR+i,{reliable:true,serialization:'json'});if(!k)return;/* Der andere ist da, aber die Netze lassen keine Leitung zu */k.uh=setTimeout(()=>{const w=nWa.get(i);if(!k.open&&w&&!w.aus){w.nat=1;w.z=Date.now()+6e4;nUi()}k.close()},2e4);auf(k,1)};n.zu=()=>P.destroy()};
 const raum=async()=>{let R9=null;try{R9=await window.claude.use('room')}catch(e){}if(NTZ!==n)return;if(!R9)return peer();const m=new Map,le=new Map;/* Alle, die diese Seite gerade offen haben */
  const neu=(p,i,mir)=>{const c={i,mir,send:o=>{if(o.k==='p'){if(n.pq!==o.q){n.pq=o.q;R9.presence({p:o}).catch(()=>{})}}else R9.emit('m',{a:p,d:o}).catch(()=>{})},close:()=>m.get(p)===c&&m.delete(p)};m.set(p,c);nNeuC(c);return c},wer=p=>nId(String(p.presence?.sl||''));
  const u=[R9.on('m',q=>{const x=q.data;if(q.sameTab||!x||typeof x!=='object')return;const ich=R9.peers().find(p=>p.sameTab),p=R9.peers().find(p=>p.peer===q.peer);if(!ich||x.a!==ich.peer||!p)return;const i=wer(p);if(!i||i===nS().i||nS().b.includes(i))return;nHoer(m.get(q.peer)||neu(q.peer,i,0),x.d)}),
   R9.onPeers(x=>{for(const p of x.left){const c=m.get(p.peer);if(c)nVer(c);le.delete(p.peer)}for(const p of x.updated){const c=m.get(p.peer),o=p.presence&&p.presence.p;if(c&&c.ok&&o&&le.get(p.peer)!==o.q){le.set(p.peer,o.q);nHoer(c,o)}}}),
   R9.onConnection(o=>{if(NTZ!==n)return;NZ=o?'da':'geht';if(o)nTakt();nUi()})];R9.presence({sl:d.i}).catch(()=>{});
  n.ruf=i=>{const p=R9.peers().find(p=>!p.sameTab&&wer(p)===i);if(!p)return nAus(i);if(!m.has(p.peer))neu(p.peer,i,1)};n.zu=()=>{u.forEach(f=>f());R9.presence({sl:null,p:null}).catch(()=>{})}};
 window.claude&&typeof window.claude.use==='function'?raum():peer()}
function nStop(){const n=NTZ;NTZ=null;NZ='';for(const c of[...NC]){c.ok=0;nVer(c)}NC.clear();NL.clear();nWa.clear();nR=null;nBanner();try{n&&n.zu&&n.zu()}catch(e){}nUi()}
function nAus(i){const w=nWa.get(i)||{n:0};w.aus=1;w.nat=0;w.n++;w.z=Date.now()+Math.min(6e4,12e3*w.n);nWa.set(i,w);nUi()}
/* Alle paar Sekunden: Freunde anrufen, die noch nicht verbunden sind, und Anfragen zustellen */
function nTakt(){if(!nOn()||!NTZ.ruf)return;const d=nS(),t=Date.now(),da=i=>[...NC].some(c=>c.i===i&&(c.ok||performance.now()-c.t0<9e3||d.o.some(q=>q.i===i)));let k=0;for(const q of[...d.f,...d.o]){if(k>5)break;if(da(q.i))continue;const w=nWa.get(q.i);if(w&&w.z>t)continue;k++;nWa.set(q.i,{...w,un:0,z:t+25e3,n:w?w.n:0});NTZ.ruf(q.i)}
 /* Leitungen ohne geprüfte Freundschaft nicht ewig offen lassen */for(const c of[...NC])if(!c.ok&&performance.now()-c.t0>(d.o.some(q=>q.i===c.i)||d.r.some(q=>q.i===c.i)?3e5:15e3))nVer(c)}
setInterval(()=>{if(NTZ){nTakt();nStand()}},3000);
/* ---------- Anfragen ---------- */
function nJa(i){const d=nS(),r=d.r.find(q=>q.i===i);if(!r)return;if(d.f.length>=60)return nInfo('Deine Freundesliste ist voll');nWeg(d.r,i);nWeg(d.o,i);nWeg(d.f,i);d.f.push({i,n:r.n,t:r.t});save();nWa.delete(i);const c=[...NC].find(c=>c.i===i&&c.hi);if(c)nBe(c,r.t);nInfo('Du bist jetzt mit '+r.n+' befreundet');nTakt();nUi()}
function nNein(i,b){const d=nS();nWeg(d.r,i);if(b&&!d.b.includes(i))d.b.push(i);save();for(const c of[...NC])if(c.i===i){nSend(c,{k:'no'});setTimeout(()=>nVer(c),300)}nUi()}
function nEnde(i){const d=nS();nWeg(d.f,i);nWeg(d.o,i);save();for(const c of[...NC])if(c.i===i){if(c.ok)nSend(c,{k:'weg'});c.ok=0;setTimeout(()=>nVer(c),300)}nUi()}
function nFrage(s){const d=nS(),i=nId(s);if(!i)return'Der Code hat 8 Zeichen, zum Beispiel K7MX-2PQR';if(i===d.i)return'Das ist dein eigener Code';if(nF(i))return'Ihr seid schon Freunde';if(d.r.some(q=>q.i===i)){nJa(i);return''}if(d.o.some(q=>q.i===i))return'Die Anfrage ist schon unterwegs';if(d.o.length>=20)return'Es sind schon 20 Anfragen offen';const k=d.b.indexOf(i);if(k>=0)d.b.splice(k,1);d.o.push({i,n:nCo(i),t:nZu(24)});save();nWa.delete(i);nTakt();nUi();return''}
/* ---------- Wo bin ich? ---------- */
const nWelt=()=>{if(!W||BT||hOn||mode==='menu'||mode==='build'||mode==='garage'||CO)return'';if(cur.open)return'O';const i=TR.indexOf(cur);return i<0||cur.map?'':'T'+i+(cur.day?'@'+cur.day:cur.len?'':'-'+W.sd)},nOrt=s=>{if(s.w==='O')return'Oberwelt';const t=TR[+(/^T(\d+)/.exec(s.w)||[])[1]];return t?t.n:{haus:'zu Hause',map:'auf einer eigenen Map',weg:'im Contest'}[s.o]||'im Menü'};
function nStand(){if(!NL.size)return;const w=nWelt(),o={k:'st',w,o:w?'':hOn?'haus':CO?'weg':cur&&cur.map&&mode!=='menu'?'map':'menu'};if(w||!nStT){const l=look();o.x=l.mx|0;delete l.mx;o.l=l}else{const a=JSON.parse(nStT);o.x=a.x;o.l=a.l}const s=JSON.stringify(o);if(s===nStT)return;nStT=s;nAn(o)}
/* ---------- Haltung übertragen ----------
   Geschickt werden die fertigen Stellungen von Bike und Körper, 20-mal pro Sekunde. So kommen Whips, Flips und Stürze genau so an, wie der andere sie fährt */
const nTeile=()=>[root,bk,frm,bar,crank,wf,wr,sw,wrw,wfw,man,...man.children.filter(c=>c!==MP.sk),...HGR],nKl=(v,s)=>Math.max(-32767,Math.min(32767,Math.round(v*s)))||0,nBM=[0,1,2,4,5,6,8,9,10,12,13,14];
function nPack(){const L=nTeile(),u=new ArrayBuffer(14+L.length*14+NBN*24),v=new DataView(u);let p=0;for(const k of['x','y','z']){v.setFloat32(p,B.P[k],true);p+=4}v.setUint16(p,L.length,true);p+=2;
 L.forEach((o,i)=>{const e=i===0||i===10,q=o.quaternion;for(const k of['x','y','z']){v.setInt16(p,nKl(o.position[k]-(e?B.P[k]:0),e?1000:8000),true);p+=2}for(const k of['x','y','z','w']){v.setInt16(p,nKl(q[k],32767),true);p+=2}});const m=MP.sk.skeleton.boneMatrices;for(let b=0;b<NBN;b++)for(const j of nBM){v.setInt16(p,nKl(m[b*16+j],j>11?6000:16000),true);p+=2}
 return btoa(String.fromCharCode(...new Uint8Array(u)))}
function nPose(c,o){if(typeof o.d!=='string'||o.d.length>3000||!Number.isFinite(o.t)||!Number.isFinite(o.s)||!c.st||!c.st.w)return;let u;try{u=Uint8Array.from(atob(o.d),x=>x.charCodeAt(0))}catch(e){return}if(u.length<14)return;const v=new DataView(u.buffer),n=v.getUint16(12,true);if(n>60||u.length!==14+n*14+NBN*24)return;const P=[0,4,8].map(k=>v.getFloat32(k,true));if(!P.every(x=>Math.abs(x)<2e4))return;
 const N=new Float32Array(n*7),M=new Float32Array(NBN*12);let p=14;for(let i=0;i<n;i++){const s=i===0||i===10?1000:8000;for(let j=0;j<7;j++){N[i*7+j]=v.getInt16(p,true)/(j<3?s:32767);p+=2}}for(let i=0;i<M.length;i++){M[i]=v.getInt16(p,true)/(i%12>8?6000:16000);p+=2}
 const jt=performance.now(),d=jt-o.t,L=c.B;if(c.of==null||Math.abs(d-c.of)>3000){c.of=d;L.length=0}else c.of=d<c.of?d:c.of+(d-c.of)*.01;if(L.length&&o.t<=L[L.length-1].t)return;L.push({t:o.t,P,N,M,n});if(L.length>12)L.shift();c.s=o.s;c.lp=jt}
/* ---------- Der andere im Bild ---------- */
const nMax=OFW?8:4;let nBz=0;
function nRigWeg(c){const r=c.rig;c.rig=null;if(!r)return;if(r.G.parent)r.G.parent.remove(r.G);r.G.traverse(q=>{if(q.geometry)q.geometry.dispose()});r.S.material.map.dispose();r.S.material.dispose();for(const k of['uJ','uL','uP'])r.U[k].value&&r.U[k].value.dispose&&r.U[k].value.dispose();r.sk.material.dispose()}
function nBau(c){nRigWeg(c);c.neu=0;c.tb=performance.now();const b0=B,t0=TRY,l0=LEI,m0=mode,j0=MB.uni.uJ.value,J0={...joint},E0={...snv};mode='play';LEI=null;MB.uni.uJ.value=null;if(j0)j0.dispose();try{c.rig=rMach({id:c.n,mx:c.st.x,l:c.st.l,tr:[],nz:1},0)}catch(e){c.neu=0;console.warn('Fahrer',e)}finally{rBau=0;Object.assign(joint,J0,{on:0});Object.assign(snv,E0);rdT.on=0;TRY=t0;LEI=l0;mode=m0;buildBiker();B=b0;place();if(!W.open)W.scan(B.s)}}
const nQ0=new THREE.Quaternion,nQ1=new THREE.Quaternion;
function nZeig(c){const L=c.B,r=c.rig,G=r.G;if(!L.length)return G.visible=false;const t=performance.now()-c.of-130;while(L.length>2&&L[1].t<=t)L.shift();const a=L[0],b=L[1]||a;let k=b===a?0:clamp((t-a.t)/(b.t-a.t),0,1.6);if(Math.hypot(a.P[0]-b.P[0],a.P[1]-b.P[1],a.P[2]-b.P[2])>12||a.n!==b.n)k=k<.99?0:1;if(a.n!==r.N.length)return G.visible=false;const e=b.n===a.n?b:a;
 G.position.set(mix(a.P[0],e.P[0],k),mix(a.P[1],e.P[1],k),mix(a.P[2],e.P[2],k));G.rotation.set(0,0,0);const d=G.position.distanceTo(CA.position);G.visible=d>.9&&d<(W.open?420:260);if(!G.visible)return;
 r.N.forEach((o,i)=>{const j=i*7,x=a.N,y=e.N;o.position.set(mix(x[j],y[j],k),mix(x[j+1],y[j+1],k),mix(x[j+2],y[j+2],k));nQ0.set(x[j+3],x[j+4],x[j+5],x[j+6]).normalize();o.quaternion.copy(nQ0).slerp(nQ1.set(y[j+3],y[j+4],y[j+5],y[j+6]).normalize(),Math.min(k,1.3))});
 const m=r.sk.skeleton.boneMatrices;for(let q=0;q<NBN;q++){for(let j=0;j<12;j++)m[q*16+nBM[j]]=mix(a.M[q*12+j],e.M[q*12+j],Math.min(k,1.2));m[q*16+3]=m[q*16+7]=m[q*16+11]=0;m[q*16+15]=1}const S0=r.sk.skeleton;if(S0.boneTexture)S0.boneTexture.needsUpdate=true;
 const M9=r.sk.material;if(M9.envMap!==MR.envMap){M9.envMap=MR.envMap;M9.envMapIntensity=MR.envMapIntensity;M9.needsUpdate=true}
 const s=r.S,z=clamp(d*.11,1.1,7),my=r.N[10].position;s.visible=d>2.6;s.scale.set(z,z/4,1);s.position.set(my.x,Math.max(2.3,my.y+2.3)+z*.12,my.z);const sh=d<45;if(r.sh!==sh){r.sh=sh;G.traverse(o=>{if(o.isMesh)o.castShadow=sh})}
 if(r.E){r.E.visible=performance.now()<r.Et;r.E.position.set(s.position.x,s.position.y+z*.24,s.position.z);r.E.scale.set(z*1.1,z*.275,1)}}
/* Läuft in jedem Bild nach der eigenen Haltung */
function nBild(){const w=NL.size?nWelt():'';if(!w){for(const c of NL.values())if(c.rig)c.rig.G.visible=false;if($('ne')&&!$('ne').hidden)nLeiste(0);return}
 const jt=performance.now();let da=0;for(const c of NL.values()){const hier=c.st&&c.st.w===w&&c.B.length&&jt-(c.lp||0)<9000;if(!hier){if(c.rig)c.rig.G.visible=false;continue}if(++da>nMax){if(c.rig)c.rig.G.visible=false;continue}
  if((!c.rig||c.neu)&&jt-nBz>700&&jt-(c.tb||-1e5)>2500&&!GON&&!B.dead){nBz=jt;nBau(c)}if(c.rig)nZeig(c)}
 nLeiste(da&&mode==='play');
 /* Mitfahren: beim Freund auftauchen, sobald seine Stelle bekannt ist */if(nTo&&mode==='play'){const c=NL.get(nTo.i);if(jt>nTo.z||!c)nTo=null;else if(c.st&&c.st.w===w&&c.B.length&&jt-c.lp<900){nTo=null;if(W.open){const q=c.B[c.B.length-1].P;oAt(q[0],q[2],B.ph);oLast=[q[0],q[2],B.ph]}else if(c.s>B.s+25){spawn(clamp(c.s-9,8,(W.fin||1e9)-30),8);ckX=1}B.safe=2;rsKam()}}
 if(jt-nLt>=48&&!GON&&[...NL.values()].some(c=>c.st&&c.st.w===w)){nLt=jt;const o={k:'p',q:++nSq,t:Math.round(jt),s:Math.round(cur.open?0:B.s),d:nPack()};nAn(o,w)}}
/* Ändert sich die Welt, soll es der andere gleich wissen */
function nMit(i){const c=NL.get(i);if(!c||!c.st||!c.st.w)return nInfo('Dein Freund fährt gerade nicht');const w=c.st.w;if(w==='O'&&!OFW)return nInfo('Die Oberwelt gibt es nur am PC');const m=/^T(\d+)(?:([@-])(\d+))?$/.exec(w),t=m&&TR[+m[1]];if(m&&(!t||t.open||m[2]==='@'&&+m[3]!==t.day))return nInfo('Diese Strecke habt ihr nicht beide');
 const f9=nF(i);if(f9){f9.g=(f9.g||0)+1;save()}nRWeg();if(phOn)phone(false);nTo={i,z:performance.now()+9e4};if(nWelt()===w){$('over').hidden=true;if(mode==='pause'){$('pad').hidden=$('hud').hidden=false;mode='play';audio()}return}if(w==='O')welt();else{nSd=m[2]==='-'?+m[3]:0;play(t);nSd=0}setTimeout(nStand,400)}
/* ---------- Grüße ---------- */
const NEM=['Servus!','Mir nach!','Stark!','Nochmal!','Warte kurz','Gutes Rennen!'];let nEo=0;
function nGruss(c,e){const r=c.rig,t=performance.now();if(r&&r.G.visible){if(r.E){r.G.remove(r.E);r.E.material.map.dispose();r.E.material.dispose()}r.E=nSchild(NEM[e],'#ffd21f','#17150f');r.Et=t+3200;r.G.add(r.E)}else nInfo(c.n+': '+NEM[e]);snd('coin')}
const nSchild=(s,bg,fg)=>new THREE.Sprite(new THREE.SpriteMaterial({map:cvT(512,128,(x,w,h)=>{x.font='italic 900 58px "Barlow Condensed","Arial Narrow",sans-serif';const q=x.measureText(s).width+60;x.fillStyle=bg;x.beginPath();const X0=(w-q)/2,X1=X0+q;x.moveTo(X0+44,20);x.arcTo(X1,20,X1,108,44);x.arcTo(X1,108,X0,108,44);x.arcTo(X0,108,X0,20,44);x.arcTo(X0,20,X1,20,44);x.fill();x.fillStyle=fg;x.textAlign='center';x.fillText(s,w/2,84)}),depthWrite:false,toneMapped:false,fog:false}));
function nLeiste(on){const e=$('ne');if(e.hidden===!on)return;e.hidden=!on;if(!on)nEmAuf(0)}
function nEmAuf(o=!nEo){nEo=o?1:0;$('nem').hidden=!nEo}
$('nem').innerHTML=NEM.map((t,i)=>`<button data-e="${i}">${t}</button>`).join('');
/* wie bei den anderen Knöpfen im Spiel zählt schon das Berühren, damit es auch mit dem Daumen am Stick geht */
$('ne').addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();nEmAuf()});$('nem').addEventListener('pointerdown',e=>{const b=e.target.closest('[data-e]');e.preventDefault();e.stopPropagation();if(b)nSag(+b.dataset.e)});
function nSag(e){nEmAuf(0);nAn({k:'em',e},nWelt());pop(NEM[e],1)}
addEventListener('keydown',e=>{if(e.code!=='KeyT'||e.repeat||e.ctrlKey||e.metaKey||mode!=='play'||phOn||FO||$('ne').hidden||e.target.matches?.('input,textarea'))return;nEmAuf()});
/* ---------- Rennen: alle starten gleichzeitig, der Gastgeber sammelt die Zeiten ---------- */
const nRL=()=>nR&&nR.L?nR.L.slice().sort((a,b)=>(a[2]||9e9)-(b[2]||9e9)):[],nRKann=()=>!!(cur.len&&!cur.open&&nWelt()&&[...NL.values()].some(c=>c.st&&c.st.w===nWelt()));
function nRFrag(){const w=nWelt();if(!nRKann())return;nR={h:1,w,g:[nS().i],id:nZu(6)};nAn({k:'rn',w,r:nR.id},w);nInfo('Die anderen werden gefragt. Start in 10 Sekunden');const r=nR;setTimeout(()=>{if(nR!==r||r.los)return;if(r.g.length<2){nR=null;return nInfo('Niemand wollte mitfahren')}if(nWelt()!==r.w){nAn({k:'rx',r:r.id});nR=null;return}nRGo()},10000);nUi()}
function nRGo(){const r=nR,L=r.g.map(i=>[i,i===nS().i?nS().n:NL.get(i)?.n||'?',0]);for(const i of r.g){const c=NL.get(i);if(c)nSend(c,{k:'rl',r:r.id,L})}nRStart(L)}
function nRStart(L){const r=nR;r.L=L;r.cd=performance.now()+3600;r.z=4;$('nb').hidden=true;$('over').hidden=true;if(phOn)phone(false);play(cur);r.los=1;ckX=0}
const nHalt=()=>{const r=nR;if(!r||!r.los||r.fe||!r.cd)return 0;const z=Math.ceil((r.cd-performance.now())/1000-.3);if(z!==r.z&&z>=0){r.z=z;pop(z?''+z:'Los!');if(AC&&!S.mute)tone(z?620:1240,0,z?.12:.35,.13,'square')}if(z<=0){r.cd=0;time=0;return 0}return 1};
function nRaus(i){const r=nR;if(!r)return;if(!r.los){if(!r.h&&i===r.hi)nR=null;return}const q=r.L.find(q=>q[0]===i);if(q&&!q[2])q[2]=-1;if(r.h)nRTeil();nRBild()}
const nRTeil=()=>{for(const q of nR.L){const c=NL.get(q[0]);if(c)nSend(c,{k:'rr',r:nR.id,L:nR.L})}};
function nRenn(c,o){const i=c.i,r=nR;if(typeof o.r!=='string'||!/^[A-Z0-9]{6}$/.test(o.r))return;
 if(o.k==='rn'){if(o.w!==nWelt()||!cur.len||nR&&nR.los&&!nR.fe||CO)return;nBanner(c.n+' will ein Rennen fahren',[['Mitmachen',()=>{if(nWelt()!==o.w)return;nR={hi:i,w:o.w,id:o.r};nSend(c,{k:'rj',r:o.r});nInfo('Du bist dabei. Gleich geht es los')}],['Nein',()=>{}]],9000);return snd('coin')}
 if(!r||r.id!==o.r)return;
 if(o.k==='rj'&&r.h&&!r.los&&!r.g.includes(i)){r.g.push(i);nInfo(c.n+' ist dabei');if([...NL.values()].filter(q=>q.st&&q.st.w===r.w).every(q=>r.g.includes(q.i)))nRGo();return}
 if(o.k==='rx'&&i===r.hi&&!r.los){nR=null;return nInfo('Das Rennen fällt aus')}
 const liste=L=>Array.isArray(L)&&L.length<=20&&L.every(q=>Array.isArray(q)&&nId(q[0])===q[0]&&Number.isFinite(q[2]))?L.map(q=>[q[0],nNa(q[1])||'?',q[2]]):null;
 if(o.k==='rl'&&i===r.hi&&!r.los){const L=liste(o.L);if(!L||nWelt()!==r.w){nR=null;return nSend(c,{k:'ra',r:o.r})}return nRStart(L)}
 if(o.k==='rz'&&r.h&&r.los){const q=r.L.find(q=>q[0]===i);if(q&&!q[2]&&o.z>1&&o.z<36e3){q[2]=o.z;nInfo(c.n+' ist im Ziel: '+fmt(o.z));nRTeil();nRBild()}return}
 if(o.k==='ra'&&r.h){if(!r.los){const k=r.g.indexOf(i);if(k>0)r.g.splice(k,1)}else nRaus(i);return}
 if(o.k==='rr'&&i===r.hi&&r.los){const L=liste(o.L);if(!L)return;for(const q of L){const a=r.L.find(a=>a[0]===q[0]);if(a&&!a[2]&&q[2]>0&&q[0]!==nS().i)nInfo(a[1]+' ist im Ziel: '+fmt(q[2]))}const ich=r.L.find(a=>a[0]===nS().i),z=ich&&ich[2];r.L=L;if(z){const a=L.find(a=>a[0]===nS().i);if(a)a[2]=z}nRBild()}}
/* Im Ziel */
function nRZiel(){const r=nR;if(!r||!r.los||r.fe||nWelt()!==r.w)return'';r.fe=1;const q=r.L.find(q=>q[0]===nS().i);if(q)q[2]=time;if(r.h)nRTeil();else{const c=NL.get(r.hi);if(c)nSend(c,{k:'rz',r:r.id,z:time})}return`<h3>Rennen</h3><div id="nre">${nRTab()}</div>`}
const nRTab=()=>{let p=0;const L=nRL().sort((a,b)=>(a[2]>0?a[2]:a[2]<0?9e9:8e9)-(b[2]>0?b[2]:b[2]<0?9e9:8e9));return L.map(q=>`<p class="${q[0]===nS().i?'ok':''}"><span>${q[2]>0?++p+'. ':''}${esc(q[1])}</span><b>${q[2]>0?fmt(q[2]):q[2]<0?'raus':'fährt noch'}</b></p>`).join('')};
function nRBild(){const e=$('nre');if(e)e.innerHTML=nRTab()}
/* Wer das Rennen verlässt oder neu startet, ist raus */
function nRWeg(){const r=nR;if(!r||!r.los)return;if(r.h){if(!r.fe){const q=r.L.find(q=>q[0]===nS().i);if(q)q[2]=-1}nRTeil();if(r.L.some(q=>!q[2])&&nOn())return}else if(!r.fe){const c=NL.get(r.hi);if(c)nSend(c,{k:'ra',r:r.id})}nR=null}
/* ---------- Oberfläche ---------- */
let nIt=0;function nInfo(s){const e=$('ni');e.textContent=s;e.hidden=false;clearTimeout(nIt);nIt=setTimeout(()=>e.hidden=true,3400)}
let nBt=0;function nBanner(t,A,ms=14000){const e=$('nb');clearTimeout(nBt);if(!t){e.hidden=true;return}e.innerHTML=`<b></b><div>${A.map((a,i)=>`<button data-i="${i}">${a[0]}</button>`).join('')}</div>`;e.firstChild.textContent=t;e.hidden=false;nBn=A;nBt=setTimeout(()=>e.hidden=true,ms)}
$('nb').addEventListener('click',e=>{const b=e.target.closest('[data-i]');if(!b)return;e.stopPropagation();$('nb').hidden=true;nBn[+b.dataset.i][1]()});
const nLage=()=>({geht:'Verbinde …',da:'Du bist online',doppelt:'Mit diesem Code ist schon jemand online. Ist das Spiel noch in einem anderen Fenster offen?',netz:'Kein Kontakt zum Vermittler. Ich versuche es weiter',nie:'Dieser Browser kann keinen Mehrspieler'}[NZ]||'Du bist offline');
const nRow=(n,s,A,k='')=>`<div class="nfr ${k}"><span><b translate="no">${esc(n)}</b><small>${esc(s)}</small></span><div>${A.map(([d,t,c])=>`<button data-n="${d}"${c?` class="${c}"`:''}>${t}</button>`).join('')}</div></div>`;
let nZurueck=null,nFr='',nAuf='',nLk='';
/* Link mit Code: seite#f=K7MX2PQR trägt den Code gleich ein. In eingebetteten Seiten gibt es keinen brauchbaren Link, da reicht der Code */
try{nLk=nId((/[#&]f=([A-Za-z0-9-]{8,9})/.exec(location.hash)||[])[1]||'');if(nLk)history.replaceState(null,'',location.pathname+location.search)}catch(e){}
const nLink=()=>/^https?:$/.test(location.protocol)&&window===window.top&&!window.claude?location.origin+location.pathname+'#f='+nS().i:'';
const nFarb=i=>['#e8481c','#1f8fc9','#1d8a50','#b48cff','#d99a00','#ff5f9a','#0fa3a3','#7b2fbf'][[...i].reduce((a,c)=>(a*31+c.charCodeAt(0))%997,7)%8],
 nAv=(q,on)=>`<i class="nav9${on?' on':''}" style="background:${nFarb(q.i)}" translate="no">${esc([...q.n][0]||'?').toUpperCase()}</i>`;
/* Vergleich der Bestzeiten: nur Strecken, die einer von beiden geschafft hat */
function nVgl(q){const p=q.p;if(!p)return'<small>Sobald ihr beide online seid, siehst du hier Sterne und Bestzeiten.</small>';let w=0,l=0;const L=TR.map((t,i)=>{const a=S.best[i]&&S.best[i].time?Math.round(S.best[i].time*100):0,b=p.b[i]||0;if(!t.len||t.day||!a&&!b)return'';if(a&&b)a<=b?w++:l++;return`<tr><td>${t.n}</td><td class="${a&&(!b||a<=b)?'g':''}">${a?fmt(a/100):'–'}</td><td class="${b&&(!a||b<a)?'g':''}">${b?fmt(b/100):'–'}</td></tr>`}).join('');
 return`<div class="nst"><span><b>${p.s}</b>Sterne</span><span><b>${cp(p.f)}</b>Follower</span><span><b>${p.v}</b>viral</span><span><b>${q.g||0}</b>zusammen</span></div>`+(L?`<table><tr><th>Bestzeiten</th><th>Du</th><th translate="no">${esc(q.n)}</th></tr>${L}</table>`:'')+(w+l?`<small>${w>l?'Du führst mit '+w+' zu '+l:w<l?'Du liegst '+w+' zu '+l+' zurück':'Gleichstand, '+w+' zu '+l}</small>`:'')}
function nFre(q){const on=nOn(),c=NL.get(q.i),w=nWa.get(q.i)||{},st=c&&c.st,A=[],hier=nZurueck&&nWelt();
 if(st&&st.w)A.push(['mi:'+q.i,'Mitfahren','j']);else if(c&&hier)A.push(['ei:'+q.i,'Einladen','j']);A.push(['au:'+q.i,nAuf===q.i?'Zu':'Profil']);
 const s=c?st?(st.w?'fährt: '+nOrt(st):nOrt(st)):'online':!on?'':w.alt?'hat eine andere Spielversion':w.un?'kennt dich nicht mehr. Schick eine neue Anfrage':w.nat?'online, aber eure Netze lassen keine Verbindung zu':w.aus||q.z?q.z?'zuletzt '+ago(q.z):'offline':'wird gesucht …';
 let h=`<div class="nfr ${c?'da':''}">${nAv(q,c)}<span><b translate="no">${q.s?'<u class="nfs9">★</u>':''}${esc(q.n)}</b><small>${esc(s)}</small></span><div>${A.map(([d,t,k])=>`<button data-n="${d}"${k?` class="${k}"`:''}>${t}</button>`).join('')}</div></div>`;
 if(nAuf===q.i)h+=`<div class="nfd">${nVgl(q)}<div>${nFr===q.i?`<b>Freundschaft wirklich beenden?</b><button data-n="en:${q.i}" class="x">Beenden</button><button data-n="zu:">Behalten</button>`:`${c?NEM.slice(0,4).map((t,i)=>`<button data-n="gr:${q.i}:${i}">${t}</button>`).join('')+(hier&&st&&st.w&&st.w!==nWelt()?`<button data-n="ei:${q.i}" class="j">Einladen</button>`:''):''}<button data-n="st:${q.i}">${q.s?'Kein Favorit mehr':'★ Favorit'}</button><button data-n="fr:${q.i}">Entfernen</button>`}</div></div>`;return h}
function nListe(){const d=nS();let h='';if(d.r.length)h+='<h3>Anfragen an dich</h3>'+d.r.map(q=>nRow(q.n,nCo(q.i),[['ja:'+q.i,'Annehmen','j'],['ne:'+q.i,'Ablehnen'],['bl:'+q.i,'Blockieren']])).join('');
 const r=q=>{const c=NL.get(q.i);return(c?c.st&&c.st.w?0:1:2)*2+(q.s?0:1)},frei=nZurueck&&nWelt()?d.f.filter(q=>{const c=NL.get(q.i);return c&&!(c.st&&c.st.w===nWelt())}):[];
 h+=`<h3>${NL.size?'Freunde ('+NL.size+' online)':'Freunde'}</h3>`+(d.f.length?d.f.slice().sort((a,b)=>r(a)-r(b)||(b.z||0)-(a.z||0)).map(nFre).join('')+(frei.length>1?'<button class="bt y nal" data-n="al:">Alle einladen</button>':''):'<ol class="nhi"><li>Tippe auf „Einladung teilen“ und schick sie einem Freund.</li><li>Dein Freund gibt deinen Code ein und tippt auf „Anfragen“.</li><li>Du nimmst an. Danach seht ihr euch auf jeder Strecke.</li></ol>');
 if(d.o.length)h+='<h3>Gesendet</h3>'+d.o.map(q=>{const c=[...NC].find(c=>c.i===q.i&&c.hi);return nRow(q.n,c?'Anfrage ist angekommen':'wird zugestellt, sobald ihr beide online seid',[['en:'+q.i,'Zurückziehen']])}).join('');if(d.b.length)h+=`<h3>Blockiert</h3>`+d.b.map(i=>nRow(nCo(i),'',[['fb:'+i,'Freigeben']])).join('');return h}
/* Im Ziel: Platz unter den Freunden auf dieser Strecke */
function nBest(i){if(TR[i].day)return'';const m=S.best[i]&&S.best[i].time,L=nS().f.filter(q=>q.p&&q.p.b[i]).map(q=>[q.n,q.p.b[i]/100]);if(!L.length||!m)return'';L.push([nS().n||'Du',m,1]);L.sort((a,b)=>a[1]-b[1]);return'<h3>Bestzeiten unter Freunden</h3>'+L.slice(0,5).map((q,j)=>`<p class="${q[2]?'ok':''}"><span translate="no">${j+1}. ${esc(q[0])}</span><b>${fmt(q[1])}</b></p>`).join('')}
function nUi(){const n=nS().r.length;for(const k of['nfz','phn'])if(k==='nfz'&&$(k)){$(k).hidden=!n;$(k).textContent=n}if($('nfs'))$('nfs').textContent=nKach();const e=$('nfl');if(!e)return;const h=nListe();if(e.h9!==h){e.innerHTML=h;e.h9=h}$('nfg').textContent=nLage();$('nfg').className=NZ;const r=$('nfw');if(r)r.disabled=!nRKann()||!!nR}
const nKach=()=>{const d=nS();return d.r.length?d.r.length+(d.r.length>1?' neue Anfragen':' neue Anfrage'):!d.on||!d.n?'Mit Freunden zusammen fahren':NL.size?NL.size+' online':d.f.length?d.f.length+(d.f.length>1?' Freunde':' Freund')+', gerade keiner online':'Schick deinen Code an Freunde'};
/* z: wohin es zurückgeht. Aus dem Spiel ist das die Pause */
function freunde(z){if(z!==undefined)nZurueck=z;const d=nS();nFr='';$('menu').hidden=$('hud').hidden=true;const zu=['Zurück',()=>{const f=nZurueck;nZurueck=null;f?f():menu()}];
 if(!d.on||!d.n){card(`<h2>Mit Freunden fahren</h2><p><span>Fahrt zusammen auf derselben Strecke, seht euch live und macht Rennen. Wie sollen dich deine Freunde sehen?</span></p><input id="nfn" maxlength="14" placeholder="Dein Spielername" aria-label="Dein Spielername" autocomplete="off" value="${esc(d.n)}"><span id="sim" role="status"></span><small>Nimm nicht deinen echten Namen. Zum Verbinden fragt das Spiel einen kostenlosen Vermittler im Internet (PeerJS). Danach reden eure Geräte direkt miteinander, dabei sehen sie gegenseitig ihre Internetadresse. Gib deinen Code darum nur Leuten, die du kennst.</small>`,[['Online gehen',()=>{const n=nNa($('nfn').value);if(n.length<2)return $('sim').textContent='Der Name braucht mindestens 2 Zeichen';d.n=n;d.on=1;save();nStart();freunde()}],zu]);return}
 const spiel=!!nZurueck&&cur.len&&!cur.open&&!cur.map&&!CO;
 card(`<h2>Freunde</h2><p><span>${esc(d.n)}, dein Code</span><b id="nfc">${nCo(d.i)}</b></p><span id="nfg" role="status"></span><div class="nfe"><input id="nfn" maxlength="12" placeholder="Code von einem Freund" aria-label="Code von einem Freund" autocomplete="off" autocapitalize="characters" spellcheck="false"><button class="bt y" id="nfa">Anfragen</button></div><span id="sim" role="status"></span><div id="nfl"></div>`,[['Einladung teilen',async()=>{const l=nLink(),t='Fahr mit mir Slopestorm! Mein Freundescode: '+nCo(d.i),x=tr(t)+(l?'\n'+l:'');if(navigator.share)try{return await navigator.share({text:x})}catch(e){if(e.name==='AbortError')return}let ok=0;try{await navigator.clipboard.writeText(x);ok=1}catch(e){}$('sim').textContent=ok?'Einladung kopiert! Schick sie jetzt deinem Freund':'Schreib den Code von Hand ab: '+nCo(d.i)}],['Code kopieren',async e=>{let ok=0;try{await navigator.clipboard.writeText(nCo(d.i));ok=1}catch(x){const s=getSelection(),r=document.createRange();r.selectNodeContents($('nfc'));s.removeAllRanges();s.addRange(r);try{ok=document.execCommand('copy')}catch(y){}}$('sim').textContent=ok?'Kopiert! Schick ihn jetzt deinem Freund':'Schreib den Code von Hand ab: '+nCo(d.i)}],...(spiel?[['Rennen starten',()=>{nRFrag();$('sim').textContent='Die anderen werden gefragt …';nUi()}]]:[]),['Offline gehen',()=>{d.on=0;save();nStop();freunde()}],zu]);
 if(spiel)$('a2').id='nfw';if(nLk){$('nfn').value=nCo(nLk);$('sim').textContent='Der Code aus der Einladung ist eingetragen. Tippe auf Anfragen';nLk=''}const los=()=>{const f=nFrage($('nfn').value);if(!f)$('nfn').value='';$('sim').textContent=f||'Anfrage gespeichert'};$('nfa').onclick=los;$('nfn').onkeydown=e=>{e.stopPropagation();if(e.key==='Enter')los()};
 $('nfl').onclick=e=>{const b=e.target.closest('[data-n]');if(!b)return;const[a,i]=b.dataset.n.split(':');if(a==='ja')nJa(i);if(a==='ne')nNein(i);if(a==='bl')nNein(i,1);if(a==='au'){nAuf=nAuf===i?'':i;nFr='';nUi()}if(a==='st'){const f=nF(i);f.s=f.s?0:1;save();nUi()}if(a==='gr'){const c=NL.get(i);if(c)nSend(c,{k:'em',e:+b.dataset.n.split(':')[2]});b.disabled=true;setTimeout(()=>b.disabled=false,900);$('sim').textContent='Gesendet: '+b.textContent}if(a==='al'){nStand();for(const c of NL.values())if(!(c.st&&c.st.w===nWelt()))nSend(c,{k:'ein'});b.textContent='Eingeladen';b.disabled=true}if(a==='fr'){nFr=i;nUi()}if(a==='zu'){nFr='';nUi()}if(a==='en'){nFr='';nEnde(i)}if(a==='fb'){d.b=d.b.filter(x=>x!==i);save();nUi()}if(a==='mi'){nZurueck=null;nMit(i)}if(a==='ei'){const c=NL.get(i);nStand();if(c)nSend(c,{k:'ein'});b.textContent='Eingeladen';b.disabled=true}};nUi()}
addEventListener('pagehide',()=>{if(NTZ)try{NTZ.zu&&NTZ.zu()}catch(e){}});addEventListener('pageshow',e=>{if(e.persisted&&NTZ){nStop();nStart()}});
/* Aus dem Handy im Spiel: Danach geht es dort weiter, wo man war */
function nPhon(){const b=phBack;phone(false);if(b==='play'){pause();freunde(()=>{mode='play';pause()})}else freunde(b==='haus'?()=>{$('over').hidden=true;mode='haus';$('hh').hidden=$('pad').hidden=false}:null)}
nUi();
