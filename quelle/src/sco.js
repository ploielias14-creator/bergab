/* ---------- Street-Scooter ----------
   Maße wie bei einem echten Street-Setup: langes, breites Deck mit eckigem Ende (Boxed Ends), 110er Rollen, hoher T-Lenker, steiler Steuerkopf (83,5 Grad).
   Er hat keinen Antrieb: W stößt mit dem hinteren Fuß an. Alles in Weltmaßen: y 0 ist der Boden, z zeigt nach vorne */
let SCO=0;
MKL[7]={n:'Street-Scooter',c:'#0fa3a3',el:1,cc:['','','']};
/* Trick je Eingabe, erst neun Richtungen, dann neun mit Q oder dem Plus-Knopf */
const SCM=[0,1,20,3,21,5,15,26,22, 23,24,2,25,6,7,9,16,27];
const DKY=.105;
function buildScooter(K){BOL={};MSP=null;mFrei();const cc=k=>COL[K[k]][1],c1=cc('fc'),c2=K.f2===K.fc?'#ffffff':cc('f2'),bc=cc('gc'),wc=cc('wc'),tc=cc('tc'),gc=cc('sc'),mt='#c8cfd6',dk='#1b1d22',r=.0625,both=f=>[-1,1].flatMap(f);
 BS={get sp(){return W&&W.open?.66:.95},tu:1.35,sn:1.12,ld:1.08};WY=r;SWL=1;const ha=83.5*PI/180;AX.set(0,Math.sin(ha),-Math.cos(ha));const pz=y=>HD[2]-(y-HD[1])*Math.cos(ha)/Math.sin(ha),A=[0,r,pz(r)],Rr=[0,r,-.2];
 AXF.set(0,A[1]-HD[1],A[2]-HD[2]);AXR.set(0,Rr[1]-HD[1],Rr[2]-HD[2]);MZR=.2;[GRP[0],GRP[1],GRP[2]]=[.27,-.05,pz(.95)-HD[2]];SEAT.set(-.05-.085,DKY-.02-HD[1],.03-HD[2]-.07);SEAT.low=0;const t9=(G,L)=>{const g=merge(L);g.translate(-HD[0],-HD[1],-HD[2]);G.add(mesh(g,MR))};
 /* Deck: Aluprofil mit Fasen, hinten eckig um die Rolle, vorne steigt es zum Steuerkopf an */RM=[.26,.5];const dw=.0825,z0=-.268,z1=.36,L=[],sh=new THREE.Shape([[-dw,DKY],[dw,DKY],[dw,DKY-.012],[dw*.8,DKY-.036],[-dw*.8,DKY-.036],[-dw,DKY-.012]].map(v=>new THREE.Vector2(...v))),ex=(S1,a,b,c)=>{const g=new THREE.ExtrudeGeometry(S1,{depth:b-a,bevelEnabled:false});g.translate(0,0,a);g.computeVertexNormals();return[g,c]};
 L.push(ex(sh,-.128,z1-.03,c1));for(const s of[-1,1])L.push([box(.042,.036,.145),c1,[s*(dw-.021),DKY-.018,z0+.072]]);/* Nase rund */L.push([cyl(dw,dw*.82,.034,30),c1,[0,DKY-.018,z1-.032]]);
 /* Unterrohr und Steuerkopf mit Schweißnähten */const h0=.185,h1=.335;L.push(hyd([0,DKY-.012,.27],[0,.262,pz(.262)-.01],.036,.022,.024,.03,c1,.012));L.push(tube([0,h0,pz(h0)],[0,h1,pz(h1)],.0285,c1),wld([0,h0+.004,pz(h0+.004)],[0,1,-.11],.0285,c2),wld([0,h1-.003,pz(h1)],[0,1,-.11],.0285,c2));
 RM=[.3,.8];L.push([cyl(.0315,.0315,.012,24),bc,[0,h0-.006,pz(h0)]],[cyl(.0315,.0315,.014,24),bc,[0,h1+.006,pz(h1)]]);
 /* Achse, Schrauben, Fender-Bremse über der Rolle */L.push([cyl(.0075,.0075,dw*2+.012,12),mt,Rr,[0,0,PI/2]],...both(s=>[[cyl(.013,.013,.008,6),mt,[s*(dw+.004),r,-.2],[0,0,PI/2]]]));RM=[.3,.75];L.push(kot9(r,-.2,r+.012,.021,-.55,.5,mt).slice(0,2));
 /* Griptape mit Schnitt, Schrift auf der Seite */RM=[.98,0];L.push([box(dw*2-.008,.003,.425),'#16171a',[0,DKY+.0015,.085]],[box(dw*2-.008,.0032,.012),c2,[0,DKY+.0016,.215],[0,.5,0]],[box(dw*2-.008,.0032,.012),c2,[0,DKY+.0016,.19],[0,.5,0]],[box(.04,.003,.13),'#16171a',[dw-.024,DKY+.0015,z0+.075]],[box(.04,.003,.13),'#16171a',[-dw+.024,DKY+.0015,z0+.075]]);RM=null;t9(frm,L);
 for(const s of[-1,1]){const q=stick9(String(mark1(K)||'Slopestorm').toUpperCase(),.27,.026,lum(c1)>.5?'#17150f':'#ffffff');q.rotation.set(0,s*PI/2,0);q.position.set(s*(dw+.0012)-HD[0],DKY-.0065-HD[1],.1-HD[2]);q.scale.y=.42;frm.add(q)}{/* Unterseite mit großem Bild, sieht man bei Whips */const q=stick9(String(mark1(K)||'Slopestorm').toUpperCase(),.4,.1,c2);q.rotation.set(PI/2,0,PI/2);q.position.set(0,DKY-.0375-HD[1],.1-HD[2]);frm.add(q)}
 const rolle=()=>{const G=new THREE.Group,t=[],g=.0145;RM=[.42,.05];t.push([new THREE.LatheGeometry([[r*.74,-g*.8],[r*.93,-g],[r*.99,-g*.55],[r,0],[r*.99,g*.55],[r*.93,g],[r*.74,g*.8]].map(v=>new THREE.Vector2(...v)),40),tc,[0,0,0],[0,0,PI/2]]);RM=[.25,.75];t.push([new THREE.TorusGeometry(r*.7,.0065,10,36),wc,[0,0,0],[0,PI/2,0],[1,1,2]]);for(let i=0;i<6;i++){const a=i*TAU/6;t.push(tube([0,Math.sin(a)*.012,Math.cos(a)*.012],[0,Math.sin(a+.25)*r*.68,Math.cos(a+.25)*r*.68],.0068,wc))}t.push([cyl(.0155,.0155,.03,16),mt,[0,0,0],[0,0,PI/2]]);RM=null;const m=mesh(merge(t),new THREE.MeshStandardMaterial({vertexColors:true,side:THREE.DoubleSide,roughness:.4,metalness:.15}));G.add(m);return G};
 sw=new THREE.Group();frm.add(sw);wr=new THREE.Group();wrw=rolle();wr.add(wrw);wr.position.copy(AXR);frm.add(wr);crank.position.set(-HD[0],-HD[1],-HD[2]);frm.add(crank);
 /* Lenker: hohes T aus Stahl, Klemme mit vier Schrauben */RM=[.28,.7];const by=.95,F=[tube([0,h1+.02,pz(h1+.02)],[0,by,pz(by)],.019,bc),[cyl(.0175,.0175,.6,18),bc,[0,by,pz(by)],[0,0,PI/2]],wld([0,by-.017,pz(by-.017)],[0,1,-.1],.02,mt)];for(const s of[-1,1])F.push([new THREE.ExtrudeGeometry(new THREE.Shape([[0,0],[s*.06,0],[0,-.075]].map(v=>new THREE.Vector2(...v))),{depth:.007,bevelEnabled:false}),bc,[s*.012,by-.012,pz(by-.03)-.0035]]);
 RM=[.24,.85];const k0=.355,k1=.45;F.push(tube([0,k0,pz(k0)],[0,k1,pz(k1)],.0285,c2),[box(.006,k1-k0,.012),dk,[0,(k0+k1)/2,pz(.4)-.028]]);for(let i=0;i<4;i++)F.push([cyl(.0065,.0065,.05,8),mt,[0,k0+.014+i*.0225,pz(k0+.014+i*.0225)-.03],[0,0,PI/2]]);
 RM=[.9,0];for(const s of[-1,1]){F.push([cyl(.0235,.0235,.155,20),gc,[s*.235,by,pz(by)],[0,0,PI/2]]);for(let i=0;i<9;i++)F.push([new THREE.TorusGeometry(.0235,.0022,5,18),gc,[s*(.17+i*.0163),by,pz(by)],[0,PI/2,0]]);F.push([cyl(.0245,.0245,.01,18),c2,[s*.316,by,pz(by)],[0,0,PI/2]])}
 /* Gabel eng um die Rolle */RM=[.26,.75];F.push([box(.062,.03,.05),bc,[0,.158,pz(.158)]]);for(const s of[-1,1])F.push([box(.011,.12,.036),bc,[s*.0255,.103,A[2]+.004],[-.06,0,0]]);F.push([cyl(.007,.007,.07,12),mt,A,[0,0,PI/2]],...both(s=>[[cyl(.0125,.0125,.007,6),mt,[s*.036,r,A[2]],[0,0,PI/2]]]));RM=null;t9(bar,F);
 wf=new THREE.Group();wf.position.copy(AXF);wfw=rolle();wf.add(wfw);bar.add(wf);frm.position.set(...HD);bar.position.set(...HD)}
