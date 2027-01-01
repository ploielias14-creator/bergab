/* ---------- Bauteile für den Map-Builder ----------
   Vorbilder: Trail- und Sprung-Lexika (BikeMag, BikePerfect, Key Pen Pirates, Mark Hower, Suspension Traveler, MTB Trail Building), Slopestyle-Kurse (Red Bull Joyride) und
   Terrain Parks (Wikipedia). Jedes Teil: Name, Gruppe, Zeichen, Erklärung, 1 = lässt sich spiegeln, Punkte. Der zweite Wert eines Teils ist die Größe 0 bis 2, gespiegelt 3 bis 5 */
const BGR=['Kurven','Sprünge','Slopestyle','Holz','Natur','Wellen','Extras'],BAU={
 g:['Gerade',0,'M4 14H44','Ein gerades Stück zum Rollen und Zielen.'],
 l:['Links',0,'M34 24V16Q34 6 22 6H8M14 1 8 6l6 5','Eine normale Linkskurve.'],
 r:['Rechts',0,'M14 24V16Q14 6 26 6H40M34 1l6 5-6 5','Eine normale Rechtskurve.'],
 an:['Anlieger',0,'M4 24Q30 24 32 4M12 24Q38 26 40 2M32 4 40 2','Berm: Die Kurve ist außen hoch aufgeschüttet, so trägt sie dich mit vollem Tempo herum.',1],
 sk:['S-Kurven',0,'M4 22Q14 22 16 14T28 8 44 4','Mehrere Kurven direkt hintereinander, immer abwechselnd.',1],
 ke:['Kehre',0,'M6 22H32A8 8 0 0 0 32 6H10M16 1 10 6l6 5','Switchback: Die Strecke dreht um 180 Grad und läuft zurück. Vorher bremsen.',1],
 ko:['Korkenzieher',0,'M2 9H30Q44 9 44 16T30 23Q20 23 20 13M20 6V1M16 6V12M24 6V12','Corkscrew: über die Holzbrücke, einmal ganz herum und dann unter der eigenen Brücke durch.',1,900],
 fl:['Flache Kurve',0,'M8 24V18Q8 8 22 8H40M4 26H14','Kurve ohne Rand. Nichts hält dich, wenn du zu schnell bist.',1],
 oc:['Schräghang',0,'M4 6 44 22M18 11 22 3M28 15 32 7','Off-Camber: Der Weg hängt zur Seite und zieht dich nach unten.',1],
 s:['Steil',0,'M4 4 44 24','Bergab, macht schnell.'],
 u:['Hügel',0,'M4 22Q16 22 22 10 26 2 32 12L44 24','Kurz bergauf, dann wieder hinunter.'],
 t:['Table',1,'M2 24Q12 24 17 8H31Q36 24 46 24','Tabletop: Sprung mit flachem Dach. Zu kurz ist nicht schlimm, du landest oben.',0,500],
 a:['Double',1,'M2 24Q10 24 15 8V24M31 24V8Q36 24 46 24','Absprung und Landung mit Loch dazwischen, auch Gap genannt.',0,600],
 b:['Big Air',1,'M2 24Q12 24 16 4V24M34 24V7Q38 24 46 24M20 6Q25-2 30 6','Großer Sprung mit viel Zeit für Tricks.',0,1100],
 su:['Step-up',1,'M2 24Q12 24 16 14V24M28 24V6H46M18 9Q23 1 29 4','Die Landung liegt höher als der Absprung.',0,900],
 sd:['Step-down',1,'M2 6H12L16 3V24M28 24Q40 24 46 26M19 4Q28 6 32 18','Die Landung liegt tiefer als der Absprung.',0,900],
 hp:['Hip',1,'M2 24Q12 24 17 8L24 24M20 6Q32-2 40 12M34 20 46 8V24Z','Absprung geradeaus, die Landung zeigt zur Seite. In der Luft drehst du mit.',1,900],
 tf:['Transfer',1,'M4 25 10 14H20L16 25ZM28 13 32 4H42L38 13ZM18 11Q22 5 28 6','Von der einen Spur auf eine andere daneben springen.',1,800],
 sp:['Spine',1,'M2 24Q18 24 24 5 30 24 46 24','Absprung und Landung stoßen oben an einer Kante zusammen.',0,600],
 rh:['Rhythmus',1,'M2 24Q6 24 8 14V24M14 24V14Q18 24 20 14V24M26 24V14Q30 24 32 14V24M38 24V14Q42 24 46 24','Doubles direkt hintereinander: Jede Landung ist schon der nächste Absprung.',0,900],
 tr:['Triple',1,'M2 24Q8 24 11 10V24M19 24Q24 8 29 24M37 24V9Q41 24 46 24','Drei Hügel. Du springst vom ersten über den zweiten auf den dritten.',0,900],
 ch:['Kanal-Gap',1,'M2 24Q8 24 12 8H18V24M30 24V8H36Q40 24 46 24','Channel Gap: ein Table, dem in der Mitte ein Stück fehlt.',0,800],
 ll:['Lilypad',1,'M2 24Q8 24 10 12V24M19 24 21 8H27L29 24M38 24V12Q42 24 46 24','Kleine Insel zwischen zwei Sprüngen: kurz landen, sofort weiter.',0,900],
 ki:['Kicker',1,'M4 24Q22 24 28 6V24ZM33 5Q40 4 44 12','Steiler Absprung aus Holz auf einem Steilstück, ohne gebaute Landung.',0,500],
 lg:['Log-Gap',1,'M2 24Q8 24 11 9V24M19 21a3 3 0 1 0 .1 0M27 21a3 3 0 1 0 .1 0M23 14a3 3 0 1 0 .1 0M37 24V9Q41 24 46 24','Sprung über einen großen Stapel Baumstämme.',0,1100],
 rg:['Roadgap',1,'M2 8Q8 8 11 4V24M14 24H34M17 21h3M23 21h3M29 21h3M37 24V14Q41 24 46 24','Sprung über eine ganze Straße mit Bus und Auto.',0,1200],
 bg:['Bach-Gap',1,'M2 14Q8 14 12 6V24M12 21Q16 17 20 21T28 21 36 21M36 24V9Q41 16 46 16','Sprung über eine Schlucht mit Bach. Wer zu kurz springt, liegt unten.',0,1200],
 gi:['Riesensprung',1,'M2 25Q8 25 11 9V25M12 6Q26-6 38 12M36 25V13Q40 24 46 25','Die riesigen Sprünge der Mega-Jump-Map, mit Tempo-Streifen davor.',0,2400],
 sf:['Sharkfin',2,'M2 24Q24 24 34 3Q32 16 40 24ZM40 24H46','Haifischflosse aus Erde am Außenrand der Kurve: hineinfahren wie in einen Anlieger und an der Spitze herausspringen.',1,900],
 sz:['Drei Flossen',2,'M2 24Q10 24 14 8 13 18 17 24M16 24Q24 24 28 4 27 18 31 24M30 24Q38 24 42 8 41 18 45 24','Drei Sharkfins nebeneinander. Such dir eine aus.',0,900],
 wr:['Wallride',2,'M4 25H44M10 25 16 3H42L38 25M20 3 17 25M28 3 25 25M36 3 32 25','Holzwand außen in der Kurve. Fahr mit Schwung an ihr entlang.',1,700],
 wt:['Whale Tail',2,'M2 24Q8 24 11 14M16 24V10Q24 4 30 18 36 16 42 6V24','Holzbau wie eine Walflosse: Sprung drauf, durch die Mulde, am Ende wieder herunter.',0,1600],
 bl:['Boner Log',2,'M4 24 34 8M7 27 37 11M34 8a2 2 0 0 1 3 3M24 24V18','Langer gerader Baumstamm, der wie eine Kanone nach oben zeigt.',0,1000],
 sb:['Step-on Box',2,'M2 24Q7 24 9 15M15 24V9H31V24M37 24Q41 18 46 24M10 10Q13 5 17 7','On-Off: auf die Holzkiste hinauf und am Ende wieder herunter.',0,1200],
 ca:['Hütten-Gap',2,'M14 24V9L24 3 36 9V24ZM21 24V16H28V24M2 24Q7 24 9 14','Cabin: Sprung auf das Dach einer Hütte und am anderen Ende hinunter.',0,1400],
 rc:['Achterbahn',2,'M2 22Q8 8 14 16T26 14 38 14 46 20M10 24V16M22 24V17M34 24V15','Rollercoaster: eine Holzbahn mit Wellen und Kurven.',0,500],
 pi:['Halfpipe',2,'M4 5V9Q4 24 24 24T44 9V5M1 5H7M41 5H47','Zur Seite die Wand hoch lenken. Oben hebst du ab, drehst um und landest wieder in der Wand.',0,500],
 qp:['Quarterpipe',2,'M4 24H20Q38 24 40 5H46','Eine hohe Wand auf einer Seite. Lenk hinauf, oben hebst du ab, drehst um und landest wieder in der Wand.',1,500],
 bx:['Boxen',2,'M4 12H40L44 16H8ZM10 16V24M40 16V24','Drei Boxen nebeneinander: flach, hoch und breit.',0,300],
 ra:['Rails',2,'M4 12H20L30 17H44M10 12V24M38 17V24','Drei Rohre: Doppelrohr, Regenbogen und Knickrail.',0,400],
 n:['Holzsteg',3,'M2 24 12 10H36L46 24M18 10V24M30 10V24','North Shore: gerade Brücke aus Holz.',0,150],
 sn:['Skinny',3,'M2 22 10 13H38L46 22M16 13V24M32 13V24','Ganz schmaler Balken. Nur nicht wackeln.',0,350],
 ks:['Kurvensteg',3,'M2 24Q14 24 16 14T32 8 46 4M9 24V27M20 11V17M34 7V14','Schmaler Holzsteg, der sich durch Kurven schlängelt.',1,400],
 bk:['Brücke',3,'M2 10H46M8 10V24M40 10V24M8 10 24 20 40 10M14 25Q18 22 22 25T30 25 38 25','Holzbrücke über eine Schlucht mit Bach.',0,200],
 d:['Drop',3,'M2 8H24V24H46','Holzrampe, die einfach aufhört. Gerade hinausfahren.',0,500],
 st:['Stammfahrt',3,'M4 16H38M4 24H38M38 16a4 4 0 1 0 .1 0M38 20h.1','Log Ride: auf einem liegenden Baumstamm entlangfahren.',0,350],
 hs:['Holzstapel',3,'M12 24a4 4 0 1 0-.1 0M24 24a4 4 0 1 0-.1 0M36 24a4 4 0 1 0-.1 0M18 14a4 4 0 1 0-.1 0M30 14a4 4 0 1 0-.1 0','Aufgeschichtete Stämme zum Drüberfahren.',0,150],
 af:['A-Frame',3,'M4 24 24 5 44 24M14 15H34','Zwei Holzrampen, die sich oben treffen.',0,250],
 wi:['Wippe',3,'M4 23 44 7M24 15 18 25H30Z','Teeter-Totter: bis zur Mitte hochfahren, dann kippt sie nach vorn.',0,400],
 w:['Stamm',4,'M2 24H46M24 7a7 7 0 1 0 .1 0M24 13a1 1 0 1 0 .1 0','Baumstamm quer über dem Weg. Hop!'],
 f:['Steine',4,'M2 24H46M10 23l4-10 8-2 5 12M30 23l3-7 6 0 3 7','Einzelne Felsen zum Ausweichen oder Drüberspringen.'],
 rk:['Steinfeld',4,'M4 24l3-6 6-1 3 7ZM18 24l3-9 7 0 3 9ZM33 24l2-5 6 0 3 5ZM10 13l3-5 5 1 1 5ZM30 11l3-4 5 1 0 4Z','Rock Garden: viele Steine, durch die nur eine freie Linie führt.',0,250],
 wu:['Wurzeln',4,'M2 24H46M4 24Q8 14 14 24M12 24Q18 10 25 24M22 24Q29 15 34 24M31 24Q38 12 44 24','Ein Teppich aus Wurzeln, der dich durchschüttelt.',0,200],
 tp:['Stufen',4,'M2 5H14V11H26V17H38V24H46','Natürliche Treppe mit Wurzeln an jeder Kante.',0,250],
 fp:['Felsplatte',4,'M2 24 14 8H20L44 24Z','Rock Roll: ein großer Fels, über den du hinunterrollst.',0,350],
 fd:['Felsdrop',4,'M2 8H22L26 12 22 17 26 24H46M8 8l4 6 6-2','Kante aus Stein, darunter geht es senkrecht hinunter.',0,500],
 ri:['Rinne',4,'M8 3 18 24M40 3 30 24M24 5V20M20 16l4 4 4-4','Chute: enges, sehr steiles Stück zwischen zwei Erdwänden.',0,250],
 bo:['Bombenloch',4,'M2 7H10Q14 24 24 24T38 7H46','Bomb Hole: steil in eine Mulde und auf der anderen Seite wieder heraus.',0,250],
 bt:['Baumtor',4,'M12 25V12M36 25V12M12 2 4 13H20ZM36 2 28 13H44Z','Zwei Bäume, dazwischen passt gerade so ein Lenker durch.',0,200],
 fu:['Bachfurt',4,'M2 14Q10 14 14 20H34Q38 14 46 14M14 24Q18 21 22 24T30 24','Mitten durch den Bach. Das Wasser bremst.',0,100],
 wa:['Waschbrett',4,'M2 20q3-6 6 0t6 0 6 0 6 0 6 0 6 0 6 0','Braking Bumps: viele kleine Bremswellen, es rattert.',0,100],
 sr:['Spurrillen',4,'M4 25Q14 14 10 2M12 25Q22 14 18 2M28 25Q38 14 34 2M36 25Q46 14 42 2','Ruts: drei tief eingefahrene Rillen. In einer Rille rollt es, wer herauslenkt, holpert über den Rand.',1,350],
 o:['Wellen',5,'M2 20Q8 4 14 20 20 4 26 20 32 4 38 20L46 20','Roller zum Pumpen: Ducken in der Senke macht schneller.',0,150],
 wh:['Whoops',5,'M2 22q3-14 6 0t0 0q3-14 6 0q3-14 6 0q3-14 6 0q3-14 6 0q3-14 6 0q3-14 6 0','Viele enge Buckel dicht hintereinander, wie beim Motocross.',0,250],
 ka:['Kamelhöcker',5,'M2 24Q9 24 13 10 17 4 21 13 24 18 27 13 31 4 35 10 39 24 46 24','Camel: ein Hügel mit zwei Höckern. Von einem zum anderen springen.',0,500],
 mo:['Buckelpiste',5,'M2 24q5-10 10 0t10 0 10 0 10 0M7 14q5-10 10 0t10 0 10 0','Moguls: ein ganzes Feld aus versetzten Buckeln.',0,250],
 c:['Ritzel',6,'M12 7a6 6 0 1 0 .1 0M36 7a6 6 0 1 0 .1 0M24 12a6 6 0 1 0 .1 0','Eine Reihe Ritzel zum Einsammeln.'],
 bs:['Tempo',6,'M8 4 18 14 8 24M20 4 30 14 20 24M32 4 42 14 32 24','Tempo-Streifen: bringt jedes Fahrzeug auf Schwung.'],
 fr:['Feuerring',6,'M24 3a11 11 0 1 0 .1 0M24 7a7 7 0 1 0 .1 0','Ein Table mit brennendem Ring darüber. Spring hindurch.',0,900],
 sl:['Slalomtore',6,'M6 24V8L16 11 6 14M26 20V4L36 7 26 10M38 26V12L46 14 38 17','Tore abwechselnd links und rechts. Jedes Tor in Folge zählt mehr.',0,300],
 zu:['Zuschauer',6,'M10 9a3 3 0 1 0 .1 0M5 24V19Q10 13 15 19V24M24 6a3 3 0 1 0 .1 0M19 24V17Q24 10 29 17V24M38 9a3 3 0 1 0 .1 0M33 24V19Q38 13 43 19V24','Fans stehen am Rand und jubeln.']},
 bZahl=b=>(BAU[b[0]][5]||0)*(1+(b[1]%3)*.3);
