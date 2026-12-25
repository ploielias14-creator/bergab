/* ---------- Snowboard und Ski ----------
   Snowboard: Twin mit 154 cm, Bindungen 50 cm auseinander, vorn +18 Grad, hinten -9 Grad (duck), man fährt regular mit links vorn.
   Ski: Twintips mit 172 cm, dazu Stöcke. BRD ist 2 beim Snowboard und 3 bei den Ski. Beide fahren ohne Lenker wie das Skateboard,
   am Boden zählt die Kante: Das Gerät kippt in die Kurve, der Körper bleibt darüber */
MKL[10]={n:'Snowboard',c:'#1f8fc9',el:1,cc:['','','']};MKL[11]={n:'Ski',c:'#d9281e',el:1,cc:['','','']};
SL.ud={n:'Form',o:[['Twin'],['Freeride',70],['Park, weich',60]]};SL.ua={n:'Bindung',o:[['Serie'],['Leicht',50],['Hart',70]]};SL.ur={n:'Belag und Kanten',o:[['Serie'],['Rennwachs',60],['Scharfe Kanten',50]]};SL.ug={n:'Design',o:[['Berge'],['Streifen',20],['Schriftzug',30],['Blitz',40],['Retro',40],['Schwarz']]};
Object.assign(DEF,{ud:0,ua:0,ur:0,ug:0});
Object.assign(MXI,{ud:['ausgewogen','läuft ruhig, dreht langsamer','dreht schneller, verzeiht Landungen'],ua:['ausgewogen','leichter, dreht schneller','direkter auf der Kante'],ur:['ausgewogen','gleitet schneller','greift stärker in der Kurve'],ug:['Bergkette im Abendlicht','drei Rennstreifen','mit deinem Schriftzug','Blitz über die ganze Länge','Bögen wie in den Achtzigern','schlicht']});
/* Trick je Eingabe: rechts, rechts oben, oben, links oben, links, links unten, unten, rechts unten, halten, dann dasselbe mit Plus */
const SNM=[55,53,51,56,50,58,52,59,49, 57,66,60,61,62,65,63,64,54],SIM=[67,56,51,68,55,78,52,53,70, 74,76,71,69,73,75,72,77,63];
const SNN=['→ Mute','← Melon','↑ Nosegrab','↓ Tailgrab'],SNP=['→ Crail','← Taipan','↑ Rocket Air','↓ Shifty'],SIN=['→ Safety','← Mute','↑ Nosegrab','↓ Tailgrab'],SIP=['→ Twister','← Iron Cross','↑ Daffy','↓ Backscratcher'];
/* Knopf-Beschriftung je Sportart: vier Richtungen und das Halten */
const pdN=()=>BRD===2?[IN.set?SNP:SNN,IN.set?'Method':'Indy']:BRD===3?[IN.set?SIP:SIN,IN.set?'Shifty':'Spread<br>Eagle']:SCO?[[2,4,6,0].map((d,i)=>'↑←↓→'[i]+' '+TN[sMap()[d+IN.set*9]]),BRD?IN.set?'Method':'Indy':IN.set?'One<br>Hander':'Deck<br>Grab']:null;
const aufS=()=>!!(TM&&(TM.sn||TM.night));
/* Haltungen, Felder wie bei PTB. Griffe: 2 Punkt am Brett, 3 rechter Ski, 4 linker Ski [Teil, quer, hoch, längs] */
const PTsn={},PTsi={};{const o={b:[0,0,0,0,0,0],t:[0,0],e:[0,0,0]},E=.128;
 Object.assign(PTsn,{
 49:{...o,b:[-.06,.05,.12,0,.33,0],h:[.17,.98,-.08],s:[-.13,1.19,-.12],t:[.12,.05],e:[.2,.1,0],g:[[2,-E,.0,-.03],null],m:[null,[-.12,1.66,.74]]},
 50:{...o,b:[0,.1,-.2,0,.33,0],h:[.12,.98,-.14],s:[.06,1.2,.13],t:[-.2,0],e:[.1,0,0],g:[null,[2,E,0,.04]],m:[[-.14,1.62,-.62],null]},
 51:{...o,b:[-.52,0,0,0,.36,-.1],h:[.1,1.0,-.2],s:[-.07,1.2,.2],t:[.15,.05],e:[.2,0,0],g:[null,[2,-.02,.02,.7]],m:[[-.12,1.68,-.62],null]},
 52:{...o,b:[.52,0,0,0,.36,.1],h:[.1,1.0,.18],s:[-.07,1.2,-.18],t:[-.15,-.05],e:[.0,0,0],g:[[2,-.02,.02,-.7],null],m:[null,[-.12,1.64,.72]]},
 53:{...o,b:[0,-.14,-.22,0,.33,0],h:[.09,.99,.13],s:[.07,1.18,-.14],t:[.35,0],e:[.1,-.1,0],g:[[2,E,0,-.07],null],m:[null,[-.2,1.6,.72]]},
 54:{...o,b:[0,.25,.95,.3,.52,.02],h:[-.06,1.18,-.06],s:[-.05,1.45,.1],t:[.3,-.05],e:[-.2,0,0],g:[null,[2,E,0,.05]],m:[[-.32,2.0,-.45],null]},
 55:{...o,b:[0,.12,.14,0,.33,0],h:[.16,.98,.05],s:[-.13,1.19,.1],t:[-.1,0],e:[.2,-.1,0],g:[null,[2,-E,0,.05]],m:[[-.1,1.7,-.7],null]},
 56:{...o,b:[-.15,.35,.75,.22,.46,.02],h:[.06,1.1,-.04],s:[-.1,1.3,.12],t:[.25,-.08],e:[-.1,.1,0],g:[null,[2,-E,0,.1]],m:[[-.3,1.95,-.4],null]},
 57:{...o,b:[-.42,.12,.05,0,.36,-.08],h:[.12,.99,-.12],s:[-.14,1.18,.22],t:[.7,0],e:[.2,-.3,0],g:[[2,-.05,.01,.64],null],m:[null,[.35,1.55,.5]]},
 58:{...o,b:[.42,-.12,.05,0,.36,.08],h:[.12,.99,.1],s:[-.14,1.18,-.22],t:[-.55,0],e:[.1,.3,0],g:[null,[2,-.05,.01,-.64]],m:[[.3,1.6,-.45],null]},
 59:{...o,b:[0,0,-.05,.03,.35,0],h:[.2,1.02,0],s:[-.14,1.14,-.05],t:[.1,0],e:[.3,0,0],g:[[2,E,.02,.0],null],m:[null,[-.2,1.55,.74]]},
 60:{...o,b:[-.85,0,0,0,.4,-.16],h:[.09,1.02,-.24],s:[-.03,1.22,.18],t:[.75,0],e:[.1,-.5,0],g:[[2,-.06,.0,.68],[2,.06,.0,.68]]},
 61:{...o,b:[-.2,.2,-.25,.02,.36,0],h:[.16,1.02,-.03],s:[-.12,1.13,.05],t:[.3,0],e:[.3,-.1,0],g:[[2,E,.02,.1],null],m:[null,[-.1,1.6,.72]]},
 62:{...o,b:[.12,-.1,.2,0,.35,0],h:[.17,1.01,.02],s:[-.14,1.14,.04],t:[-.25,0],e:[.25,.1,0],g:[null,[2,-E,.0,.13]],m:[[-.12,1.68,-.68],null]},
 63:{...o,b:[0,1.15,.06,0,.17,0],h:[.03,1.02,0],s:[-.03,1.47,0],t:[-.45,0],e:[0,.35,0],m:[[-.35,1.5,-.62],[.1,1.42,.72]]},
 64:{...o,b:[0,.05,-.55,-.36,.42,0],h:[.2,.98,0],s:[-.2,1.24,.06],t:[-.05,0],e:[.2,0,0],g:[null,[2,-E,.0,.04]],m:[[-.05,1.7,-.7],null]},
 65:{...o,b:[.15,-.05,.1,0,.35,0],h:[.16,.99,-.05],s:[-.13,1.16,-.14],t:[.1,0],e:[.25,.1,0],g:[[2,-E,.0,-.14],null],m:[null,[-.15,1.68,.7]]},
 66:{...o,b:[-.32,.3,-.3,.02,.38,-.05],h:[.03,1.0,-.18],s:[-.1,1.17,.16],t:[.95,0],e:[.2,-.5,0],g:[[2,E,.0,.38],null],m:[null,[.5,1.6,.2]]}});
 const S0=[0,0,0,0,0,0];Object.assign(PTsi,{
 67:{...o,b:[-.1,0,.05,0,.36,.02],h:[.03,.96,-.12],s:[-.05,1.15,.12],t:[.1,.2],e:[.25,0,0],g:[[3,-.05,0,-.04],null],m:[null,[.72,1.6,.1]]},
 55:{...o,b:[.05,0,0,0,.36,.02],h:[0,.98,-.14],s:[.04,1.16,.14],t:[.35,0],e:[.25,-.2,0],k:[[.05,0,.0,.12,.38,0],[-.05,.07,0,.05,-.4,0]],g:[[4,.045,0,.2],null],m:[null,[.72,1.62,-.05]]},
 56:{...o,b:[.05,0,.12,0,.3,.05],h:[-.02,1.0,-.08],s:[.03,1.2,.04],t:[-.35,-.1],e:[.1,.35,0],k:[[.02,-.12,.1,-.1,.1,0],[-.04,.1,-.22,.75,-.25,-.1]],g:[[4,-.045,0,-.12],null],m:[null,[.7,1.7,.25]]},
 51:{...o,b:[-.1,0,0,0,.28,.02],h:[-.04,.98,-.2],s:[.02,1.2,.2],t:[-.1,-.05],e:[.25,.1,0],k:[[0,-.03,-.05,.1,0,0],[.02,.18,-.16,-.75,0,0]],g:[null,[4,0,.02,.62]],m:[[-.7,1.62,-.1],null]},
 52:{...o,b:[.55,0,0,0,.34,.0],h:[0,1.02,-.02],s:[-.03,1.24,-.12],t:[-.35,.1],e:[-.05,.35,0],k:[[.07,.0,.0,.2,.28,0],[-.07,-.07,.0,.12,-.3,0]],g:[[3,-.02,.02,-.62],null],m:[null,[.68,1.62,.2]]},
 53:{...o,b:[-.15,0,-.1,0,.34,.0],h:[.05,.97,-.1],s:[-.02,1.15,.04],t:[-.3,.12],e:[.15,.3,0],k:[S0,[.02,-.12,.12,-.1,0,0]],g:[[3,-.05,0,-.2],null],m:[null,[.72,1.62,.15]]},
 63:{...o,b:[0,.95,.05,0,.16,0],h:[0,1.08,-.12],s:[0,1.5,.08],t:[-.35,0],e:[0,.2,0],m:[[-.7,1.42,.2],[.7,1.42,-.1]]},
 68:{...o,b:[-.95,0,0,0,.38,-.12],h:[0,.99,-.3],s:[0,1.2,.14],e:[.15,0,0],k:[[-.04,0,0,0,.05,0],[.04,0,0,0,-.05,0]],g:[[3,-.02,0,.6],[4,.02,0,.6]]},
 69:{...o,b:[-.15,0,0,0,.4,.05],h:[0,1.0,-.18],s:[0,1.15,.16],e:[.3,0,0],k:[[-.2,0,0,0,-.35,-.35],[.2,0,0,0,.35,.35]],g:[[3,.05,0,.06],[4,-.05,0,.06]]},
 70:{...o,b:[0,0,0,0,.1,0],h:[0,1.24,-.1],s:[0,1.68,.0],e:[-.1,0,0],k:[[-.56,.16,0,-.1,-.2,-.42],[.56,.16,0,-.1,.2,.42]],m:[[-.72,1.98,.02],[.72,1.98,.02]]},
 71:{...o,b:[0,0,0,0,.08,0],h:[0,1.25,-.03],s:[0,1.69,.0],e:[-.05,0,0],k:[[0,.18,.62,-1.1,0,0],[0,.2,-.6,1.05,0,0]],m:[[-.72,1.5,-.2],[.72,1.5,.3]]},
 72:{...o,b:[1.25,0,0,0,.4,-.36],h:[0,1.12,.02],s:[0,1.55,.0],e:[-.3,0,0],k:[[.02,0,0,0,.03,0],[-.02,0,0,0,-.03,0]],m:[[-.62,1.8,-.1],[.62,1.8,-.1]]},
 73:{...o,b:[.75,0,0,0,.34,-.2],h:[0,1.08,-.02],s:[0,1.5,.04],e:[-.1,0,0],k:[[0,.0,0,0,.5,0],[0,.09,0,0,-.5,0]],m:[[-.7,1.5,.05],[.7,1.5,.05]]},
 74:{...o,b:[0,1.35,0,0,.12,0],h:[0,1.17,-.06],s:[0,1.61,.04],t:[-.75,0],e:[0,.4,0],m:[[-.72,1.45,-.05],[.6,1.45,.38]]},
 75:{...o,b:[.7,.55,-.75,.34,.46,-.18],h:[-.03,1.14,.0],s:[-.02,1.55,.0],t:[-.15,.08],e:[-.1,.1,0],m:[[-.66,1.8,.05],[.6,1.5,.3]]},
 76:{...o,b:[-.35,0,0,0,.3,.28],h:[0,1.0,-.26],s:[0,1.36,.06],e:[.15,0,0],k:[[-.38,.06,.1,0,-.25,-.12],[.38,.06,.1,0,.25,.12]],m:[[-.1,.98,.38],[.1,.98,.38]]},
 77:{...o,b:[-.22,0,0,0,.05,-.06],h:[0,.98,-.16],s:[0,1.2,.33],e:[-.55,0,0],m:[[-.36,1.12,-.42],[.36,1.12,-.42]]},
 78:{...o,b:[.1,0,-.05,0,.34,0],h:[0,1.0,-.16],s:[.03,1.2,.08],t:[.3,0],e:[.2,-.15,0],k:[[.1,.16,.18,-.1,1.25,.1],[0,-.08,-.04,.05,0,0]],g:[[3,0,.02,-.56],null],m:[null,[.7,1.6,.1]]}});
 for(const[P,s]of[[PTsn,{...o,h:[.07,1,0],s:[-.05,1.46,.03]}],[PTsi,{...o,h:[0,1.05,-.15],s:[0,1.45,.08]}]])for(let i=0;i<TNN;i++)if(!P[i])P[i]=s;
 for(let i=55;i<TNN;i++){PT[i]=PTsn[i];HL[i]=[.3,0,0,.03,.03]}}