/* Haltungen auf dem Scooter, gleiche Felder wie bei PT */
const PTS={0:{b:[-.05,0,0,0,.02,.03],h:[0,1.2,-.1],s:[0,1.53,.08],t:[-.2,0],e:[.45,-.15,0],f:[[-.13,.62,-.12],[.15,.58,.02]]},
 1:{b:[-.18,0,0,0,.16,-.02],h:[0,1.08,-.14],s:[0,1.55,-.02],t:[0,0],e:[.3,0,0]},
 2:{b:[.38,0,0,0,.2,.2],h:[0,1.44,-.5],s:[0,1.45,.03],t:[0,0],e:[-.6,0,0],f:[[-.07,1.5,-1.36],[.07,1.46,-1.38]],toe:1},
 3:{b:[-.42,0,0,0,.24,-.13],h:[0,1.1,-.1],s:[0,1.58,.03],t:[0,0],e:[-.2,0,0],m:[[-.86,1.72,-.05],[.86,1.72,-.05]]},
 5:{b:[-.2,0,0,0,.16,.02],h:[0,1.24,-.12],s:[0,1.6,.05],t:[0,0],e:[.1,0,0],f:[[-.74,.72,-.05],[.74,.72,-.05]]},
 6:{b:[0,.3,1.15,-.2,.3,-.02],h:[.08,1.22,-.12],s:[.02,1.55,.08],t:[-.35,.14],e:[.1,.5,-.12],c:.45,o:.4},
 7:{b:[-.05,.24,-.38,.06,.14,0],h:[-.1,1.18,-.1],s:[.05,1.56,.05],t:[.3,.06],e:[.05,-.3,.05],f:[null,[-.62,.82,.36]],arc:[null,[.2,.4,.1]],o:.3},
 9:{b:[0,-.36,.5,0,.18,.02],h:[.28,1.22,-.16],s:[.03,1.56,.03],t:[.5,-.1],e:[.12,.7,-.1],f:[[.82,.78,-.6],null],arc:[[-.2,.34,-.3],null],r:[-.25,.05],o:-.35},
 15:{b:[-.1,.3,1.75,-.22,.5,-.02],h:[.12,1.2,-.16],s:[-.05,1.5,.08],t:[-.5,.24],e:[.1,.7,-.2],c:.8,r:[0,-.15],o:.3},
 16:{b:[-.1,.36,-.5,.08,.2,0],h:[-.24,1.26,-.1],s:[.02,1.56,.05],t:[.3,.12],e:[.1,-.4,.08],f:[[-.82,.72,.02],[-.66,.98,.3]],arc:[[0,.1,0],[.2,.42,.12]],o:.4},
 20:{b:[0,0,0,0,0,0],h:[0,1.1,-.16],s:[0,1.5,.0],t:[0,0],e:[-.15,0,0],f:[[-.14,.44,-.06],[.16,.4,.06]]},
 21:{b:[-.05,0,0,0,.02,.03],h:[0,1.2,-.1],s:[0,1.53,.08],t:[.2,0],e:[.45,.15,0],f:[[-.15,.58,-.12],[.13,.62,.02]]},
 22:{b:[-.3,.1,-.18,0,.44,-.02],h:[.05,1.05,-.2],s:[-.08,1.38,.06],t:[-.3,-.12],e:[.2,.2,0],g:[[0,0,0,0],null],r:[.15,.14],o:-.4},
 26:{b:[-.2,0,0,0,.22,-.02],h:[0,1.1,-.14],s:[0,1.56,.05],t:[0,0],e:[.2,0,0],c:2.9},
 27:{b:[-.2,.1,-.1,0,.18,0],h:[.03,1.14,-.12],s:[.02,1.58,.03],t:[-.35,-.06],e:[.05,-.35,0],m:[[-.8,1.78,-.12],null],o:.3}};
