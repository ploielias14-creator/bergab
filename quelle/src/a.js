const $=i=>document.getElementById(i),TAU=Math.PI*2,PI=Math.PI,V3=THREE.Vector3;
const clamp=(v,a,b)=>v<a?a:v>b?b:v,mix=(a,b,t)=>a+(b-a)*t,ss=(a,b,x)=>{x=clamp((x-a)/(b-a),0,1);return x*x*(3-2*x)};
const rnd=s=>()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const wrap=a=>{a%=TAU;return a>PI?a-TAU:a<-PI?a+TAU:a};
let G=9.81;const G0=9.81;/* OFW: Oberwelt, Wheelie-Stadt und Skatepark gibt es nur am Computer, am Handy sind sie gesperrt */const KEYB=matchMedia('(hover:hover) and (pointer:fine)').matches,OFW=KEYB,calm=matchMedia('(prefers-reduced-motion:reduce)').matches;

/* ---------- Daten ---------- */
const TH={
 alm:{top:'#2f8fcb',hor:'#cfe9f0',sun:'#fff3cf',amb:.62,dir:.75,g:['#79ab4a','#5f933f','#a2c062'],trail:['#c4935a','#b5834c'],m:['#6f9ab3','#88b0c4','#ffffff'],pine:['#2f7d4b','#256a40'],rock:'#a3a7a6',tuft:'#8fcc55',dust:'#d3ab78',cow:1},
 wald:{top:'#b5492f',hor:'#ffd2a0',sun:'#ffdf9e',amb:.6,dir:.8,g:['#b0702f','#9a5a2a','#c98a38'],trail:['#8f5a3a','#7f4d31'],m:['#a65a50','#c0715e','#ffe2c4'],pine:['#d0701f','#a9481f'],rock:'#96786c',tuft:'#e0a63a',dust:'#b98058'},
 nacht:{top:'#0c1536',hor:'#4a69a0',sun:'#c7d8ff',amb:.62,dir:.62,g:['#c3d4ee','#aec3e4','#d8e5f8'],trail:['#7d91b8','#7084ad'],m:['#2e4579','#3d5890','#d4e2fb'],pine:['#24506a','#1c4058'],rock:'#66779e',tuft:'#e6f0ff',dust:'#e8f0ff',night:1},
 cany:{top:'#2a7fb8',hor:'#f7d9b4',sun:'#ffe6b8',amb:.6,dir:.8,g:['#d08a4e','#b86f3a','#dca566'],trail:['#dba06a','#c08048'],m:['#b4532f','#d57a48','#f0c08c'],pine:['#5c8f4c','#37683a'],rock:'#c0683f',tuft:'#c9a052',dust:'#e2b184'},
 abend:{top:'#3c3f86',hor:'#ffb98a',sun:'#ffd0a0',amb:.6,dir:.8,g:['#6f9a52','#587f45','#9aae5c'],trail:['#b98358','#9f6c48'],m:['#5d5a8c','#8a76a0','#ffd9c4'],pine:['#2f6a52','#254f45'],rock:'#8f8794',tuft:'#a9b860',dust:'#d2a27c'},
 nebel:{top:'#6f8f96',hor:'#c9d6d2',sun:'#f4f1dc',amb:.62,dir:.7,g:['#4f7a3f','#3f6636','#6d8f4a'],trail:['#7d5a40','#6a4a34'],m:['#5f7f86','#7d9a9e','#eef4f2'],pine:['#24573a','#1b4530'],rock:'#7f8683',tuft:'#6f9a4c',dust:'#8f7058'},
 sommer:{top:'#1f86d8',hor:'#d8f1ff',sun:'#fff0c4',amb:.62,dir:.8,g:['#7fae4c','#64963f','#a8c465'],trail:['#c8744a','#b0603a'],m:['#5f93b8','#86b2cc','#ffffff'],pine:['#2f8a4b','#236b3c'],rock:'#a89f98',tuft:'#a2d850',dust:'#d8946c'},
 berg:{top:'#2c7fc4',hor:'#e4e6da',sun:'#fff0cc',amb:.62,dir:.8,g:['#8f9a52','#7a8545','#b0ac64'],trail:['#b08558','#95693f'],m:['#6d8796','#93a5a8','#f4f2ea'],pine:['#3b6b45','#2c5438'],rock:'#a39a8c',tuft:'#b9b266',dust:'#cfa877'}};
const TR=[
 {n:'Almwiese',l:'leicht',c:'#1769d1',th:'alm',seed:11,d:.1,len:900,t:74,p:5000},
 {n:'Wurzelwald',l:'mittel',c:'#d9281e',th:'wald',seed:27,d:.5,len:1200,t:94,p:7000},
 {n:'Gipfelnacht',l:'schwer',c:'#17150f',th:'nacht',seed:42,d:.95,len:1500,t:118,p:15000},
 {n:'Endlos',c:'#fff',th:'alm',seed:0,d:.2,len:0},
 {n:'Roter Canyon',l:'mittel',c:'#e8741c',th:'cany',seed:64,d:.7,len:1350,t:104,p:10000}];
/* Strecke des Tages: gleiches Datum, gleiche Strecke bei allen */
const dayT=(D=new Date())=>{const k=D.getFullYear()*1e4+(D.getMonth()+1)*100+D.getDate(),r=rnd(k*7+3);r();const L=900+(r()*6|0)*100,d=.35+r()*.5;return{n:'Tagesstrecke',l:String(D.getDate())+'.'+(D.getMonth()+1)+'.',c:'#7b2fbf',th:['alm','wald','nacht','cany'][r()*4|0],seed:k%99991+1,d,len:L,t:Math.round(L/12.4),p:Math.round(L*(4+d*5)/500)*500,day:k}};
TR.push(dayT());
/* Jibpark: ein großer Sprung nach dem anderen, gebaut für Flips, Flatspins und Corks */
TR.push({n:'Jibpark',l:'Big Air',c:'#e0457b',th:'abend',seed:91,d:.6,len:1200,t:92,p:16000,park:[0,1,1,2,0,2,3,1,2,3]});
/* Downhill: r Steinfeld, w Wurzeln, c Anlieger, d Drop, 0 bis 2 Sprung, s Steilstück */
TR.push({n:'Downhill',l:'steil',c:'#00a894',th:'nebel',seed:133,d:.8,len:1500,t:99,p:12000,dh:'s1crcwd0crccs2wcdr1ccwrs2dc1'});
/* Big Air Line: r Rollercoaster, t Table, h/H Hip links/rechts, u Step-up, n Step-down, w Whale Tail, b Boner Log, l Log Gap, f Sharkfins, g Roadgap, z Finale */
TR.push({n:'Big Air Line',l:'crazy',c:'#ff5a1f',th:'berg',seed:77,d:.9,len:1600,t:102,p:22000,mega:'rthunwHblfgz'});
/* Mega-Jump-Map: a Table, b Bus-Gap, c Step-up, d Zug-Gap, e Kliff, f Hochhaus, g Dreier-Kombi, z Finale. < und > sind Kurven dazwischen */
TR.push({n:'Mega-Jump-Map',l:'riesig',c:'#d8a614',th:'cany',seed:205,d:.9,len:2100,t:118,p:45000,mega:'ab<cd>egf<z',giga:1});
TH.sprung={...TH.sommer};TH.forst={top:'#5f93a8',hor:'#dbe6cf',sun:'#fff2c8',amb:.62,dir:.78,g:['#4c6b34','#3d5a2c','#6b7f3e'],trail:['#6e4a30','#5c3c27'],m:['#5d7f80','#7c9c94','#eef4ea'],pine:['#2a6038','#1e4a2c'],rock:'#858880',tuft:'#6f9a44',dust:'#8a6a4c'};
/* Der Riesensprung: nur ein einziger Sprung, 3 bis 7 Sekunden Flug. Das Tempo bestimmt der Fahrer, die Landung ist über 150 m lang */
TR.push({n:'Der Riesensprung',l:'ein Sprung',c:'#8a3ffc',th:'sprung',seed:311,d:.9,len:560,t:40,p:6000,mega:'1',giga:1,eins:1});
/* Singleline: schmaler Pfad durch dichten Wald, nur Wurzeln und Steine. w Wurzelteppich, s Steinfeld, t Wurzeltreppe, f große Felsen am Rand, k Kehre */
TR.push({n:'Singleline',l:'technisch',c:'#5b7f2b',th:'forst',seed:419,d:.7,len:1300,t:112,p:3000,sgl:'wkswtfkwstkfwskttwfkswtkfs'});
/* Schnee: wd macht die Bahn breiter, sn heißt Schnee. c Carving-Kurven, g Riesenslalom, r Wellen, 0 bis 2 Kicker, d Wechte, h Schuss, b Box */
Object.assign(TH,{glet:{top:'#1766bd',hor:'#d3e6f6',sun:'#fff3da',amb:.62,dir:.8,g:['#dbe6f5','#c3d3ea','#eef5ff'],trail:['#eef4fc','#d5e1f2'],m:['#5f82aa','#93b0cf','#ffffff'],pine:['#2c6a4c','#1f4f39'],rock:'#77828f',tuft:'#e6f0ff',dust:'#ffffff',sn:1},
 spark:{top:'#33408f',hor:'#ffbf9c',sun:'#ffcfa0',amb:.6,dir:.8,g:['#cfd2ec','#b3b8dc','#efe6f2'],trail:['#e6e2f2','#cbc9e4'],m:['#6a6aa0','#a08fb8','#ffe6da'],pine:['#275a52','#1c4340'],rock:'#77758c',tuft:'#eadff2',dust:'#fff4ee',sn:1}});
TR.push({n:'Gletscherpiste',l:'Ski, Board',c:'#2b9fd8',th:'glet',seed:523,d:.5,len:1700,t:128,p:12000,snow:'cgkr0hcRkdg1crkcgh2',wd:5,sn:1});
TR.push({n:'Snowpark',l:'Ski, Board',c:'#7a5cff',th:'spark',seed:541,d:.6,len:1450,t:112,p:18000,snow:'0sb1s2csb0Rs1bcs212',wd:4,sn:1});
/* Lawinenhang: Kurz nach dem Start löst sich oben eine Lawine. m Buckelpiste, f Felsen */
Object.assign(TH,{lawi:{top:'#2c5cab',hor:'#ffd9ae',sun:'#ffd69a',amb:.6,dir:.85,g:['#d6def2','#b4c2e2','#fff0e0'],trail:['#ebeefa','#cad5ee'],m:['#5d6f9e','#ad93ae','#ffdcc0'],pine:['#28604a','#1b4538'],rock:'#6d7280',tuft:'#e6ecff',dust:'#ffffff',sn:1}});
TR.push({n:'Lawinenhang',l:'Ski, Board',c:'#e8481c',th:'lawi',seed:577,d:.7,len:1750,t:98,p:14000,snow:'hdcf1mhcR2fcmh1',wd:4.5,sn:1,law:1});
/* Hot Shots, Bikepark Leogang: 3.300 m lang, 352 Höhenmeter, 2,5 m breit, von der Bergstation der Asitzbahn bis zum Flow Link. Der Bau steht in hot.js */
TH.leo={top:'#2f7fc8',hor:'#cfdde0',sun:'#fff0cc',amb:.62,dir:.8,g:['#5d8238','#40602b','#86a44a'],trail:['#a3937f','#857666'],m:['#5f676e','#8f9396','#c4c1b8'],pine:['#33603a','#1b3f28'],rock:'#96928a',tuft:'#7fa844',dust:'#b5a895',cow:1,st:1};
TR.push({n:'Hot Shots Leogang',l:'Jumpline',c:'#17150f',th:'leo',seed:613,d:.85,len:3300,t:285,p:40000,mega:'-',hs:'DotSthoSTfWtNSttnSWoTStnfSTotSnTWtSTot',ofs:.0342});
const EVA=13,EVB=28,ORD=[0,15,12,14,13,1,4,2,5,11,7,6,8,9,10,3];
const BK=[{n:'Fuchs',c:'#e8481c',j:'#1769d1',p:0},{n:'Gams',c:'#0fa3a3',j:'#ffd21f',p:60},{n:'Adler',c:'#f4c20d',j:'#d9281e',p:180},{n:'Yeti',c:'#f3f6fa',j:'#7b2fbf',p:400}];
let S={coins:0,own:[0],bike:0,best:{},mute:false,items:[],look:{},glook:{},maps:[],set:{}};
try{const n=localStorage.getItem('bergab3d'),o=n||localStorage.getItem('bergab1');if(o){const p=JSON.parse(o);if(!n)p.best={};S=Object.assign(S,p)}}catch(e){}
const SD={pot:0,steer:1,rot:1,cam:1,flip:0,ghost:1,clp:1,fov:1,tg:1,shk:2,tlt:1,col:1,bri:1,bts:1,bta:1,inv:0,vib:1,vs:2,vw:2,vm:1,fx:1,tz:0,ht:1,hp:1,hn:1,hl:1,hh:1,fps:0,ta:1,/* Scooter */ssp:1,swh:1,sho:1,san:1,sle:1,sgr:1,sla:1};S.set=Object.assign({god:0,nc:0,moon:0,fast:0,mx:0},SD,S.set);const god=k=>S.set.god&&(!k||S.set[k]);
/* God Mode nur mit Code, hier steht nur seine Prüfsumme */
const sum1=t=>{let a=0xdeadbeef,b=0x41c6ce57;for(const c of'bergab:'+t.trim().toUpperCase()){const k=c.codePointAt(0);a=Math.imul(a^k,2654435761);b=Math.imul(b^k,1597334677)}for(let i=0;i<5000;i++){a=Math.imul(a^b>>>15,2246822507);b=Math.imul(b^a>>>13,3266489909)}return(a>>>0).toString(36)+(b>>>0).toString(36)},GC='14g8sq61bh0d4l';if(!S.gc)S.set.god=0;
if(!S.v8){S.v8=1;for(const l of[S.look,S.glook])if(l&&l.xt===0)l.xt=1}
if(S.day!==TR[5].day){S.day=TR[5].day;delete S.best[5]}
const save=()=>{try{localStorage.setItem('bergab3d',JSON.stringify(S))}catch(e){}};

