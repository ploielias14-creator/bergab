/* ---------- Skateboard ----------
   Echte Maße: Deck 8,1 Zoll breit und 32 Zoll lang, Nose und Tail hochgezogen, Rollen 60 mm. Man steht seitlich darauf, links vorn (regular),
   die Zehen zeigen nach rechts. Es fährt sich wie der Street-Scooter und nutzt dieselben Rampen, Rails und Combos, SCO ist dann 3 */
MKL[9]={n:'Skateboard',c:'#7b2fbf',el:1,cc:['','','']};
SL.yd={n:'Deck',o:[['Serie'],['Breit',60],['Schmal',50]]};SL.ya={n:'Achsen',o:[['Serie'],['Breit',50],['Hohl',70]]};SL.yr={n:'Rollen',o:[['Hart'],['Weich',40],['Klein',40]]};SL.yg={n:'Griptape',o:[['Schwarz'],['Streifen',20],['Schriftzug',30],['Zweifarbig',40]]};
Object.assign(DEF,{yd:0,ya:0,yr:0,yg:0});
Object.assign(MXI,{yd:['ausgewogen','steht stabil, dreht langsamer','flippt und dreht schneller'],ya:['wendig','fängt Rails früher und rutscht länger','leichter, dreht schneller'],yr:['schnell auf Beton','leise, rollt auch auf Wegen gut','leicht, für schnelle Flips'],yg:['schlicht','mit Streifen in der Zweitfarbe','mit deinem Schriftzug','zwei Farbflächen']});
/* Trick je Eingabe, wie SCM beim Scooter */
const SBM=[38,43,48,44,37,42,39,40,49, 45,47,51,53,46,50,41,52,54],WTB=Array(9).fill(30),sMap=()=>BRD===3?SIM:BRD===2?SNM:BRD?SBM:SCM;
/* Umdrehungen je Durchgang: flach drehen (Shove-it), um die Längsachse (Flip), über Nose und Tail. Von hinten gesehen dreht der Kickflip gegen den Uhrzeigersinn, der Heelflip mit ihm */
const SKF={37:[0,-1,0],38:[0,1,0],39:[-.5,0,0],40:[.5,0,0],41:[-1,0,0],42:[-.5,-1,0],43:[.5,1,0],44:[-1,-1,0],45:[1,1,0],46:[.5,-1,0],47:[-.5,1,0],48:[0,0,-1]};
/* Antippen macht einen ganzen Flip, halten dreht weiter. skp: wie weit der laufende Trick ist, skc: welcher, skb: Board steht verkehrt herum */
const skRest=()=>{const p=(B.skp||0)+(B.skv||0)*.05;return Math.abs(p-Math.round(p/TAU)*TAU)},skTurns=i=>Math.max(1,B.tn.reduce((s,t)=>s+(t[0]===i&&t[2]||0),0));
function skDreh(d,n){if(B.skc==null){B.skc=-1;B.skp=B.skv=B.skb=0}const fq=sW('swh')*(look().yr===2||look().yd===2?1.06:1),neu=SKF[n]?n:-1,fertig=()=>{const k=Math.round(B.skp/TAU),f=SKF[B.skc];if(f&&f[0]%1&&k%2)B.skb=B.skb?0:PI;B.skp-=k*TAU;B.skc=-1};
 if(neu>=0&&!B.g&&neu!==B.skc&&(B.skc<0||B.skz&&Math.abs(B.skp-B.skz*TAU)<.3)){if(B.skc>=0)fertig();B.skc=neu;B.skp=B.skv=B.skz=0}
 if(B.skc<0){B.wa=B.ra=B.skp=B.skv=0;return}
 if(neu===B.skc&&!B.g){B.skv+=(10.5*fq-B.skv)*Math.min(1,d*14*fq);B.skp+=B.skv*d;B.skz=0}
 else{if(!B.skz&&!B.g)B.skz=Math.max(1,Math.ceil(B.skp/TAU-.14));const z=(B.g?Math.round(B.skp/TAU):B.skz)*TAU,e=z-B.skp;
  /* mit vollem Schwung weiter, kurz vor dem Ende fangen die Füße das Board */if(e>1.1&&!B.g){B.skv+=(10.5*fq-B.skv)*Math.min(1,d*14*fq);B.skp+=B.skv*d}else[B.skp,B.skv]=spr(B.skp,B.skv,z,B.g?30:16*fq**.4,.95,d);
  if(Math.abs(z-B.skp)<.02&&Math.abs(B.skv)<.4){B.skp=z;fertig();B.skp=B.skv=0}}
 const f=SKF[B.skc];if(f){const k=Math.floor(B.skp/TAU+.12);for(let i=B.tn.length-1;i>=0;i--)if(B.tn[i][0]===B.skc){if(k>=1&&!B.g){B.tn[i][1]=Math.max(B.tn[i][1],.2);B.tn[i][2]=k}break}B.wa=f[0]*B.skp;B.ra=f[1]*B.skp}else B.wa=B.ra=0}
