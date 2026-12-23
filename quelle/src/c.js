let clk=0;
/* ---------- Oberfläche ---------- */
const fmt=t=>{const d=Math.round(t*10);return(d/600|0)+':'+String((d%600)/10|0).padStart(2,'0')+','+d%10};function num(n){return Math.round(n).toLocaleString('de-DE')}
let popT=0;function pop(s,sm){if(mode!=='play')return;const p=$('pops'),t=performance.now();if(!sm||t-popT>60)p.replaceChildren();popT=t;const b=document.createElement('b');b.textContent=s;if(sm)b.className='s';b.onanimationend=()=>b.remove();p.append(b);if(p.children.length>3)p.children[1].remove()}
let toT=0;function toast(s){const t=$('toast');t.textContent=s;t.hidden=false;clearTimeout(toT);toT=setTimeout(()=>t.hidden=true,2600);snd('win')}
let tick=0,la=-1,hi=-1;
function hud(){if(++tick%4===0){$('pts').textContent=num(score);$('tim').textContent=cur.len?fmt(time):num(B.s-8)+' m';$('prog').hidden=!cur.len;$('prog').firstChild.style.width=clamp((B.s-8)/((W.fin||1)-8),0,1)*100+'%';$('flow').firstChild.style.width=flow*100+'%';$('fl').textContent='Flow ×'+(1+flow).toFixed(1).replace('.',',');
  const gp=mode==='play'&&!B.done&&time>2?ghostGap():null;$('gap').textContent=gp===null?'':(gp<0?'−':'+')+Math.abs(gp).toFixed(1).replace('.',',');$('gap').className=gp<0?'up':'';
  /* laufender Trick in der Luft */let n=[];if(!B.g&&!B.dead&&B.air>.15){const f=Math.floor((Math.abs(B.fl)+1.4)/TAU),q=Math.floor((Math.abs(B.sp)+.8)/PI)*180;if(f)n.push((f>1?f+'× ':'')+(B.fl>0?'Backflip':'Frontflip'));if(q)n.push(q);for(const t of B.tn)if(!n.includes(TN[t[0]]))n.push(TN[t[0]])}$('live').textContent=n.join(' + ')}
 const a=!B.g&&B.air>.1&&!B.dead?1:0;if(a!==la){la=a;$('tb').classList.toggle('air',!!a);$('tb').firstChild.innerHTML=a?'Indian<br>Air':'Hop'}
 let h=-1;W.hints.forEach((q,i)=>{if(B.s>q[0]&&B.s<q[0]+32)h=i});if(h!==hi){hi=h;$('hint').hidden=h<0;if(h>=0)$('hint').textContent=W.hints[h][1]}}
function menu(){mode='menu';sweepT();$('toast').hidden=true;$('live').textContent='';hi=-1;$('pops').replaceChildren();$('hint').hidden=$('hud').hidden=$('pad').hidden=$('over').hidden=true;$('menu').hidden=false;$('sub').textContent='Lenken, abheben, quer in der Luft, sauber landen.';
 $('post').innerHTML=ORD.map(i=>{const t=TR[i],b=S.best[i]||{};return`<button class="sg" id="t${i}"><i style="background:${t.c}"></i><span>${t.n}<small>${t.len?(b.time?'Bestzeit '+fmt(b.time):num(t.len)+' m, '+t.l):(b.dist?'Rekord '+num(b.dist)+' m':'bis zum Sturz')}</small>${t.len?`<em>${'★'.repeat(b.st||0)+'☆'.repeat(3-(b.st||0))}</em>`:''}</span></button>`}).join('');
 TR.forEach((t,i)=>$('t'+i).onclick=()=>play(t));$('mcoin').textContent=god()?'alles gratis':num(S.coins)+' Ritzel';$('ntk').textContent=S.tl?S.tl+' geschafft':'Ritzel verdienen';$('panel').hidden=$('bar').hidden=$('mini').hidden=true;TRY={};buildBiker();begin(TR[[0,1,2,4][Math.random()*4|0]],40)}