/* ---------- Strecke: Mittellinie in Metern, u = Abstand nach links ---------- */
/* nSd: Startzahl der Endlos-Strecke, wenn man bei einem Freund mitfährt */let nSd=0;
class World{
 constructor(t){this.t=t;this.hs=t.hs?1:0;this.wd=t.wd||0;this.sn=t.sn?1:0;this.r=rnd(this.sd=t.seed||nSd||Date.now()&1e6);nSd=0;this.ph=this.r()*50;this.X=[];this.Z=[];this.A=[];this.K=[];this.Y=[];this.M=[];this.ramps=[];this.ob=[];this.hints=[];this.cp=[];this.rg=[];this.dec=[];this.bst=[];
  this.x=this.z=this.a=this.y=0;this.sl=-.12;this.last='';this.near=[];
  this.seg(30,0,-.2);
  if(t===TR[0]){this.hints=KEYB?[[4,'A und D lenken, S bremst'],[34,'Baumstamm! Leertaste für Hop'],[74,'W A S D: Flip oder Spin. Bei Grün loslassen'],[54,'Leertaste halten, an der Kante loslassen: Pop'],[128,'In der Luft Pfeiltaste halten: Trick, mit Q dazu noch neun mehr']]:[[4,'Linker Daumen: lenken, nach unten bremsen'],[34,'Baumstamm! Rechts tippen für Hop'],[74,'Links ziehen: Flip oder Spin. Bei Grün loslassen'],[54,'Rechts halten, an der Kante loslassen: Pop'],[128,'In der Luft rechts wischen und halten: Trick, vom Plus-Knopf aus noch neun mehr']];
   this.seg(24,0,-.2);this.ob.push({t:'log',s:this.n-4});this.seg(26,0,-.2);this.jump('table',.1);this.seg(12,0,-.2);this.jump('table',.3)}
  if(t.items){this.bz=[];this.wr=[];this.sf=[];this.nz=[];this.span=t.items.map(([k,z])=>{const a=this.n;this.cp.push(a);this.block(k,z);return[a,this.n]})}
  else if(t.dh){this.hints=[[4,'Steinfeld: fahr die freie Linie'],[40,KEYB?'Leertaste halten: ducken macht schneller':'Hop halten: ducken macht schneller']];let g=1;for(const k of t.dh){const n=this.n;this.cp.push(n);
   if(k==='s')this.seg(30,0,-.5);if(k==='c'){g=Math.abs(this.a)>.5?-Math.sign(this.a):-g;this.seg(38,g/mix(46,36,this.r()),-.3);this.ob.push({t:'arrow',s:n+13,u:-g*8.5,g})}
   if(k==='r'||k==='w'){const L=k==='r'?40:28,p=this.r()*TAU,a=k==='r'?1.5:0;this.seg(L,0,-.36);this.rg.push({s:n+3,e:n+L-3,w:k==='w',l:x=>a*Math.sin(p+x*.16)});if(k==='r')this.coins(n+8,5,q=>a*Math.sin(p+(5+q*12)*.16))}
   if(k==='d'){const h=2.6;this.seg(12,0,-.14);const s=this.n;this.seg(18,0,-.16);this.seg(26,0,-.5);this.ramps.push({s,e:s+16,w:2.4,wood:1,p:x=>h*ss(0,13,x)})}
   if(k>='0'&&k<='2'){this.seg(10,0,-.4);this.jump('big',.7,+k)}
   this.seg(6,0,-.3)}}
  else if(t.park){this.hints=[[4,KEYB?'Leertaste vor der Kante halten: mehr Pop':'Hop vor der Kante halten: mehr Pop'],[40,'Große Sprünge: Zeit für Flips und Corks']];t.park.forEach((z,i)=>{this.cp.push(this.n);if(i&&i%3===0){const g=Math.abs(this.a)>.3?-Math.sign(this.a):i%2?1:-1;const n=this.n;this.seg(46,g/58,-.26);this.ob.push({t:'arrow',s:n+17,u:-g*8.5,g})}this.seg(22+z*5,0,-.42);this.jump('big',.6,z);this.seg(6,0,-.2)})}
  else if(t.snow)this.schnee(t.snow);
  else if(t.sgl)this.single(t.sgl);
  else if(t.hs)this.hot(t);
  else if(t.mega){for(const k of t.mega)t.giga?this.giga(k):this.mega(k);
   /* Fahnen an jeder Kante, weiße Linien auf der Landung zeigen das Ziel, Zuschauer an den dicksten Sprüngen */
   for(const q of this.ramps)if(q.to){const L=q.s+q.lip,l=this.ramps.find(r=>r!==q&&!r.fin&&q.to>r.s&&q.to<r.e)||q;if(!q.fin)this.dec.push({t:'flags',s:L-.4,u:(q.wf?q.wf(q.lip):q.w)+.9,y:this.H(L-.1,0,1)});if(!q.fin||!q.u)this.dec.push({t:'mark',kn:1,s:q.to-9,u:l.u||0,w:l.w-.5,wf:l.wf&&(x=>l.wf(x-l.s)-.4)});if(!t.giga&&(q.whale||q===this.ramps[this.ramps.length-2]))for(const g of[-1,1])for(let i=0;i<9;i++)this.dec.push({t:'fan',s:q.s+(q.whale?6:-14)+i*3.6+(i*7%3)*.6,u:g*(8.3+(i*5%4)*.7),k:i+(g+1)*5,g})}}
  else while(t.len?this.n<t.len:this.n<420)this.piece();
  if(t.len){this.fin=this.n+8;this.seg(22,0,-.1);if(t.items){this.seg(48,0,0);const N=this.n;for(let i=0;i<28&&this.frei9(N);i++)this.seg(10,0,0);this.mi9=this.enge()}else this.seg(330,0,0)}if(t.snow){if(t.law)this.law={on:0,s:0,v:0,p:0,t:0};pisteDeko(this)}}
 get n(){return this.X.length}
 /* Auslauf hinter dem Ziel nur so weit, wie er dem Rest der Strecke nicht zu nahe kommt */
 frei9(N){for(let i=0;i<N-90;i+=6)if(Math.hypot(this.X[i]-this.x,this.Z[i]-this.z)<95)return false;return true}
 seg(L,k,sl){for(let i=0;i<L;i++){const q=(i+.5)/L,kk=k*ss(0,.28,Math.min(q,1-q));this.X.push(this.x);this.Z.push(this.z);this.A.push(this.a);this.K.push(kk);this.Y.push(this.y);this.M.push(this.sl);
  this.a+=kk;this.x+=Math.sin(this.a);this.z+=Math.cos(this.a);const o=this.sl;this.sl+=(sl-this.sl)*.09;this.y+=(o+this.sl)/2}}
 coins(s,n,u=0,f){for(let i=0;i<n;i++)this.ob.push({t:'coin',s:s+i*2.4,u:typeof u==='function'?u(i/n):u,f:f?f(i*2.4):null})}
 jump(k,d,z){const r=this.r,s0=this.n+12;let Lk=6,m=.52+d*.12,D=8+d*4,Ln=9;if(k==='big'){[Lk,m,D,Ln]=[[8,.74,12,12],[9,.86,17,13],[10,.96,21,15],[11,1.04,25,19]][z??1]}
  const hk=m*Lk/2,a=x=>m*x*x/(2*Lk),l=x=>hk*(.5+.5*Math.cos(PI*clamp(x/Ln,0,1)));
  this.seg(12+Lk+D+Ln+12,0,k==='big'?-.26:-.2);const w=k==='big'?3.4:3;
  if(k==='table')this.ramps.push({s:s0,e:s0+Lk+D+Ln,w,p:x=>x<Lk?a(x):x<Lk+D?hk-.3*ss(0,1,(x-Lk)*2):Math.min(hk-.3,l(x-Lk-D)),lip:Lk,to:s0+Lk+D+Ln*.72});
  else this.ramps.push({s:s0,e:s0+Lk,w,p:a,lip:Lk,wood:1,fr:s0+Lk+D+1,to:s0+Lk+D+Ln*.72},{s:s0+Lk+D,e:s0+Lk+D+Ln,w:w+.6,p:x=>l(x)*.94});
  const S0=s0+Lk-.05,y0=this.H(S0,0,1),mm=this.M[S0|0]+m;this.coins(S0+3,k==='big'?7:4,0,x=>y0+1+mm*(x+3)-G/2*((x+3)/13)**2)}
 /* Landehügel ab e: Vorne führt eine Schräge hoch. Wer den Absprung verpasst, rollt drüber, statt gegen eine Wand zu fahren */
 hill(e,hl,Ln,f,o){const L=Math.min(Math.round(hl*1.6),f);this.ramps.push({s:e-L,e:e+Ln+4,dirt:1,p:x=>x<L?hl*ss(0,L,x):hl*(.5+.5*Math.cos(PI*clamp((x-L-4)/Ln,0,1))),...o})}
 /* Mega-Jump-Map: Das Gelände wird Meter für Meter unter der Flugbahn gebaut, bis sie auf Höhe der Landung ist. So passt jede Landung genau.
    Tempo-Streifen vor jedem Absprung bringen jedes Fahrzeug auf das Tempo, für das der Sprung gebaut ist */
 giga(k){if(k==='1')return this.eins();if(k==='<'||k==='>'){const g=k==='<'?1:-1,n=this.n;this.seg(58,g/62,-.24);this.ob.push({t:'arrow',s:n+22,u:-g*8.5,g});return}
  const F={a:['Riesen-Table',16.5,.74,14,5,26,-.26],b:['Bus-Gap',18.5,.82,16,6,30,-.3],c:['Step-up aufs Plateau',20.5,1.04,20,11,34,-.04],d:['Zug-Gap',21,.88,18,7,36,-.32],e:['Das Kliff',19,.62,14,6,46,-.8],g:['Dreier-Kombi',15.5,.78,12,4.5,24,-.3],f:['Hochhaus-Sprung',22.5,1.08,22,9,42,-.36],z:['Finale: alles geben',25,1.06,24,10,54,-.4]}[k],[nm,v0,m,Lk,hl,Ln,sw]=F;this.cp.push(this.n);
  for(let i=0;i<(k==='g'?3:1);i++){const at0=this.n+2;this.seg(i?14:k==='z'?84:64,0,i?-.35:-.52);this.seg(12+Lk,0,-.1);const s0=this.n-Lk,lip=s0+Lk,hk=m*Lk/2,L9=i?22:36,pd={s:s0-L9-2,e:lip-.4,v:v0};this.bst.push(pd);this.dec.push({t:'pad',s:pd.s,L:L9+Lk+1});
   let x=0,y=this.Y[this.n-1]+hk,vx=v0,vy=v0*(this.M[this.n-1]+m),tz=0;const bahn=[];while(tz<12){for(;x<this.n-lip;tz+=.01){x+=vx*.01;y+=vy*.01;vy-=G0*.01;vx-=.0035*vx*vx*.01;bahn.push([x,y])}if(vy<0&&y<this.y+.82*hl)break;this.seg(1,0,sw)}
   const dk=4,e=Math.round(this.n-dk-Ln*.28),D=e-lip;this.seg(Math.round(Ln*.72)+(k==='g'&&i<2?6:18),0,Math.max(sw,-.42));const w=k==='z'?5:4.4,wl=k==='a'?w:7.5,to=e+dk+Ln*.42,a=x=>m*x*x/(2*Lk),l=x=>hl*(.5+.5*Math.cos(PI*clamp((x-dk)/Ln,0,1)));
   if(k==='a')this.ramps.push({dirt:1,big9:1,s:s0,e:e+dk+Ln,w,p:x=>x<Lk?a(x):x<Lk+D?mix(hk-.3,hl,ss(0,D,x-Lk)):l(x-Lk-D),lip:Lk,to});else{this.ramps.push({dirt:1,big9:1,s:s0,e:lip,w,p:a,lip:Lk,fr:e+2.5,to});this.hill(e,hl,Ln,D-12,{w:wl,big9:1})}
   const H9=x=>{const q=bahn[Math.min(bahn.length-1,bahn.findIndex(b=>b[0]>=x))];return q?q[1]:0},M9=Math.round(e+dk+Ln*.28-lip);if(!i)this.hints.push([at0,nm+(k==='g'?': drei Sprünge direkt hintereinander':': '+M9+' Meter weit')]);this.wt9=Math.max(this.wt9||0,M9);
   for(let j=0;j<8;j++){const x=6+j*(M9-16)/8;this.ob.push({t:'coin',s:lip+x,u:0,f:H9(x)+1.2})}
   /* Feuerring am höchsten Punkt */const hx=bahn.reduce((b,q)=>q[1]>b[1]?q:b)[0];if(k!=='a')this.ob.push({t:'ring',s:lip+hx,u:0,f:H9(hx)+1.2,r:4.6});
   const mi=lip+(D-hl*1.6)*.5;if(k==='b'){const n=Math.max(5,Math.min(9,Math.floor((D-hl*1.6-10)/3)));for(let j=0;j<n;j++){const s=mi+(j-(n-1)/2)*3;this.dec.push({t:'bus',s,k:j});this.ob.push({t:'x',s,u:0,r:4.4,h:3})}}
   if(k==='d'){this.dec.push({t:'zug',s:mi});for(let u=-16;u<=16;u+=4)this.ob.push({t:'x',s:mi,u,r:2.3,h:3.6})}
   if(k==='f'){this.dec.push({t:'turm',s:lip+hx,h:H9(hx)-7.5});for(const u of[-4,0,4])this.ob.push({t:'x',s:lip+hx,u,r:4.5,h:H9(hx)-7.5-this.y0(lip+hx)})}
   if(i===0)for(const g of[-1,1])for(let j=0;j<10;j++)this.dec.push({t:'fan',s:lip-14+j*2.6+(j*7%3)*.6,u:g*(w+Math.max(5,hk*1.1)+4+(j*5%4)*.7),k:j+(g+1)*5,g})}}
 /* Ein Sprung für jedes Tempo: Die Landung folgt den Flugbahnen von EVA bis über EVB m/s. Je schneller, desto weiter vorn trifft man auf, und dort ist
    der Hang so steil, dass der Aufprall weich bleibt */
 eins(){const Lk=18,m=.7,hk=m*Lk/2,c=17,smin=-1.05;this.cp.push(this.n);this.seg(120,0,-.5);const pe=this.n;this.seg(12+Lk,0,-.1);const s0=this.n-Lk,lip=this.n,mm=m+this.M[lip-1];this.lip=lip;
  this.bst.push({s:14,e:lip-.4,v:EVB,eins:1});this.dec.push({t:'pad',s:30,L:lip-34});
  const flug=(v,f)=>{let x=0,y=0,vx=v,vy=v*mm,t=0;while(t<14){x+=vx*.01;y+=vy*.01;vy-=G0*.01;vx-=.0035*vx*vx*.01;t+=.01;if(f(x,y,vx,vy,t))return[x,y,vx,vy,t]}},P=[[0,-hk]];
  const a0=flug(EVA,(x,y,a,b,t)=>t>=3);let[X,Y]=a0,s=(a0[3]+c)/a0[2];P.push([X,Y]);const ZT=[[3,X]];
  for(let v=EVA+.25;v<=EVB+5;v+=.25){const q=(a,b)=>Math.max(smin,(b+c*Math.hypot(1,s))/a),r=flug(v,(x,y,a,b)=>x>X&&b<0&&y<=Y+q(a,b)*(x-X));if(!r)break;s=q(r[2],r[3]);const t=ZT[ZT.length-1][0]+1;if(r[4]>=t&&t<8)ZT.push([t,r[0]]);[X,Y]=r;P.push([X,Y])}
  /* unten sanft auslaufen, damit der Hang nicht in eine Kante läuft */const y1=this.y,XE=X,YE=Y,sE=s,TL=120,H=x=>{if(x<XE){let i=1;while(P[i][0]<x)i++;const[a,b]=P[i-1],[d,e]=P[i];return b+(e-b)*(x-a)/(d-a)}const q=Math.min(TL,x-XE);return YE+sE*(q-q*q/(2*TL))-.03*Math.max(0,x-XE-TL)},g=x=>{let z=0;for(let i=-4;i<5;i++)z+=H(Math.max(0,x+i));return z/9},N=Math.round(XE+TL+90);
  this.wt9=Math.round(XE);for(let x=1;x<=N;x++){this.X.push(this.x);this.Z.push(this.z);this.A.push(this.a);this.K.push(0);this.Y.push(this.y);this.M.push(this.sl);this.x+=Math.sin(this.a);this.z+=Math.cos(this.a);const o=x<5?mix(H(x),g(x),x/5):g(x);this.y=y1+hk+o;this.sl=x<5?-.4:(g(x+1)-g(x-1))/2}
  this.ramps.push({dirt:1,big9:1,s:s0,e:lip,w:5,p:x=>m*x*x/(2*Lk),lip:Lk});/* kein festes Ziel, sonst würde die Luftkorrektur jeden Flug gleich weit machen */this.dec.push({t:'flags',s:lip-.4,u:5.9,y:this.H(lip-.1,0,1)});
  for(const[t,x]of ZT)this.dec.push({t:'mark',s:lip+x-4.5,u:0,w:12},{t:'tafel',s:lip+x,u:14.5,n:t+' s'},{t:'tafel',s:lip+x,u:-14.5,n:t+' s'});
  this.po={s:this.n+2,u:-9.2};this.dec.push({t:'portal',...this.po});for(const x of[4,9,14,19,24])for(const u of[-3,0,3])this.ob.push({t:'coin',s:lip+XE+TL+x*2,u,f:null});
  const e=S.ej;this.hints=[[4,'Nur ein Sprung: Je schneller du bist, desto weiter fliegst du'],[46,MXB?'Vollgas: ganz weit. Bremsen: kürzer':KEYB?'W halten: ganz weit. S bremst für einen kurzen Flug':'Stick nach oben: ganz weit. Nach unten: kürzer'],...(e?[[92,'Dein Rekord: '+e[0]+' Meter']]:[]),[Math.round(lip+XE+TL*.5),'Rechts neben dem Ziel: Portal nach oben']];
  for(const g of[-1,1])for(let j=0;j<10;j++)this.dec.push({t:'fan',s:lip-16+j*2.6+(j*7%3)*.6,u:g*(16+(j*5%4)*.7),k:j+(g+1)*5,g})}
 /* Breite Piste im Schnee */
 schnee(P){const r=this.r,A=8.5+this.wd,L=this.t.len-30;let g=1,i=0;this.hints=[[4,KEYB?'A und D: auf die Kante und durch die Kurve ziehen':'Links ziehen: auf die Kante und durch die Kurve ziehen'],[40,this.t.law?'Hinter dir löst sich eine Lawine. '+(KEYB?'W halten: Hocke, viel schneller':'Stick nach oben: Hocke, viel schneller'):this.wd>4?'Fahr durch die Tore, jedes Tor in Folge zählt mehr':KEYB?'Leertaste vor der Kante halten, dann loslassen: mehr Pop':'Hop vor der Kante halten, dann loslassen: mehr Pop']];
  while(this.n<L){const k=P[i++%P.length],n=this.n;this.cp.push(n);
   if(k==='c'){g=Math.abs(this.a)>.35?-Math.sign(this.a):-g;const R=mix(62,48,r());for(const z of[1,-1,1]){const m=this.n;this.seg(z>0&&m===n?46:64,z*g/R,-.27);this.ob.push({t:'arrow',s:m+20,u:-z*g*A,g:z*g})}this.coins(n+16,7,q=>g*2.4*Math.sin(q*PI))}
   if(k==='g'){/* Riesenslalom: abwechselnd rechts und links */const N=8;this.seg(18+N*27,0,-.29);for(let j=0;j<N;j++)this.ob.push({t:'tor',s:n+20+j*27,u:(j%2?-1:1)*mix(2.6,3.9,r()),w:2.3,k:j,n:N})}
   if(k==='r'){this.seg(4*11+18,0,-.26);this.ramps.push({s:n+7,e:n+7+44,w:3.6+this.wd,dirt:1,p:x=>.55*(1-Math.cos(x/11*TAU))})}
   if(k==='h')this.seg(70,0,-.48);
   if(k==='s'){/* Rails: Doppelrohr, Regenbogen und Knickrail */this.seg(18,0,-.24);const s=this.n;this.seg(46,0,-.17);for(const[u,L9,R9,p]of[[-3.4,26,.075,x=>.55*ss(0,4,x)],[0,24,.1,x=>ss(0,4,x)*(.4+.75*Math.sin(PI*clamp((x-3)/21,0,1)))],[3.4,30,.1,x=>ss(0,4,x)*(1-.5*ss(12,18,x))]])this.ramps.push({s,e:s+L9,w:.5,u,wood:1,box:1,rail:R9,dop:u<0?.14:0,c:[u>0?'#e0322a':u<0?'#2f9ae0':'#ffc21a'],p})}
   if(k==='k'){/* Kleine Kicker am Pistenrand, wie man sie sich selbst baut */this.seg(84,0,-.31);let z=r()<.5?1:-1;for(let j=0;j<3;j++){this.ramps.push({s:n+14+j*24,e:n+21+j*24,w:1.5,u:z*(this.wd+.2),dirt:1,lip:7,p:x=>x*x*.021});z=-z}}
   if(k==='R'){/* Roadgap: über die Straße, auf der die Pistenraupe fährt */this.seg(10,0,-.36);const z=this.ramps.length,q0=this.n+12;this.hints.push([n-34,'Roadgap! Schwung mitnehmen und drüber']);this.jump('big',.6,1);for(const q of this.ramps.slice(z))q.w+=q.wood?1.2:2.2,q.wood=0,q.dirt=1,q.kik=1;const s=q0+9+17/2;this.dec.push({t:'road',s,sn:1},{t:'rau',s,u:this.wd+7,g:1,quer:1})}
   if(k==='m'){this.seg(76,0,-.3);(this.bk=this.bk||[]).push({s:n+8,e:n+70})}
   if(k==='f'){this.seg(78,0,-.3);let z=r()<.5?1:-1;for(let j=0;j<4;j++){this.ob.push({t:'rock',s:n+16+j*17,u:z*mix(1.6,3,r()),k:r()});if(j<3)this.coins(n+20+j*17,2,-z*1.4);z=-z}}
   if(k==='d'){/* Wechte über die halbe Bahn, unten steil */const h=2.4;this.seg(14,0,-.14);const s=this.n;this.seg(18,0,-.16);this.seg(34,0,-.52);this.ramps.push({s,e:s+16,w:3.4+this.wd,dirt:1,p:x=>h*ss(0,13,x)})}
   if(k==='b'){this.seg(16,0,-.24);const s=this.n;this.seg(34,0,-.17);for(const[u,h,B1]of[[-3.4,.5,.62],[0,.62,.5],[3.4,.4,.8]])this.ramps.push({s:s+(u?3:0),e:s+(u?3:0)+(u?17:20),w:B1,u,wood:1,box:1,c:u>0?['#ff7a3c','#ff7a3c','#e9edf2']:u<0?['#2f9ae0','#2f9ae0','#e9edf2']:['#ffd21f','#ffd21f','#e9edf2'],p:x=>h*ss(0,3,x)})}
   if(k>='0'&&k<='2'){this.seg(16,0,-.42);const z=this.ramps.length;this.jump('big',.6,+k);for(const q of this.ramps.slice(z))q.w+=q.wood?1.2:2.2,q.wood=0,q.dirt=1,q.kik=1}
   this.seg(8,0,-.24)}}
 /* Schmaler Waldpfad. Die Richtung pendelt um geradeaus, damit sich der Pfad nie selbst kreuzt */
 single(P){const r=this.r,k9=(w,R)=>{/* Kurve um w Bogenmaß mit Radius R */const L=Math.round(Math.abs(w)*R/.72);this.seg(L,Math.sign(w)/R,-.17);return L},weg=(lo,hi)=>{const g=Math.abs(this.a)>.25?-Math.sign(this.a):r()<.5?1:-1;return g*mix(lo,hi,r())},pt=m=>{this.X.push(this.x);this.Z.push(this.z);this.A.push(this.a);this.K.push(0);this.Y.push(this.y);this.M.push(this.sl);this.x+=Math.sin(this.a);this.z+=Math.cos(this.a);const o=this.sl;this.sl=m;this.y+=(o+m)/2};
  this.sgl=1;this.hints=[[4,'Schmaler Pfad: nur Wurzeln und Steine'],[36,KEYB?'S bremst vor engen Kurven, Leertaste hebt dich über Felsen':'Stick nach unten bremst vor engen Kurven, Hop hebt dich über Felsen']];let nr=0;
  const wf=(s,e)=>this.rg.push({s,e,w:1,l:()=>0}),sf=(s,e)=>{const p=r()*TAU,l=x=>.55*Math.sin(p+x*.2);this.rg.push({s,e,w:0,f:.38,l});this.coins(s+4,4,q=>l(4+q*9.6))};
  while(this.n<this.t.len-26){const k=P[nr++%P.length],n=this.n;this.cp.push(n);
   if(k==='w'){k9(weg(.35,.6),mix(30,44,r()));wf(n+3,this.n+2);this.seg(8,0,-.24)}
   if(k==='s'){this.seg(10,0,-.2);const a=this.n;k9(weg(.3,.5),mix(38,52,r()));sf(a,this.n)}
   if(k==='t'){/* Stufen, an jeder Kante liegen dicke Wurzeln */this.seg(12,0,-.2);const a=this.n;for(let i=0;i<4;i++){pt(-.08);this.dec.push({t:'wz',s:this.n-.2,k:this.n});for(const m of[-.42,-.4,-.14,-.08,-.08,-.1,-.1,-.12])pt(m)}wf(a-2,this.n);this.seg(10,0,-.2)}
   if(k==='f'){this.seg(14,0,-.18);let z=r()<.5?1:-1;for(let i=0;i<3;i++){this.ob.push({t:'rock',s:this.n,u:z*mix(.95,1.2,r()),k:r()});z=-z;this.seg(19,(r()-.5)*.012,-.18)}}
   if(k==='k'){const w=weg(.9,1.25);k9(w,mix(15,20,r()));this.seg(9,0,-.2);wf(this.n-8,this.n+3)}
   this.seg(7,0,-.18)}}
 /* Riesensprünge: Die Weite kommt aus der Flugbahn bei v m/s, damit die Landung dort steht, wo man ankommt */
 mega(k,{q:q9=1}={}){const F={t:['Table: zum Reinkommen',10,.74,13,3.2,20],h:['Hip: in der Luft zur Seite',11,.88,12.6,3.6,22],u:['Step-up: hoch hinauf',12,1.02,12.2,5.6,20],n:['Step-down: tief hinunter',10,.62,13.4,1.6,24],b:['Boner Log: gerade drauf und Pop',13,.7,11.6,3.4,22],l:['Log Gap: über die Stämme',11,.9,12.6,3.8,22],g:['Roadgap: über die Straße',12,.95,12.6,4.2,24],z:['Finale: 110 Fuß, alles geben!',14,.98,13.2,5,26]},g=k==='H'?-1:1;if(k==='H')k='h';
  this.cp.push(this.n);const hn=s=>this.t.items||this.hints.push([this.n+2,s]),Z9=(v,p=1)=>v*mix(1,q9,p);
  if(k==='r'){hn('Rollercoaster');this.seg(16,0,-.3);const s=this.n,E=112;this.seg(30,1/110,-.2);this.seg(52,-1/85,-.2);this.seg(38,1/110,-.24);this.ramps.push({s,e:s+E,w:2.4,wood:1,open:1,p:x=>1.3*q9*Math.min(ss(0,16,x),ss(0,18,E-x))+(x>11&&x<101?1.35*q9*(1-Math.cos((x-11)/30*TAU)):0)});this.coins(s+14,12);return}
  if(k==='f'){hn('Sharkfins: such dir eine Flosse aus');this.seg(26,0,-.46);const s=this.n+10;for(const[u,x,L,h,w]of[[0,0,9,2.9,1.1],[2.7,4,9,3.2,1],[-2.7,4,9,3.2,1]])this.ramps.push({s:s+x,e:s+x+L,w,u,p:q=>h*q9*(q/L)**2.3,lip:L,fin:1,fr:s+32,to:s+24+7+24*.62});
   const a=s+24;this.seg(76,0,-.3);this.ramps.push({s:a,e:a+32,w:4.8,dirt:1,p:x=>3.2*q9*(x<7?ss(0,7,x):.5+.5*Math.cos(PI*clamp((x-7)/24,0,1)))});return}
  /* Whale Tail: Holzbau wie eine Walflosse. Mit einem Sprung drauf, durch die Mulde, am hochgezogenen Ende mit dem nächsten Sprung wieder runter */
  if(k==='w'){hn('Whale Tail: Sprung drauf, Sprung runter');const L1=Math.round(Z9(10)),m1=.86,h1=Z9(4.4),L2=Math.round(Z9(46)),lo=Z9(1.6),Lk2=Math.round(Z9(11)),m2=.92,sw=-.27,Ld=28,hd=Z9(4.6),k1=x=>m1*x*x/(2*L1),
    reach=(m,v,up)=>{const q=G0/(2*v*v);return(m+Math.sqrt(m*m+4*q*up))/(2*q)};this.seg(40,0,-.5);this.seg(10+L1,0,-.14);
   const s=this.n-L1,D1=Math.round(reach(m1,Z9(14.4,.5),m1*L1/2-h1*.93)-9),t=s+L1+D1,b=L2-Lk2,h2=lo+m2*Lk2/2,D2=Math.round(reach(m2,Z9(12.1,.5),h2-hd*.92)-15),e=t+L2+D2;this.seg(D1+L2+D2+Ld+16,0,sw);
   this.ramps.push({s,e:s+L1,w:3.2,p:k1,lip:L1,dirt:1,fr:t+2.5,to:t+22},
    {s:t,e:t+L2,wf:x=>x<b?mix(5.4,2.5,ss(6,b-4,x)):mix(2.5,4.6,ss(b,L2,x)),w:5.4,p:x=>x<b?mix(lo,h1,.5+.5*Math.cos(PI*clamp((x-3)/(b-7),0,1))):lo+m2*(x-b)**2/(2*Lk2),lip:L2,wood:1,open:1,whale:1,c:['#4f87a8','#437894','#2c5670'],fr:e+2.5,to:e+4+(Ld-4)*.6});this.hill(e,hd,Ld-4,D2-6,{w:4.6});
   for(const[a,m,n]of[[s+L1,m1,7],[t+L2,m2,8]]){const S=a-.05,y=this.H(S,0,1),mm=this.M[S|0]+m;this.coins(S+3,n,0,x=>y+1+mm*(x+3)-G0/2*((x+3)/14)**2)}return}
  const[nm,Lk0,m,v0,hl0,Ln0]=F[k],Lk=Math.round(Z9(Lk0)),v=Z9(v0,.7),hl=Z9(hl0),Ln=Math.round(Z9(Ln0)),dk=4,hk=k==='b'?m*(Lk-2.5):m*Lk/2,q=G0/(2*v*v),xh=(m+Math.sqrt(m*m+4*q*(hk-.92*hl)))/(2*q),D=Math.round(xh-dk-Ln*.28);hn(nm);
  {const f=1+(q9-1)*(q9<1?3.4:1.4);this.seg(Math.round((k==='z'?62:k==='b'?48:40)*f),0,(k==='z'?-.6:-.5)*f)}this.seg(10+Lk,0,-.12);const s0=this.n-Lk,sw=k==='n'?-.5:k==='u'?-.06:-.28,w=3.4;
  if(k==='h'){const L=D+dk+6;this.seg(L,g*.34/(L*.72),sw);this.seg(Ln+10,0,sw)}else this.seg(D+dk+Ln+16,0,sw);
  const a=k==='b'?x=>x<5?m*x*x/10:m*(x-2.5):x=>m*x*x/(2*Lk),l=x=>hl*(.5+.5*Math.cos(PI*clamp((x-dk)/Ln,0,1))),e=s0+Lk+D;
  if(k==='t')this.ramps.push({dirt:1,s:s0,e:e+dk+Ln,w,p:x=>x<Lk?a(x):x<Lk+D?mix(hk-.3,hl,ss(0,D,x-Lk)):l(x-Lk-D),lip:Lk,to:e+dk+Ln*.62});
  else{const o={s:s0,e:s0+Lk,w,p:a,lip:Lk,dirt:k==='b'?0:1,fr:e+2.5,to:e+dk+Ln*.62};
   /* Boner Log: langer gerader Stamm, der wie eine Kanone schräg nach oben zeigt */if(k==='b'){Object.assign(o,{w:2.3,wf:x=>mix(2.3,1.25,ss(1,5.5,x)),wood:1,open:1,blog:1,c:['#d2a26a','#c08a55','#7d4e28']});this.dec.push({t:'blog',s:s0,L:Lk,m})}
   this.ramps.push(o);this.hill(e,hl,Ln,k==='g'?Math.floor(D/2)-5:D-9,{w:k==='h'?8:4.6,u:k==='h'?-g*4.6:0})}
  const S0=s0+Lk-.05,y0=this.H(S0,0,1),mm=this.M[S0|0]+m,at=x=>y0+mm*x-q*x*x;
  if(k!=='h')this.coins(S0+4,9,0,x=>at(x+4)+1);
  if(k==='l')for(let i=0;i<4;i++){const s=S0+5+i*(D-Math.round(hl*1.6)-9)/3;this.dec.push({t:'logs',s});this.ob.push({t:'x',s,u:0,r:2.4,h:2.6})}
  if(k==='g'){const s=S0+D/2;this.dec.push({t:'road',s});this.ob.push({t:'x',s,u:2.6,r:2.2,h:2.4},{t:'x',s,u:-3.4,r:2,h:1.6})}}
 /* Bausteine der eigenen Maps: Art und Größe 0 bis 2 */
 block(k,z){if(BAU[k]&&k.length>1){this.bau(k,z);return this.seg(8,0,-.2)}z%=3;const d=[.1,.55,1][z],n=this.n;
  if(k==='g')this.seg([14,26,42][z],0,-.2);
  if(k==='l'||k==='r'){const g=k==='l'?1:-1,L=[34,44,54][z];this.seg(L,g/[72,56,44][z],-.24);this.ob.push({t:'arrow',s:n+L*.4,u:-g*8.5,g})}
  if(k==='s')this.seg([18,30,46][z],0,-.42);
  if(k==='u'){this.seg([12,16,20][z],0,[.08,.12,.16][z]);this.seg(16,0,-.28)}
  if(k==='t'||k==='a')this.jump(k==='t'?'table':'gap',d);
  if(k==='b'){this.seg([16,24,34][z],0,-.4);this.jump('big',d,z)}
  if(k==='d'){const h=[1.4,2.3,3.2][z];this.seg(14,0,-.1);const s=this.n;this.seg(18,0,-.12);this.seg(24,0,-.42);this.ramps.push({s,e:s+16,w:2.4,wood:1,p:x=>h*ss(0,13,x)})}
  if(k==='o'){const c=2+z*2;this.seg(c*9+12,0,-.24);this.ramps.push({s:n+6,e:n+6+c*9,w:3,p:x=>.45*(1-Math.cos(x/9*TAU))})}
  if(k==='n'){const L=[20,32,46][z];this.seg(L+14,0,-.2);this.ramps.push({s:n+6,e:n+6+L,w:1,wood:1,p:x=>1.1*Math.min(ss(0,7,x),ss(0,7,L-x))})}
  if(k==='w'||k==='f'){const L=k==='w'?21:17;this.seg(L*(z+1)+4,0,-.22);for(let i=0;i<=z;i++)this.ob.push(k==='w'?{t:'log',s:n+12+i*L}:{t:'rock',s:n+12+i*L,u:[0,-1.6,1.6][i],k:.3+i*.3})}
  if(k==='c'){const c=[6,10,16][z];this.seg(Math.ceil(c*2.4)+6,0,-.2);this.coins(n+4,c,q=>1.8*Math.sin(q*TAU))}
  this.seg(8,0,-.2)}
 piece(){const r=this.r,d=this.t.len?this.t.d:Math.min(1.1,.15+this.n/2500),P=['curve','curve','roll','table','table','rock'];if(d>.3)P.push('gap','gap','drop','rock','curve');if(d>.4||r()<.3)P.push('big');if(d>.8)P.push('big','gap','drop');
  let p;do p=P[r()*P.length|0];while(p===this.last);this.last=p;this.cp.push(this.n);const n=this.n;
  if(p==='curve'){let g=r()<.5?1:-1;if(Math.abs(this.a)>.35)g=-Math.sign(this.a);const L=44+r()*22|0,k=g/mix(75,44,clamp(d*.7+r()*.4,0,1));this.seg(L,k,-.2-r()*.1-d*.06);this.coins(n+10,6,q=>-g*(1.5+2*Math.sin(q*PI)));if(r()<.6){this.seg(L,-k,-.22);this.ob.push({t:'arrow',s:n+L+L*.36,u:g*8.5,g:-g})}this.ob.push({t:'arrow',s:n+L*.36,u:-g*8.5,g})}
  if(p==='table'||p==='gap'||p==='big'){if(p==='big')this.seg(22,0,-.4);this.jump(p,d)}
  if(p==='roll'){const c=3+(r()*2|0);this.seg(c*9+14,0,-.24);this.ramps.push({s:n+6,e:n+6+c*9,w:3,p:x=>.45*(1-Math.cos(x/9*TAU))})}
  if(p==='drop'){const h=1.8+d*1.2;this.seg(14,0,-.1);const s=this.n;this.seg(18,0,-.12);this.seg(24,0,-.42);this.ramps.push({s,e:s+16,w:2.4,wood:1,p:x=>h*ss(0,13,x)})}
  if(p==='rock'){const L=38+d*26|0;this.seg(L,0,-.24);let u=(r()-.5)*4;this.ob.push(r()<.4?{t:'log',s:n+14}:{t:'rock',s:n+14,u,k:r()});this.coins(n+16,4,-Math.sign(u)*1.8);if(d>.3)this.ob.push({t:'rock',s:n+33,u:-u,k:r()});if(d>.8)this.ob.push({t:'log',s:n+54})}
  this.seg(8,0,-.2)}
 at(s){s=clamp(s,0,this.n-1.01);return s}
 lerp(A,s){s=this.at(s);const i=s|0;return mix(A[i],A[i+1],s-i)}
 y0(s){s=this.at(s);const i=s|0,t=s-i,a=this.Y[i],b=this.Y[i+1],m=this.M[i],n=this.M[i+1],q=t*t,c=q*t;return(2*c-3*q+1)*a+(c-2*q+t)*m+(3*q-2*c)*b+(c-q)*n}
 lat(s,u){const v=Math.max(0,Math.abs(u)-/* breite, glatte Landung */(this.lip?10*ss(this.lip-6,this.lip+14,s):this.wd)),e=ss(4,17,v),k=this.lerp(this.K,s)*50,o=-u*Math.sign(k)-this.wd,p=this.ph;
  if(this.sgl){/* Pfad liegt etwas eingegraben, in Kehren baut sich außen eine kleine Kurve auf */const w=Math.abs(u),K=Math.min(1,Math.abs(this.lerp(this.K,s))*24),i=u*this.lerp(this.K,s);return ss(1.1,2.2,w)*.16+ss(2.4,16,w)*(1.7*Math.sin(s*.055+u*.12+p)+1.1*Math.sin(s*.1-u*.19+p*2))+Math.max(0,w-3)*.1*(1+1.3*Math.sin(s*.013+p+(u>0?0:2.4)))-Math.max(0,w-30)*.9+(i<0?K*.75*(ss(.3,1.7,w)-ss(2.2,4,w)):0)}
  let bu=0;if(this.bk)for(const q of this.bk)if(s>q.s&&s<q.e){/* Buckel im Schachbrett */const w=Math.abs(u);bu=.27*ss(0,7,s-q.s)*ss(0,7,q.e-s)*ss(9,6.5,w)*(1+Math.cos((s-q.s)*TAU/9.4)*Math.cos(u*TAU/4.8))}
  const y9=(this.hs?this.hang(s,u):this.bz?this.bauLat(s,u):0)+bu+e*(1.9*Math.sin(s*.055+u*.12+p)+1.3*Math.sin(s*.1-u*.19+p*2))+Math.max(0,v-5)*.09*(1+1.4*Math.sin(s*.013+p+(u>0?0:2.4)))-Math.max(0,v-33)*.95+Math.min(1,Math.abs(k))*(this.hs?2.3*this.wrF(s)*(ss(.4,4,o)-ss(4.8,7.6,o)):1.75*(this.bz?this.bauBf(s)*this.wrF(s):1)*(ss(.8,4.4,o)-ss(5,7.6,o)));return this.li?this.engLat(s,u,y9):y9}
 T(s,u){return this.y0(s)+this.lat(s,u)}
 scan(s){this.near=this.ramps.filter(r=>r.e>s-14&&r.s<s+45)}
 H(s,u,all){for(const r of all?this.ramps:this.near)if(s>=r.s&&s<=r.e&&Math.abs(u-(r.u||0))<(r.wf?r.wf(s-r.s):r.w)){const y=this.y0(s)+r.p(s-r.s);return Math.max(y,this.T(s,u))}let y=this.T(s,u);if(this.wr)y=Math.max(y,this.wrH(s,u),this.sfH(s,u));/* Erdhügel haben schräge Flanken */for(const r of all?this.ramps:this.near)if(r.dirt&&s>=r.s&&s<=r.e){const d=Math.abs(u-(r.u||0))-r.w;if(d<8)y=Math.max(y,this.y0(s)+r.p(s-r.s)-d*1.15)}return y}
 pos(s,u,o){if(this.li)u=this.engPos(s,u);if(this.sgl||this.bz){/* Innen in engen Kehren zusammenrücken, damit sich der Waldboden nicht überschlägt */const k=this.lerp(this.K,s),c=k*u;if(c>.6)u=(.6+.32*(1-Math.exp((.6-c)/.32)))/k}const a=this.lerp(this.A,s);o.x=this.lerp(this.X,s)+u*Math.cos(a);o.z=this.lerp(this.Z,s)-u*Math.sin(a);return o}
}