const skQu=new THREE.Quaternion,skEu=new THREE.Euler(0,0,0,'YXZ'),skCe=new V3,skPu=new V3;
/* Board um seine Mitte drehen, beim Impossible um den hinteren Fuß */
function skBrett(o,n,p,b,h=DKY){const f=SKF[n]||[0,0,0];skCe.set(0,h,f[2]?-.12:0);skPu.copy(skCe).applyQuaternion(o.quaternion).add(o.position);skEu.set(f[2]*p,f[0]*p,f[1]*p);o.quaternion.multiply(skQu.setFromEuler(skEu)).multiply(skQu.setFromAxisAngle(UP,b));o.position.copy(skPu).sub(skCe.set(0,h,b&&f[2]?.12:skCe.z).applyQuaternion(o.quaternion))}
/* Füße hoch, solange das Board darunter dreht. Der vordere kickt schräg raus: beim Kickflip über die Fersenkante, beim Heelflip über die Zehenkante */
function skFuss(v,i){const f=SKF[B.skc];if(!f||B.g)return;const k=Math.abs(Math.sin(clamp(B.skp,0,1e3)/2))**.7,x=Math.sin(clamp(B.skp/2.6,0,1)*PI)*k;v.y+=k*(f[2]?.3:f[1]?.235:.15)*(f[2]&&!i?.25:1);if(i&&f[1]){v.x-=f[1]*.17*x;v.z+=.1*x}if(!i&&f[0])v.x+=f[0]*.16*x}
/* Ollie: das Tail schlägt auf, die Nose steigt, dann zieht der vordere Fuß das Board gerade */
const skPop=()=>B.g||B.dead||!B.pop||B.qa||B.air<=0?0:-.62*Math.sin(clamp(B.air/.3,0,1)*PI)*(1-ss(.18,.3,B.air)*.3),skHub=()=>B.g||B.dead?0:.13*ss(0,.2,B.air)*(1-joint.ex*.8);
/* Grundhaltung: seitlich, Knie weich, Schultern über den Zehen */
function skSteh(hip,sh,g,gar,q,sg,dt){const k=g&&!gar?joint.pd:0,mb=B.mb||0,f=g&&!gar?clamp((B.v-4)/8,0,1):0,z=clamp(q*1.1,-.26,.04)-joint.pl*.17-(g?0:joint.tk*.08)+joint.ex*.04-f*.05;
 joint.bf=(joint.bf||0)+((g&&B.v>.8&&IN.y<-.35&&!B.mt&&!B.gr&&!B.fk&&mode==='play'?1:0)-(joint.bf||0))*Math.min(1,dt*9);const b=joint.bf;
 hip.set(.07+Math.max(0,-z)*.35-B.rol*sg*.12,(g?.93:1.0)+z-k*.05-b*.07,-.02-mb*.17+k*.12+b*.08);sh.set(-.05-Math.max(0,-z)*.25-k*.02,hip.y+.47-Math.max(0,-z)*.22-k*.03,.03-mb*.04+k*.24+f*.03)}