Object.assign(World.prototype,{
 pkt(m){this.X.push(this.x);this.Z.push(this.z);this.A.push(this.a);this.K.push(0);this.Y.push(this.y);this.M.push(this.sl);this.x+=Math.sin(this.a);this.z+=Math.cos(this.a);const o=this.sl;this.sl=m;this.y+=(o+m)/2},
 /* Kurve um w Bogenmaß mit Radius R */
 bieg(w,R,sl){const L=Math.max(8,Math.round(Math.abs(w)*R/.72));this.seg(L,w/(L*.72),sl);return L},
 /* Wie weit fliegt man von Höhe h mit Steigung mm bei v m/s, bis eine Landung der Höhe hl erreicht ist? Das Gelände fällt dabei mit sw */
 flugw(h,mm,v,hl,sw){let x=0,gy=0,sl=this.sl;while(x<90){x++;const a=sl;sl+=(sw-sl)*.09;gy+=(a+sl)/2;if(h+mm*x-G0*x*x/(2*v*v)<gy+.9*hl&&mm<G0*x/(v*v)+sl)break}return x},
 /* Ein Sprung, dessen Landung zur Flugbahn passt. gap 1: Loch dazwischen, kan: Table mit Loch in der Mitte, u0 und u1: Seite von Absprung und Landung */
 wurf(o){const{v,m,Lk,hl,Ln,sw,run,rs=-.24,gap,kan,u0=0,u1=0,w=3,w1=w+.8,vor=8,nach=8,ts,dk=3}=o;if(run)this.seg(run,0,rs);this.seg(vor+Lk,0,-.08);const s0=this.n-Lk,lip=this.n,hk=m*Lk/2,mm=m+this.sl;
  if(ts){const p={s:lip-Lk-Math.min(24,vor+(run||0)-2),e:lip-.4,v};this.bst.push(p);this.dec.push({t:'pad',s:p.s,L:lip-p.s+1})}
  const D=Math.max(kan?12:gap?6:4,Math.round(this.flugw(hk,mm,v,hl,sw)-dk-Ln*.28)),e=lip+D,to=e+dk+Ln*.6,a=x=>m*x*x/(2*Lk),l=x=>hl*(.5+.5*Math.cos(PI*clamp((x-dk)/Ln,0,1)));this.seg(D+dk+Ln+nach,0,sw);
  if(kan){const b=lip+Math.round(D*.32),c=lip+Math.round(D*.68),h=x=>mix(hk-.25,hl,ss(0,D,x-lip));this.ramps.push({dirt:1,s:s0,e:b,w,p:x=>x<Lk?a(x):h(s0+x),lip:Lk,fr:c+3,to},{dirt:1,s:c-3,e:e+dk+Ln,w:w1,p:x=>x<5?h(c+2)*ss(0,5,x):c-3+x<e?h(c-3+x):l(c-3+x-e)})}
  else if(gap){this.ramps.push({dirt:1,s:s0,e:lip,w,u:u0,p:a,lip:Lk,fr:e+2,to});this.hill(e,hl,Ln,Math.max(2,D-3),{w:w1,u:u1})}
  else this.ramps.push({dirt:1,s:s0,e:e+dk+Ln,w,p:x=>x<Lk?a(x):x<Lk+D?mix(hk-.25,hl,ss(0,D,x-Lk)):l(x-Lk-D),lip:Lk,to});
  const y1=this.y0(lip)+hk,bahn=x=>y1+mm*x-G0*x*x/(2*v*v);if(!o.oc)this.coins(lip+3,Math.min(8,Math.max(3,Math.round((to-lip)/3.4))),x=>mix(u0,u1,x),x=>bahn(x+3)+1);return{s0,lip,D,e,to,bahn,hk}},
 bau(k,z9){const z=z9%3,g=z9>2?-1:1,n=this.n,B9=(t,s,e,o)=>this.bz.push({t,s,e,...o}),R=this.ramps,holz={wood:1,open:1};
  switch(k){
   case'an':{const L=this.bieg(g*[.8,1.15,1.5][z],[30,27,24][z],-.2);B9('bf',n-6,n+L+6,{f:1.75});this.ob.push({t:'arrow',s:n+L*.4,u:-g*9.4,g});this.coins(n+L*.3|0,6,-g*3.4);break}
   case'sk':{const N=2+z;let j=g;this.bieg(j*.42,36,-.22);for(let i=0;i<N;i++){j=-j;const a=this.n,L=this.bieg(j*.84*(i===N-1?.5:1),[40,36,32][z],-.22);if(i<N-1)this.ob.push({t:'arrow',s:a+L*.4,u:-j*8.5,g:j})}break}
   case'ke':{const a=this.n;this.seg(12,0,-.1);const L=this.bieg(g*PI,[27,22,18][z],-.12);B9('bf',a+6,a+L+18,{f:1.5});this.ob.push({t:'arrow',s:a+12+L*.3,u:-g*9.2,g},{t:'arrow',s:a+12+L*.6,u:-g*9.2,g});break}
   case'sr':{this.seg(6,0,-.2);const L=this.bieg(g*[.5,.75,1][z],[46,48,50][z],-.22);this.seg(6,0,-.2);B9('sr',n+4,n+L+8,{h:[.17,.23,.29][z],p:this.r()*TAU});this.dec.push({t:'rille',s:n+4,q:this.bz[this.bz.length-1]});B9('bf',n,n+L+12,{f:.8});break}
   case'ko':{/* Schleife um 270 Grad, danach kreuzt der Weg sein eigenes Anfangsstück. Wo genau, wird vorher ausgerechnet */const R9=[16,19,23][z],w=g*1.5*PI,L=Math.round(Math.abs(w)*R9/.72);let a=0,t=0,q=0;for(let i=0;i<L;i++){t+=Math.cos(a);q+=Math.sin(a);const f=(i+.5)/L;a+=w/(L*.72)*ss(0,.28,Math.min(f,1-f))}
    const vor=Math.max(17,Math.round(-t)),E=24+vor,aus=Math.round(Math.abs(q)),sl=-7.6/(vor+L+aus);this.seg(24,0,-.12);const c=n+24+Math.round(vor+t);this.seg(vor,0,sl);this.bieg(w,R9,sl);this.seg(aus+22,0,sl);const u=n+E+L+aus,e=this.n,h=this.Y[c]-this.Y[u];
    (this.kz=this.kz||[]).push({a:n,c,u,e,h});B9('kb',c-14,c+14,{c,h:h-.2});B9('bf',n+E-6,n+E+L+6,{f:1.35});R.push({s:c-15,e:c+15,w:1.9,...holz,frei:c,p:x=>.24*Math.min(ss(0,5,x),ss(0,5,30-x))});this.dec.push({t:'kork',s:n+1,q:this.kz[this.kz.length-1]});
    for(const x of[-6.4,6.4])for(const v of[-1.8,1.8])this.ob.push({t:'tree',s:u+v,u:x,r:.22,h:6});this.coins(c-6,4,()=>0);this.coins(u-5,4,()=>0);for(const f of[.3,.6])this.ob.push({t:'arrow',s:n+E+L*f|0,u:-g*7.6,g});break}
   case'fl':{const L=this.bieg(g*[.55,.8,1.05][z],[48,42,36][z],-.18);B9('bf',n-8,n+L+8,{f:0});break}
   case'oc':{const L=[30,46,64][z];this.seg(L,0,-.18);B9('oc',n,n+L,{g});break}
   case'su':this.mega('u',{q:[.86,1,1.12][z]});break;
   case'sd':this.mega('n',{q:[.86,1,1.12][z]});break;
   case'hp':this.mega(g>0?'h':'H',{q:[.86,1,1.12][z]});break;
   case'lg':this.mega('l',{q:[.9,1,1.12][z]});break;
   case'rg':this.mega('g',{q:[.94,1.04,1.16][z]});break;
   case'bl':this.mega('b',{q:[.84,1,1.14][z]});break;
   case'wt':this.mega('w',{q:[.86,1,1.12][z]});break;
   case'sz':this.mega('f',{q:[.75,1,1.2][z]});break;
   case'rc':this.mega('r',{q:[.75,1,1.3][z]});break;
   case'gi':this.giga('acf'[z]);break;
   case'tf':this.wurf({v:[11.4,12.2,13][z],m:[.5,.62,.74][z],Lk:7+z,hl:[1.5,2,2.6][z],Ln:14+z*2,sw:-.22,run:[18,24,30][z],gap:1,u0:g*1.7,w:2.4,u1:-g*2.1,w1:3.6});break;
   case'sp':{const Lk=[5,6,7][z],m=[.6,.75,.88][z],hk=m*Lk/2;this.seg(16,0,-.24);this.seg(6+Lk,0,-.1);const s=this.n-Lk;this.seg(Lk+34,0,-.4);R.push({dirt:1,s,e:s+Lk*2+1,w:3,p:x=>x<Lk?m*x*x/(2*Lk):hk*clamp(1-(x-Lk)/(Lk+1),0,1)**2,lip:Lk,to:s+Lk*1.55});break}
   case'rh':for(let i=0;i<3+z;i++)this.wurf({v:11.6,m:.5,Lk:5,hl:1.15,Ln:9,sw:-.2,run:i?0:16,vor:i?3:8,nach:i<2+z?1:8,gap:1,dk:1.5});break;
   case'll':{const h=[1.5,2,2.5][z];this.wurf({v:11.8,m:[.55,.66,.76][z],Lk:6+z,hl:h,Ln:9+z*2,sw:-.18,run:22,gap:1,w:2.4,w1:1.8,nach:0});this.wurf({v:11.6,m:[.5,.6,.7][z],Lk:6+z,hl:h*.7,Ln:14,sw:-.26,run:0,vor:2,gap:1,w:1.8,w1:3.6});break}
   case'tr':{const j=this.wurf({v:[12.4,13.2,14][z],m:[.66,.78,.9][z],Lk:8+z,hl:[1.7,2.2,2.8][z],Ln:16+z*2,sw:-.24,run:[26,34,42][z],gap:1}),h=j.hk*.62,Lh=Math.round(j.hk*1.3);this.hill(Math.round(j.lip+Lh+1.5),h,Lh,Lh,{w:3});break}
   case'ch':this.wurf({v:[12.2,13,13.8][z],m:[.58,.7,.82][z],Lk:8+z,hl:[1.9,2.5,3.1][z],Ln:16+z*2,sw:-.22,run:[24,32,38][z],kan:1});break;
   case'bg':{const j=this.wurf({v:[12.6,14,15.4][z],m:[.62,.7,.78][z],Lk:8+z,hl:[1.2,1.5,1.8][z],Ln:18+z*3,sw:-.22,run:[26,32,38][z],gap:1,ts:1,w:3.2,w1:4.6}),a=j.lip+.6,b=j.e-Math.round([1.2,1.5,1.8][z]*1.6)-.4;this.bach(a,b,[2.6,3.4,4.2][z]);break}
   case'ki':{const Lk=[4,5,6][z],m=[.5,.64,.78][z];this.seg(16,0,-.24);this.seg(6+Lk,0,-.1);const s=this.n-Lk;this.seg([34,42,50][z],0,-.5);R.push({s,e:s+Lk,w:1.9,wood:1,p:x=>m*x*x/(2*Lk),lip:Lk});break}
   case'fr':{const j=this.wurf({v:[12,12.8,13.8][z],m:[.62,.76,.9][z],Lk:8+z,hl:[2,2.6,3.2][z],Ln:16+z*2,sw:-.22,run:[24,32,40][z],oc:1});let x=0,h=-1e9;for(let i=0;i<j.D+10;i++){const y=j.bahn(i)-this.y0(j.lip+i);if(y>h)h=y,x=i}this.ob.push({t:'ring',s:j.lip+x,u:0,f:j.bahn(x)+1.1,r:4.6});break}
   case'sb':case'ca':{const hut=k==='ca',Lk=8+z,m=[.72,.86,1][z],hk=m*Lk/2,h=hk*(hut?.92:.8),Lp=hut?9+z:[11,14,17][z],v=[11.6,12.4,13.2][z],hl=h*.5,Ln=16+z*2;this.seg([26,32,38][z],0,-.32);this.seg(8+Lk,0,-.08);const s=this.n-Lk,lip=this.n,D=this.flugw(hk,m+this.sl,v,h/.9,-.1)-3;this.seg(D+Lp,0,-.1);const t=lip+D,b=t+Lp,D2=Math.max(7,Math.round(this.flugw(h,-.1,10.6,hl,-.24)-2-Ln*.25));
    R.push({dirt:1,s,e:lip,w:3,p:x=>m*x*x/(2*Lk),lip:Lk,fr:t+1.4,to:t+Lp*.62},{s:t,e:b,w:hut?3.1:2.9,...holz,...(hut?{open:0,c:['#7a4a34','#6d402c','#8f6a48'],hut:1}:{c:['#4f87a8','#437894','#2c5670']}),p:x=>h});if(hut)this.dec.push({t:'hut',s:t+Lp/2,h,L:Lp,w:3.1});const e=b+D2;this.seg(D2+3+Ln+8,0,-.24);this.hill(e,hl,Ln,D2-3,{w:4});break}
   case'sf':{const w=-g*.42;this.seg(16,0,-.24);this.bieg(w,44,-.15);this.seg(4,0,-.1);const L=[10,11,12][z],h=[2.1,2.7,3.1][z],s=this.n-L-1;this.sf.push({s,L,g,h});B9('bf',s-14,s+L+8,{f:.25});const T9=s+L;this.nz.push({a:s-7,b:s+L+1,u:g*4.7});this.coins(T9-5,5,g*2.7,x=>this.y0(T9-5+x)+(x<5?this.sfP(this.sf[this.sf.length-1],L-5+x,2.2):h-.1+(x-5)*.25)+1);
    this.seg(26,0,-.17);const f=h/2.7;R.push({s:T9+1.5,e:T9+22,w:2.9,u:g*1.4,dirt:1,p:x=>1.05*f*(x<8?ss(0,8,x):.5+.5*Math.cos(PI*clamp((x-8.5)/12,0,1)))});break}
   case'wr':{const w=-g*[.52,.72,.95][z];this.seg(12,0,-.2);const s=this.n,L=this.bieg(w,40,-.14);this.wr.push({s:s+3,e:s+L-3,g,o:2});B9('bf',s-6,s+L+6,{f:0});this.coins(s+L*.36,5,g*3.6,x=>this.y0(s+L*.36+x)+2.5);this.seg(6,0,-.16);break}
   case'pi':case'qp':{const L=[56,76,96][z];this.seg(L+12,0,-.2);B9('pi',n+3,n+L+9,{h:[2.2,2.9,3.6][z],g:k==='qp'?g:0});for(const g9 of k==='qp'?[g]:[-1,1])this.dec.push({t:'coping',s:n+14,L:L-16,u:g9*6.7});break}
   case'bx':case'ra':{const f=[.7,1,1.35][z],ra=k==='ra';this.bx9=1;this.seg(16,0,-.24);const s=this.n;this.seg(Math.round(30*f)+16,0,-.17);
    for(const[u,L,q]of ra?[[-3.2,26*f,{rail:.075,dop:.14,c:['#2f9ae0'],p:x=>.55*ss(0,4,x)}],[0,24*f,{rail:.1,c:['#ffc21a'],p:x=>ss(0,4,x)*(.4+.75*Math.sin(PI*clamp((x-3)/(21*f),0,1)))}],[3.2,30*f,{rail:.1,c:['#e0322a'],p:x=>ss(0,4,x)*(1-.5*ss(12*f,18*f,x))}]]
     :[[-3.2,20*f,{w:.62,c:['#2f9ae0','#2f9ae0','#e9edf2'],p:x=>.5*ss(0,3,x)}],[0,22*f,{w:.55,c:['#ffd21f','#ffd21f','#e9edf2'],p:x=>.85*ss(0,4,x)}],[3.2,20*f,{w:.95,c:['#ff7a3c','#ff7a3c','#e9edf2'],p:x=>.4*ss(0,3,x)}]])R.push({s,e:s+L,w:.5,u,wood:1,box:1,...q});break}
   case'sn':case'st':{const L=[14,22,32][z],h=k==='sn'?.75:.85,w=k==='sn'?[.55,.42,.32][z]:.5;this.seg(L+16,0,-.18);R.push({s:n+7,e:n+7+L,w,...holz,...(k==='st'?{c:['#8a5832','#7f5030','#5f3a20']}:{}),p:x=>h*Math.min(ss(0,5,x),ss(0,5,L-x))});if(k==='st')this.dec.push({t:'liegt',s:n+7,L,h});break}
   case'ks':{const N=2+z;this.seg(12,0,-.18);const a=this.n;let j=g;this.bieg(j*.3,30,-.16);for(let i=0;i<N;i++){j=-j;this.bieg(j*(i===N-1?.3:.6),30,-.16)}const L=this.n-a;this.seg(8,0,-.2);R.push({s:a,e:a+L,w:1.05,...holz,p:x=>1.1*Math.min(ss(0,8,x),ss(0,8,L-x))});break}
   case'bk':{const L=[12,18,26][z];this.seg(L+22,0,-.16);R.push({s:n+7,e:n+15+L,w:1.4,...holz,p:x=>.35*Math.min(ss(0,3,x),ss(0,3,L+8-x))});this.bach(n+11,n+11+L,[2.6,3.6,4.6][z]);break}
   case'hs':{const h=[.6,.85,1.1][z],L=h*5+1.4;this.seg(26,0,-.22);R.push({s:n+10,e:n+10+L,w:2.6,wood:1,c:['#8a5832','#77492a','#5f3a20'],p:x=>h*Math.min(ss(-.4,L*.42,x),ss(-.4,L*.42,L-x))});this.dec.push({t:'stapel',s:n+10,L,h});break}
   case'af':{const L=[4,5,6][z],h=L*.36;this.seg(L*2+30,0,-.26);R.push({s:n+9,e:n+9+L*2,w:1.3,...holz,p:x=>h*(1-Math.sqrt(((x-L)/L)**2*.94+.06))/(1-Math.sqrt(.06))+.02});break}
   case'wi':{const L=[8,10,12][z],h=[.8,1,1.2][z];this.seg(L+22,0,-.16);const s=n+9;R.push({s,e:s+L,w:1.15,wood:1,open:1,wip:h,L,p:x=>h+(x-L/2)*2*h/L*(1-2*wiK(s,L))});break}
   case'rk':case'wu':{const L=[24,38,54][z],p=this.r()*TAU,a=k==='rk'?1.4:0;this.seg(L+4,0,-.28);const f=x=>a*Math.sin(p+x*.16);this.rg.push({s:n+3,e:n+L,w:k==='rk'?0:1,l:f});if(a)this.coins(n+7,4+z*2,q=>f(4+q*(4+z*2)*2.4));break}
   case'wa':{const L=[14,22,32][z];this.seg(L+6,0,-.24);this.rg.push({s:n+3,e:n+3+L,w:2,l:()=>0});this.dec.push({t:'wasch',s:n+3,L});break}
   case'tp':{this.seg(12,0,-.18);const a=this.n,N=[3,5,8][z];for(let i=0;i<N;i++){this.pkt(-.08);this.dec.push({t:'wz',s:this.n-.2,k:this.n,b:1});for(const m of[-.44,-.42,-.14,-.08,-.08,-.1,-.1,-.12])this.pkt(m)}this.rg.push({s:a,e:this.n,w:3,l:()=>0});this.seg(8,0,-.2);break}
   case'fp':{const h=[1.6,2.4,3.2][z],b=13,L=b+h*2.5;this.seg(12,0,-.14);const s=this.n;this.seg(18,0,-.12);this.seg(24+z*4,0,-.34);R.push({s,e:s+L,w:2.8,wood:1,fels:1,c:['#a59d92','#9c9489','#857d73'],p:x=>h*ss(0,b-2,x)*(1-ss(b,L,x))});break}
   case'fd':{const h=[1.2,1.8,2.5][z];this.seg(10,0,-.1);const s=this.n;this.seg(14,0,-.1);this.seg(26,0,-.42);R.push({s,e:s+12,w:2.2,dirt:1,p:x=>h*ss(0,10,x)});this.dec.push({t:'fels',s:s+12,h});break}
   case'ri':{const L=[22,34,48][z];this.seg(8,0,-.24);this.seg(L,0,-.62);this.seg(12,0,-.2);B9('ri',n+5,this.n-4,{});break}
   case'bo':{const H=[1.6,2.3,3][z],L=Math.max(22,Math.round(H*9.5));this.seg(8,0,-.2);for(let i=0;i<L;i++)this.pkt(-.2-H*PI/L*Math.sin(TAU*(i+1)/L));break}
   case'bt':{const N=1+z;this.seg(14+N*15,0,-.2);for(let i=0;i<N;i++){const s=n+12+i*15;for(const u of[-1.7,1.7])this.ob.push({t:'tree',s,u,r:.3,h:5});this.dec.push({t:'baumtor',s,u:1.7,k:i+n})}break}
   case'fu':{const b=[4,7,11][z];this.seg(b+22,0,-.16);this.bach(n+7,n+15+b,.5);break}
   case'wh':{const c=[5,8,12][z];this.seg(c*5+14,0,-.24);R.push({s:n+7,e:n+7+c*5,w:3,dirt:1,p:x=>.24*(1-Math.cos(x/5*TAU))});break}
   case'ka':{const h=[1,1.4,1.8][z],b=[15,17,19][z];this.seg(12,0,-.24);const s=this.n+4;this.seg(b*2+22,0,-.26);R.push({s,e:s+b*2,w:3,dirt:1,p:x=>x<b*.5?h*ss(0,b*.5,x):x>b*1.5?h*ss(b*2,b*1.5,x):h*(.72+.28*Math.cos((x-b*.5)/b*TAU))});break}
   case'mo':{const L=[36,54,76][z];this.seg(L+10,0,-.28);(this.bk=this.bk||[]).push({s:n+4,e:n+4+L});break}
   case'bs':this.seg(18,0,-.2);this.bst.push({s:n+3,e:n+16,v:[13,15.5,18][z]});this.dec.push({t:'pad',s:n+3,L:14});break;
   case'sl':{const N=3+z*2;this.seg(N*20+8,0,-.24);for(let j=0;j<N;j++)this.ob.push({t:'tor',s:n+12+j*20,u:(j%2?-1:1)*1.7,w:1.9,k:j,n:N});break}
   case'zu':{const N=[6,10,16][z];this.seg(N*2+4,0,-.2);for(const g9 of[-1,1])for(let j=0;j<N;j++)this.dec.push({t:'fan',s:n+2+j*2+(j*7%3)*.4,u:g9*(6.6+(j*5%4)*.6),k:j+(g9+1)*5,g:g9});break}}
  /* Fahnen an der Kante, weiße Linien am Ziel */if(/^(su|sd|hp|lg|rg|bl|wt|tr|ch|bg|tf|sb|ca|gi)$/.test(k))this.fahnen(n)},
 fahnen(n){for(const q of this.ramps)if(q.to&&q.s>=n){const L=q.s+q.lip,l=this.ramps.find(r=>r!==q&&!r.fin&&q.to>r.s&&q.to<r.e)||q;this.dec.push({t:'flags',s:L-.4,u:(q.wf?q.wf(q.lip):q.w)+.9+(q.u?Math.abs(q.u):0),y:this.H(L-.1,q.u||0,1)},{t:'mark',kn:1,s:q.to-9,u:l.u||0,w:l.w-.5,wf:l.wf&&(x=>l.wf(x-l.s)-.4)})}},
 /* Graben mit Wasser quer über den ganzen Hang */
 bach(a,b,d){this.bz.push({t:'gr',s:a,e:b,d});this.dec.push({t:'wasser',s:a,e:b,d})},
 /* Berm-Höhe an dieser Stelle: 1 ist normal, 0 ist flach */
 bauBf(s){let f=1;for(const q of this.bz)if(q.t==='bf'&&s>q.s&&s<q.e)f=mix(f,q.f,Math.min(ss(0,6,s-q.s),ss(0,6,q.e-s)));return f},
 bauLat(s,u){let y=0;const w=Math.abs(u);for(const q of this.bz)if(s>q.s&&s<q.e&&q.t!=='bf'){
   if(q.t==='kb')y-=q.h*ss(13,7,Math.abs(s-q.c));else if(q.t==='sr'){if(!rilX)y+=rilH(q,s,u)}else if(q.t==='gr')y-=q.d*Math.min(ss(0,q.d<1?4.5:1.2,s-q.s),ss(0,q.d<1?4.5:1.2,q.e-s));
   else{const E=ss(0,9,s-q.s)*ss(0,9,q.e-s);if(q.t==='oc')y-=q.g*.36*clamp(u,-7,7)*E;if(q.t==='ri')y+=E*1.7*ss(1.9,4.6,w)*ss(15,7,w);if(q.t==='pi'&&(!q.g||u*q.g>0))y+=E*q.h*(w<2.4?0:w<6.6?((w-2.4)/4.2)**2:ss(20,9,w))}}return y},
 /* So breit ist die Erde an steilen Wänden, sonst läge dort Fels */bauBr(s,u){let b=0;for(const q of this.bz)if(s>q.s&&s<q.e){const E=ss(0,9,s-q.s)*ss(0,9,q.e-s);if(q.t==='pi'&&(!q.g||u*q.g>0))b=Math.max(b,E*4.6);if(q.t==='ri')b=Math.max(b,E*1.9);if(q.t==='bf'&&q.f>1&&this.lerp(this.K,s)*u<0)b=Math.max(b,E*1.5)}return b},
 bauPi(s,u){for(const q of this.bz)if(s>q.s&&s<q.e&&(q.t==='pi'&&(!q.g||u*q.g>0)&&Math.abs(u)<9||q.t==='oc'&&Math.abs(u)<5.5))return 1;return 0},
 /* Kommt sich die Strecke selbst nahe, teilen sich beide Stücke den Platz dazwischen: li und re sagen, wie weit das Gelände zur Seite reicht, dort treffen sich beide auf halber Höhe.
    Gibt den kleinsten Abstand zurück */
 enge(){const N=this.n,S9=4,P=[];let mi=1e9;this.li=null;if(this.A.every(a=>Math.abs(a)<1.3))return mi;for(let i=0;i<N;i+=S9)P.push(i);const L=[new Float32Array(N).fill(99),new Float32Array(N).fill(99)],O=[new Float32Array(N),new Float32Array(N)];
  for(const i of P){const c=Math.cos(this.A[i]),q=Math.sin(this.A[i]);for(const j of P){const a=Math.abs(i-j);if(a<34)continue;const x=this.X[j]-this.X[i],z=this.Z[j]-this.Z[i],d=Math.hypot(x,z);if(d>150||a<d*1.5+10)continue;if(!this.kz||!this.kz.some(q=>i>q.a-13&&i<q.e+13&&j>q.a-13&&j<q.e+13))mi=Math.min(mi,d);else if(this.kz.some(q=>i>q.a-13&&i<q.e+13&&j>q.a-13&&j<q.e+13))continue;const s=x*c-z*q>0?0:1;if(d/2<L[s][i]){L[s][i]=d/2;O[s][i]=(this.Y[j]-this.Y[i])/2}}}
  /* Am Korkenzieher bleiben die Streifen schmal, den Rest füllt kbErde */const kzL=()=>{if(this.kz)for(const q of this.kz)for(let i=q.a;i<q.e;i++){const m=Math.min(mix(6,10,ss(22,46,Math.abs(i-q.c))),mix(8,10,ss(10,24,Math.abs(i-q.u))));for(let s=0;s<2;s++)if(L[s][i]>m)L[s][i]=m,O[s][i]=-.5}};
  for(let s=0;s<2;s++){const l=L[s],o=O[s];for(let i=0;i<N;i++)if(i%S9){const b=i-i%S9,e=Math.min(b+S9,N-1);if(e%S9)l[i]=l[b],o[i]=o[b];else{const t=(i-b)/S9;l[i]=mix(l[b],l[e],t);o[i]=l[b]>90?o[e]:l[e]>90?o[b]:mix(o[b],o[e],t)}}
   kzL();
   for(let i=1;i<N;i++)if(l[i]>l[i-1]+2)l[i]=l[i-1]+2,o[i]=o[i-1];for(let i=N-2;i>=0;i--)if(l[i]>l[i+1]+2)l[i]=l[i+1]+2,o[i]=o[i+1]}
  this.li=L;this.lo=O;return mi},
 engU(s,u){const i=clamp(Math.round(s),0,this.n-1),l=this.li[u>0?0:1][i];return l<90?l:99},
 engPos(s,u){const w=Math.abs(u),l=this.engU(s,u);if(w>l-3)u=Math.sign(u)*(l-3+3*(1-Math.exp((l-3-w)/3)));return u},
 engLat(s,u,y){const w=Math.abs(u),l=this.engU(s,u);if(l>90||w<l*.45)return y;const i=clamp(Math.round(s),0,this.n-1);return mix(y,this.lo[u>0?0:1][i],ss(l*.45,l*.97,w))}});