/* ---------- Physik ---------- */
/* Trick je Richtung: rechts, rechts oben, oben, links oben, links, links unten, unten, rechts unten; 8 = halten ohne Wischen */
const TN=['Tailwhip','Barspin','Superman','No Hander','Whip','No Footer','Tabletop','Can-Can','Indian Air',
 /* zweite Gruppe: gleiche Richtungen mit Q oder dem zweiten Knopf */'Nac Nac','Tire Grab','Superman Seat Grab','Seat Stand','T-Bog','X-Up One Foot','Invert','No Foot Can Can','Back Seat Grab',
 /* Whip-Arten: Whip halten und den Lenk-Stick nach oben oder unten drücken */'Turndown','Racer Whip',
 /* nur mit dem Scooter */'Bri Flip','Heelwhip','Deck Grab','Rewind','Buttercup','Inward Bri','X-Up','One Hander',
 /* im Wheelie oder Manual */'Einhand-Wheelie','Freihändig','One Footer','Seat Stander','High Chair','Tank Wheelie','Side Saddle','Frog','Scrape',
  /* nur mit dem Skateboard */'Kickflip','Heelflip','Pop Shove-it','FS Shove-it','360 Shove-it','Varial Kickflip','Varial Heelflip','360 Flip','Laser Flip','Hardflip','Inward Heelflip','Impossible','Indy','Melon','Nosegrab','Tailgrab','Stalefish','Method',
  /* Snowboard und Ski */'Mute','Japan','Crail','Seatbelt','Roast Beef','Rocket Air','Chicken Salad','Taipan','Shifty','Stiffy','Canadian Bacon','Nuclear','Safety','Truck Driver','Octograb','Spread Eagle','Daffy','Backscratcher','Iron Cross','Twister','Mule Kick','Cossack','Zudnik','Blunt',
  /* wieder nur mit dem Scooter */'Fingerwhip','Kickless','Front Scoot','Back Scoot','Umbrella','Heelwhip Rewind','Bar to Whip','Pot Flip','Whip Front Scoot','Airwalk'],WT0=28,isWT=n=>n>=28&&n<37,/* Trick je Richtung, auf dem Scooter geht nur, was ohne Sitz möglich ist */WTM=[28,32,31,33,29,34,36,35,30],WTS=[28,30,30,29,29,30,30,30,30],TNN=TN.length,isWh=q=>q===4||q===18||q===19,/* längster Name gewinnt, Racer Whip ist nicht Whip */tnI=n=>TN.reduce((b,t,i)=>n.includes(t)&&(b<0||t.length>TN[b].length)?i:b,-1);
