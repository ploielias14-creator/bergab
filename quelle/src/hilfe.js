/* ---------- Anleitung: kurze Karten mit Tastenbildern, Trick-Liste je Fahrzeug und Übungen mit Coach Sepp ---------- */
const hK=(...k)=>`<i class="hk">${k.map(q=>q==='+'?'<u>+</u>':`<kbd>${q}</kbd>`).join('')}</i>`,
 /* Stick links oder Trick-Knopf rechts mit Pfeil: d ist die Richtung wie bei den Tricks, -1 ohne Wischen */
 hZ=(d,r)=>{const a=-d*45,A=a*Math.PI/180,x=Math.cos(A)*13,y=Math.sin(A)*13;return`<i class="hk"><svg viewBox="0 0 44 44" aria-hidden="true"><circle cx="22" cy="22" r="20" fill="${r?'#ffd21f':'#0000'}" stroke="${r?'#a87b00':'#fff9'}" stroke-width="2"/>${d<0?`<circle cx="22" cy="22" r="8" fill="${r?'#17150f':'#fff'}"/>`:`<g transform="rotate(${a} 22 22)" stroke="${r?'#17150f':'#ffd21f'}" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22h21M26 14l8 8-8 8"/></g>`}</svg></i>`},
 hD=d=>KEYB?d<0?hK('E'):hK(...[['→'],['↑','→'],['↑'],['↑','←'],['←'],['↓','←'],['↓'],['↓','→']][d]):hZ(d,1),
 hS=(d,k)=>KEYB?hK(...k):hZ(d,0),hKn=t=>`<i class="hk"><kbd class="w">${t}</kbd></i>`;
/* Übungen: jede wartet, bis man es wirklich geschafft hat */
const nLa=(q,r)=>!!LND&&LND!==q.l&&!B.dead&&r.test(LND.n),UEB={
 hop:[0,()=>KEYB?'Tippe die Leertaste. Danach einmal länger halten und an der Kante loslassen.':'Tippe rechts auf den Knopf. Danach einmal länger halten und an der Kante loslassen.',q=>{if(!B.g&&B.pop&&!B.dead){if(!q.a){q.a=1;q.n=(q.n||0)+1}}else if(B.g)q.a=0;return q.n>1}],
 trick:[0,()=>(KEYB?'Spring ab und halte eine Pfeiltaste.':'Spring ab, wische rechts und halte.')+' Vor der Landung loslassen.',q=>!!LND&&LND!==q.l&&!B.dead&&tnI(LND.n)>=0],
 flip:[7,()=>(KEYB?'Spring über einen großen Sprung und halte in der Luft S.':'Spring über einen großen Sprung und zieh in der Luft links nach unten.')+' Sobald der Name grün wird: loslassen.',q=>nLa(q,/flip/i)],
 dreh:[7,()=>(KEYB?'Halte in der Luft A oder D.':'Zieh in der Luft links zur Seite.')+' Bei 180, 360 oder 540 wird der Name grün: loslassen.',q=>nLa(q,/\b(180|360|540|720)\b/)],
 whip:[0,()=>(KEYB?'Spring ab und halte Pfeil links.':'Spring ab, wische rechts nach links und halte.')+' Das Heck kommt herum. Loslassen, dann dreht es zurück.',q=>nLa(q,/(^|[ +])Whip/)],
 indi:[7,()=>(KEYB?'Spring ab und halte E.':'Spring ab und halte rechts, ohne zu wischen.')+' Beine strecken, kreuzen, loslassen.',q=>nLa(q,/Indian Air/)],
 manu:[0,()=>(KEYB?'Halte Shift.':'Halte den Manual-Knopf.')+' Bleib eine Sekunde auf dem Hinterrad.',q=>B.mu>0&&B.mn>1],
 drift:[0,()=>(KEYB?'Halte S und dazu A oder D.':'Zieh links schräg nach unten.')+' Das Hinterrad rutscht weg.',(q,d)=>(q.x=(q.x||0)+(B.dr>0?d:0))>.5]};
function ueb(k){const u=UEB[k],an=q=>q.l=LND;const t=TR[u[0]]||TR[0];TU={L:[{o:0,b9:1,t:u[1],an,ok:u[2]},{o:0,b:'Zur Anleitung',t:()=>'Geschafft! Genau so. Willst du gleich noch etwas üben?'}],Z:()=>{tuEnde();pause();hilfe(hiZ,hiT)},i:0,q:{},w:0,z:performance.now()};play(t);an(TU.q);tuBild()}
let hiZ=null,hiT='fahr',hiV=0;
const HIT={fahr:'Fahren',luft:'Springen',trick:'Tricks',punkt:'Punkte',mehr:'Mehr'},
 hR=(b,t,s,u)=>`<div class="hr">${b}<span><b>${t}</b><small>${s}</small></span>${u?`<button data-ue="${u}">Üben</button>`:''}</div>`,
 HIB={Superman:'Beine nach hinten strecken',Whip:'Das Heck schwenkt zur Seite',Tailwhip:'Das Bike dreht sich einmal unter dir',Tabletop:'Das Bike flach neben dich legen',Barspin:'Der Lenker dreht sich einmal','No Hander':'Beide Hände weg vom Lenker','No Footer':'Beide Füße zur Seite','Can-Can':'Ein Bein über das Oberrohr','Indian Air':'Eine Hand am Sattel, die Beine gestreckt und gekreuzt','Nac Nac':'Ein Bein hinter dem Bike auf die andere Seite','Tire Grab':'Ans Vorderrad greifen','Superman Seat Grab':'Gestreckt fliegen, eine Hand am Sattel','Seat Stand':'Auf dem Sattel stehen','T-Bog':'Lenker quer, eine Hand am Sattel','X-Up One Foot':'Lenker verdrehen, ein Fuß weg',Invert:'Das Bike kopfüber neben dich drehen','No Foot Can Can':'Beide Beine auf eine Seite','Back Seat Grab':'Nach hinten an den Sattel greifen'};
const hL9=()=>[['Bike und Motorrad',[...Array(20).keys()]],['Scooter',SCM],['Skateboard',SBM],['Snowboard',SNM],['Ski',SIM]];
function hiTr(){const[,M]=hL9()[hiV];return M.map((n,i)=>{const z=i>8&&i<18,d=i%9===8?-1:i%9;return hR(n===18||n===19&&!hiV?hD(4)+hS(n===18?2:6,[n===18?'W':'S']):(z?KEYB?hK('Q','+'):hKn('+9'):'')+hD(d),TN[n],n===18&&!hiV?'Whip halten und das Vorderrad nach unten eindrehen':n===19&&!hiV?'Whip halten und das Bike flach drücken':HIB[TN[n]]||(z?KEYB?'Q dazu halten':'Vom Plus-Knopf aus wischen':'In der Luft halten'),!hiV&&{4:'whip',8:'indi'}[n])}).join('')}
const HIS={
 fahr:()=>hR(hS(0,['A','D']),'Lenken',KEYB?'A nach links, D nach rechts':'Links mit dem Daumen ziehen')
  +hR(hS(6,['S']),'Bremsen',KEYB?'S halten':'Links nach unten ziehen')+(KEYB?hR(hK('W'),'Schneller','Treten oder Gas geben'):hR(hS(2),'Gas geben','Links nach oben, bei Motorrädern und in der Oberwelt'))
  +hR(hS(7,['S','+','D']),'Drift','Bremsen und gleichzeitig lenken','drift')
  +hR(KEYB?hK('Shift'):hKn('Manual'),'Manual','Auf dem Hinterrad rollen. '+(KEYB?'S hebt das Vorderrad, W senkt es':'Links nach unten hebt das Vorderrad, nach oben senkt es'),'manu')
  +hR(KEYB?hK('R'):hKn('↺'),'Zurücksetzen','Stecken geblieben? Zweimal drücken startet ganz von vorn')
  +hR(KEYB?hK('C'):hKn('⚑'),'Checkpoint','Setzt einen Punkt, an dem du nach einem Sturz weiterfährst')
  +(KEYB?hR(hK('V'),'Perspektive','Nah, normal, weit oder aus dem Helm'):hR(hKn('◉'),'Perspektive','Der Kamera-Knopf oben: nah, normal, weit oder aus dem Helm')),
 luft:()=>hR(KEYB?hK('Leertaste'):hKn('Hop'),'Hop und Pop','Tippen ist ein Hop. Halten und an der Kante loslassen gibt viel mehr Höhe','hop')
  +hR(hS(6,['S']),'Backflip','In der Luft halten, bis der Name grün ist','flip')+hR(hS(2,['W']),'Frontflip','In der Luft halten, bis der Name grün ist')
  +hR(hS(0,['A','D']),'180, 360, 540','In der Luft zur Seite halten','dreh')
  +hR(hS(7,['S','+','D']),'Cork','Flip nach hinten und Drehung zusammen')+hR(hS(1,['W','+','D']),'Flatspin','Flach in der Luft drehen')
  +'<p class="hm"><span>Die wichtigste Regel: Sobald der Name grün wird und ✓ zeigt, loslassen. Dann landest du gerade.</span></p>',
 trick:()=>`<div class="hv">${hL9().map((q,i)=>`<button data-hv="${i}" class="${i===hiV?'on':''}">${q[0]}</button>`).join('')}</div><p class="hm"><span>${KEYB?'In der Luft halten, vor der Landung loslassen. Zwei Pfeile zusammen sind schräg.':'In der Luft rechts wischen und halten, vor der Landung loslassen. Weiter wischen gibt mehr Style.'}</span></p>`+(hiV?'':hR(hD(2),'Dein erster Trick','Fang mit Superman oder Tabletop an','trick'))+hiTr(),
 punkt:()=>hR(hKn('✓'),'Sauber landen','Beide Räder zugleich und gerade in Fahrtrichtung')+hR(hKn('1+1'),'Kombinieren','Flip, Drehung und Trick in einem Sprung zählen zusammen')+hR(hKn('↗'),'Flow','Jeder saubere Trick füllt den Flow-Balken. Voller Balken heißt mehr Punkte')+hR(hKn('≠'),'Abwechseln','Immer derselbe Trick bringt im Contest weniger')
  +hR(hKn('∿'),'Wallride','Bei Hot Shots außen an der Holzwand hochfahren')+hR(hKn('◢'),'Sharkfin','Bei Hot Shots außen in die Flosse fahren und über die Spitze springen')+hR(hKn('★'),'Sterne','Drei je Strecke: ohne Sturz, unter der Zeit, genug Punkte'),
 mehr:()=>hR(hKn('♥'),'Viral gehen','Lande gute Tricks, öffne Wischi am Handy und poste den Clip mit der höchsten Viral-Chance')+hR(hKn('+1'),'Freunde','Schick deinen Code oder eine Einladung. Ihr fahrt zusammen, macht Rennen und vergleicht Bestzeiten')+hR(hKn('⚙'),'Garage','Teile tauschen, Farben wählen und dein Bike bemalen')+hR(hKn('$'),'Ritzel','Gibt es für Fahrten, Aufgaben, Karriere und Wischi. Damit kaufst du Teile und Bikes')+hR(hKn('⌂'),'Dein Haus','Schlafen, kochen, Bike waschen und Geschichten vom Trail')+hR(hKn('◎'),'Contest','Drei Läufe im Jibpark mit Jury')+(OFW?hR(hK('M'),'Oberwelt','Alles offen. Mit M suchst du auf der Karte ein Ziel aus'):'<p class="nurpc"><b>Nur am PC verfügbar:</b> Oberwelt, Wheelie-Stadt und Skatepark</p>')};
function hilfe(z,t){if(z!==undefined){hiZ=z;hiV=z?BRD?BRD+1:SCO?1:0:0}if(t)hiT=t;$('menu').hidden=$('hud').hidden=true;const y=$('hin')?.dataset.t===hiT?$('over').scrollTop:0;
 card(`<h2>Anleitung</h2><div class="ht" role="tablist">${Object.entries(HIT).map(([k,n])=>`<button role="tab" data-ht="${k}" aria-selected="${k===hiT}">${n}</button>`).join('')}</div><div id="hin" data-t="${hiT}">${HIS[hiT]()}</div>`,[['Zurück',()=>{const f=hiZ;hiZ=null;f?f():menu()}],['Tour mit Coach Sepp',()=>tour(0)]]);$('over').scrollTop=y;
 $('card').querySelector('.ht').onclick=e=>{const b=e.target.closest('[data-ht]');if(b)hilfe(undefined,b.dataset.ht)};
 $('hin').onclick=e=>{const b=e.target.closest('[data-ue],[data-hv]');if(!b)return;if(b.dataset.hv){hiV=+b.dataset.hv;hilfe()}else ueb(b.dataset.ue)}}