const skTy=(g,gar)=>g&&!gar?-1.28+.95*joint.pd+.3*(joint.bf||0):-1.3;
/* Arme frei zum Ausbalancieren, sie schwingen beim Anstoßen mit */
const skHand=(i,sh,g,gar)=>{const s=i?1:-1,e=gar?0:g?clamp(.25+Math.abs(B.st)*.35+(B.mb||0)*.6+joint.pl*.3+(B.gr?.7:0),0,1):.95,w=gar?0:Math.sin(T*2.1+i*2)*.02+(g?Math.sin(B.ped+i*PI)*.13*joint.pd:0);return V(s*mix(.31,.6,e),mix(-.46,-.13,e)+(g?0:Math.sin(clamp(B.air/.5,0,1)*PI)*.12)+(i?0:.05*e),mix(.1,.12,e)+w).applyQuaternion(AQ).add(sh)};
/* Haltungen, gleiche Felder wie bei PT. Griffe g: [2, quer, hoch, längs] ist ein Punkt am Deck */
const PTB={};{const o={b:[0,0,0,0,0,0],t:[0,0],e:[0,0,0]},F={...o,b:[0,0,0,0,.05,0],h:[.09,1.03,-.02],s:[-.07,1.45,.02]};for(const k in SKF)PTB[k]=F;
 PTB[48]={...F,h:[.1,1.06,0]};
 Object.assign(PTB,{49:{...o,b:[-.08,0,.1,0,.27,0],h:[.2,.95,-.07],s:[-.1,1.19,-.08],t:[.15,0],e:[.15,.1,0],g:[[2,-.105,0,-.02],null],m:[null,[-.05,1.62,.72]]},
 50:{...o,b:[0,.1,-.16,0,.29,0],h:[.12,.97,-.14],s:[.06,1.21,.13],t:[-.2,0],e:[.1,0,0],g:[null,[2,.105,0,.05]],m:[[-.12,1.6,-.62],null]},
 51:{...o,b:[-.34,0,0,0,.27,-.02],h:[.1,.98,-.16],s:[-.06,1.23,.16],t:[.1,0],e:[.15,0,0],g:[null,[2,-.03,.03,.39]],m:[[-.1,1.66,-.6],null]},
 52:{...o,b:[.36,0,0,0,.27,.04],h:[.1,.98,.14],s:[-.06,1.23,-.13],t:[-.1,0],e:[-.05,0,0],g:[[2,-.03,.03,-.39],null],m:[null,[-.1,1.62,.7]]},
 53:{...o,b:[0,-.12,-.2,0,.29,0],h:[.1,.97,.13],s:[.07,1.2,-.12],t:[.35,0],e:[.1,-.1,0],g:[[2,.105,0,-.07],null],m:[null,[-.2,1.58,.7]]},
 54:{...o,b:[0,.15,.85,.26,.46,.02],h:[-.05,1.17,-.06],s:[-.03,1.44,.1],t:[.25,-.05],e:[-.15,0,0],g:[null,[2,.1,0,.05]],m:[[-.3,1.95,-.45],null]},
 30:{...o,h:[.06,.9,-.17],s:[-.04,1.38,-.06],f:[null,[-.12,.42,.52]],arc:[null,[-.05,.12,.05]]},7:{...o,h:[.05,.93,0],s:[-.04,1.4,.02],f:[null,null]}});
 for(let i=0;i<TNN;i++)if(!PTB[i])PTB[i]=PT[i]&&i<28?{...o,h:[.07,1,0],s:[-.05,1.46,.03]}:PTB[30];for(let i=37;i<TNN;i++){PT[i]=PTB[i];HL[i]=[.3,0,0,.03,.03]}}