/* BT: ein Bot fährt gerade für Wischi, LND: was zuletzt gelandet wurde */let BT=null,LND=null;
let W,B,mode='menu',cur=TR[0],time=0,score=0,got=0,crashes=0,flow=0,endT=0,T=0,ck=0;
const IN={mn:0,set:0,x:0,y:0,h:0,dir:-1,buf:0,amt:1,cg:0,ch:0,pw:0};
const buzz=t=>{if(mode==='play'&&S.set.vib)try{navigator.vibrate?.(t)}catch(e){}};
/* ---------- Aufgaben: drei auf einmal, Fortschritt zählt über alle Fahrten ---------- */
const TK={flip:['Flips landen',[5,10,20]],spin:['Mal 360 oder mehr drehen',[4,8,15]],air:['Mal lange in der Luft',[5,10,20]],combo:['Kombos aus zwei Tricks landen',[3,8,15]],fakie:['Sekunden Fakie fahren',[10,25,50]],drift:['Sekunden driften',[5,12,25]],manual:['Sekunden Manual fahren',[5,12,25]],coin:['Ritzel einsammeln',[40,80,150]],clean:['Strecken ohne Sturz schaffen',[1,3,5]],star:['Sterne in Läufen holen',[3,6,12]]};TN.forEach((n,i)=>i<20&&(TK['t'+i]=[n+' landen',[3,8,15]]));
S.tk=Array.isArray(S.tk)?S.tk.filter(t=>TK[t.k]):[];S.tl=S.tl||0;
function fillT(){const all=Object.keys(TK);while(S.tk.length<3){const k=all[Math.random()*all.length|0];if(S.tk.some(t=>t.k===k)||k===S.lk)continue;const z=S.tl<4?0:Math.min(2,Math.random()*(S.tl<10?2:3)|0);S.tk.push({k,g:TK[k][1][z],v:0,r:[20,40,75][z]})}}fillT();
function task(k,v){kaTask(k,v);for(const t of S.tk)if(t.k===k&&t.v<t.g){t.v=Math.min(t.g,t.v+v);if(t.v>=t.g){S.coins+=t.r;S.tl++;save();toast('Aufgabe geschafft: +'+t.r+' Ritzel')}}}
function sweepT(){const d=S.tk.filter(t=>t.v>=t.g);if(d.length){S.lk=d[0].k;S.tk=S.tk.filter(t=>t.v<t.g);fillT();save()}}
const taskH=()=>S.tk.map(t=>`<p class="${t.v>=t.g?'ok':''}"><span>${t.v>=t.g?'✓ ':''}${t.g} ${TK[t.k][0]}</span><b>${t.v>=t.g?'+'+t.r:Math.floor(t.v)+' / '+t.g}</b></p>`).join('');
function spawn(s,v=6){const a=W.lerp(W.A,s);W.scan(s);B={s,u:0,y:W.H(s,0),v,vy:0,ph:a,yaw:a,pit:0,rol:0,wy:0,wp:0,g:1,air:0,sp:0,fl:0,sq:0,sv:0,dv:0,dw:0,tw:Array(TNN).fill(0),tv:Array(TNN).fill(0),tl2:Array(TNN).fill(0),la:0,lv:0,lm:0,ls:1,fa:0,fv:0,f9:0,um:0,wa:0,wv:0,ba:0,bv:0,ra:0,rk:0,qr:0,mk:null,gr:null,tr:-1,tp:0,tt:0,tn:[],hold:0,dead:0,safe:1.2,wh:0,ped:0,st:0,rev:0,fk:0,fd:0,tk:0,fn:0,ws:1,wz:1,wq:4,wl:0,rw:-1,rp:0,rt:0,r0:0,r1:0,rv:0,w4:0,wm:0,dr:0,done:0,lx:0,ly:0,lk:0,P:new V3};place()}
const place=()=>{W.pos(B.s,B.u,B.P);B.P.y=B.y};
function begin(t,s){ckX=0;REC=[];skN=0;if(W)clearWorld();W=t.open?new OWorld:new World(t);cur=t;SC.fog.near=t.open?350:50;SC.fog.far=t.open?3400:t.eins?520:t.giga?390:250;crashes=time=score=got=flow=endT=0;spawn(s||8);setTheme();cam.yaw=B.ph;cam.y=B.y;stream()}
/* Halten duckt den Fahrer ab, Loslassen drückt ihn ab: länger halten gibt mehr Pop */
/* Bunny Hop je Fahrzeug: Schwung beim Antippen, Zugabe voll geladen, Zeit zum Laden, wie weit das Vorderrad zuerst kommt.
   0 Bike, 1 Motocross, 2 Pit Bike, 3 Stark, 4 Surron, 5 MotoGP, 6 Reiseenduro, 7 Street-Scooter, 8 Dirt-Scooter, 9 Skateboard, 10 Snowboard, 11 Ski */