/* ---------- Spurrillen ---------- Drei Rillen schlängeln sich nebeneinander, dazwischen stehen Grate aus Erde */
let rilX=0;const rilMt=new THREE.MeshLambertMaterial({vertexColors:true,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2});const rilM=(q,s,k)=>(k-1)*1.35+.24*Math.sin(s*.13+q.p+k*1.7),rilA=(q,s,u)=>Math.min(...[0,1,2].map(k=>Math.abs(u-rilM(q,s,k)))),
 rilH=(q,s,u)=>{const w=Math.abs(u);return w>3.4?0:q.h*(1-ss(.5,.14,rilA(q,s,u)))*ss(3.4,2.2,w)*ss(0,5,s-q.s)*ss(0,5,q.e-s)};
/* ---------- Korkenzieher ---------- Boden zwischen den Schleifen: Höhe nach den nächsten Wegstücken, unter der Brücke bleibt die Schlucht frei */
const kzIn=s=>W.kz&&W.kz.find(q=>s>q.a&&s<q.e),kzWeg=s=>W.kz&&W.kz.some(q=>Math.abs(s-q.c)<12.4);
function kbErde(q){const P=[];for(let i=Math.max(0,q.a-70);i<Math.min(W.n,q.e+70);i+=2)if(Math.abs(i-q.c)>12)P.push([W.X[i],W.Z[i],W.Y[i]]);let x0=1e9,x1=-1e9,z0=1e9,z1=-1e9;for(let i=q.a;i<q.e;i++){x0=Math.min(x0,W.X[i]);x1=Math.max(x1,W.X[i]);z0=Math.min(z0,W.Z[i]);z1=Math.max(z1,W.Z[i])}x0-=34;x1+=34;z0-=34;z1+=34;
 const S9=1.6,nx=Math.ceil((x1-x0)/S9),nz=Math.ceil((z1-z0)/S9),p=[],t=[],ix=[];for(let j=0;j<=nz;j++)for(let i=0;i<=nx;i++){const x=x0+i*S9,z=z0+j*S9;let a=0,b=0,m=1e9;for(const o of P){const d=(o[0]-x)**2+(o[1]-z)**2;m=Math.min(m,d);const w=1/(d+.6)**3;a+=w;b+=w*o[2]}m=Math.sqrt(m);const r=Math.min(i,j,nx-i,nz-j)*S9;p.push(x,b/a-.35-1.1*ss(8,3,m)+ss(7,16,m)*.8*(Math.sin(x*.21+z*.08)+Math.sin(z*.19-x*.05))*.6-4*ss(12,0,r),z);t.push(m+3,3.5)}
 for(let j=0;j<nz;j++)for(let i=0;i<nx;i++){const a=j*(nx+1)+i,b=a+nx+1;ix.push(a,b,a+1,a+1,b,b+1)}const g=new THREE.BufferGeometry;g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setAttribute('aT',new THREE.Float32BufferAttribute(t,2));g.setIndex(ix);g.computeVertexNormals();return g}
