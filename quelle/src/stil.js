/* ---------- Menü: Kacheln mit Bildern aus dem Spiel ---------- */
/* i Knopf, b Bild, t Titel, s Zeile darunter, k Klasse, x Zusatz */
const mKa=(i,b,t,s,k='',x='')=>`<button class="ka ${k}" id="${i}">${b?`<img src="${MBI[b]}" alt="">`:''}<span><b>${t}</b><small>${s}</small>${x}</span></button>`,
 mSte9=n=>`<em aria-label="${n} von 3 Sternen">${[0,1,2].map(i=>`<i class="${i<n?'an':''}"></i>`).join('')}</em>`,
 mIc={fr:'<circle cx="11" cy="10" r="5"/><path d="M2 26a9 9 0 0 1 18 0z"/><circle cx="23" cy="11.500" r="4"/><path d="M22 26h8.500a7.500 7.500 0 0 0-10-7.100A11 11 0 0 1 22 26z"/>',ka:'<path d="M7 4h18v9a9 9 0 0 1-18 0zM14 21h4v4h5v3H9v-3h5z"/><path d="M7 6H3v3a5 5 0 0 0 5 5M25 6h4v3a5 5 0 0 1-5 5" fill="none" stroke="currentColor" stroke-width="2.4"/>',co:'<path d="M12 10h8v18h-8zM3 16h8v12H3zM21 20h8v8h-8z"/><circle cx="16" cy="5" r="3"/>',tu:'<path d="M4 6h24v16H15l-7 6v-6H4z"/>',ho:'<path d="M16 3l14 12h-4v13h-7v-8h-6v8H6V15H2z"/>'},
 mZe=(i,ic,t,s,c,k='',p=-1)=>`<button class="ze ${k}" id="${i}" style="--a:${c}"><svg viewBox="0 0 32 32" aria-hidden="true">${mIc[ic]}</svg><span><b>${t}</b><small>${s}</small>${p>=0?`<u><i style="width:${Math.round(p*100)}%"></i></u>`:''}</span></button>`;
const mSt9=l=>/leicht/.test(l)?'#6fe39a':/mittel|Ski/.test(l)?'#5ec8ff':/schwer|steil|technisch/.test(l)?'#ff8f6b':/crazy|riesig|Sprung|Big Air/.test(l)?'#ff8fc0':'#ffd21f';
/* Große Kachel am Handy: die nächste Strecke, auf der noch Sterne fehlen */
const mTop=()=>TR[ORD.find(i=>TR[i].len&&((S.best[i]||{}).st||0)<3)??ORD[0]];
function menuBau(){const n=Object.keys(S.ow.tb).length,ks=kaSum();
 $('mri').textContent=god()?'∞':num(S.coins);
 const nx=OFW?0:mTop(),nI=TR.indexOf(nx);$('post').innerHTML=(OFW?'':'<p class="nurpc"><b>Nur am PC verfügbar:</b> Oberwelt, Wheelie-Stadt und Skatepark</p>')+(OFW?mKa('now','ow','Oberwelt','5 Lifte, 11 Trails, 6 Motorrad-Spots','gr',`<strong>Losfahren</strong>${n?`<small class="ge">${n} von ${OTR.length} gefahren</small>`:''}`)
 +mKa('nsk','sk','Skatepark','Scooter und mehr','kl')+mKa('nsb','sb','Skateboard','3-mal gratis leihen','kl')+mKa('nst','st','Wheelie-Stadt','und Drag-Race','kl'):mKa('nlo','t'+nI,nx.n,num(nx.len)+' m, '+nx.l,'gr','<strong>Losfahren</strong>'))
 +mZe('nka','ka','Karriere',(S.kn?'Neuer Auftrag! ':'')+kaRang()+', '+ks+' von 18','#2fb4ee','',ks/18)+mZe('nfr','fr','Freunde<em id="nfz" hidden></em>','<span id="nfs"></span>','#b48cff')+mZe('nco','co','Contest',S.ct&&S.ct.b?'Dein Bester: '+coP(S.ct.b):'3 Läufe mit Jury','#ff5f9a')
 +mZe('nhi','tu','Anleitung','Steuerung, Tricks und Übungen','#57d17a','br')+(S.tuf?'':mZe('ntu','tu',S.tu?'Tour mit Coach Sepp: weiter':'Tour mit Coach Sepp',(OFW?'Erster Trick, Werkstatt und Oberwelt':'Erster Trick und Werkstatt')+'. Dafür gibt es 60 Ritzel','#57d17a','br'))
 +'<h2>Strecken</h2>'+ORD.map(i=>{const t=TR[i],b=S.best[i]||{},p=i===5?'t'+({alm:0,wald:1,nacht:2,cany:5}[t.th]):'t'+i;return mKa('t'+i,p,t.n,t.len?(b.time?'Bestzeit '+fmt(b.time):num(t.len)+' m'):(b.dist?'Rekord '+num(b.dist)+' m':'bis zum Sturz'),'st9',(t.len?mSte9(b.st||0):'')+(t.l?`<q style="--q:${mSt9(t.l)}">${t.l}</q>`:''))}).join('')
 +mZe('nho','ho','Dein Haus',S.hs.run?'Müde: ab ins Bett':'Tag '+S.hs.d+', ausgeschlafen','#ffb02e','hs')}