/* Kante, Schieben beim Bremsen und Durchfedern. sv sind weiche Werte, damit nichts springt */
const SKG=[new THREE.Group,new THREE.Group],POL=[null,null],snv={e:0,b:0,p:0,l:0},SBH=.125;
const snKipp=sg=>-B.rol*sg;
function snBk(g,gar,sg,dt,a){const f=Math.min(1,dt*9),br=g&&!gar&&!B.fk&&mode==='play'&&B.v>1&&IN.y<-.35&&!B.mt?1:0;snv.b+=(br-snv.b)*f;snv.e+=((g&&!gar?snKipp(sg):0)-snv.e)*(dt?Math.min(1,dt*14):1);const e=snv.e,b=snv.b;
 if(g&&B.bxQ>.01)bk.rotation.y+=B.bxQ*(BRD===2?-1.35:-1.3);if(BRD===2){/* Hockey-Stopp auf der Fersenkante, in der Kurve mehr Kante als der Körper */const q=b*(1-Math.min(1,Math.abs(B.st)*1.2));bk.rotation.y+=-q*1.15;bk.rotation.z+=e*.32-q*.3;const k=bk.rotation.z+e;bk.position.y+=SBH*Math.abs(Math.sin(k))*(g?1:0)-(g?0:0);return}
 /* Ski: jeder auf seiner Kante, beim Bremsen Pflug */const k9=[0,0,0,0,0,0],air=g?0:ss(0,.35,B.air);for(const i of[0,1]){const s=i?1:-1,K=k9.slice();for(let n=49;n<TNN;n++){const w=a(n),k=PTsi[n].k;if(w>.001&&k)for(let j=0;j<6;j++)K[j]+=k[i][j]*w}
  const th=g?e*1.28:0,x=s*(.118+Math.abs(e)*.03)+K[0]+s*b*.13,ps=joint.pl*0;SKG[i].position.set(x,g?-(s*.118)*Math.tan(e)+.045*Math.abs(Math.sin(th+e))+K[1]:K[1],K[2]+(g?-s*Math.sign(B.st*sg||1)*Math.min(.09,Math.abs(e)*.2):0)-b*.05+ps);SKG[i].rotation.order='YXZ';SKG[i].rotation.set(K[3]+air*.05,K[4]-s*b*.42+s*.012,K[5]+(g?e*.28:0)-s*b*.22);SKG[i].updateMatrix()}}