PTS[23]=PTS[24]=PTS[0];PTS[25]=PTS[20];
for(let i=20;i<TNN;i++){PT[i]=PTS[i];HL[i]=[.32,0,0,.03,.03]}
/* Der hintere Fuß stößt sich ab: aufsetzen, nach hinten drücken, im Bogen wieder nach vorn */
const sFuss=(v,k)=>{const p=((B.ped%TAU)+TAU)%TAU/TAU,a=p<.45?p/.45:0,t=p<.45?0:(p-.45)/.55;v.lerp(V(-.2,p<.45?.055:.055+Math.sin(t*PI)*.2,p<.45?mix(.3,-.5,a):mix(-.5,.3,t*t*(3-2*t))),k)};
/* Bri Flip: der ganze Scooter schwingt an den Händen einmal seitlich über den Kopf */
function sBri(){const f=((B.ra%TAU)+TAU)%TAU,k=ss(0,.9,f)*ss(TAU,TAU-.9,f);if(f<.002||f>TAU-.002)return 0;const l=v0.set(0,HD[1]+GRP[1],HD[2]+GRP[2]),P=l.clone().applyQuaternion(bk.quaternion).add(bk.position);P.y+=k*.36;P.z+=k*.1;bk.rotation.z+=B.ra;bk.position.copy(P).sub(l.clone().applyQuaternion(bk.quaternion));return k}
