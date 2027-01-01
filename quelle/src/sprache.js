/* ---------- Sprachen ----------
   Alle Texte im Spiel stehen auf Deutsch. Beim Anzeigen schlägt diese Schicht sie nach, im HTML und auf jeder Zeichenfläche.
   Neue Sprache: Datei wie en.js anlegen (je Zeile "Deutsch|Übersetzung", {} steht für Zahl oder Name, {1} {2} für andere Reihenfolge),
   in build.sh vor dieser Datei eintragen und unten in SPRN Name und Flagge ergänzen. */
const SPRW=window.SPRW||{},SPRN={
 de:{n:'Deutsch',w:'Sprache',f:'<path fill="#17150f" d="M0 0h30v7H0z"/><path fill="#d9281e" d="M0 6.670h30v7H0z"/><path fill="#ffce1f" d="M0 13.330h30V20H0z"/>'},
 en:{n:'English',w:'Language',f:'<path fill="#1f3a80" d="M0 0h30v20H0z"/><path stroke="#fff" stroke-width="4" d="M0 0l30 20M30 0L0 20"/><path stroke="#d9281e" stroke-width="1.600" d="M0 0l30 20M30 0L0 20"/><path stroke="#fff" stroke-width="6.600" d="M15 0v20M0 10h30"/><path stroke="#d9281e" stroke-width="4" d="M15 0v20M0 10h30"/>',
  /* Punkt und Komma in Zahlen */z:s=>s.replace(/(\d)([.,])(?=\d)/g,(m,d,c,i,a)=>c==='.'?(/^\d{3}(?!\d)/.test(a.slice(i+2))?d+',':m):d+'.')}};