/* Wippe: 0 wartet, 1 nach vorn gekippt */
const wiK=(s,L)=>B?ss(L*.5+.2,L*.5+2.4,B.s-s):0;
/* Im Bach bremst und spritzt es, am Schräghang zieht es nach unten */
function bauTick(dt){if(!B.g||B.dead)return;for(const q of W.bz)if(B.s>q.s&&B.s<q.e){if(q.t==='pi'&&!q.tp&&mode==='play'&&!B.ap){q.tp=1;if((S.pip||0)<4){S.pip=(S.pip||0)+1;toast(q.g?(q.g>0?'Quarterpipe: links die Wand hoch, oben drehst du von selbst um':'Quarterpipe: rechts die Wand hoch, oben drehst du von selbst um'):'Halfpipe: zur Seite die Wand hoch, oben drehst du von selbst um')}}if(q.t==='gr'&&q.d<1&&B.y<W.y0(B.s)-.2){B.v-=Math.max(0,B.v-5)*.9*dt;if(!q.an){q.an=1;setTimeout(()=>q.an=0,1200);if(mode==='play'){snd('land',4);puff(14,4)}}}
  if(q.t==='sr'&&B.v>3){const d=rilA(q,B.s,B.u),n=B.s*1.3|0;if(d>.34&&Math.abs(B.u)<3){B.v-=Math.max(0,B.v-6)*.3*dt;if(n!==q.n9){q.n9=n;B.sv-=(n&1?-1:1)*1.5;if(mode==='play'){buzz(8);snd('stein')}}}}
  if(q.t==='oc'&&!B.ap){const w=q.g*.16*dt;B.ph+=w;B.yaw+=w}}}