/* Grundhaltung auf Schnee: beim Snowboard seitlich, bei den Ski nach vorn, Schienbeine an der Zunge */
function snSteh(hip,sh,g,gar,q,sg,dt){const k=g&&!gar?joint.pd:0,mb=B.mb||0,e=snv.e,b=snv.b,f=g&&!gar?clamp((B.v-5)/12,0,1):0,z=clamp(q*1.1,-.3,.05)-joint.pl*.2-(g?0:joint.tk*.12)+joint.ex*.04-f*.07-Math.abs(e)*.12-b*.06;joint.bf=0;
 if(BRD===2){hip.set(.09+Math.max(0,-z)*.32-e*.05+b*.12,(g?.94:1.02)+z,-.01-mb*.2);sh.set(-.07-Math.max(0,-z)*.24+e*.2-b*.05,hip.y+.46-Math.max(0,-z)*.2,.05+f*.03-mb*.03);return}
 const p=((B.ped%TAU)+TAU)%TAU/TAU,st=k*(p<.45?Math.sin(p/.45*PI):0);hip.set(-e*.24,(g?.97:1.04)+z-st*.07,(g?-.2:-.16)+Math.min(0,z)*.35-mb*.14);sh.set(e*.16,hip.y+.44-Math.max(0,-z)*.28-st*.1-f*.03,.09+f*.05+st*.1+mb*.06)}