const HPW=[[5,1.9,.5,.4],[2.7,1.7,.65,.2],[3.1,1.8,.55,.24],[2.9,1.8,.6,.2],[3.5,1.9,.55,.28],[1.2,.7,.8,.05],[1.9,1.2,.75,.1],[4,2.1,.4,.2],[3.7,1.9,.45,.18],[3.6,2,.35,0],[3.4,1.7,.4,0],[3.1,1.6,.4,0]],

 /* Enduro, Hardtail, BMX, Downhill, Dirtbike, Trailbike: leichte Räder kommen höher, schwere weniger hoch */HPF=[1,1.03,1.1,.9,1.08,1.04,1.03],hpW=()=>HPW[mxTy()]||HPW[0],
 /* Im Stand bekommt man ein Bike oder Motorrad kaum hoch, dafür braucht es etwas Fahrt */
 hpV=p=>{const w=hpW();return(w[0]+p*w[1])*(mxTy()?1:HPF[look().fr]||1)*(SCO?sW('sho'):mix(.72,1,clamp(B.v/3,0,1)))},
 /* Neigung beim Hop: erst kommt das Vorderrad, dann zieht man das Hinterrad nach */
 hpN=()=>B.g||B.dead||!B.pop||B.qa||BRD||B.air<=0?0:-hpW()[3]*(ss(0,.12,B.air)*(1-ss(.14,.32,B.air))-.22*ss(.2,.34,B.air)*(1-ss(.36,.6,B.air)));
function hop(p=0){IN.buf=.14;IN.pw=p}
function charge(){if(B&&B.dead&&B.fall){IN.cg=1;IN.ch=0}else if(B&&B.g&&!B.dead){IN.cg=1;IN.ch=0}else hop()}
function release(){if(IN.cg){IN.cg=0;if(B.dead)return;hop(clamp(IN.ch/hpW()[2],0,1))}}
function crash(why){if(B.dead||B.done)return;
 if(god('nc')&&mode==='play'){/* God Mode: aufrichten und weiterfahren */if(!B.g||W.H(B.s+.7,B.u)-B.y>.4)B.s+=.7;B.y=W.H(B.s,B.u);B.g=1;B.yaw=B.ph;B.pit=B.rol=B.vy=B.air=B.sp=B.fl=B.wy=B.wp=B.tp=B.fk=B.fd=B.la=B.lv=0;B.tr=-1;B.tn=[];B.v=Math.max(5,B.v*.85);B.safe=.7;place();return}
 if(B.g&&B.fk){B.yaw+=PI;B.fk=0}B.dead=.001;crashes++;flow=0;cam.k=1;snd('crash');buzz(70);pop(why||['Autsch!','Abflug!','Bodenprobe!'][crashes%3]);clipEnd(why?'Sturz, '+why.toLowerCase():'Sturz',0,1);
 const f=[Math.sin(B.ph),Math.cos(B.ph)];B.cb={p:B.P.clone(),v:new V3(f[0]*B.v*.62,3.2,f[1]*B.v*.62),r:6};B.cr={p:B.P.clone().add(new V3(0,.5,0)),v:new V3(f[0]*B.v*.72,3.6,f[1]*B.v*.72),r:8,a:0};B.cb.a=0;B.rd=null;puff(24,3)}
/* Nach dem Loslassen läuft die Drehung aus. Ein knappes Stück nach vorn dreht er noch fertig, zurückgedreht wird nie. */
/* Auslaufen der Drehung: beim schnellen Scooter bremst es im gleichen Maß stärker, der Punkt zum Loslassen bleibt gleich */const dreD=()=>SCO&&(Math.abs(B.fl)<1||Math.abs(B.sp)<1)?6.5*sW('ssp'):6.5;
function turn(k,e,tot,dt){const w=B[k],D=dreD();if(tot<.45&&Math.abs(e)<(k==='wp'?1.15:.7)){B[k]+=(clamp(e*5,-4,4)-w)*Math.min(1,dt*6);return}
 const dir=Math.sign(w)||1,rest=(e-w/D)*dir;B[k]=Math.abs(w)>.12&&rest>0&&rest<.5&&e*dir>0?w+(e*D-w)*Math.min(1,dt*6):w*Math.exp(-D*dt)}