/* ---------- Halfpipe und Quarterpipe ----------
   Flach bis 2,4 m neben der Mitte, dann die Wand, Kante bei 6,6 m. Quer zieht nur die Schwerkraft, längs läuft der Schwung weiter */
const PIK=6.6,piE=(q,s)=>ss(0,9,s-q.s)*ss(0,9,q.e-s),piMu=(q,s,w)=>w<2.4||w>PIK+.6?0:piE(q,s)*q.h*2*(Math.min(w,PIK)-2.4)/17.64;
const piIn=()=>{const w=Math.abs(B.u);for(const q of W.bz)if(q.t==='pi'&&B.s>q.s&&B.s<q.e&&w<PIK+.6&&(!q.g||B.u*q.g>0||w<2.4))return q;return null};
/* Neigung quer zum Fahrer, damit sich das Fahrzeug an die Wand legt */
const piQuer=q=>{const g=Math.sign(B.u)||1;return piMu(q,B.s,Math.abs(B.u))*g*Math.cos(wrap(B.ph-W.lerp(W.A,B.s)))};
/* Boden der Pipe. Gibt wahr zurück, wenn man an der Kante abhebt */
function piKante(q,m,dt){const A=W.lerp(W.A,B.s),g=Math.sign(B.u)||1,w=Math.abs(B.u),e=wrap(B.ph-A),E=piE(q,B.s),mu=piMu(q,B.s,w);let vs=B.v*Math.cos(e),o=B.v*Math.sin(e)*g;const auf=o>0;
 /* Bergauf kostet weniger, als es bergab bringt: das ist der Pump in der Wand */
 if(mu>.02){o-=G*mu/(1+mu*mu)*(auf?.5:.62)*dt;o=clamp(o,-7.5,8.5);const e2=Math.atan2(o*g,vs),d=wrap(e2-e);B.ph+=d;B.yaw+=d;B.v=Math.hypot(vs,o)}
 if(B.ap)return false;let hp=IN.buf>0;/* Sprung in der Wand: erst an der Kante abheben */if(hp&&w>3.2&&o>.8&&PIK-w>.5&&E>.5){B.qb=1+IN.pw;IN.buf=0;hp=false}
 const kt=w+Math.max(0,o)*dt>=PIK-.06&&o>0,hv=B.qb||hp?(1.1+(B.qb?B.qb-1:IN.pw)*1.3)*hpV(0)/5:0;
 if(o<=.5&&w<5&&!(B.qb&&w>3.2)){B.qb=0;if(!kt)return false}
 if(!kt&&!(hp&&w>4.6&&E>.5)&&!(B.qb&&(o<1.6||PIK-w<.5)))return false;
 /* Am Anfang und am Ende sind die Wände niedrig, da dreht man nur um */
 let vy=clamp(Math.min(o*clamp(mu,.8,1.2)*.78,3.2+q.h)+hv,2.6,8);const Tm=(q.e-6-B.s)/Math.max(vs,3);vy=Math.min(vy,Tm*G/2);B.qb=0;IN.buf=0;
 if(E<.5||vy<1.6||W.near.some(r=>B.s<r.e&&B.s+vs*1.6>r.s)){if(kt){B.u=g*Math.min(w,PIK-.06);const d=wrap(Math.atan2(-g*1.2,vs)-Math.atan2(o*g,vs));B.ph+=d;B.yaw+=d}return false}
 const T1=2*vy/G+.06,qA=Math.atan(m),mL=Math.max(.6,E*q.h*2*(PIK-.5-2.4)/17.64),oL=clamp(vy*.8/mL,2.2,6);airStart(vy,0);IN.pw=0;B.vt=B.vr=0;B.u=g*Math.min(w,PIK-.04);
 const v2=Math.hypot(vs,oL);B.ph=A+Math.atan2(-g*oL,vs);let r=wrap(B.ph-B.yaw);if(B.tk&&Math.abs(r)>PI/2)r=wrap(r+PI);B.v=B.vq=v2;const W9=W.lerp(W.M,B.s);
 Object.assign(B,{qa:3,qr:r,qq:r,qT:T1*.8,wy:0,wp:0,pop:1,qA,qp:{q,vs,vu:-g*clamp(.5/T1,.3,.7),v:v2,qB:Math.atan((W9*vs-mL*oL)/v2),y:B.y}});if(hv){B.sv+=2.5;snd('hop')}else snd('whoosh');return true}