const snTy=(g,gar)=>BRD===2?(g&&!gar?-1.08:-1.18)+snv.b*.35:0;
/* Hände: Snowboard breit zum Ausgleichen, Ski vor dem Körper mit Stock, beim Anschieben Doppelstock */
function snHand(i,sh,g,gar){const s=i?1:-1,e=snv.e;if(gar)return BRD===2?V(s*.31,-.46,.1).applyQuaternion(AQ).add(sh):V(s*.36,-.44,.26).add(sh);
 if(BRD===2){const w=clamp(.45+Math.abs(e)*.7+joint.pl*.3+(B.mb||0)*.5,0,1),h=g?0:Math.sin(clamp(B.air/.5,0,1)*PI)*.14;return V(s*mix(.38,.62,g?w:.92),mix(-.42,-.12,g?w:.8)+h+(i?0:.04)-s*e*.12,mix(.16,.1,w)+Math.sin(T*2.1+i*2)*.015).applyQuaternion(AQ).add(sh)}
 const p=((B.ped%TAU)+TAU)%TAU/TAU,k=g?joint.pd:0,o=V(s*(.36+(g?0:.18)),g?-.34-s*e*.16:-.2+Math.sin(clamp(B.air/.6,0,1)*PI)*.12,g?.34-Math.abs(e)*.04:.2);if(k>.01){const a=p<.45?p/.45:1-(p-.45)/.55,q=a*a*(3-2*a);o.lerp(V(s*.33,p<.45?mix(-.08,-.5,q):mix(-.08,-.5,q)+.12*Math.sin((p-.45)/.55*PI),mix(.5,-.36,q)),k)}return o.applyQuaternion(AQ).add(sh)}