/* Jetzt loslassen? Dann steht das Bike nach dem Auslaufen gerade */
function aimed(){if(Math.abs(B.fl)<1&&Math.abs(B.sp)<1)return false;let y=wrap(B.ph-B.yaw-B.qr);if(Math.abs(y)>PI/2)y=wrap(y+PI);const p=wrap((B.tg||0)-B.pit),f=(e,w)=>{const r=(e-w/dreD())*(Math.sign(w)||1);return r>-.45&&r<.5};return f(y,B.wy)&&f(p,B.wp)}
/* Umdrehungen von Lenker und Rahmen seit dem Absprung */
const turns=(i,q=.5)=>{if(BRD)return skTurns(i);const f=q<.5?0:.16,z=STX[i],[a,v,o]=z==='b'?[B.ba,B.bv,B.b0]:z==='w'?[B.wa,B.wv,B.w0]:z==='r'?[B.ra,B.rk,B.r9]:z==='f'?[B.fa,B.fv,B.f9]:[0,0,0];if(i===80)return Math.max(1,Math.floor(B.tn.reduce((s,t)=>s+(t[0]===80?t[1]:0),0)*sW('swh')/KLZ+.3));return Math.max(1,Math.floor(Math.abs((a+v*f)/TAU-o)+q))};
/* Weite und Flugzeit beim Riesensprung */
function einsLand(){const w=Math.round(B.s-B.ab9),t=B.air;pop(t.toFixed(1).replace('.',',')+' s Flug, '+w+' m',1);if(god('moon')||god('fast'))return;if(!MXB)kaTask('weit',w,1);if(!S.ej||w>S.ej[0]){const n=!!S.ej;S.ej=[w,Math.round(t*10)/10];save();toast((n?'Neuer Rekord: ':'Erster Rekord: ')+w+' Meter')}}
/* Portal neben dem Ziel: zurück an den Start, die neue Fahrt zählt von vorn */
function poTick(){const p=W.po;if(mode!=='play'||B.done||B.dead||Math.abs(B.s-p.s)>1.3||Math.abs(B.u-p.u)>2.9)return false;S.coins+=got;save();begin(cur);ghostOn(cur);B.safe=1.2;snd('whoosh');buzz(40);const b=$('blz');b.classList.remove('an');void b.offsetWidth;b.classList.add('an');pop('Wieder oben!');return true}
function land(h,m){if(BRD>1&&W.sn)snQuer();if(SCO&&W.open)sQuer();if(BRD&&skRest()>1.2)return crash('Board nicht gefangen');if(SCO&&!BRD&&(Math.abs(wrap(B.wa+B.wv*.05))>1.3||Math.abs(wrap(B.ra+B.rk*.05))>1.1||Math.abs(wrap(B.fa+B.fv*.05))>1.1))return crash('Deck nicht gefangen');const er=wrap(B.yaw-B.ph),ea=Math.abs(er),fak=ea>PI-.75,off=fak?PI-ea:ea,dn=wrap(B.pit-(fak?-1:1)*Math.atan(m)),dp=Math.abs(dn),im=(m*B.v-B.vy)/Math.hypot(1,m);
 const lp=(Math.abs(B.fl)>.6?.8:1.05)*BS.ld,lo=(Math.abs(B.sp)>.6?.78:1.05)*BS.ld;if(dp>lp||off>lo){const x=dp>lp?Math.abs(B.fl)%TAU:Math.abs(B.sp)%PI;return crash(dp>lp&&Math.abs(B.fl)<.6||dp<=lp&&Math.abs(B.sp)<.6?'Schief gelandet':x<(dp>lp?PI:PI/2)&&(dp>lp?Math.abs(B.fl)>PI:Math.abs(B.sp)>PI/2)?'Überdreht':'Zu kurz gedreht')}
 if(B.tp>.6||B.tw[18]+B.tw[19]>.3||B.rw>=0&&B.tl2[B.rw]>.45||B.la>.6||im>(dp<.75&&off<.5?19:14.5*BS.ld)*(cur.eins?1.6:cur.mega||cur.open?1.25:1))return crash();if(cur.eins&&B.air>2&&mode==='play')einsLand();
 const fl=Math.floor((Math.abs(B.fl)+1.4)/TAU),sp=Math.floor((Math.abs(B.sp)+.8)/PI)*180;let p=0,n=[];
 const ck2=fl&&sp>=180,flt=!fl&&sp>=180&&B.lm>.65;if(ck2){n.push('Cork '+(fl*360+sp));p+=fl*fl*450+sp*sp/300+150}else if(flt){n.push('Flatspin '+sp+(fak&&!B.tk?' in den Fakie':''));p+=sp*sp/300+220}else if(fl){n.push(['','','Doppel-','Dreifach-','Vierfach-'][Math.min(fl,4)]+(B.fl>0?'Backflip':'Frontflip'));p+=fl*fl*450}
 if(sp&&!ck2&&!flt){n.push((B.tk?'Fakie ':'')+sp+(fak&&!B.tk?' in den Fakie':''));p+=sp*sp/360}
 for(const t of B.tn)if(t[1]>.18){const k=turns(t[0]),m=(k>1?k+'x ':'')+tnName(t[0]);if(!n.includes(m)){n.push(m);p+=k>1?(k-1)*k*90:0}p+=120+Math.round(t[1]*45)*10}
 if(off>.4&&!fak&&B.air>.4){n.push('Seitwärts');p+=120}
 const big=n.length,ext=B.tn.some(t=>t[1]>.18)?B.am||1:0,stz=big&&dp<.35&&off<.3&&(ext>.9||ck2||flt);if(ext)p*=.6+ext*.4;if(stz)p*=1.25;if(B.air>.9)p+=Math.round(B.air*8)*10;p*=1+Math.max(0,big-1)*.35;
 if(B.air>.6&&dp<.25&&off<.25){p+=60;B.v+=1;if(!big)n.push('Sauber')}
 if(mode==='play'){if(fl)task('flip',fl);if(sp>=360)task('spin',1);if(B.air>1.2)task('air',1);for(const t of B.tn)if(t[1]>.18)task('t'+t[0],1);if(n.length>1)task('combo',1)}
 if(p&&CO)p*=coFak(n,0,stz);if(p){p=Math.round(p*(1+flow)/10)*10;score+=p;flow=Math.min(1,flow+p/3500);if(n.length)pop((stz?'Steezy ':'')+n.join(' + '));pop('+'+num(p),1);if(p>250)snd('win');kette(p);LND={n:(stz?'Steezy ':'')+n.join(' + '),p};clipEnd((stz?'Steezy ':'')+n.join(' + '),p)}
 if(fak){B.yaw+=PI*(er>0?-1:1);B.pit=-B.pit;B.fk=1;B.fn=Math.abs(IN.y)>.3?1:0}else{B.fk=0;fakieEnd()}
 B.yaw=B.ph+wrap(B.yaw-B.ph);B.g=1;B.y=h;B.v=clamp((B.v+m*B.vy)/(1+m*m),B.v*.72,B.v*1.12)*(off>.5||dp>.6?.85:1)*(1-clamp((im-7)*.022,0,.16));B.sv-=Math.max(0,im)*.52;B.dw+=clamp(-dn*(fak?-1:1)*im*.55,-2.4,2.4);if(B.air>.4){if(!W.sn)puff(9,1.5);snd('land',im);cam.dv-=Math.min(2.6,im*.24);if(im>5)buzz(18);cam.k=Math.max(cam.k,im*.035)}
 B.air=B.sp=B.fl=B.wy=B.wp=B.am=0;B.tr=-1;B.tn=[]}
/* Rückwärts gerollte Zeit zählt als Punkte */
const fakieEnd=()=>{if(B.fd>1){if(mode==='play')task('fakie',B.fd);const p=Math.round(B.fd*6*(1+flow))*10;score+=p;flow=Math.min(1,flow+p/3500);pop('Fakie '+B.fd.toFixed(1).replace('.',',')+' s');pop('+'+num(p),1)}B.fd=0};
/* Wo landet der Flug? Rechnet ihn mit Tempo vt und Steigen vy bis zum Boden durch, geprüft wird erst hinter der Kante */
function fly(vt,vy,lip){let s=B.s,u=B.u,y=B.y,v=B.v;const dt=1/60;for(let i=0;i<480;i++){v+=(vt-v)*dt*6;vy-=G*dt;y+=vy*dt;const e=wrap(B.ph-W.lerp(W.A,s));s+=v*Math.cos(e)/(1-W.lerp(W.K,s)*u)*dt;u+=v*Math.sin(e)*dt;if(s>lip+1&&y<=W.H(s,u,1))break}return s}
/* Weite treffen: Hop macht den Flug höher statt weiter. Was über die Landung hinausginge, wird erst Tempo und dann Höhe weniger */
function aimAir(h=1){B.vt=0;if(god('moon'))return;const r=W.ramps.find(r=>r.to&&B.s>r.s-12&&B.s<r.s+r.lip+5&&Math.abs(B.u-(r.u||0))<r.w+1);if(!r)return;const lip=r.s+r.lip,over=(k,q)=>fly(B.v*k,B.vy*q,lip)>r.to+(h?0:2);
 /* Knapp zu kurz: ein bisschen mehr Schwung, damit man nicht vor der Landung einschlägt */
 if(!over(1,1)){if(r.fr&&B.s>lip-6&&fly(B.v,B.vy,lip)<r.fr){for(let i=1;i<7;i++){const k=1+i*.035,q=1+i*.06;if(fly(B.v*k,B.vy*q,lip)>=r.fr){B.vt=B.v*k;B.vy*=q;return}}}return}let k=MXB?.48:.64,q=1;if(over(k,1)){let a=.3,b=1;for(let i=0;i<7;i++){const m=(a+b)/2;if(over(k,m))b=m;else a=m}q=a}else{let a=k,b=1;for(let i=0;i<6;i++){const m=(a+b)/2;if(over(m,1))b=m;else a=m}k=a}
 B.vt=B.v*k;B.vr+=B.v-B.vt;B.vy*=q}
/* Oberwelt: Am Rand der Trails knickt der Boden nur ein wenig. Ein Flug unter 0,35 Sekunden bleibt am Boden, sonst flattert das Bike dort zwischen Fahren und Fliegen */
function oKlein(vy,H){const y0=H(0);let m=0;for(let t=.05;t<.36;t+=.05){const g=y0+vy*t-G*t*t/2-H(B.v*t);if(g<=0)return m<.22;m=Math.max(m,g)}return false}
const airStart=(vy,h)=>{B.ab9=B.s;B.wz1=Math.abs(B.st)>.2?-Math.sign(B.st):1;B.tk=B.fk;if(B.fk){B.yaw+=PI;B.pit=-B.pit;B.rol=-B.rol;B.fk=0}B.g=0;B.air=0;B.vy=vy;B.sp=B.fl=B.wy=B.wp=B.lm=0;B.tg=null;B.b0=Math.round(B.ba/TAU);B.w0=Math.round(B.wa/TAU);B.r9=Math.round(B.ra/TAU);B.f9=Math.round(B.fa/TAU);B.qr=0;B.tn=[];/* Vorgespannt: Stick halten und abdrücken nimmt die Drehung mit in die Luft */const wo=(W.open||MXB)&&IN.y>.3,wd=IN.pw>.25&&!(wo&&Math.abs(IN.x)<.5);/* in der Oberwelt heißt Stick nach oben treten, nicht Flip */B.lk=!wd&&Math.hypot(IN.x,IN.y)>.3?1:0;/* Lenken und Treten vom Boden zählen in der Luft nicht als Spin oder Flip, jede Achse gilt erst nach dem Loslassen */B.kx=!wd&&Math.abs(IN.x)>.3?Math.sign(IN.x):0;B.ky=(!wd||wo)&&Math.abs(IN.y)>.3?Math.sign(IN.y):0;if(wd){B.wy=-IN.x*1.7;B.wp=wo?0:-IN.y*(S.set.inv?-1:1)*1.4}else B.wy=-B.st*.5;B.lx=IN.x;B.ly=IN.y;if(B.dr>.4){const p=Math.round(B.dr*20)*10;score+=p;pop('Drift');pop('+'+p,1)}B.dr=0;if(mode==='play'&&W.near.some(r=>r.blog&&B.s>r.e-3&&B.s<r.e+1&&Math.abs(B.u)<1.2)){const p=Math.round(30*(1+flow))*10;score+=p;flow=Math.min(1,flow+.1);pop('Boner Log!');pop('+'+num(p),1)}B.vr=0;B.vq=B.v;aimAir(h)};
/* Manual wie auf dem echten Bike: erst kurz mit der Brust zum Lenker und vorne einfedern, dann die Hüfte mit langen Armen nach hinten unten werfen. Oben steht das Bike auf dem Kipppunkt und will nach vorne oder hinten fallen.
   S schiebt die Hüfte weiter nach hinten, W holt sie wieder vor. Zu weit hinten holt die Hinterradbremse es zurück, wer dann noch S hält, fällt nach hinten. Beim Motorrad hebt das Gas und S bremst.
   mt Zeit seit dem Ansatz, mn Zeit in der Balance, mw Winkel, mo Drehtempo, mp Vorspannen, mb Hüfte hinten */
const mKP=()=>(MXB?.78:BRD>1?.2:BRD?.27:.5)+B.tw[36]*(MXB?.42:.3),MVOR=.17;
function manual(dt){const MKP=mKP(),on=IN.mn&&!B.ap&&!BT&&!B.done&&!B.fk,q=B.mw||0;if(!IN.mn)B.mz=0;let ph=0;
 if(on&&B.g&&!B.mz&&(B.mt?B.v>1.6:B.v>2.6)){B.mt=(B.mt||0)+dt;B.ma=0;ph=B.mt<MVOR?1:2;if(B.mt===dt)B.sv-=2.2}
 else if(B.mt&&(!on||B.mz||B.g||(B.ma=(B.ma||0)+dt)>.22))mEnde();
 if(ph===1)B.mo=0;
 if(ph===2){wTrick(dt);const t=B.mt-MVOR,e=q-MKP,c=MXB?(mxGas()>.05?mxGas()*.9:0)-Math.max(0,-IN.y):-clamp(IN.y,-1,1);
  if(!B.mu){/* Hochreißen */B.mo+=((MKP+.05-q)*95-B.mo*13)*dt;if(q>MKP-.07)B.mu=1}
  else{B.mn=(B.mn||0)+dt;/* Am Anfang hält der Schwung, mit der Zeit muss der Fahrer mehr arbeiten */const h=mix(-26,2.2,ss(1.6,6.5,B.mn)),w=(.5+Math.min(2.2,B.mn*.32))*(isWT(B.tr)?1.25:1);B.mo+=(e*h-B.mo*(3.4)+c*5.2+(Math.sin(T*1.9+B.s*.02)+Math.sin(T*3.3))*w*.42-(e<0?.25:0))*dt;
   if(q>MKP+.34){/* Hinterradbremse antippen */B.mo-=(c>.5?3:11)*dt;B.v-=3.2*dt;if(!B.mq){B.mq=1;if(mode==='play'&&!(S.mq>2)){S.mq=(S.mq||0)+1;toast(MXB?'Zu weit hinten: Gas weg':KEYB?'Zu weit hinten: W drücken':'Zu weit hinten: Stick nach oben')}}if(q>MKP+.62&&mode==='play'){B.mz=1;mEnde();return crash()}}else B.mq=0}
  B.mw=Math.max(0,q+B.mo*dt);if(B.mu&&B.mw<.09){B.mz=1;B.sv-=1.4;mEnde();if(mode==='play')snd('land',3)}}
 else if(q){B.mw=q*(1-Math.min(1,dt*(B.g?8:4)));B.mo=0;if(B.mw<.002)B.mw=0}
 const z=(k,t,s)=>B[k]=(B[k]||0)+(t-(B[k]||0))*Math.min(1,dt*s);z('mp',ph===1?1:0,ph===1?20:12);z('mb',ph===2?1:0,ph===2?16:7)}
/* ---------- Tricks im Wheelie ----------
   Solange das Vorderrad oben ist, wählt dieselbe Richtung wie in der Luft eine andere Haltung. wl9 merkt sich die Tricks mit ihrer Zeit, wd9 die Meter, wc9 die gefahrene Drehung */
function wTrick(dt){if(!B.wl9){B.wl9=[];B.wd9=B.wc9=0;B.wp9=B.ph}B.wd9+=B.v*dt;B.wc9+=wrap(B.ph-B.wp9);B.wp9=B.ph;const n=B.mu&&BRD<2&&IN.h&&IN.dir>=0?(BRD?WTB:SCO?WTS:WTM)[IN.dir%9]:-1;if(n!==B.tr){B.tr=n;B.tt=0;if(n>=0){snd('whoosh');if(!B.wl9.some(q=>q[0]===n))B.wl9.push([n,0])}}
 if(n>=0){B.tt+=dt;if(B.tw[n]>.6)B.wl9.find(q=>q[0]===n)[1]+=dt}
 /* Scrape: das Heck schleift über den Boden */if(B.tw[36]>.7&&B.mw>mKP()-.25){if(Math.random()<dt*40)puff(1,1.4);if(AC&&!S.mute&&mode==='play'&&(B.wk9=(B.wk9||0)-dt)<0){B.wk9=.08;noise(1500+Math.random()*500,.12,.12,900,4)}}}