/* In der Luft dreht man halb um, die Nase folgt erst der Wand hinauf und dann hinunter */
function piPit(dt){const p=clamp((B.air-(B.qp.a0||0))/B.qT,0,1),r=p<1?B.qq*(1-s5(p)):0;B.yaw+=B.qr-r;B.qr=r;return Math.cos(B.yaw-(B.ph-r))*mix(B.qA,B.qp.qB,s5(p))}
/* Wer aus der Mitte über die Kante hinaus springt, dreht genauso um und landet in der Wand */
const piWand=()=>{const q=piIn();return!B.ap&&!B.done&&q&&piMu(q,B.s,Math.abs(B.u))>.12};
function piFang(){const w=Math.abs(B.u);if(w<PIK-.35||w>PIK+.5)return;const q=piIn(),A=W.lerp(W.A,B.s),g=Math.sign(B.u)||1,e=wrap(B.ph-A),o=B.v*Math.sin(e)*g;if(!q||o<.3||piE(q,B.s)<.5||B.y>W.H(B.s,B.u)+4)return;
 const vs=B.v*Math.cos(e),d=Math.max(.05,B.y-W.H(B.s,B.u)),t=(B.vy+Math.sqrt(B.vy*B.vy+2*G*d))/G+.05,mL=Math.max(.6,piE(q,B.s)*q.h*.39),oL=2.6,v2=Math.hypot(vs,oL),fk=Math.abs(wrap(B.yaw+B.qr-B.ph))>PI/2;if(B.s+vs*t>q.e-3)return;
 B.ph=A+Math.atan2(-g*oL,vs);let r=wrap(B.ph-A-e);if(fk&&Math.abs(r)>PI/2)r=wrap(r+PI);B.v=B.vq=v2;B.vt=B.vr=0;B.wy=0;
 Object.assign(B,{qa:3,qr:r,qq:r,qT:t*.85,qA:clamp(B.tg||0,-1,1),qp:{q,vs,vu:-g*Math.max(.4,(w-PIK+.55)/t),v:v2,a0:B.air,qB:Math.atan((W.lerp(W.M,B.s)*vs-mL*oL)/v2)}})}