function play(t,s){audio();reset();$('panel').hidden=$('bar').hidden=$('mini').hidden=$('menu').hidden=$('over').hidden=true;G=god('moon')?5:9.81;$('hud').hidden=$('pad').hidden=false;mode='play';sweepT();begin(t,s);ghostOn(t)}
function card(html,acts){reset();$('pad').hidden=$('hint').hidden=true;hi=-1;$('pops').replaceChildren();$('over').hidden=false;$('card').innerHTML=html+'<div class="act">'+acts.map((a,i)=>`<button id="a${i}">${a[0]}</button>`).join('')+'</div>';acts.forEach((a,i)=>$('a'+i).onclick=a[1])}
function pause(){if(mode!=='play'||B.done)return;mode='pause';hush();
 card(KEYB?`<h2>Pause</h2><p>A und D <b>Lenken</b></p><p>S <b>Bremsen, mit A oder D driften</b></p><p>W <b>Schneller, im Fakie zurückdrehen</b></p><p>Leertaste <b>Hop</b></p><p>W A S D in der Luft <b>Flip und Spin</b></p><p>Pfeile in der Luft halten <b>Tricks</b></p><p><span></span><b>↑ Superman ← Whip → Tailwhip ↓ Tabletop</b></p><p>Zwei Pfeile <b>↖ No Hander ↗ Barspin</b></p><p><span></span><b>↙ No Footer ↘ Can-Can</b></p><p>E halten <b>Indian Air</b></p><p>R <b>Neustart</b></p>`:`<h2>Pause</h2><p>Links ziehen, am Boden <b>Lenken, unten Bremse</b></p><p>Bremsen und lenken <b>Drift</b></p><p>Links ziehen, in der Luft <b>↓ Backflip ↑ Frontflip</b></p><p>Links seitlich, in der Luft <b>180, 360, 540 …</b></p><p>180 landen <b>Fakie, Stick ↑ dreht zurück</b></p><p>Rechts tippen <b>Hop</b></p><p>Rechts halten ohne Wischen <b>Indian Air</b></p><p>Rechts wischen und halten <b>↑ Superman ← Whip</b></p><p><span></span><b>→ Tailwhip ↓ Tabletop</b></p><p>Schräg <b>↖ No Hander ↗ Barspin</b></p><p><span></span><b>↙ No Footer ↘ Can-Can</b></p>`,[['Weiter',()=>{$('over').hidden=true;$('pad').hidden=false;mode='play';audio()}],['Neustart',()=>play(cur)],[S.mute?'Ton an':'Ton aus',e=>{S.mute=!S.mute;save();e.target.textContent=S.mute?'Ton an':'Ton aus'}],['Grafik: '+GF[gq].n,e=>{setGfx((gq+2)%3);S.gfx=gq;save();clearWorld0();e.target.textContent='Grafik: '+GF[gq].n}],...(cur.map?[['Weiterbauen',()=>build(cur.map)]]:[]),['Menü',menu]])}
function finish(){mode='end';$('live').textContent='';hush();const i=TR.indexOf(cur),b=(cur.map?cur.map.best:S.best[i])||{},ok=!(god('nc')||god('moon')||god('fast')),put=v=>{if(!ok)return;if(cur.map)cur.map.best=v;else S.best[i]=v};S.coins+=got;let H;
 if(cur.len){const g=[[crashes===0,'Ohne Sturz',crashes+(crashes===1?' Sturz':' Stürze')],[time<=cur.t,'Unter '+fmt(cur.t),fmt(time)],[score>=cur.p,'Ab '+num(cur.p)+' Punkten',num(score)]],st=g.filter(x=>x[0]).length,rec=ok&&b.time&&time<b.time;
  if(ok&&!cur.map&&i>=0&&(!b.time||time<b.time))saveG(i);if(!crashes)task('clean',1);if(st)task('star',st);put({time:Math.min(b.time||1e9,time),st:Math.max(b.st||0,st),score:Math.max(b.score||0,score)});
  H=`<h2>${rec?'Neue Bestzeit!':['Durchgekommen','Guter Lauf','Starker Lauf','Perfekter Lauf'][st]}</h2>`+g.map(x=>`<p class="${x[0]?'ok':''}"><span>${x[0]?'★':'☆'} ${x[1]}</span><b>${x[2]}</b></p>`).join('')}
 else{const d=Math.round(B.s-8),rec=ok&&d>(b.dist||0);put({dist:Math.max(b.dist||0,d),score:Math.max(b.score||0,score)});H=`<h2>${rec?'Neuer Rekord!':'Abgeflogen'}</h2><p>Strecke <b>${num(d)} m</b></p><p>Rekord <b>${num(Math.max(b.dist||0,ok?d:0))} m</b></p><p>Punkte <b>${num(score)}</b></p>`}
 save();card(H+`<p>Ritzel <b>+${got}</b></p><h3>Aufgaben</h3>`+taskH()+(ok?'':'<p>God Mode an, Rekorde zählen nicht</p>'),[['Nochmal',()=>play(cur)],...(cur.map?[['Weiterbauen',()=>build(cur.map)]]:[]),['Menü',menu]])}