/* Wo die Füße stehen und wie sie gedreht sind: fest in der Bindung */
const SBS=[-1,1].map(s=>({z:s*.25,w:s>0?-PI/2+.31:-PI/2-.16})),snFu=s=>BRD===2?V(-.008,DKY+.112,s*.25):V(0,DKY+.142,-.045).applyMatrix4(SKG[s>0?1:0].matrix),snQ=new THREE.Quaternion;
const snFuQ=(i,Q)=>{Q.copy(bk.quaternion);return BRD===2?Q.multiply(snQ.setFromAxisAngle(UP,SBS[i].w)):Q.multiply(SKG[i].quaternion)};
const snGriff=q=>V(q[1],DKY+q[2],q[3]).applyMatrix4(SKG[q[0]-3].matrix).applyMatrix4(bk.matrix);
/* Stock: Griff in der Hand. Am Boden schleift der Teller hinten, beim Anschieben steckt er, in der Luft zeigt er nach hinten */
function snStock(i,gp,g,gar,all){const P=POL[i];if(!P)return;const s=i?1:-1,L=1.02,h=clamp(gp.y-.02,.2,1),p=((B.ped%TAU)+TAU)%TAU/TAU,st=g&&!gar&&joint.pd>.05&&p<.45,d=st||gar?V(s*.05,-h,-(gar?.1:Math.sqrt(Math.max(.01,L*L-h*h)))):g?V(s*.16,-Math.min(h*.86,.62),-.8):V(s*.3,-.42-all*.1,-.85);d.normalize();if(dtP9>0)d.lerp(P.userData.d||d,Math.exp(-dtP9*14)).normalize();P.userData.d=d.clone();P.position.copy(gp);P.quaternion.setFromUnitVectors(v0.set(0,-1,0),d)}
let dtP9=0;
/* Schuhe: weicher Snowboardschuh mit Schnürung, harter Skischuh mit Schnallen. Der Knöchel ist der Nullpunkt */
function snSchuh(K){const L=[],sf=COL[K.sf][1],hl=K.sf===10?'#3a3f47':'#eef1f4',dk='#1b1d22',c2=COL[K.fc][1];
 if(BRD===2){L.push([sph(.07,18,14),sf,[0,-.045,-.05],[0,0,0],[.86,.8,1.05]],[sph(.068,18,14),sf,[0,-.052,.085],[0,0,0],[.9,.62,1.5]],[cyl(.066,.066,.17,22),sf,[0,.055,-.03],[.1,0,0],[1,1,1.12]],[cyl(.07,.069,.022,22),dk,[0,.146,-.02],[.1,0,0],[1,1,1.12]],[box(.118,.026,.27),hl,[0,-.098,.03]],[cyl(.059,.059,.026,20),hl,[0,-.098,.165]],[cyl(.059,.059,.026,20),hl,[0,-.098,-.1]],[box(.052,.15,.02),dk,[0,.07,.05],[.12,0,0]]);for(let i=0;i<5;i++)L.push([box(.07,.008,.012),hl,[0,.0+i*.03,.052+i*.0036],[0,0,i%2?.18:-.18]]);for(let i=0;i<3;i++)L.push([box(.066,.008,.012),hl,[0,-.012-i*.009,.075+i*.03],[-.6,0,0]])}
 else{const sh=c=>c;L.push([sph(.066,18,14),sh(sf),[0,-.06,-.045],[0,0,0],[.86,.86,1.15]],[sph(.062,18,14),sf,[0,-.066,.08],[0,0,0],[.88,.7,1.6]],[cyl(.062,.066,.19,22),sf,[0,.045,-.018],[.24,0,0],[1,1,1.12]],[cyl(.066,.064,.02,22),dk,[0,.14,.006],[.24,0,0],[1,1,1.12]],[box(.102,.05,.3),dk,[0,-.116,.022]],[box(.07,.022,.36),'#d9dee3',[0,-.13,.022]]);for(const[y,z,r]of[[.105,.066,.24],[.045,.056,.24],[-.022,.085,-.7],[-.043,.125,-.9]])L.push([box(.124,.013,.02),c2,[0,y,z-.012],[r,0,0]],[box(.03,.018,.014),'#c8cfd6',[.05,y,z-.004],[r,0,0]])}
 return merge(L)}
/* Bild auf dem Belag und oben: ein Muster je Design, längs über die ganze Form */
function snBild(K,ob,ski){const c1=COL[K.fc][1],c2=K.f2===K.fc?'#ffffff':COL[K.f2][1],c3=COL[K.gc][1],d=K.ug|0,nm=String(mark1(K)||'Slopestorm').toUpperCase();
 return cvT(ski?128:256,1024,(x,w,h)=>{const P=(c,...q)=>{x.fillStyle=c;x.beginPath();q.forEach(v=>x.lineTo(v[0]*w,v[1]*h));x.closePath();x.fill()};x.fillStyle=d===5?'#17181b':c1;x.fillRect(0,0,w,h);
  if(d===0){const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,c1);g.addColorStop(.62,c1);g.addColorStop(1,c2);x.fillStyle=g;x.fillRect(0,0,w,h);x.fillStyle=c2;x.beginPath();x.arc(w*.62,h*.25,w*.24,0,7);x.fill();const r=rnd(7);for(let k=0;k<3;k++){x.fillStyle=[mixH(c1,'#ffffff',.35),mixH(c1,'#0b1220',.35),mixH(c1,'#0b1220',.7)][k];x.beginPath();x.moveTo(0,h);let y=h*(.42+k*.15);x.lineTo(0,y);for(let i=1;i<=(ski?4:7);i++)x.lineTo(i/(ski?4:7)*w,y+(i%2?-1:1)*h*(.03+r()*.035));x.lineTo(w,h);x.fill()}}
  if(d===1)for(const[a,b,c]of[[.18,.32,c2],[.4,.46,'#ffffff'],[.54,.6,c3]])x.fillStyle=c,x.fillRect(a*w,0,(b-a)*w,h);
  if(d===3){P(c2,[.62,0],[1,0],[.55,.42],[.9,.42],[.2,1],[.42,.54],[.05,.54]);P('#ffffff',[.68,.0],[.78,0],[.42,.46],[.7,.46],[.3,.86],[.5,.5],[.2,.5])}
  if(d===4){x.lineWidth=w*.11;[c2,'#ffffff',c3].forEach((c,i)=>{x.strokeStyle=c;x.beginPath();x.moveTo(w*(.12+i*.14),0);x.bezierCurveTo(w*(.12+i*.14),h*.35,w*(.9-i*.02),h*.3,w*(.86-i*.14),h*.62);x.lineTo(w*(.86-i*.14),h);x.stroke()})}
  if(d===2||ob&&d!==5||!ob){x.save();x.translate(w/2,h*(d===2||!ob?.5:.78));x.rotate(-PI/2);x.textAlign='center';x.textBaseline='middle';const s=d===2||!ob?w*(ski?.8:.62):w*(ski?.5:.26);x.font=`italic 900 ${s}px "Barlow Condensed","Arial Narrow",sans-serif`;const W9=(d===2||!ob?.84:.34)*h,m=x.measureText(nm).width;if(m>W9)x.scale(W9/m,1);x.lineWidth=s*.12;x.lineJoin='round';x.strokeStyle='#17150f';x.fillStyle=d===2||!ob?c2==='#17150f'?'#ffffff':c2:'#ffffff';if(!ski||d===2||!ob)x.strokeText(nm,0,0);x.fillText(nm,0,0);x.restore()}
  if(d===5){x.fillStyle=c1;x.fillRect(0,h*.06,w,h*.012);x.fillRect(0,h*.93,w,h*.012)}})}