/* Landen in der Wand: Aus Fallen wird Fahren, deshalb ist es weich */
function piLand(h){const P=B.qa===3?B.qp:null,a=B.air,e=wrap(B.ph-W.lerp(W.A,B.s)),c=Math.cos(e),n=Math.sin(e),m=(W.H(B.s+c*.15,B.u+n*.15)-W.H(B.s-c*.15,B.u-n*.15))/.3,v=P?P.v:clamp((B.v+m*B.vy)/(1+m*m),2,16);B.v=v;B.vy=Math.max(B.vy,m*v-(P?2.4:6));land(h,m);B.qa=0;B.qr=0;if(B.dead)return;B.v=v;if(!P)return;
 if(a>.5&&mode==='play'){const p=Math.round(a*14*(1+flow))*10;score+=p;flow=Math.min(1,flow+p/3500);kette(p);const t=(a*a*G/8).toFixed(1).replace('.',',')+' m';pop((P.q.g?'Quarter-Air ':'Halfpipe-Air ')+t);pop('+'+num(p),1)}}
/* Bäume, Gras und Büsche halten Abstand von Wänden, Gräben und Engstellen */
function bauFrei(s,u){const w=Math.abs(u);if(W.li&&w>W.engU(s,u)-2)return false;if(W.wr.some(q=>s>q.s-4&&s<q.e+4&&u*q.g>0&&w<11)||W.sf.some(q=>s>q.s-4&&s<q.s+q.L+20&&u*q.g>0&&w<11))return false;return!W.bz.some(q=>s>q.s-1&&s<q.e+1&&(q.t==='kb'||q.t==='sr'&&w<4.4||q.t==='gr'||q.t==='pi'&&(!q.g||u*q.g>0)&&w<14||q.t==='bf'&&q.f>1&&w<11||q.t==='ri'&&w<9))}
const btG=()=>merge([[cyl(.15,.24,5.4,9),'#6f5038',[0,2.3,0]],[cone(1.7,3.4,9),TM.pine[1],[0,5.6,0]],[cone(1.3,2.9,9),TM.pine[0],[0,7.1,0]],[cone(.8,2.2,9),TM.pine[0],[0,8.6,0]]]);
function bauDeko(g,d,own){const A=W.lerp(W.A,d.s),weg=m=>{m.userData.weich=1;own(m);return m};
 if(d.t==='wasser'){const p=[],c=[],nr=[],K=[col('#3f8fb0'),col('#57a9c4')],m=(d.s+d.e)/2,t9=d.d<1?1.9:.3,P=(s,u)=>{W.pos(s,u,pv);p.push(pv.x,W.T(m,u)+Math.min(.45,d.d*.5),pv.z);nr.push(0,1,0)};const n9=Math.ceil((d.e-d.s)/1.1);for(let j=-24;j<24;j++){const u=j*2.6,v=u+2.6;for(let i=0;i<n9;i++){const a=mix(d.s+t9,d.e-t9,i/n9),b=mix(d.s+t9,d.e-t9,(i+1)/n9);for(const[s,q]of[[a,u],[b,v],[a,v],[a,u],[b,u],[b,v]]){P(s,q);/* weiche Schlieren in Fließrichtung */const k=K[0].clone().lerp(K[1],clamp(n2(s*1.9+9,q*.16+40)*1.5-.2,0,1));c.push(k.r,k.g,k.b)}}}
  const G=new THREE.BufferGeometry;G.setAttribute('position',new THREE.Float32BufferAttribute(p,3));G.setAttribute('normal',new THREE.Float32BufferAttribute(nr,3));G.setAttribute('color',new THREE.Float32BufferAttribute(c,3));weg(mesh(G,MRd,0))}
 if(d.t==='kork'){const q=d.q;{const m=mesh(kbErde(q),MGd,0);weg(m)}
  /* Widerlager aus Balken an beiden Enden, Geländer und ein Schild mit der Höhe */const A9=W.lerp(W.A,q.c),L=[];for(const z of[-1,1]){for(let i=0;i<7;i++)L.push([cyl(.24,.24,4.6-(i%2)*.3,9),i%2?'#77492a':'#8a5832',[0,-.45-i*.46,z*13.1-z*i*.13],[0,0,PI/2]]);for(const x of[-1.95,1.95])L.push([cyl(.13,.15,2,8),'#6a4020',[x,.3,z*14.6]])}
  for(const x of[-2.02,2.02]){for(let i=-6;i<7;i++)L.push([cyl(.05,.06,1,7),'#8a5832',[x,.62,i*2.1]]);L.push([cyl(.05,.05,26,8),'#a8713e',[x,1.1,0],[PI/2,0,0]])}
  const m=mesh(merge(L));W.pos(q.c,0,pv);m.position.set(pv.x,W.y0(q.c),pv.z);m.rotation.order='YXZ';m.rotation.set(-Math.atan(W.lerp(W.M,q.c)),A9,0);weg(m)}
 if(d.t==='rille'){const q=d.q,p=[],c=[],t9=[],ix=[],nu=74,ns=Math.round((q.e-q.s)/.5),k0=col(TM.trail[1]).multiplyScalar(.45);for(let i=0;i<=ns;i++)for(let j=0;j<=nu;j++){const s=q.s+(q.e-q.s)*i/ns,u=3.6-7.2*j/nu;W.pos(s,u,pv);const h=rilH(q,s,u);p.push(pv.x,W.T(s,u)+.035,pv.z);const w=Math.abs(u),e=ss(3.5,2.6,w)*Math.min(ss(0,5,s-q.s),ss(0,5,q.e-s));c.push(k0.r,k0.g,k0.b,e*(.06+.5*ss(.62,.04,rilA(q,s,u))+.16*ss(.18,.1,rilA(q,s,u)))*(.7+.6*n2(s*2.3,u*6)));{const K=W.lerp(W.K,s);t9.push(u,3.5+(K*u<0?1.6*Math.min(1,Math.abs(K)*60):0))}}
  for(let i=0;i<ns;i++)for(let j=0;j<nu;j++){const a=i*(nu+1)+j,b=a+nu+1;ix.push(a,a+1,b,a+1,b+1,b)}const G=new THREE.BufferGeometry;G.setAttribute('position',new THREE.Float32BufferAttribute(p,3));G.setAttribute('aT',new THREE.Float32BufferAttribute(t9,2));G.setIndex(ix);G.computeVertexNormals();weg(mesh(G,MGd,0));/* festgefahrene, feuchte Erde unten in den Rillen */const D=G.clone();D.setAttribute('color',new THREE.Float32BufferAttribute(c,4));const m=new THREE.Mesh(D,rilMt);m.renderOrder=1;weg(m)}
 if(d.t==='coping'){/* Metallrohr an der Kante */const L=[],P=s=>{W.pos(s,d.u,pv);return[pv.x,W.T(s,d.u)+.03,pv.z]};for(let x=0;x<d.L-.1;x+=2)L.push([...(()=>{const t=tube(P(d.s+x),P(d.s+Math.min(d.L,x+2)),.06,'#c8cfd6');return t})()]);weg(mesh(merge(L)))}
 if(d.t==='hut'){/* Fenster, Tür und Balken an der Hütte */const L=[];for(const z of[-1,1]){for(const x of[-.27,.27])L.push([box(.1,1.05,1.25),'#e9e4d8',[z*d.w,-.95,x*d.L]],[box(.14,.85,1.05),'#2b4a5c',[z*d.w,-.95,x*d.L]],[box(.16,.85,.07),'#e9e4d8',[z*d.w,-.95,x*d.L]]);L.push([box(.12,.2,d.L+.3),'#4a2f20',[z*(d.w+.02),-.12,0]]);for(const x of[-.49,.49])L.push([box(.16,d.h+.4,.2),'#4a2f20',[z*d.w,-d.h/2-.2,x*d.L]])}L.push([box(1.1,1.9,.1),'#4a2f20',[0,-d.h+.85,-d.L/2]],[box(.9,.7,.14),'#ffd98a',[0,-d.h+1.25,-d.L/2]]);
  const m=mesh(merge(L));W.pos(d.s,0,pv);m.position.set(pv.x,W.y0(d.s)+d.h,pv.z);m.rotation.order='YXZ';m.rotation.set(-Math.atan(W.lerp(W.M,d.s)),A,0);weg(m)}
 if(d.t==='liegt'){/* liegender Stamm, vorn und hinten schräg zugeschnitten */const s=d.s+d.L/2,l=d.L-7,m=mesh(merge([[cyl(.6,.68,l,14),'#6f4526',[0,0,0],[PI/2,0,0]],[cyl(.5,.5,l+.05,14),'#dba968',[0,0,0],[PI/2,0,0]],[cyl(.12,.17,.6,7),'#6f4526',[.7,.1,l*.2],[0,0,-1.1]],[cyl(.12,.17,.6,7),'#6f4526',[-.7,.05,-l*.27],[0,0,1.2]]]));W.pos(s,0,pv);m.position.set(pv.x,W.y0(s)+d.h-.7,pv.z);m.rotation.order='YXZ';m.rotation.set(-Math.atan(W.lerp(W.M,s)),A,0);weg(m)}
 if(d.t==='stapel'){const L=[],n=Math.round(d.L/.62);for(let i=0;i<=n;i++){const x=i*d.L/n,h=d.h*Math.min(ss(-.4,d.L*.42,x),ss(-.4,d.L*.42,d.L-x));for(let y=h-.24;y>-.3;y-=.55)L.push([cyl(.31,.31,5.7+(i*7%3)*.25,10),(i+Math.round(y*3))%2?'#77492a':'#8a5832',[0,y,x-d.L/2],[0,0,PI/2]],[cyl(.24,.24,5.74+(i*7%3)*.25,10),'#dba968',[0,y,x-d.L/2],[0,0,PI/2]])}const s=d.s+d.L/2,m=mesh(merge(L));W.pos(s,0,pv);m.position.set(pv.x,W.y0(s),pv.z);m.rotation.order='YXZ';m.rotation.set(-Math.atan(W.lerp(W.M,s)),A,0);weg(m)}
 if(d.t==='baumtor')for(const u of[-d.u,d.u]){const m=mesh(btG());W.pos(d.s,u,pv);m.position.set(pv.x,W.T(d.s,u)-.1,pv.z);m.rotation.y=d.k+u;m.scale.setScalar(1+((d.k+u*3)%3)*.06);weg(m)}
 if(d.t==='wasch'){const p=[],c=[],nr=[],k=col(TM.trail[1]).multiplyScalar(.38),h=col(TM.trail[0]).multiplyScalar(.72),P=(s,u,o,q)=>{W.pos(s,u,pv);p.push(pv.x,W.T(s,u)+o,pv.z);nr.push(0,1,0);c.push(q.r,q.g,q.b)};for(let x=.4;x<d.L;x+=.85)for(let j=0;j<8;j++){const u=-2.7+j*.68,v=u+.7,f=y=>y+d.s+x+.12*Math.sin(j*2+x*5);for(const[a,b,o,r,q]of[[-.3,0,.02,.075,h],[0,.3,.075,.02,k]])for(const[s,w,y]of[[a,u,o],[b,v,r],[a,v,o],[a,u,o],[b,u,r],[b,v,r]])P(f(s),w,y,q)}
  const G=new THREE.BufferGeometry;G.setAttribute('position',new THREE.Float32BufferAttribute(p,3));G.setAttribute('normal',new THREE.Float32BufferAttribute(nr,3));G.setAttribute('color',new THREE.Float32BufferAttribute(c,3));weg(mesh(G,MRd,0))}}