/* ---------- Eingabe: linker Stick, rechte Trick-Taste, Tastatur ---------- */
let L0=null,R0=null;const keys=new Set(),kn=$('st').firstChild,D8=[0,1,2,3,4,5,6,7];
function reset(){L0=R0=null;keys.clear();IN.x=IN.y=IN.h=0;IN.dir=-1;IN.buf=0;kn.style.transform='';$('st').style.cssText='';$('tb').classList.remove('on')}
const zl=$('zl'),zr=$('zr');
zl.addEventListener('pointerdown',e=>{e.preventDefault();audio();if(L0)return;try{zl.setPointerCapture(e.pointerId)}catch(_){}const r=zl.getBoundingClientRect(),x=clamp(e.clientX-r.left,64,Math.max(64,r.width-50)),y=clamp(e.clientY-r.top,64,r.height-66);L0={id:e.pointerId,x:x+r.left,y:y+r.top};$('st').style.cssText=`left:${x-62}px;top:${y-62}px;bottom:auto;width:124px;height:124px`;mv(e)});
const mv=e=>{if(L0&&e.pointerId===L0.id){let x=(e.clientX-L0.x)/46,y=(L0.y-e.clientY)/46,l=Math.hypot(x,y);if(l>1){x/=l;y/=l}IN.x=x;IN.y=y;kn.style.transform=`translate(${x*36}px,${-y*36}px)`}};
zl.addEventListener('pointermove',mv);for(const n of['pointerup','pointercancel','lostpointercapture'])zl.addEventListener(n,e=>{if(L0&&e.pointerId===L0.id){L0=null;IN.x=IN.y=0;kn.style.transform='';$('st').style.cssText=''}});
zr.addEventListener('pointerdown',e=>{e.preventDefault();audio();if(R0)return;try{zr.setPointerCapture(e.pointerId)}catch(_){}R0={id:e.pointerId,x:e.clientX,y:e.clientY};IN.h=1;IN.dir=-1;hop();$('tb').classList.add('on')});
zr.addEventListener('pointermove',e=>{if(!R0||e.pointerId!==R0.id)return;const x=e.clientX-R0.x,y=R0.y-e.clientY;if(Math.hypot(x,y)>20)IN.dir=(Math.round(Math.atan2(y,x)/(PI/4))+8)%8});
for(const n of['pointerup','pointercancel','lostpointercapture'])zr.addEventListener(n,e=>{if(R0&&e.pointerId===R0.id){R0=null;IN.h=0;IN.dir=-1;$('tb').classList.remove('on')}});
const kb=()=>{const k=c=>keys.has(c)?1:0;/* W A S D lenkt und dreht, Pfeile machen Tricks, Leertaste nur Hop */IN.x=k('KeyD')-k('KeyA');IN.y=k('KeyW')-k('KeyS');const x=k('ArrowRight')-k('ArrowLeft'),y=k('ArrowUp')-k('ArrowDown');let d=x||y?(Math.round(Math.atan2(y,x)/(PI/4))+8)%8:-1;for(let i=0;i<9;i++)if(k('Digit'+(i+1)))d=i;if(k('KeyE'))d=8;IN.dir=d;IN.h=d>=0?1:0};
addEventListener('keydown',e=>{if(e.code==='Escape'||e.code==='KeyP')return pause();if(e.code==='KeyR'&&mode==='play'&&!e.repeat)return play(cur);if(mode!=='play'||!/^(Arrow|Key[WASDE]|Space|Digit[1-9])/.test(e.code))return;e.preventDefault();if(e.repeat)return;keys.add(e.code);if(e.code==='Space')hop();kb()});
addEventListener('keyup',e=>{if(keys.delete(e.code))kb()});addEventListener('contextmenu',e=>e.preventDefault());document.addEventListener('touchmove',e=>{if(mode==='play')e.preventDefault()},{passive:false});
document.addEventListener('visibilitychange',()=>{if(document.hidden)pause()});addEventListener('blur',reset);$('bp').onclick=pause;

/* ---------- Schleife; bei schwachen Handys sinkt die Auflösung ---------- */
let lt=0,acc=0,sl=0,nf=0;
function frame(t){requestAnimationFrame(frame);const raw=(t-lt)/1000||0,dt=Math.min(.05,raw);lt=t;
 if(raw<.3){sl+=raw;if(++nf===90){if(sl/90>.024){if(gq>0&&pr<=GF[gq].p*.7){setGfx(gq-1);clearWorld0()}else if(pr>.75){pr=Math.max(.75,pr*.82);size()}}sl=nf=0}}
 if(mode==='menu'||mode==='play'){const n=Math.max(1,Math.ceil(dt*120));for(let i=0;i<n;i++){if(mode==='menu')bot();else if(mode!=='play')break;step(dt/n)}}
 if(mode==='play'){recG();hud();if(rg){const o=B.g&&!B.dead,q=ss(4,6.5,Math.abs(B.u));rg.gain.value=S.mute||!o?0:clamp(B.v/15,0,1)*(.11+q*.08+(B.dr>0?.16:0));rg.f.frequency.value=(B.dr>0?700:190)+B.v*16}if(wg)wg.gain.value=S.mute?0:clamp(B.v/16,0,1)*(B.g?.035:.09);if(B.g&&!B.dead){clk+=dt*B.v*1.6;if(clk>1){clk=0;snd('click')}}}
 draw(mode==='pause'||mode==='end'?0:dt)}
applySet();
const hot=window.claude?.hot;
function start(d){menu();const t0=d&&d.v3&&(d.m>=0&&S.maps[d.m]?mapTrack(S.maps[d.m]):TR[d.i]);if(t0?.len){play(t0,d.s);time=d.time;score=d.score;got=d.got;crashes=d.crashes;pause()}requestAnimationFrame(frame)}
hot?.snapshot?.(()=>mode==='play'||mode==='pause'?{v3:1,i:TR.indexOf(cur),m:S.maps.indexOf(cur.map),s:Math.max(8,[...W.cp].filter(c=>c<=B.s).pop()||0),time,score,got,crashes}:{});
if(hot?.ready)hot.ready(start);else start(hot?.data);
</script></body></html>