const mixH=(a,b,t)=>'#'+new THREE.Color(a).lerp(new THREE.Color(b),t).getHexString();
/* Brett oder Ski: hw(z) halbe Breite, hy(z) Vorspannung und Aufbiegung */
function snForm(G,K,o){const{z0,z1,hw,hy,D,ski}=o,nz=64,Z=Array.from({length:nz+1},(_,i)=>{const t=i/nz,a=.5-.5*Math.cos(PI*t);return mix(z0,z1,t*.55+a*.45)}),y=DKY,
 fl=(dy,up)=>{const p=[],uv=[],ix=[],m=6;Z.forEach((z,i)=>{for(let j=0;j<=m;j++){const b=hw(z),x=(j/m*2-1)*b;p.push(x,y+hy(z)+dy,z);uv.push(up?.5-x/(2*o.w):.5+x/(2*o.w),(z-z0)/(z1-z0))}});for(let i=0;i<nz;i++)for(let j=0;j<m;j++){const a=i*(m+1)+j,b=a+m+1;up?ix.push(a,b,a+1,a+1,b,b+1):ix.push(a,a+1,b,a+1,b+1,b)}const g=new THREE.BufferGeometry;g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));g.setIndex(ix);g.computeVertexNormals();return g},
 rand=(a,b,e)=>{const p=[],ix=[];for(const s of[-1,1]){const n=p.length/3;for(const z of Z)for(const[h,w9]of[[a,0],[b,e]])p.push(s*(hw(z)+w9),y+hy(z)+h,z);for(let i=0;i<nz;i++){const q=n+i*2;s>0?ix.push(q,q+1,q+2,q+1,q+3,q+2):ix.push(q,q+2,q+1,q+1,q+2,q+3)}}const g=new THREE.BufferGeometry;g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setIndex(ix);g.computeVertexNormals();return g};
 const L=tl9(),c2=K.f2===K.fc?'#ffffff':COL[K.f2][1];MK9='ud';RM=[.3,.05];L.push([rand(-D*.72,0,-.0015),c2]);MK9='ur';RM=[.2,.9];L.push([rand(-D,-D*.72,0),'#dfe6ec']);const off=o.off;tei9(G,L,off);
 for(const ob of[1,0]){const t=snBild(K,ob,ski);t.anisotropy=8;const g=fl(ob?0:-D,ob);g.translate(-off[0],-off[1],-off[2]);const n=g.attributes.position.count,r=new Float32Array(n*2).fill(0);for(let i=0;i<n;i++)r[i*2]=.31;g.setAttribute('aR',new THREE.BufferAttribute(r,2));const m=mesh(g,MRm(t));m.userData.k=ob?'ug':'ur';G.add(m)}}