/* Die Wippe kippt sichtbar mit */
function wippe(g,q){const s=q.s+q.L/2,L=[],n=Math.round(q.L/.32),G=new THREE.Group,F=mesh(merge([[box(.22,q.wip+.5,.3),'#6a4020',[-.95,-q.wip/2-.25,0]],[box(.22,q.wip+.5,.3),'#6a4020',[.95,-q.wip/2-.25,0]],[cyl(.09,.09,2.5,10),'#3a4652',[0,-.16,0],[0,0,PI/2]]]));for(let i=0;i<n;i++)L.push([box(q.w*2,.07,.29),i%2?'#c08a55':'#a8713e',[0,-.03,(i+.5)*q.L/n-q.L/2]]);for(const x of[-.8,.8])L.push([box(.14,.2,q.L),'#7d4e28',[x,-.16,0]]);const P=mesh(merge(L)),M=Math.atan(W.lerp(W.M,s)),h=2*q.wip/q.L;
 P.rotation.order='YXZ';const dreh=()=>{P.rotation.x=-Math.atan(h*(1-2*(mode==='build'?0:wiK(q.s,q.L)))+Math.tan(M));P.updateMatrix()};dreh();P.onBeforeRender=dreh;G.add(P,F);W.pos(s,0,G.position);G.position.y=W.y0(s)+q.wip;G.rotation.y=W.lerp(W.A,s);G.userData.weich=1;g.userData.own.push(P.geometry,F.geometry);g.add(G)}