let LG='de',LGw=null;try{LGw=localStorage.getItem('slopestorm-sprache')}catch(e){}if(!Object.hasOwn(SPRN,LGw||''))LGw=null;
const spB={},spC=new Map(),spF=new Set();
/* Wörterbuch einmal zerlegen: feste Texte und Muster, genaue Muster zuerst */
function spBuch(){if(LG==='de')return null;if(spB[LG])return spB[LG];const F=new Map(),M=[];for(const z of(SPRW[LG]||'').split('\n')){const i=z.indexOf('|');if(i<1)continue;const a=z.slice(0,i),b=z.slice(i+1);if(!a.includes('{}')){F.set(a,b);continue}
  const t=a.split('{}');M.push({r:new RegExp('^'+t.map(q=>q.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')).join('(.+?)')+'$','s'),k:t.reduce((m,q)=>q.length>m.length?q:m,''),b,l:a.replace(/\{\}/g,'').length})}
 M.sort((a,b)=>b.l-a.l);return spB[LG]={F,M}}
const spZa=s=>SPRN[LG].z?SPRN[LG].z(s):s;
/* null, wenn nichts passt */
function spSuch(s,B,t=0){const f=B.F.get(s);if(f!==undefined)return f;if(t>4||!/[a-zäöüß]/i.test(s))return null;
 for(const m of B.M){if(!s.includes(m.k))continue;const q=m.r.exec(s);if(!q)continue;let i=0;return m.b.replace(/\{(\d?)\}/g,(_,n)=>{const w=q[n?+n:++i]??'';return w===s?w:spTeil(w,B,t+1)})}
 for(const tr of[/( ?[★☆]+ ?)/,/( \+ | · | \| | \/ )/,/(, |: )/,/(\. | ✓|✓ )/]){const P=s.split(tr);if(P.length<3)continue;let ok=0;const o=P.map((w,i)=>{if(i%2||!w)return w;const v=spSuch(w,B,t+1);if(v===null)return w;ok=1;return v});if(ok)return o.join('')}
 return null}
function spTeil(w,B,t){const k=w.trim(),v=k&&spSuch(k,B,t);return v===null||v===''||v===undefined?w:w.replace(k,()=>v)}
function tr(s){if(LG==='de'||!s)return s;s=String(s);if(!/[a-zäöüß]/i.test(s))return/\d[.,]\d/.test(s)?spZa(s):s;let v=spC.get(s);if(v!==undefined)return v;const B=spBuch(),k=s.replace(/\u00ad/g,'').replace(/\s+/g,' ').trim(),o=spSuch(k,B);if(o===null){if(window.SPLOG)spF.add(k);v=spZa(s)}else v=s.match(/^\s*/)[0]+spZa(o)+s.match(/\s*$/)[0];if(spC.size>4000)spC.clear();spC.set(s,v);return v}
/* HTML: jeder neue oder geänderte Text wird vor dem nächsten Bild übersetzt. Namen von Menschen stehen in translate="no" */
const spN=new WeakMap(),SPA=['aria-label','title','placeholder','alt'],spNo=n=>{const e=n.nodeType===1?n:n.parentElement;return !e||/^(SCRIPT|STYLE|TEXTAREA)$/.test(e.tagName)||e.closest('[translate=no]')};
function spText(n){const v=n.nodeValue;let o=spN.get(n);if(o&&o.o===v){if(o.l===LG)return}else o={d:v};if(!v.trim()||spNo(n))return;o.l=LG;o.o=tr(o.d);if(LG!=='de'||o.o!==v)spN.set(n,o);if(o.o!==v)n.nodeValue=o.o}
function spAttr(e){let m=spN.get(e);for(const a of SPA){const v=e.getAttribute(a);if(!v)continue;m=m||{};let o=m[a];if(o&&o.o===v){if(o.l===LG)continue}else o={d:v};if(spNo(e))continue;o.l=LG;o.o=tr(o.d);m[a]=o;if(o.o!==v)e.setAttribute(a,o.o)}if(m)spN.set(e,m)}
function spBaum(n){if(n.nodeType===3)return spText(n);if(n.nodeType!==1)return;spAttr(n);const w=document.createTreeWalker(n,5);let q;while(q=w.nextNode())q.nodeType===3?spText(q):spAttr(q)}
new MutationObserver(L=>{if(LG==='de')return;for(const m of L)if(m.type==='childList')m.addedNodes.forEach(spBaum);else if(m.type==='characterData')spText(m.target);else spAttr(m.target)}).observe(document.documentElement,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:SPA});
/* Schilder, Banner und Minispiele sind gezeichnet */
{const P=CanvasRenderingContext2D.prototype;for(const k of['fillText','strokeText','measureText']){const f=P[k];P[k]=function(t,...a){return f.call(this,LG==='de'?t:tr(t),...a)}}}
/* Sprache setzen. k merkt sie für den nächsten Start */
function sprache(l,k=1){if(!Object.hasOwn(SPRN,l))return;const n=l!==LG;LG=l;document.documentElement.lang=l;if(k){LGw=l;try{localStorage.setItem('slopestorm-sprache',l)}catch(e){}}if(n){spC.clear();spBaum(document.documentElement);spKnopf()}return n}
const spFl=l=>`<svg class="fl9" viewBox="0 0 30 20" aria-hidden="true">${SPRN[l].f}</svg>`;
function spKnopf(){const b=$('nl');if(b)b.innerHTML=spFl(LG)+`<b>${LG.toUpperCase()}</b>`}
/* Auswahl beim ersten Start und über den Knopf im Menü. d läuft danach */
function spFrag(d){const w=Object.keys(SPRN),b=(navigator.languages||[navigator.language||'']).map(q=>String(q).slice(0,2).toLowerCase()).find(q=>w.includes(q));if(!LGw&&b)w.sort((x,y)=>(y===b)-(x===b));
 card(`<div class="sp9" translate="no"><h2>${w.map(l=>SPRN[l].w).join(' / ')}</h2>${w.map(l=>`<button class="spk ${LGw===l?'sel':''}" data-sp="${l}" lang="${l}">${spFl(l)}<b>${SPRN[l].n}</b>${LGw===l?'<i>✓</i>':''}</button>`).join('')}</div>`,[]);$('menu').hidden=true;
 $('card').querySelectorAll('[data-sp]').forEach(q=>q.onclick=()=>{spSetz(q.dataset.sp);d()})}
/* gezeichnete Schilder in der Welt neu machen */
function spSetz(l){if(sprache(l))clearWorld0()}
if(LGw)sprache(LGw,0);spKnopf();$('nl').onclick=()=>spFrag(menu);