function buildSnow(K){BOL={};MSP=null;mFrei();const ski=BRD===3,cc=k=>COL[K[k]][1],c1=cc('fc'),c2=K.f2===K.fc?'#ffffff':cc('f2'),bc=cc('sc'),dk='#1b1d22',mt='#c8cfd6',ud=K.ud|0,ua=K.ua|0,ur=K.ur|0;
 BS={get sp(){return(aufS()?1.04:.72)*[1,1.03,.98][ud]*(ur===1?1.05:1)},get tu(){return(ski?1.12:1.05)*(ur===2?1.12:1)*(ua===2?1.05:1)*sW('sle')},sn:(ski?1.08:1.06)*[1,.95,1.05][ud]*(ua===1?1.04:1),get ld(){return 1.12*[1,1.03,1.05][ud]*sW('sla')}};
 WY=.02;SWL=1;DKY=ski?.026:.022;AX.set(0,1,0);AXF.set(0,.02-HD[1],.35-HD[2]);AXR.set(0,.02-HD[1],-.35-HD[2]);MZR=ski?.55:.5;[GRP[0],GRP[1],GRP[2]]=[.3,.2,-HD[2]];SEAT.set(0,DKY-HD[1],-HD[2]);SEAT.low=0;
 sw=new THREE.Group;wr=new THREE.Group;wrw=new THREE.Group;wf=new THREE.Group;wfw=new THREE.Group;wr.add(wrw);wf.add(wfw);wr.position.copy(AXR);wf.position.copy(AXF);frm.add(sw,wr);bar.add(wf);crank.position.set(-HD[0],-HD[1],-HD[2]);frm.add(crank);frm.position.set(...HD);bar.position.set(...HD);wS.h=[0,0,0];wS.s=[0,0,0];wS.k=[0,0];wS.e=[0,0];snv.e=snv.b=0;
 if(!ski){/* Umriss mit Taillierung: an Nase und Heck breiter als zwischen den Füßen */const l=[.775,.8,.765][ud],bk9=ud===1?.03:0,wa=SBH-.002,we=[.149,.153,.15][ud],hw=z=>{const s=z+bk9,a=Math.abs(s),le=l-.155,L9=z>0?l+(ud===1?.02:0):l;return a<le?wa+(we-wa)*(a/le)**2.2:we*Math.sqrt(Math.max(0,1-Math.min(1,(a-le)/(L9-le))**2.2))},hy=z=>{const k=Math.max(0,Math.abs(z)-(ud===2?.42:.53));return k*k*(ud===2?.75:1.35)};
  snForm(frm,K,{z0:-l+.001,z1:l-.001,hw,hy,D:.013,w:.155,off:HD});
  for(const i of[0,1]){const G=new THREE.Group,L=tl9(),q=SBS[i];MK9='ua';RM=[.45,.1];const hb=ua===1?.86:ua===2?1.12:1;L.push([cyl(.058,.062,.012,28),dk,[0,.006,0]],[box(.112,.016,.25),bc,[0,.014,.004]],[box(.118,.05,.03),bc,[0,.035,-.118]]);for(const s of[-1,1])L.push([box(.012,.062,.2),bc,[s*.064,.04,-.015],[.12,0,0]],[box(.009,.024,.024),mt,[s*.071,.066,.03]]);
   /* Hochlehne und zwei Straps über Rist und Zehen */const H=[],bg=netz9(14,10,(u,v)=>{const a=(u-.5)*2.1,r=.076-.004*v;return[Math.sin(a)*r,.055+v*.215*hb*(1-.12*Math.abs(u-.5)*2),-.06-Math.cos(a)*r*1.02+v*.03]},bc);L.push(bg);L.push([box(.05,.05,.01),dk,[0,.2*hb,-.115],[.12,0,0]]);RM=[.6,0];const st=(y,z,r,w,sc)=>L.push([new THREE.TorusGeometry(r,w,6,22,PI),dk,[0,y,z],[-.35+sc,0,0],[1,1,2.2]],[box(.026,.02,.03),c2,[r*.8,y+r*.55,z+.01],[0,0,-.7]]);st(.068,.045,.072,.0085,.1);st(.036,.135,.066,.0075,-.55);tei9(G,L,[0,0,0]);G.position.set(0,DKY,q.z);G.rotation.y=q.w;crank.add(G)}
  const P=(x,h,z)=>[x-HD[0],h-HD[1],z-HD[2]];Object.assign(BOL,{ud:[[frm,P(-.07,DKY+.004,0),[0,1,0],.6]],ua:[-1,1].flatMap(s=>[-.02,.02].map(b=>[crank,[-.09,DKY+.012,s*.25+b],[0,1,0],.55])),ur:[[frm,P(-.13,DKY-.008,.1),[-1,0,0],.6]],ug:[[frm,P(0,DKY+.004,0),[0,1,0],.4]]})}
 else{for(const i of[0,1]){const G=SKG[i];freeAll(G);G.position.set(i?.118:-.118,0,0);G.rotation.set(0,0,0);G.updateMatrix();const z1=[.93,1.0,.88][ud],z0=[-.78,-.76,-.8][ud],wa=[.045,.052,.046][ud],wf9=[.062,.068,.06][ud],we=[.057,.06,.058][ud],hw=z=>{const t=.17,e=z>0?z1:-z0,a=Math.abs(z),le=e-t,m=z>0?wf9:we;return a<le?wa+(m-wa)*(a/le)**2.4:m*Math.sqrt(Math.max(0,1-Math.min(1,(a-le)/t)**2.4))},hy=z=>{const k=z>0?Math.max(0,z-z1+.32):Math.max(0,-z+z0+(ud===1?.12:.26));return k*k*1.55};
   snForm(G,K,{z0:z0+.001,z1:z1-.001,hw,hy,D:.016,w:.07,ski:1,off:[0,0,0]});const L=tl9();MK9='ua';RM=[.4,.2];const u=ua===2?1.15:1;/* Vorderbacken, Fersenautomat und Skistopper */L.push([box(.066,.014,.15),dk,[0,DKY+.007,.1]],[box(.066*u,.03,.07),bc,[0,DKY+.03,.165]],[cyl(.03*u,.034*u,.03,18),bc,[0,DKY+.055,.17]],[box(.09,.02,.025),dk,[0,DKY+.045,.128]],[box(.062,.014,.15),dk,[0,DKY+.007,-.26]],[box(.06*u,.05,.07),bc,[0,DKY+.035,-.265]],[box(.05,.02,.09),bc,[0,DKY+.066,-.29],[.5,0,0]],[box(.03,.012,.05),c2,[0,DKY+.085,-.32],[.5,0,0]]);RM=[.25,.85];for(const s of[-1,1])L.push([cyl(.0035,.0035,.12,6),mt,[s*.058,DKY+.012,-.24],[1.25,0,0]],[box(.012,.02,.03),dk,[s*.058,DKY+.03,-.3]]);tei9(G,L,[0,0,0]);crank.add(G)}
  BOL={ud:[[SKG[0],[0,DKY+.004,.4],[0,1,0],.5],[SKG[1],[0,DKY+.004,.4],[0,1,0],.5]],ua:[0,1].flatMap(i=>[[SKG[i],[0,DKY+.072,.17],[0,1,0],.55],[SKG[i],[0,DKY+.07,-.265],[0,1,0],.55]]),ur:[[SKG[0],[-.05,DKY-.008,.05],[-1,0,0],.55]],ug:[[SKG[0],[0,DKY+.004,.5],[0,1,0],.4]]}}
 RM=null;MK9=''}