/* Grinds heißen auf dem Board zum Teil anders, die Achsen liegen auf der Kante */
const GTB=[['50-50',0,0,0,-.03],['Boardslide',PI/2,0,0,-.065],['Nosegrind',0,-.24,0,.02],['5-0',0,.26,0,.02],['Feeble',.3,.05,.12,-.01],['Smith',-.28,-.1,-.12,0]];
const gt9=()=>BRD?GTB:GT9;
function buildBoard(K){BOL={};MSP=null;mFrei();const cc=k=>COL[K[k]][1],c1=cc('fc'),c2=K.f2===K.fc?'#ffffff':cc('f2'),wc=cc('wc'),tc=cc('tc'),mt=cc('gc'),dk='#1b1d22',gt='#17181b',yd=K.yd|0,ya=K.ya|0,yr=K.yr|0,yg=K.yg|0,r=[.03,.033,.0275][yr],w=[.103,.112,.097][yd],Lh=.405,za=.2,xa=w-.017+(ya===1?.008:0),name=String(mark1(K)||'Slopestorm').toUpperCase();
 BS={get sp(){return(W&&W.open?.68:.95)*[1,1.02,.98][yr]},get tu(){return 1.3*sW('sle')},sn:1.12*[1,.96,1.05][yd]*(ya===2?1.04:1),get ld(){return 1.08*[1,1.06,.97][yd]*sW('sla')}};
 WY=r;SWL=1;DKY=r+.066;const y=DKY,H=[0,y,0];AX.set(0,1,0);AXF.set(0,r-HD[1],za-HD[2]);AXR.set(0,r-HD[1],-za-HD[2]);MZR=za;[GRP[0],GRP[1],GRP[2]]=[.3,.2,-HD[2]];SEAT.set(0,DKY-HD[1],-HD[2]);SEAT.low=0;
 /* Deck: Popsicle mit Konkave, oben Griptape, an der Kante sieht man die Holzlagen */
 const hB=z=>{const a=Math.abs(z);return a<=Lh-.095?w:w*Math.sqrt(Math.max(0,1-((a-Lh+.095)/.095)**2))},hY=(x,z)=>{const k=Math.max(0,Math.abs(z)-.232),e=.045;return(k<e?k*k/(2*e):k-e/2)*.4+.0075*(x/w)**2*(1-ss(.23,.33,Math.abs(z)))},nz=56,nx=10,ZZ=Array.from({length:nz+1},(_,i)=>{const t=i/nz*2-1;return Lh*Math.sin(t*PI/2)*.35+Lh*t*.65});
 const fl9=(dy,o,z0,z1,x0=-1,x1=1)=>{const p=[],ix=[],Z=ZZ.filter(z=>z>z0&&z<z1);Z.unshift(z0);Z.push(z1);for(const z of Z)for(let j=0;j<=nx;j++){const b=Math.max(.0001,hB(z)-.0008*(dy>0)),x=b*mix(x0,x1,j/nx);p.push(x,y+hY(x,z)+dy,z)}for(let i=0;i<Z.length-1;i++)for(let j=0;j<nx;j++){const a=i*(nx+1)+j,b=a+nx+1;o>0?ix.push(a,b,a+1,a+1,b,b+1):ix.push(a,a+1,b,a+1,b+1,b)}const g=new THREE.BufferGeometry;g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setIndex(ix);g.computeVertexNormals();return g},
  kante=(a,b)=>{const p=[],ix=[],Z=ZZ;for(const s of[-1,1]){const n=p.length/3;for(const z of Z)for(const h of[a,b]){const x=s*hB(z);p.push(x,y+hY(x,z)+h,z)}for(let i=0;i<Z.length-1;i++){const q=n+i*2;s>0?ix.push(q,q+1,q+2,q+1,q+3,q+2):ix.push(q,q+2,q+1,q+1,q+2,q+3)}}const g=new THREE.BufferGeometry;g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setIndex(ix);g.computeVertexNormals();return g};
 const L=tl9(),D=.0115,ho='#d9b07a',e=1e-4;MK9='yd';RM=[.4,.02];L.push([fl9(-D,-1,-Lh+e,Lh-e),c1]);[[0,.2,ho],[.2,.4,c2],[.4,.6,ho],[.6,.8,c1],[.8,1,ho]].forEach(([a,b,c])=>L.push([kante(-D*b,-D*a),c]));
 MK9='yg';RM=[.98,0];const tp9=(c,a,b,h=0)=>[fl9(.0008+h,1,a,b),c];L.push(tp9(gt,-Lh+e,Lh-e));if(yg===1)for(const[a,b]of[[-.03,.0],[.012,.026],[.036,.043]])L.push(tp9(c2,a,b,.0004));if(yg===3)L.push(tp9(c2,-Lh+e,-.09,.0004),tp9(c1===gt?'#ffffff':c1,.11,Lh-e,.0004));
 /* acht Schrauben je Seite sichtbar im Griptape */MK9='yd';RM=[.25,.85];for(const z of[-1,1])for(const a of[-.021,.021])for(const b of[-.027,.027])L.push([cyl(.0035,.0035,.0016,8),mt,[a,y+.0016,z*za+b]]);
 /* Grundplatten der Achsen */MK9='ya';RM=[.28,.75];for(const s of[-1,1])L.push([box(.056,.007,.084),mt,[0,y-D-.0035,s*za]],[box(.03,.016,.04),mt,[0,y-D-.013,s*(za-.012)],[s*.5,0,0]]);tei9(frm,L,HD);
 const st=(t,ww,h,yy,z,rx,rz,c,k,bg)=>{const q=stick9(t,ww,h,c,bg);q.rotation.set(rx,0,rz);q.position.set(-HD[0],yy-HD[1],z-HD[2]);q.userData.k=k;frm.add(q)};if(yg===2)st(name,.42,.12,y+.0045,0,-PI/2,PI/2,c2,'yg');
 st(name,.3,w*1.45,y-D-.0022,0,PI/2,PI/2,lum(c2)>.5?'#17150f':'#ffffff','yd',c2);
 /* Achsen lenken beim Kippen gegeneinander ein */
 const achse=(G,W9,s)=>{const t=tl9();MK9='ya';RM=[.28,.75];t.push([cyl(.0125,.0095,.052,14),mt,[-.026,.003,0],[0,0,PI/2]],[cyl(.0095,.0125,.052,14),mt,[.026,.003,0],[0,0,PI/2]],[box(.03,.022,.026),mt,[0,.012,-s*.006]],[cyl(.0036,.0036,xa*2+.045,10),'#dfe5ea',[0,0,0],[0,0,PI/2]],[cyl(.0052,.0052,.05,8),ya===2?c2:dk,[0,.02,-s*.02],[s*.6,0,0]]);if(ya===2)for(const a of[-1,1])t.push([cyl(.0022,.0022,.0005,8),dk,[a*(xa+.0226),0,0],[0,0,PI/2]]);RM=[.7,0];t.push([cyl(.014,.014,.01,16),c2,[0,.017,-s*.017],[s*.6,0,0]],[cyl(.0125,.0145,.009,16),c2,[0,.028,-s*.013],[s*.6,0,0]]);RM=[.25,.85];for(const a of[-1,1])t.push([cyl(.0065,.0065,.006,6),mt,[a*(xa+.018),0,0],[0,0,PI/2]]);tei9(G,t,[0,0,0]);
  const u=tl9(),b=yr===1?.0195:.0165;MK9='yr';for(const a of[-1,1]){RM=[yr===1?.6:.35,.02];u.push([new THREE.LatheGeometry([[r*.42,-b*.86],[r*.8,-b],[r*.95,-b*.8],[r,-b*.4],[r,b*.4],[r*.95,b*.8],[r*.8,b],[r*.42,b*.86]].map(v=>new THREE.Vector2(...v)),32),tc,[a*xa,0,0],[0,0,PI/2]],[cyl(r*.44,r*.44,b*1.72,20),wc,[a*xa,0,0],[0,0,PI/2]]);/* Aufdruck, damit man das Drehen sieht */for(let i=0;i<3;i++){const q=i*TAU/3;u.push([box(.0012,r*.17,r*.42),c1,[a*(xa+b*.95),Math.cos(q)*r*.63,Math.sin(q)*r*.63],[q,0,0]])}RM=[.25,.85];u.push([cyl(r*.27,r*.27,b*1.76,16),dk,[a*xa,0,0],[0,0,PI/2]])}tei9(W9,u,[0,0,0]);G.add(W9)};
 sw=new THREE.Group();frm.add(sw);wr=new THREE.Group();wrw=new THREE.Group();achse(wr,wrw,-1);wr.position.copy(AXR);frm.add(wr);wf=new THREE.Group();wfw=new THREE.Group();achse(wf,wfw,1);wf.position.copy(AXF);bar.add(wf);RM=null;MK9='';crank.position.set(-HD[0],-HD[1],-HD[2]);frm.add(crank);frm.position.set(...HD);bar.position.set(...HD);
 const P=(x,h,z)=>[x-HD[0],h-HD[1],z-HD[2]],up=[0,1,0];Object.assign(BOL,{yd:[1,-1].flatMap(s=>[-.027,.027].map(b=>[frm,P(-.021,y+.003,s*za+b),up,.45])),ya:[[wf,[0,.03,-.03],[0,0,-1],.6],[wr,[0,.03,.03],[0,0,1],.6]],yr:[[wf,[-xa-.022,0,0],[-1,0,0],.7],[wr,[-xa-.022,0,0],[-1,0,0],.7]],yg:[[frm,P(0,y+.004,.1),up,.4]]})}