function mEnde(){const L9=(B.wl9||[]).filter(q=>q[1]>.25),c9=Math.floor(Math.abs(B.wc9||0)/TAU+.08);if(isWT(B.tr))B.tr=-1;if(B.mn>.6&&mode==='play'){const p=Math.round((CO?coFak(['Manual'],1):1)*(B.mn*22*(1+flow)*(1+L9.length*.3)+L9.reduce((a,q)=>a+12+q[1]*(q[0]===28||q[0]===30?8:15),0)+c9*30))*10,w=MXB?'Wheelie':BRD>1?'Press':'Manual';task('manual',B.mn);score+=p;flow=Math.min(1,flow+p/3500);kette(p);for(let i=1;i<L9.length;i++)kette(0);pop([w+' '+B.mn.toFixed(1).replace('.',',')+' s',...(c9?[(c9>1?c9+'x ':'')+'Circle']:[]),...L9.map(q=>TN[q[0]])].join(' + '));pop('+'+num(p),1);if(L9.length)LND={n:[w,...L9.map(q=>TN[q[0]])].join(' + '),p};if(B.wd9>(S.ow.wh||0)){S.ow.wh=Math.round(B.wd9)}cWhee(L9,c9,B.mn,B.wd9)}B.wl9=null;B.mt=B.mn=B.mu=B.mo=B.mq=0}
function step(dt){T+=dt;kTick(dt);sTon();snTick(dt);if(W.bx9&&!W.sn)snBox(dt);if(W.bz)bauTick(dt);if(W.sn){snBox(dt);schneeTick(dt);if(W.law)lawTick(dt)}IN.buf-=dt;if(IN.cg&&!B.dead){IN.ch+=dt;if(!B.g){if(B.air>.1)IN.cg=0}else for(const o of W.ob)if((o.t==='log'||o.t==='rock'&&Math.abs(o.u-B.u)<1.1)&&o.s>B.s&&o.s-B.s<B.v*.12+.5){release();break}}W.scan(B.s);if(W.po&&poTick())return;if(W.wr)hotTick(dt);
 B.sv+=(-B.sq*210-B.sv*15.5)*dt;B.dw+=(((B.g&&!B.done&&!B.mt?Math.max(0,-IN.y-.3)*(B.v>1?.24:0)-Math.max(0,IN.y)*.05:0)-B.dv)*190-B.dw*17)*dt;B.dv=clamp(B.dv+B.dw*dt,-.24,.24);B.sq=clamp(B.sq+B.sv*dt,-.38,.2);B.rev*=1-Math.min(1,dt*7);
 if(B.dead){B.dead+=dt;const gy=W.H(B.s,B.u);for(const c of[B.cb,B.cr]){c.v.y-=G*dt;c.p.addScaledVector(c.v,dt);const a=W.lerp(W.A,B.s),d=(c.p.x-B.P.x)*Math.sin(a)+(c.p.z-B.P.z)*Math.cos(a),l=(c.p.x-B.P.x)*Math.cos(a)-(c.p.z-B.P.z)*Math.sin(a),f=W.H(B.s+d,B.u+l)+(c===B.cr?.05:.1);c.a+=c.r*dt;if(c.p.y<f){c.p.y=f;c.v.y=Math.abs(c.v.y)*.35;c.v.x*=.8;c.v.z*=.8;c.r*=.8}}
  if(B.dead>(B.fall?B.fall:1.6)){B.fall=0;if(W.open)return W.back();if(ckZu())return;if(!cur.len&&mode==='play')return finish();let c=8;for(const q of W.cp)if(q<B.s-1)c=q;spawn(Math.max(8,c-5),cur.hs?11:cur.mega?16:cur.items?12:8);/* Kamera mitnehmen, sonst schaut sie auf steilen Pisten kurz unter den Schnee */if(Math.abs(cam.y-B.y)>6)cam.y=B.y;cam.yaw=B.ph;stream()}return}
 if(mode==='play'&&!B.done)time+=dt;B.safe-=dt;flow=Math.max(0,flow-dt*.015);
 const K=W.lerp(W.K,B.s),A=W.lerp(W.A,B.s);let nv=B.v;
 /* An der Seitenkante einer Rampe zählt nur das Gefälle längs, sonst wird die Kante zum Katapult */
 const edge=W.near.some(r=>B.s>r.s-1&&B.s<r.e+1&&Math.abs(Math.abs(B.u-(r.u||0))-(r.wf?r.wf(clamp(B.s-r.s,0,r.e-r.s)):r.w))<.7);
 const H=d=>{const e=wrap(B.ph-A);return W.H(B.s+d*Math.cos(e)/(1-K*B.u),B.u+(edge?0:d*Math.sin(e)))};
 if(B.gr)return sGrind(dt);manual(dt);const pk9=W.open&&sIn(B.u,B.s);if(!pk9||!B.g){B.mk=null;B.kt=0;B.qb=0}if(B.g){/* Nach der Landung kommt das Tempo vom Absprung zurück */if(B.vr>0){const q=Math.min(B.vr,dt*5);B.v+=q;B.vr-=q}const h=H(0),m1=(h-H(-.35))/.35,m2=(H(.35)-h)/.35,/* senkrechte Kanten zählen nicht als Rampe */pi9=W.bz&&!B.done?piIn():null,m=pk9?sBod(dt):Math.abs(m1)>1.6?Math.abs(m2)>1.6?0:m2:Math.abs(m2)>1.6?m1:(m1+m2)/2;
  /* Tempo-Streifen */for(const p of W.bst)if(B.s>p.s&&B.s<p.e&&!B.done){if(p.eins){/* Wer Gas gibt, wird schneller, wer bremst, bleibt langsam. Ohne beides wird es ein mittlerer Flug */const g=MXB?mxGas()>.3:IN.y>.3,z=IN.y<-.3?EVA+.6:g?EVB:20;B.v+=clamp(z-B.v,-14*dt,(B.v<EVA?17:B.s>W.lip-32?11:6)*dt)}else B.v+=clamp(p.v-B.v,-24*dt,17*dt);if(!p.an){p.an=1;setTimeout(()=>p.an=0,1500);if(mode==='play'){snd('whoosh');buzz(25)}}}
  const br=B.done?1:B.mt?0:Math.max(0,-IN.y-.3)/.7,x=Math.abs(IN.x)>.12&&!B.rl9?clamp(IN.x*[.72,1,1.35][S.set.steer],-1.2,1.2):0,dr=br>.15&&Math.abs(x)>.35&&B.v>5;B.st+=(x-B.st)*Math.min(1,dt*7.5);
  const off=W.open?W.off(B.s,B.u):W.lip&&B.s>W.lip?ss(13,15,Math.abs(B.u)):W.sgl?ss(1.5,3.2,Math.abs(B.u)):W.bz&&W.bauPi(B.s,B.u)?0:W.hs?ss(2.1,4.4,Math.abs(B.u))*(Math.abs(K)>.012&&B.u*K<0?.15:1):ss(4+W.wd,6.5+W.wd,Math.abs(B.u));
  /* Motocross: Schub kommt nur vom Gas, sonst bremst der Motor */const gas=MXB?mxGas():0;const mh=pi9?W.lerp(W.M,B.s)*Math.cos(wrap(B.ph-A)):m;B.v+=(-G*mh/(1+mh*mh)-(MXB?BS.dg:BRD>1&&aufS()?mix(.0072,.0052,snv.h):.0115)*B.v*B.v-.28-off*B.v*(MXB?BS.of:BRD>1?aufS()?.035:.12:SCO===2?.05:SCO?look().yr===1?.18:.26:.16)-(MXB&&!B.done?(1-gas)*Math.min(1.6,B.v*.25):0)+(B.done?0:MXB?(m<1?1:0)*(1-Math.min(1,br*3))*Math.min(BS.ac,gas*21*BS.kr*Math.max(0,1-B.v/(BS.sp*16.5*(god('fast')?1.35:1)+flow*3))):(B.mt?0:4+Math.max(0,IN.y)*2.6+flow*2)*(1-Math.min(1,br*3))*(B.fk?.45:god('fast')?2.2:1)*Math.max(0,1-B.v/((god('fast')?25:16.5*BS.sp)+flow*3))*(W.open?IN.y>.15&&m<(pk9?.2:1)?1.55*IN.y*(SCO?/* Schub nur, solange der Fuß drückt */(SCO===2?.85:.66)*sW('san')*(B.pk?sDruck():.6):1):0:1))-br*(dr?4:8.2-off*2.5))*dt;/* In der Oberwelt darf man anhalten, dort rollt nichts von allein zurück */if(W.open){if(B.v<0||B.v<.6&&IN.y<=.15&&Math.abs(m)<.3)B.v=0}else if(B.v<(B.done||MXB||B.fw>0&&IN.y<-.3?0:2))B.v=B.done||MXB||B.fw>0&&IN.y<-.3?0:2;
  let w=-B.st*BS.tu*Math.min(W.open||B.fw>0?Math.max(B.zr>.2?1:.6,B.v/5):B.v/5,(14.5-off*4+Math.min(1,Math.abs(K)*50)*5)*(MXB?mAsph()?BS.gr:BS.gd:1)/Math.max(4,B.v))*(dr?1.75:1);
  if(!x&&!W.open&&(B.ap||B.done)){const tg=A-clamp(B.u*.055,-.35,.35);w+=clamp(wrap(tg-B.ph)*2.2,-1.2,1.2)+K*B.v*.75}/* Es lenkt nur der Fahrer, keine Strecke zieht ihn an. Den Trail halten nur Bots und das Ausrollen im Ziel */
  B.yaw+=w*dt;let sl=wrap(B.yaw-B.ph);if(Math.abs(sl)>.95){sl=clamp(sl,-.95,.95);B.yaw=B.ph+sl}B.ph+=sl*(dr?2.4:Math.abs(sl)>.3?5:11)*dt;if(!dr)B.yaw-=sl*3*dt;
  if(Math.abs(sl)>.28&&B.v>5){B.dr+=dt;B.v-=Math.abs(sl)*3*dt;if(Math.random()<.35)puff(1,1.2)}else if(B.dr){if(B.dr>.4){if(mode==='play')task('drift',B.dr);const p=Math.round(B.dr*20*(1+flow))*10;score+=p;flow=Math.min(1,flow+p/3500);pop('Drift');pop('+'+num(p),1)}B.dr=0}
  B.rol+=((W.wr?clamp(clamp(w*B.v/G*.8,-.85,.85)+hotRol(),-1.05,1.05):clamp(w*B.v/G*.8,-.85,.85)*(pi9?1-.75*ss(1.6,3.6,Math.abs(B.u)):1))-(pk9?Math.atan(B.mc||0):pi9?Math.atan(piQuer(pi9)):0)-B.rol)*Math.min(1,dt*(pk9&&B.qz||pi9?20:9));B.pit+=wrap(Math.atan(m)+(pk9&&B.kt?.3*Math.sin(B.kt.p*PI):0)-B.pit)*Math.min(1,dt*20);
  if(B.fk){B.fd+=dt;if(Math.abs(IN.y)<.3)B.fn=0;if(IN.y>.6&&!B.fn&&!B.done){/* Stick nach oben: zurückdrehen */B.fk=0;B.rev=(B.st<0?-1:1)*PI;B.v*=.95;puff(8,1.5);fakieEnd()}}
  B.pk=!MXB&&BRD!==2&&!B.done&&!B.mt&&br<.2&&(B.fk&&BRD<2||B.v<(BRD===3?7.5:SCO?SCO===2?10.5:9:IN.y>.4?15:10.5)&&(!pk9||Math.abs(m)<.2)&&(!W.open||IN.y>.15)&&Math.abs(B.st)<.6&&!IN.cg&&!W.near.some(r=>r.lip&&r.s+r.lip>B.s&&r.s-B.s<4))?1:0;if(SCO&&W.open&&IN.cg&&IN.ch<1.2&&m<-.08&&!B.done)B.v+=2.4*dt;/* im Gefälle ducken pumpt */if(B.pk)B.ped+=(B.fk?-1.2:2.5+B.v*.45)*dt;B.ws=B.fk?-1:1;B.wh+=B.ws*B.v*dt/.36;
  /* Oberwelt: Wer im Stand bremst, rollt langsam rückwärts, sonst kommt man vor einer Wand nie wieder weg. Ski rollen nie zurück, sie drehen im Stand um. Auf Strecken geht das nur, wenn man an etwas steht */if(W.open||B.fw>0||B.zr>.02){const z=BRD!==3&&IN.y<-.3&&B.v<.35&&!B.mt&&!B.fk&&!B.done&&m>-.7;if(z&&B.fw>0)B.fw=Math.max(B.fw,.4);B.zr=(B.zr||0)+((z?2.4:0)-(B.zr||0))*Math.min(1,dt*(z?3:10));if(B.zr>.02&&H(-.4)-h<.5){B.s-=Math.cos(B.ph)*B.zr*dt;B.u-=Math.sin(B.ph)*B.zr*dt;B.wh-=B.ws*B.zr*dt/.36}}
  if(pk9&&sKante(m,dt)||pi9&&piKante(pi9,m,dt)){}else if(IN.buf>0&&!B.done){IN.buf=0;airStart(B.v*m+((W.open?oKan(B.u,B.s):(cur.mega||cur.items)&&W.near.some(r=>r.lip&&B.s>r.s+1&&B.s<r.s+r.lip+1))?(1.5+IN.pw*1.3)*hpV(0)/5:hpV(IN.pw)),1);IN.pw=0;B.y+=.03;B.pop=1;B.sv+=2.5;snd('hop')}
  else if(!(pk9&&B.qz)&&!pi9&&(m2-m1)/.35*B.v*B.v<-G*1.6&&B.v>3&&!(BRD>1&&W.sn&&snAuf(9))&&!(W.open&&!pk9&&oKlein(B.v*(Math.abs(m1)>1.6?m:m1),H))){airStart(B.v*(Math.abs(m1)>1.6||pk9?m:m1),0);B.pop=0}
 }else{B.air+=dt;B.pk=0;B.vy-=G*dt;if(B.vt)B.v+=(B.vt-B.v)*Math.min(1,dt*6);else B.v-=.0035*B.v*B.v*dt;B.wh+=B.ws*B.v*dt/.36;
  if(IN.buf>0&&B.air<.12&&!B.pop){IN.buf=0;B.vy+=(cur.mega||cur.items||W.open&&oFin(B.u,B.s)?1.2+IN.pw*1.3:2.1+IN.pw*1.5)*hpV(0)/5;if(IN.pw>.6&&mode==='play')pop('Pop!',1);IN.pw=0;B.pop=1;B.v=B.vq;B.vr=0;aimAir();snd('hop')}
  if(B.lk&&(Math.hypot(IN.x,IN.y)<.3||Math.hypot(IN.x-B.lx,IN.y-B.ly)>.75))B.lk=0;if(IN.x*B.kx<.3)B.kx=0;if(IN.y*B.ky<.3)B.ky=0;
  /* Zeit bis zum Boden */const hh=Math.max(0,B.y-W.H(B.s+B.v*.35,B.u)),tl=(B.vy+Math.sqrt(B.vy*B.vy+2*G*hh))/G;B.tl=tl;
  /* Solange ein Whip gehalten wird, steuert der Stick nur den Whip, nie einen Flip. Beim Drücken wird entschieden: Nur wer schon deutlich im Flip oder Spin ist, dreht den weiter. Nach dem Loslassen gilt der Stick erst wieder, wenn er einmal in der Mitte war */const w4=IN.h&&IN.dir===4&&!SCO;if(w4&&!B.w4)B.wm=Math.abs(B.fl)<1.3&&Math.abs(B.sp)<.7;if(!w4&&B.w4&&B.wm&&Math.hypot(IN.x,IN.y)>.3){B.lk=1;B.lx=IN.x;B.ly=IN.y}B.w4=w4;const wh=w4&&B.wm,sx=B.lk||B.kx||B.air<.07?0:IN.x,sy=B.lk||B.ky||B.air<.07?0:IN.y;if(wh){if(Math.abs(sy)>.45&&Math.abs(sy)>Math.abs(sx))B.wq=sy>0?18:19}else if(!IN.h)B.wq=4;const ix=wh?0:sx,iy=wh?0:sy*(S.set.inv?-1:1),ax=Math.abs(ix)>.3&&Math.abs(ix)>Math.abs(iy)*.45,ay=Math.abs(iy)>.3&&Math.abs(iy)>Math.abs(ix)*.45;
  const rs=[.82,1,1.35][S.set.rot]*BS.sn*(SCO?/* auf zwei Achsen zugleich ruhiger, sonst ist ein Cork kaum zu treffen */ax&&ay?Math.min(1.15,sW('ssp')):sW('ssp'):1),late=ss(.75,.45,tl);if(ax&&ay&&iy>0&&tl>.5){if(!B.lay){B.lay=1;B.ls=-Math.sign(ix)}}else if(!ax)B.lay=0;
  /* Flatspin: flach auf die Seite legen, rechtzeitig vor der Landung aufrichten */{const t=B.lay?1:Math.abs(B.wy)>2.2&&B.la>.4&&tl>.62?.9:0,k=t*(ax&&B.lay?1:1-late);B.lv+=((k-B.la)*(k>B.la?26:44)-B.lv*(k>B.la?9:12))*dt;B.la=clamp(B.la+B.lv*dt,0,1.05);B.lm=Math.max(B.lm,B.la)}
  if(wh){B.wy+=(clamp(wrap(B.ph-B.yaw-B.qr)*7,-6,6)-B.wy)*Math.min(1,dt*12)}else if(ax)B.wy+=(-Math.sign(ix)*Math.min(1,.45+Math.abs(ix)*.6)*5*rs-B.wy)*Math.min(1,dt*3.6*rs);else{let e=wrap(B.ph-B.yaw-B.qr);if(Math.abs(e)>PI/2)e=wrap(e+PI);turn('wy',e,Math.abs(B.sp),dt)}
  /* Das Bike folgt der Flugbahn, alles darüber hinaus dreht nur der Fahrer */let tg=B.qa===3?piPit(dt):B.qa?sQpit(dt):Math.cos(B.yaw-B.ph)*Math.atan2(B.vy,Math.max(B.v,4))*.85*ss(.5,5.5,B.v)/* aus dem Stand bleibt es waagerecht */;/* Wer in die Quarterpipe hineinspringt, legt das Fahrzeug an die Rampe an */if(pk9&&!B.qa)tg=sAnl(tg);if(B.tg!==null)B.pit+=tg-B.tg;B.tg=tg;
  if(wh)B.wp+=(clamp(wrap(tg-B.pit)*7,-6,6)-B.wp)*Math.min(1,dt*12);else if(ay&&!B.lay)B.wp+=(-Math.sign(iy)*Math.min(1,.45+Math.abs(iy)*.6)*5.3*rs-B.wp)*Math.min(1,dt*3.8*rs);else turn('wp',wrap(tg-B.pit),Math.abs(B.fl),dt);
  B.yaw+=B.wy*dt;B.sp+=B.wy*dt;B.pit+=B.wp*dt;B.fl+=B.wp*dt;B.rol+=(clamp(-B.wy*.045,-.3,.3)-B.rol)*Math.min(1,dt*4);B.st*=1-dt*6;
  if(IN.h&&B.air>.1){B.hold+=dt;let q=IN.dir>=0?IN.dir:B.hold>.2?8+IN.set*9:-1;if(SCO)q=q<0?q:sMap()[q];else if(q===4)q=B.wq||4;/* im Flug zwischen den Whips wechseln */if(isWh(q)&&isWh(B.tr)&&q!==B.tr){B.tr=q;B.tn[B.tn.length-1][0]=q}if(q>=0)B.am=Math.max(B.am||0,IN.amt);if(q>=0&&(B.tr<0||B.tr===q)){if(B.tr<0){snd('whoosh');B.tr=q;B.tt=0;/* Whip zu der Seite, in die man den Absprung fährt */if(isWh(q)&&B.tw[4]+B.tw[18]+B.tw[19]<.15)B.wz=Math.abs(sx)>.4?-Math.sign(sx):B.wz1||1;B.tn.push([q,0]);/* die ersten drei Male kurz erklären */if(q===4&&mode==='play'&&!(S.wt>2)){S.wt=(S.wt||0)+1;toast(KEYB?'Whip: dazu W Turndown, S Racer Whip':'Whip: dazu links ↑ Turndown, ↓ Racer Whip')}}B.tt+=dt;B.tp=Math.min(1,B.tp+dt*6);if(B.tp>.6)B.tn[B.tn.length-1][1]+=dt}else if(B.tr!==q)down(dt)}else{B.hold=0;down(dt)}}
 /* Steinfeld und Wurzeln rütteln, außer auf der freien Linie */B.rf=0;if(B.g&&!B.done)for(const z of W.rg)if(B.s>z.s&&B.s<z.e&&Math.abs(B.u)<(z.f||W.sgl?1.9:3.6)&&(z.w||Math.abs(B.u-z.l(B.s-z.s))>(z.f||.75))){B.rf=1;const q=B.s*(z.w?.55:.9)|0;if(q!==B.rq){B.rq=q;const j=.5+.5*Math.sin(q*127.1);B.sv-=(.9+j*1.5)*(q&1?-.8:1);cam.dv+=(j-.5)*1.1;if(mode==='play'){buzz(8);snd('stein')}}B.v-=(z.w?.8:1.9)*Math.max(0,B.v-7)*.16*dt*2}
 if(B.g){B.tp=Math.max(0,B.tp-dt*8);B.la*=1-Math.min(1,dt*10);B.lv=B.lay=0;/* Pumpen: bergab ducken bringt Tempo */if(IN.cg&&W.M[B.s|0]<-.1&&IN.ch<1.2)B.v+=1.3*dt}
 /* Bewegung entlang der Strecke */
 const e=wrap(B.ph-A),os=B.s,ou=B.u,oh=W.H(os,ou);if(B.qa===3){B.s+=B.qp.vs*dt;B.u+=B.qp.vu*dt}else{B.s+=B.v*Math.cos(e)/(1-K*B.u)*dt;B.u+=B.v*Math.sin(e)*dt}if(W.open){W.bump(os,ou);if(B.dead)return}feStoss(os,ou,dt);if(B.dead)return;let h=W.H(B.s,B.u);
 for(const r of W.near){const rw=r.wf&&B.s>r.s&&B.s<r.e?r.wf(B.s-r.s):r.w,ru=r.u||0;if(B.s>r.s&&B.s<r.e&&(Math.abs(ou-ru)>=rw||r.open&&os>r.s&&oh-W.y0(os)-r.p(os-r.s)<-.35)&&Math.abs(B.u-ru)<rw&&h-B.y>.35){/* An der Flanke entlang rutschen, die Richtung bleibt beim Fahrer. Auch unter Holzbauten kommt man nicht mehr hindurch. Wird der Bau breiter, schiebt er einen zur Seite */B.u=Math.abs(ou-ru)>=rw?ou:ru+(ou<ru?-1:1)*(rw+.01);h=W.H(B.s,B.u);if(B.ap)B.ph=B.yaw=A;else B.v*=1-.06*Math.abs(Math.sin(e))}}
 if(B.g){if(h-oh>(pk9?B.qz?.7:MXB?.5:.16:MXB?.85:.45)||pk9&&sZaun(os,ou)){B.s=os;if(W.open){B.u=ou;B.v*=-.12;cam.k=.6;return}return crash()}/* Seitlich von der Rampe: fallen statt nach unten springen */if(pk9&&!B.qz&&oh-h>.2){airStart(0,0);B.y=oh;B.vt=0}else if(oh-h>.5&&Math.abs(B.u-ou)>1e-4&&oh-W.H(B.s,ou)<.5){airStart(clamp((W.H(B.s,ou)-oh)/dt,-6,6),0);B.y=oh;B.vt=0}else B.y=h}
 else{B.y+=B.vy*dt;if(pk9&&SCO&&sFang())return place();if(B.air<.08&&h-B.y<.4)B.y=Math.max(B.y,h+.005);/* langsam gegen eine Wand im Park: abprallen statt stürzen */if(pk9&&B.v<4&&h-B.y>.55){B.s=os;B.u=ou;B.v=0;h=W.H(os,ou)}if(W.bz&&!B.qa&&!B.done&&!B.ap)piFang();if(B.y<=h&&(B.qa===3||W.bz&&piWand())){piLand(h);if(B.dead)return}else if(B.y<=h){if(h-B.y>.55){place();return crash()}const c=Math.cos(e),su=W.open?Math.sin(e):0;const f=(W.H(B.s+.4*c,B.u+.4*su)-h)/.4,b=(h-W.H(B.s-.2*c,B.u-.2*su))/.2;const pq=pk9&&sIn(B.u,B.s),v9=B.v,y9=B.vy,mq=pq?/* genau auf der Kante zählt das Deck */!B.qa&&sKz()?0:sSl(B.ph):0;const a9=B.air,qa=B.qa;land(h,pq?sStl(mq):Math.abs(f)>1.6?b:f);B.qa=0;if(B.dead)return;if(pq&&B.g){sLand(qa,a9);/* im Skatepark geht der Schwung nicht verloren */const q=sStl(mq);B.v=clamp((v9+q*y9)/(1+q*q),0,13);B.mk=q;if(qa===1&&a9>.55&&mode==='play'){const p=Math.round(a9*14*(1+flow))*10;score+=p;flow=Math.min(1,flow+p/3500);kette(p);pop('Quarter-Air '+(a9*a9*G/8).toFixed(1).replace('.',',')+' m');pop('+'+num(p),1)}}}}
 place();if(!W.open&&(Math.abs(B.u)>34||B.s<2)){spawn(Math.max(8,B.s-4),6);pop('Zurück auf den Trail')}
 for(const o of W.ob){if(o.hit||o.s<B.s-3||o.s>B.s+3)continue;const ds=Math.abs(o.s-B.s),du=Math.abs((o.u||0)-B.u);
  if(o.t==='coin'){if(ds<1.1&&du<1.3&&Math.abs((o.f??W.H(o.s,o.u)+.9)-B.y-.8)<1.6){o.hit=1;if(o.mesh)o.mesh.visible=false;got++;score+=10;if(mode==='play')task('coin',1);snd('coin')}}
  else if(o.t==='ring'){if(Math.abs(B.s-o.s)<.8&&Math.hypot(du,B.y+.9-o.f)<o.r){o.hit=1;if(mode==='play'){const p=Math.round(100*(1+flow))*5;score+=p;got+=5;flow=Math.min(1,flow+.12);pop('Feuerring');pop('+'+num(p)+' und 5 Ritzel',1);snd('coin');puff(20,4,1)}}}
  else if(o.t==='tor'){if(ds<.8||B.s>o.s){const ok=du<o.w-.05&&ds<1.6,st=Math.abs(du-o.w)<.32&&B.y-W.T(o.s,o.u)<1.2;if(st&&!o.st){o.st=1;const m=o.pf&&o.pf[(B.u-o.u)>0?0:1];if(m){m.rotation.x=.75;setTimeout(()=>m.rotation.x=.2,260)}if(mode==='play'){snd('stein');buzz(20)}}if(ok||B.s>o.s+.9){o.hit=1;W.tk9=ok?(W.tk9||0)+1:0;if(ok&&mode==='play'){const p=Math.round(40*Math.min(8,W.tk9)*(1+flow)/10)*10;score+=p;flow=Math.min(1,flow+.04);snd('coin');pop('Tor '+W.tk9,1);pop('+'+num(p),1);if(o.k===o.n-1&&W.tk9>=o.n){score+=1000;pop('Alle Tore! +1.000')}}else if(!ok&&mode==='play')pop('Tor verpasst',1)}}}
  else if(B.safe<0&&!B.done){const up=B.y-W.T(o.s,o.u||0);if(o.t==='log'?ds<.45&&du<3.6&&up<.42:o.t==='rock'?ds<.75&&du<.85&&up<.6:o.r&&Math.hypot(ds,du)<o.r&&up<o.h){/* Die Motocross rollt über Stämme und Steine drüber */if(MXB&&(o.t==='log'||o.t==='rock')&&B.v>3){o.hit=1;B.sv-=3.4;B.v*=.9;cam.dv+=1.2;if(B.g)airStart(1.6,0);else B.vy=Math.max(B.vy,1.2);if(mode==='play'){snd('land',5);buzz(30)}continue}return crash()}}}
 if(cur.len&&B.s>W.fin&&!B.done){B.done=1;IN.x=IN.y=IN.h=0;if(mode==='play'){snd('win');pop('Ziel!');puff(50,6,1)}}
 if(B.done){endT+=dt;if(endT>2.2){if(mode==='play')finish();else begin(cur)}}
 if(!cur.len&&!W.open)while(W.n-B.s<330)W.piece()}
const down=dt=>{B.tp-=dt*7;if(B.tp<=0){B.tp=0;B.tr=-1}};
function bot(){B.ap=1;IN.x=IN.y=IN.h=0;IN.dir=-1;if(!B.g)return;for(const o of W.ob)if((o.t==='log'||o.t==='rock'&&Math.abs(o.u-B.u)<1.1)&&o.s>B.s&&o.s-B.s<B.v*.3+.5)IN.buf=.05}