/* Stöcke hängen an den Händen, gehören also zum Fahrer */
function snMann(K){POL[0]=POL[1]=null;if(BRD!==3)return;const c1=COL[K.fc][1],c2=K.f2===K.fc?'#ffffff':COL[K.f2][1];for(const i of[0,1]){const L=[];RM=[.8,0];L.push([cyl(.0155,.0145,.13,14),'#17150f',[0,.0,0]],[sph(.02,12,8),c2,[0,.068,0],[0,0,0],[1,.6,1]]);for(let j=0;j<4;j++)L.push([new THREE.TorusGeometry(.0158,.002,5,16),'#17150f',[0,-.045+j*.028,0],[PI/2,0,0]]);RM=[.25,.6];L.push([cyl(.0075,.0055,.93,12),c1,[0,-.52,0]],[cyl(.0079,.0075,.16,12),c2,[0,-.2,0]],[cyl(.004,.0015,.05,8),'#c8cfd6',[0,-1.0,0]]);RM=[.6,0];L.push([cyl(.036,.03,.006,20),'#17150f',[0,-.95,0]],[new THREE.TorusGeometry(.034,.0035,6,22),c2,[0,-.95,0],[PI/2,0,0]]);RM=null;const m=mesh(merge(L),MR),G=new THREE.Group;G.add(m);man.add(G);POL[i]=G}}
/* Schneefahne und Geräusch beim Carven, reine Optik */
function snTick(dt){if(BRD<2||B.dead||!B.g||mode==='pause')return;const k=Math.abs(B.rol);if(B.v>5&&(k>.16||snv.b>.4)&&Math.random()<dt*(18+k*50+snv.b*40))puff(1,1.3+k*2.2+snv.b*1.5)}
/* Boxen im Snowpark: drüberrutschen gibt Punkte. Wer dabei den rechten Daumen oder die Leertaste hält, stellt quer */
function snBox(dt){const r=B.g&&!B.dead&&W.near.find(r=>r.box&&B.s>r.s+2.4&&B.s<r.e+.1&&Math.abs(B.u-r.u)<r.w);B.bxQ=B.bxQ||0;const q=r&&BRD>1&&(IN.h||IN.cg)?1:0;B.bxQ+=(q-B.bxQ)*Math.min(1,dt*12);if(r){B.bxT=(B.bxT||0)+dt;if(q)B.bxS=(B.bxS||0)+dt;if(Math.random()<dt*20&&mode==='play'&&AC&&!S.mute)noise(1300,.05,.05,900);return}
 if(B.bxT>.3&&!B.dead){const p=Math.round((B.bxT*14+(B.bxS||0)*22)*(1+flow))*10;if(mode==='play'){score+=p;flow=Math.min(1,flow+p/3500);pop((B.bxS>.25?BRD===2?'Boardslide ':'Ski-Slide ':'Box ')+B.bxT.toFixed(1).replace('.',',')+' s');pop('+'+num(p),1);kette(p)}}B.bxT=B.bxS=0}
/* Auf Schneepisten fragt eine Karte, womit man fährt. snZ ist die Strecke, für die schon gewählt wurde. Geliehenes geht im Menü zurück */
let snZ=0;
function snWahl(t){const b=S.best[TR.indexOf(t)]||{},go=m=>()=>{LEI=m?{mx:m,l:{...vLook({}),...SHOP.find(o=>o.mx===m).l}}:null;snZ=t;buildBiker();play(t)};if(LEI&&LEI.mx>9)LEI=null;const e=mxTy(),n=e?MKL[e].n:'Bike';reset();mode='menu';$('panel').hidden=$('bar').hidden=$('mini').hidden=$('menu').hidden=$('hud').hidden=true;
 card(`<h2>${t.n}</h2><p>Länge <b>${num(t.len)} m</b></p><p>Bestzeit <b>${b.time?fmt(b.time):'noch keine'}</b></p><small>${t.wd>4?'Breite Piste mit Carving-Kurven, Riesenslalom, Wellen und ein paar Kickern.':'Kicker von klein bis groß und Boxen zum Rutschen. Auf der Box '+(KEYB?'die Leertaste':'rechts')+' halten: quer rutschen.'}</small>`,[...(e>9?[['Mit eigenen Sachen: '+n,go(0)]]:[]),...[11,10].filter(m=>m!==e).map(m=>[MKL[m].n+' gratis leihen',go(m)]),...(e>9?[]:[['Mit eigenem Fahrzeug: '+n,go(0)]]),['Zurück',menu]])}
