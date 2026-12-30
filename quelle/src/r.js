/* ---------- Die Fahrer von Wischi sind auch in der Oberwelt unterwegs ----------
   Jeder Fahrer wird einmal gebaut und in ein paar Haltungen festgehalten. Beim Fahren wird nur zwischen den Haltungen gemischt, das kostet fast nichts. */
const PT0=PT;
let rBau=0,rMx=0,RI=[];
/* Wo sie am liebsten fahren (Nummern der Trails). st: steht dort und fährt nicht, [x, z, Blickrichtung] */
const RWO={'matsch.max':{t:[1,10]},'resi.rollt':{st:[31,-809,2.6]},gondelgustl:{t:[0,8]},schotterbaron:{t:[4,3]},kehre7:{t:[3,1]},almrausch_anni:{st:[56,-111,2.4]},knieschoner_kurt:{t:[5,7]},trail_toni:{t:[6,10]},'flow.fabian':{t:[7,2]},die_steile_lena:{t:[5,2]}};
/* Fuß am Boden, und dasselbe mit einer Hand oben */
const rSteh={b:[0,0,-.1,.02,0,0],h:[.1,1.04,-.34],s:[.05,1.5,0],t:[.1,-.05],e:[.05,.35,0],f:[null,[.36,.1,-.12]]};
function rMach(b,i){rBau=1;rMx=b.mx||0;const L9=b.nz?b.l:bLook(b);TRY=L9;MB.uni.uJ.value=null;buildBiker();rBau=0;const M=MP.sk.material=MB.clone(),U={uJ:{value:MB.uni.uJ.value},uS:{value:MB.uni.uS.value.clone()},uW:{value:new THREE.Vector4(0,0,0,.4)},uL:{value:MB.uni.uL.value},uP:{value:MB.uni.uP.value},uX:{value:MB.uni.uX.value.clone()},uY:{value:MB.uni.uY.value.clone()}};MB.uni.uJ.value=MB.uni.uL.value=MB.uni.uP.value=null;M.customProgramCacheKey=MB.customProgramCacheKey;M.extensions={derivatives:true};M.onBeforeCompile=s=>{MB.onBeforeCompile(s);Object.assign(s.uniforms,U)};
 const r={b,sg:JSON.stringify(L9),dky:DKY,ax:AX.clone(),sk:MP.sk,U,N:[],P:{},w:{fahrt:1},x:0,y:0,z:0,l:0,u:0,v:0,vy:0,air:0,wh:0,k:i},src=[root,bk,frm,bar,crank,wf,wr,sw,wrw,wfw,man,...man.children.filter(c=>c!==MP.sk),...HGR],
 nimm=(n,f)=>{if(b.mx>9){spawn(100,9);B.yaw=B.ph=B.pit=0;B.g=1}else spawn(-790,9);B.safe=0;B.rol=0;joint.on=0;rdT.on=0;joint.pl=joint.tk=joint.ex=joint.lk=0;joint.pd=0;f();pose(0);r.P[n]={q:src.map(o=>[o.position.clone(),o.quaternion.clone()]),m:Float32Array.from(MP.sk.skeleton.boneMatrices.subarray(0,NBN*16))};for(const k of[0,10])r.P[n].q[k][0].sub(B.P)};
 if(!b.nz){nimm('fahrt',()=>{});nimm('tief',()=>{joint.pl=1});nimm('luft',()=>{B.g=0;B.air=.35});if(b.mx>9){nimm('links',()=>{B.rol=.55});nimm('rechts',()=>{B.rol=-.55});nimm('quer',()=>{B.bxQ=1});snv.e=0}b.tr.slice(0,isS(b.mx)?3:2).forEach((t,j)=>nimm('trick'+j,()=>{B.g=0;B.air=.4;B.wl=1;if(t===1)B.ba=-2.4;if(SKF[t]){B.skc=t;B.skp=PI;}B.tw[t]=B.tl2[t]=1}));
 if(b.cy){const wh=(n,k)=>{nimm(n,()=>{mxW=k===36?1.2:.76;B.mw=mxW;B.mb=1;if(k)B.tw[k]=B.tl2[k]=1});mxW=0};wh('whe');b.wt.forEach((k,j)=>wh('whe'+(j+1),k))}
 {const PT=BRD?PTB:SCO?PTS:MXB?PTX:PT0,a=PT[7];PT[7]=rSteh;nimm('steht',()=>{B.v=0;B.tw[7]=B.tl2[7]=1});const g=V(...GRP).applyMatrix4(bar.matrix).applyMatrix4(bk.matrix);PT[7]={...rSteh,m:[[-.52,1.98,.12],[g.x,g.y,g.z]]};nimm('winkt',()=>{B.v=0;B.tw[7]=B.tl2[7]=1});PT[7]=a}}
 /* Bike kopieren, den Fahrer ganz übernehmen */
 const G=r.G=new THREE.Group,I=new THREE.Group;G.rotation.order='YXZ';const c=root.clone(true),e=new THREE.Group,m2=new Map;{const A=[],C=[];root.traverse(o=>A.push(o));c.traverse(o=>C.push(o));A.forEach((o,j)=>m2.set(o,C[j]))}e.scale.copy(man.scale);m2.set(man,e);for(const o of[...man.children]){m2.set(o,o);e.add(o)}I.add(c,e);I.position.y=-.95;const J=r.J=new THREE.Group;J.position.y=.95;J.add(I);G.add(J);c.visible=e.visible=true;r.N=src.map(o=>m2.get(o));r.wh9=[m2.get(wrw),m2.get(wfw)];MP={};
 /* Namensschild */
 const t=cvT(512,128,(x,w,h)=>{x.font='italic 900 58px "Barlow Condensed","Arial Narrow",sans-serif';const s=(b.nz?'':'@')+b.id,q=x.measureText(s).width+60;x.fillStyle=b.nz?'#1769d1f0':'#17150fd9';x.beginPath();const X0=(w-q)/2,X1=X0+q;x.moveTo(X0+44,20);x.arcTo(X1,20,X1,108,44);x.arcTo(X1,108,X0,108,44);x.arcTo(X0,108,X0,20,44);x.arcTo(X0,20,X1,20,44);x.fill();x.fillStyle='#fff';x.textAlign='center';x.fillText(s,w/2,84)}),sp=r.S=new THREE.Sprite(new THREE.SpriteMaterial({map:t,depthWrite:false,toneMapped:false,fog:false}));sp.position.y=2.55;G.add(sp);G.visible=false;(b.mx>9||b.nz?SC:OG).add(G);return r}
/* Einmal alle bauen, danach steht der eigene Fahrer wieder da wie vorher */
/* Hat der Spieler jetzt dasselbe Bike wie ein Bot, bekommt der Bot sein anderes. Alles andere an ihm bleibt */
const rGl=r=>r.sg===JSON.stringify(bLook(r.b)),rNeu=r=>{const n=rMach(r.b,r.k),e=r.G.parent;nRigWeg({rig:r});for(const k of['sg','dky','ax','sk','U','N','P','w','G','J','wh9','S'])r[k]=n[k];if(e&&n.G.parent!==e)e.add(n.G);n.G.visible=false};
function rFrisch(Q){const A=Q.filter(r=>!rGl(r));if(!A.length)return;const b0=B,t0=TRY,l0=LEI,m0=mode,j0=MB.uni.uJ.value,J0={...joint},E0={...snv};mode='play';MB.uni.uJ.value=null;if(j0)j0.dispose();for(const r of A){const G=r.G.rotation.clone(),p=r.G.position.clone();rNeu(r);r.G.rotation.copy(G);r.G.position.copy(p)}Object.assign(joint,J0,{on:0});Object.assign(snv,E0);rdT.on=0;TRY=t0;LEI=l0;mode=m0;buildBiker();B=b0;place()}
function rAlle(){if(RI.length){for(const r of RI)r.G.visible=false;return rFrisch(RI)}const b0=B,t0=TRY,j0=MB.uni.uJ.value,m0=mode,J0={...joint};mode='play';MB.uni.uJ.value=null;if(j0)j0.dispose();BOTS.filter(b=>!(b.mx>9)).forEach((b,i)=>RI.push(rMach(b,i)));mStand();Object.assign(joint,J0,{on:0});rdT.on=0;TRY=t0;mode=m0;buildBiker();B=b0;place();
 RI.forEach((r,i)=>{if(r.b.mx===7||r.b.mx===9)return rSkIn(r,i);if(r.b.cy){cRein(r,RI.filter(q=>q.b.cy).indexOf(r));return rSatz(r,0)}const w=RWO[r.b.id]||{t:[OTR.findIndex(t=>t.cl===r.b.mx)]};r.T=w.t||null;if(w.st){const[x,z,a]=w.st;Object.assign(r,{x,z,y:oY(x,z),a,ph:'steht',e:0,fix:1,gk:oH(x+Math.sin(a),z+Math.cos(a))-oH(x-Math.sin(a),z-Math.cos(a))});r.p=Math.atan(r.gk/2)}else{r.t=w.t[0];const t=OTR[r.t];/* Verteilt über den Berg, zwei warten gleich unten im Dorf */if(i===2||i===7){r.ph='unten';r.l=t.len-7;r.e=0}else{r.ph='faehrt';r.l=20+((i*.137+(r.b.mx?i%2*.45:0))%1)*(t.len*.7);r.v=8}rOrt(r)}rSatz(r,0)})}
function rOrt(r){const t=OTR[r.t],q=clamp(r.l/t.ds,0,t.m-.001),i=q|0,f=q-i,a=mix(t.A[i],t.A[i]+wrap(t.A[i+1]-t.A[i]),f),x=mix(t.X[i],t.X[i+1],f)+Math.cos(a)*r.u,z=mix(t.Z[i],t.Z[i+1],f)-Math.sin(a)*r.u;r.x=x;r.z=z;r.a=a;r.gy=oY(x,z);if(!r.air)r.y=r.gy}
const rGew=(r,n,k,d)=>{for(const p in r.P){const z=p===n?k:p==='fahrt'?1-k:0,o=r.w[p]||0;r.w[p]=n==='fahrt'&&p==='fahrt'?o+(1-o)*d:o+(z-o)*d}};
const rQ=new THREE.Quaternion,rM=new Float32Array(NBN*16);
/* Haltungen mischen und auf Bike, Körper und Knochen legen */
function rSatz(r){let s=0;for(const n in r.P)s+=r.w[n]||0;s=s||1;r.N.forEach((o,j)=>{let c=0;o.position.set(0,0,0);for(const n in r.P){const w=(r.w[n]||0)/s;if(w<.004)continue;const[p,q]=r.P[n].q[j];o.position.addScaledVector(p,w);c+=w;if(c===w)o.quaternion.copy(q);else o.quaternion.slerp(q,w/c)}});rM.fill(0);for(const n in r.P){const w=(r.w[n]||0)/s;if(w<.004)continue;const m=r.P[n].m;for(let i=0;i<rM.length;i++)rM[i]+=m[i]*w}const S0=r.sk.skeleton;S0.boneMatrices.set(rM);if(r.fl9)skBrett(r.N[1],r.fl9,r.fq9,0,r.dky);if(r.dr)r.N[2].quaternion.multiply(rQ.setFromAxisAngle(r.ax,r.dr));if(r.br)r.N[3].quaternion.multiply(rQ.setFromAxisAngle(r.ax,r.br));if(S0.boneTexture)S0.boneTexture.needsUpdate=true;for(const w of r.wh9)w.rotation.x=r.wh}
const rWeit=(x,z)=>Math.hypot(x-B.P.x,z-B.P.z);
/* Vor einer Kante so schnell werden, dass der Sprung bis in die Landung reicht */
function rSprung(t,f){if(f.rv)return f.rv;const l0=f.s+f.L-.05,Y=l=>oTy(t,l,0),m=(Y(l0)-Y(l0-.7))/.7,zi=f.s+f.L+f.T+f.D*.4;let b=6,be=1e9;for(let v=5;v<24;v+=.25){let l=l0,y=Y(l0),w=v*m;for(let q=0;q<200;q++){w-=.2943;y+=w*.03;l+=v*.03;if(y<=Y(l))break}const e=Math.abs(l-zi);if(e<be){be=e;b=v}}f.rm=m;return f.rv=b}
function rTempo(r,t){for(const f of t.f){const d=f.s+f.L-r.l;if(d>-.5&&d<34)return rSprung(t,f)}return 0}
function rStep(r,dt){const t=OTR[r.t];r.e+=dt;const near=rWeit(r.x,r.z);
 if(r.ph==='unten'){r.v=0;/* Lift nehmen, sobald niemand zuschaut */if(r.e>14&&near>85){const n=r.T[Math.random()*r.T.length|0],q=OTR[n];if(rWeit(q.X[3],q.Z[3])>70){r.t=n;r.l=6;r.u=0;r.ph='oben';r.e=0;rOrt(r)}}return}
 if(r.ph==='oben'){r.v=0;if(r.e>5+r.k%4){r.ph='faehrt';r.e=0}return}
 const kr=t.cl&&!t.en,rest=kr?1e4:t.len-7-r.l;let i=Math.min(t.m-1,r.l/t.ds|0),k=0,vz;if(r.b.mx){/* Motorräder: je Klasse eigenes Tempo, vor der Kurve rechtzeitig bremsen */const[vm,aq,br]=RMV[r.b.mx];vz=vm;for(let q=0;q<26;q++){const j=kr?(i+q*2)%t.m:Math.min(t.m,i+q*2);vz=Math.min(vz,Math.sqrt(aq/Math.max(.004,Math.abs(t.K[j]))+2*br*q*2*t.ds))}vz=Math.max(5.5,vz);const s=rTempo(r,t);if(s)vz=Math.min(s,vz+3)}else{for(let q=0;q<8;q++)k=Math.max(k,Math.abs(t.K[Math.min(t.m,i+q*3)]));vz=rTempo(r,t)||clamp(Math.sqrt(7.5/Math.max(.02,k)),7,13.5)}vz=Math.min(vz,Math.sqrt(Math.max(0,rest)*5)+.4);
 if(!r.air)r.v+=clamp(vz-r.v,-(r.b.mx?11:7)*dt,(r.b.mx?8:5)*dt);
 /* Platz machen, wenn der Spieler im Weg ist */const c=Math.cos(r.a),s=Math.sin(r.a),dx=B.P.x-r.x,dz=B.P.z-r.z,lg=dx*s+dz*c,qu=dx*c-dz*s,uz=near<14&&Math.abs(qu)<2&&lg>-4?(qu>0?-1:1)*Math.min(1.7,t.w-.6):Math.sin(r.l*.05+r.k)*.5;if(!r.air)r.u+=clamp(uz-r.u,-3*dt,3*dt);
 const y0=r.gy,y0L=r.l;let fj;r.l+=r.v*dt;if(kr&&r.l>=t.len){r.l-=t.len;if(!r.air)r.vg=null}rOrt(r);const vg=(r.gy-y0)/dt;
 if(r.air){r.air+=dt;r.vy-=9.81*dt;r.y+=r.vy*dt;if(r.y<=r.gy){r.y=r.gy;r.air=0;r.ld=1;r.fz=0;r.vg=vg}}
 else if(r.vg!=null&&vg<r.vg-9.81*dt-1.6&&r.v>4&&(fj=t.f.find(f=>Math.abs(y0L-f.s-f.L)<1.6))){/* Absprung: Flugzeit vorausrechnen, davon hängt der Trick ab */r.v=mix(r.v,rSprung(t,fj),.7);r.vy=r.v*fj.rm;r.y=y0+r.vy*dt;r.air=dt;let q=0,l=r.l,h=r.y,v=r.vy;while(q<3){q+=.05;v-=9.81*.05;h+=v*.05;l+=r.v*.05;if(h<oTy(t,Math.min(l,t.len),r.u))break}r.tf=q;r.tn=r.l*7%2|0;r.fz=q>1.05&&Math.random()<r.b.fl?-1:0}
 else r.vg=r.vg==null?vg:mix(r.vg,vg,.6);r.ld=Math.max(0,(r.ld||0)-dt*3);if(rest<.4){r.ph='unten';r.e=0;r.v=0;r.vg=null}r.wh+=r.v*dt/.36}
/* Höchsttempo, Querbeschleunigung und Bremse je Klasse */
const RMV={1:[15,9,7],2:[10,8,6],3:[15.5,9.5,7],4:[11.5,8,6],5:[36,15,10],6:[17,7,5],8:[8.6,7,5]};
/* ---------- Scooter-Fahrer im Skatepark ----------
   Sie pendeln zwischen den Quarterpipes: z Spur, v0 Schwung am Boden, ra Rail auf der Spur [Anfang, Ende, Höhe] */
const RSK=[{z:-16,v0:8.7,ra:[-18,-7,.42]},{z:-2.7,v0:8.9,fb:1},{z:5.1,v0:8.3},/* Skateboards: flache Bahnen mit Flips an festen Stellen, oben die Ledge */{z:3.65,v0:8.1,hp:[-14,14]},{z:-17.8,v0:8.2,hp:[2,-14]},{z:-19.55,v0:8.4,ra:[9,19,.42]}];
function rSkIn(r,i){const w=RSK[RI.filter(q=>q.b.mx===7||q.b.mx===9).indexOf(r)%RSK.length];Object.assign(r,{skt:1,ph:'faehrt',w9:w,X:-10+i%3*7,d:i%2?1:-1,a:0,ya:0,pi:0,gr:0,tz:0});rSkP(r)}
function rSkP(r){r.x=SPX+r.X;r.z=SPZ+r.w9.z+(r.off||0);r.y=SPY+.06+r.Y0;r.a=(r.d>0?PI/2:-PI/2)+r.ya}
function rSkate(r,dt){const w=r.w9,z=w.z,H=X=>sHo(X,z,1),d=r.d;if(r.Y0==null)r.Y0=H(r.X);
 /* ausweichen, wenn der Spieler im Weg steht */const px=(B.P.x-SPX-r.X)*d,pz=B.P.z-SPZ-z,uz=!r.air&&!r.gr&&px>-1&&px<7&&Math.abs(pz)<1.3&&Math.abs(r.X)<16?(pz>0?-1.5:1.5):0;r.off=(r.off||0)+clamp(uz-(r.off||0),-2.5*dt,2.5*dt);
 if(r.air){r.air+=dt;r.vy-=9.81*dt;r.Y0+=r.vy*dt;if(r.qp){/* Quarter-Air mit halber Drehung */const p=clamp(r.air/r.tf,0,1);r.X-=d*.4/r.tf*dt;r.ya=PI*s5((p-.05)/.85);r.pi=r.qA*Math.cos(r.ya);if(r.air>=r.tf||r.vy<0&&r.Y0<=H(r.X)){r.d=-d;r.ya=0;r.air=0;r.qp=0;r.ld=1;r.Y0=H(r.X)}}
  else{r.X+=d*r.v*dt;r.pi=Math.atan2(r.vy,r.v)*.7;const g=r.zr?w.ra[2]:H(r.X);if(r.vy<0&&r.Y0<=g){r.Y0=g;r.air=0;r.ld=1;if(r.zr){r.zr=0;r.gr=1;r.gt=Math.random()*3|0}}}rSkP(r);return}
 r.ld=Math.max(0,(r.ld||0)-dt*3);
 if(r.gr){r.X+=d*r.v*dt;r.v=Math.max(3,r.v-.6*dt);r.Y0=w.ra[2]+(r.gt===1?-.06:.05);r.ya+=((r.gt===1?PI/2:0)-r.ya)*Math.min(1,dt*12);r.pi+=((r.gt===2?.3:0)-r.pi)*Math.min(1,dt*10);if(d>0?r.X>w.ra[1]:r.X<w.ra[0]){r.gr=0;r.air=dt;r.vy=.6;r.tf=.45;r.tn=0;r.ex=1}rSkP(r);return}
 r.ya*=1-Math.min(1,dt*14);const m=(H(r.X+.06)-H(r.X-.06))/.12,mm=Math.abs(m)>3.2?0:m,vt=Math.sqrt(Math.max(2,w.v0*w.v0-19.62*H(r.X))),X0=r.X;r.v=vt/Math.hypot(1,mm);r.X+=d*r.v*dt;r.Y0=H(r.X);r.pi=Math.atan(mm*d);r.wh+=vt*dt/.36;
 /* oben an der Kante */{const q=sRa(r.X,z);if(q.f>=q.L-.03&&q.nx*d>0){const vy=vt*.94;r.X=d*(SFX+q.L-.03);r.Y0=q.h;r.air=dt;r.vy=vy;r.tf=2*vy/9.81+.08;r.qp=1;r.qA=1.2;r.tn=Math.random()*3|0;r.fz=0;rSkP(r);return}}
 /* Funbox */if(w.fb){const k=d>0?FBX[1]:FBX[2];if((X0-k)*d<0&&(r.X-k)*d>=0){r.vy=r.v*.5+1.5;r.air=dt;r.tf=.95;r.tn=Math.random()*3|0;r.Y0=FBH}}
 /* Ollie mit Flip im Flachen */if(w.hp&&w.hp.some(k=>(X0-k)*d<0&&(r.X-k)*d>=0)&&Math.random()<.7){r.vy=3.9;r.air=dt;r.tf=.795;r.tn=Math.random()<.7?0:1;return rSkP(r)}
 /* aufs Rail springen */if(w.ra&&!r.off){const a=d>0?w.ra[0]:w.ra[1],e=(a-r.X)*d;if(e>0&&e<1.7){const t=(e+.35)/r.v;r.vy=(w.ra[2]+4.905*t*t)/t;r.air=dt;r.tf=t;r.tn=-1;r.zr=1;r.ex=0}}rSkP(r)}
function rFahrt(dt){if(!RI.length)return;const cx=CA.position.x,cz=CA.position.z;for(const r of RI){if(!r.fix&&dt){const n=Math.min(6,Math.ceil(dt*60));for(let i=0;i<n;i++)r.skt?rSkate(r,dt/n):r.cw?cStep(r,dt/n):rStep(r,dt/n)}const d=Math.hypot(r.x-cx,r.z-cz),G=r.G;G.visible=d<(potO?PTN:240);if(!G.visible)continue;if(r.sk.material.envMap!==MR.envMap){r.sk.material.envMap=MR.envMap;r.sk.material.envMapIntensity=MR.envMapIntensity;r.sk.material.needsUpdate=true}
  const nah=rWeit(r.x,r.z),st=r.ph!=='faehrt',k=Math.min(1,dt*(r.cw?5:8));let n='fahrt',w=0,p=r.p||0,ro=0;
  if(st){n=nah<13?'winkt':'steht';w=1;if(n==='winkt')w=.86+.14*Math.sin(oT*9)}
  else if(r.cw){n=r.po;w=r.pw}
  else if(r.air){const q=r.air/r.tf;if(r.tf>.62&&!r.fz&&q>.12&&q<.78&&r.tn>=0){n='trick'+Math.min(r.tn,r.b.tr.length-1,r.P.trick2?2:1);w=ss(.4,1,r.tf)}else{n='luft';w=1}}
  else{let a=r.gr?.7:0;if(!r.skt)for(const f of OTR[r.t].f){const q=f.s+f.L-r.l;if(q>0&&q<8)a=ss(8,3,q)}w=Math.max(a,r.ld*.9);n='tief'}
  /* echte Drehung für Whip und Heelwhip, der Lenker dreht beim Barspin nicht mit */r.dr=r.fl9=0;if(r.air&&n[0]==='t'){const t=r.b.tr[+n[5]],q=s5((r.air/r.tf-.16)/.58);r.fl9=SKF[t]?t:0;r.fq9=TAU*q;if(t===0||t===21||t===79)r.dr=(t===21?-1:1)*TAU*q;if(t===80)r.dr=-2.9*Math.sin(PI*q)}
  rGew(r,n,w,k);potO?potR(r):rSatz(r);
  if(r.skt){p=r.pi;ro=0}else if(r.cw){p=0;ro=r.ro9||0}else if(!r.fix){const e=.7,s=Math.sin(r.a),c=Math.cos(r.a);p=r.air?Math.atan2(r.vy,Math.max(5,r.v))*.8:Math.atan((oY(r.x+s*e,r.z+c*e)-oY(r.x-s*e,r.z-c*e))/(2*e));const t=OTR[r.t],i=Math.min(t.m,r.l/t.ds|0);ro=r.air||st?0:clamp(t.K[i]*r.v*r.v/9.81*.8,-(r.b.mx===5?.95:.6),r.b.mx===5?.95:.6)}
  r.pn=dt?(r.pn||0)+(p-(r.pn||0))*Math.min(1,dt*14):p;r.rn=(r.rn||0)+(ro-(r.rn||0))*Math.min(1,dt*7);G.position.set(r.x,r.y,r.z);G.rotation.set(-r.pn,r.a,-r.rn,'YXZ');r.J.rotation.x=r.fz&&r.air?r.fz*TAU*s5(clamp((r.air/r.tf-.06)/.84,0,1)):0;
  const S1=r.S;S1.visible=d>3.4&&d<70;const z=clamp(d*.115,1.1,4.6);S1.scale.set(z,z/4,1);S1.position.y=2.3+z*.12;const sh=d<55;if(r.sh!==sh){r.sh=sh;G.traverse(o=>{if(o.isMesh)o.castShadow=sh})}}}
/* Wer steht neben mir? */
function rNah(x,z){let m=5.5,q=null;for(const r of RI){if(!r.G.visible||r.v>3)continue;const d=Math.hypot(r.x-x,r.z-z);if(d<m){m=d;q=r}}return q&&{k:'bot',b:q.b,r:q}}
function rReden(p){const b=p.b,w=()=>FN.fw[b.id]?'Nicht mehr folgen':'Folgen';mode='pause';hush();$('oa').hidden=true;oBt='';p.r.e=Math.min(p.r.e,4);card(`<div class="rk9">${avt(b)}<h2>@${b.id}</h2></div><p>„${pick(b.q)}“</p><p>${b.bio}</p><p>${cp(b.fo+(FN.fw[b.id]?1:0))} Follower, Lieblingstrick <b>${TN[b.tr[0]]}</b></p>`,[['Weiter',oGo],[w(),e=>{FN.fw[b.id]=FN.fw[b.id]?0:1;if(FN.fw[b.id]&&!FN.fb[b.id]&&!FN.q.some(q=>q.k==='b'&&q.b===b.id)&&Math.random()<.7)FN.q.push({k:'b',b:b.id,at:Date.now()+5e3});phSave();e.target.textContent=w()}],['Clips ansehen',()=>{oGo();phone(true);phApp='wischi';phDraw();wiB=b.id;wiDraw()}]])}
/* ---------- Andere Ski- und Snowboardfahrer auf den Schneepisten ----------
   Dieselben Leute wie auf Wischi. Sie ziehen ihre Schwünge, springen über die Kicker, stellen sich auf den Rails quer und machen dem Spieler Platz.
   Wer zu weit zurückfällt, taucht weiter unten wieder auf */
let PI9=[],pW9x=null;
function pAlle(){if(PI9.length)return rFrisch(PI9);const b0=B,t0=TRY,l0=LEI,m0=mode,j0=MB.uni.uJ.value,J0={...joint},E0={...snv};mode='play';LEI=null;MB.uni.uJ.value=null;if(j0)j0.dispose();
 for(const id of OFW?['pulver_pia','carving_carla','twintip_tim','park.pascal']:['pulver_pia','park.pascal'])PI9.push(rMach(BOTS.find(b=>b.id===id),PI9.length));
 Object.assign(joint,J0,{on:0});Object.assign(snv,E0);rdT.on=0;TRY=t0;LEI=l0;mode=m0;buildBiker();B=b0;place();W.scan(B.s)}
/* Tempo am Absprung, mit dem man in der Landung ankommt */
function pTempo(q){if(q.pv)return q.pv;const l=q.s+q.lip-.05,Y=s=>W.H(s,q.u||0,1),y0=Y(l),m=q.pm=(y0-Y(l-.6))/.6,z=q.to||l+7;let b=12,be=1e9;for(let v=7;v<25;v+=.5){let s=l,y=y0,w=v*m;for(let i=0;i<160;i++){w-=.327;y+=w*.0333;s+=v*.0333;if(s>=W.n-3||y<=Y(s))break}const e=Math.abs(s-z);if(e<be){be=e;b=v}}return q.pv=b}
function pSetz(r,s){Object.assign(r,{s:clamp(s,24,W.n-40),u:(r.k%2?1:-1)*2,du:0,v:10,air:0,vy:0,vg:null,ld:0,pn:0,bx:null});r.y=W.H(r.s,r.u,1)}
function pStep(r,dt){const E=W.fin-6,gap=r.s-B.s;if(gap<-22||gap>260){if(B.s+130<E)pSetz(r,B.s+100+r.k*17);else if(gap<-22){r.weg=1;return}}r.weg=0;
 let vz=(W.t.law?15.5:11.5)+r.k*.6;if(gap>85)vz*=.72;if(r.s>E)vz=Math.max(0,Math.min(vz,(E+14+r.k*3-r.s)*.9));let ut=(3+r.k%2*.7)*Math.sin(r.s*.072+r.k*1.9),uz=3.4;
 for(const q of W.ramps){if(q.e<r.s-1||q.s>r.s+30)continue;if(q.box){if(q.rail?true:r.k%2){const L=W.ramps.filter(o=>o.box&&Math.abs(o.s-q.s)<6&&!o.rail===!q.rail);ut=L[r.k%L.length].u;uz=5.5}}else if(!q.u&&q.lip){ut=clamp(ut,-q.w*.35,q.w*.35);uz=5;if(q.s+q.lip>r.s)vz=pTempo(q)}}
 for(const o of W.ob)if(o.t==='rock'&&o.s>r.s-1&&o.s-r.s<20&&Math.abs(ut-o.u)<2){ut=o.u+(ut>o.u||o.u<-2.5?2.2:-2.2);uz=5}
 if(!r.air){if(Math.abs(gap)<10&&Math.abs(r.u-B.u)<1.9)ut=r.u+(r.u>B.u||r.u===B.u&&r.k%2?2:-2);r.v+=clamp(vz-r.v,-6*dt,5*dt);const d0=r.du,w=clamp((ut-r.u)*1.8,-uz,uz);r.du+=(w-r.du)*Math.min(1,dt*3.2);r.q9=(r.q9||0)+(clamp((r.du-d0)/dt*.2,-1,1)-(r.q9||0))*Math.min(1,dt*5);r.u+=r.du*dt}
 /* Untereinander: wer hinten ist, bremst, dann hält jeder seinen Abstand */
 for(const o of PI9)if(o!==r&&!o.weg){const d=o.s-r.s;if((d>0||d===0&&o.k>r.k)&&d<6&&Math.abs(o.u-r.u)<1.8&&!r.air)r.v=Math.max(3,Math.min(r.v,o.v-(6-d)*.7))}
 const s0=r.s;r.s=Math.min(W.n-4,r.s+r.v*dt);const g=W.H(r.s,r.u,1),vg=r.g9==null?0:(g-r.g9)/dt;
 if(r.air){r.air+=dt;r.vy-=9.81*dt;r.y+=r.vy*dt;if(r.y<=g){r.y=g;r.air=0;r.ld=1;r.fz=0;r.vg=null}}
 else{const f=r.vg!=null&&r.v>5&&vg<r.vg-9.81*dt-1.6;if(f){const q=W.ramps.find(q=>q.lip&&!q.u&&Math.abs(q.s+q.lip-s0)<1.6);if(q){r.v=mix(r.v,pTempo(q),.85);r.vy=r.v*q.pm}else r.vy=clamp(r.vg,-6,5);r.y+=r.vy*dt;r.air=dt;let t=0,s=r.s,y=r.y,v=r.vy;while(t<3.2&&s<W.n-4){t+=.05;v-=.4905;y+=v*.05;s+=r.v*.05;if(y<W.H(s,r.u,1))break}r.tf=t;r.tn=(r.s*7|0)%2;r.fz=t>1.1&&Math.random()<r.b.fl*1.5?-1:0;r.vg=null}else{r.y=g;r.vg=r.vg==null?vg:mix(r.vg,vg,.6)}}
 r.g9=g;r.ld=Math.max(0,r.ld-dt*3);r.bx=!r.air&&W.ramps.find(q=>q.box&&r.s>q.s+3&&r.s<q.e&&Math.abs(r.u-q.u)<q.w)||null}
function pFahrt(dt){const on=!!(W&&W.sn&&!W.open&&!BT&&!hOn&&(mode==='play'||mode==='pause'||mode==='end')&&!CO);if(!on){if(pW9x)for(const r of PI9)r.G.visible=false;pW9x=null;return}
 if(pW9x!==W){pAlle();pW9x=W;PI9.forEach((r,i)=>{r.g9=null;pSetz(r,B.s+22+i*26)})}
 for(const r of PI9){const G=r.G;if(mode==='play'&&dt){const n=Math.min(6,Math.ceil(dt*60));for(let i=0;i<n;i++)pStep(r,dt/n)}W.pos(r.s,r.u,pv);const d=Math.hypot(pv.x-CA.position.x,pv.z-CA.position.z);G.visible=!r.weg&&d>1.2&&d<230;if(!G.visible)continue;
  if(r.sk.material.envMap!==MR.envMap){r.sk.material.envMap=MR.envMap;r.sk.material.envMapIntensity=MR.envMapIntensity;r.sk.material.needsUpdate=true}
  let n='tief',w=r.ld*.9;if(r.air){const q=r.air/r.tf;if(r.tf>.6&&!r.fz&&q>.12&&q<.78){n='trick'+r.tn;w=1}else{n='luft';w=1}}else if(r.bx){n='quer';w=1}else if(r.ld<.2){n=r.q9>0?'links':'rechts';w=Math.min(1,Math.abs(r.q9)*1.5)}
  rGew(r,n,w,Math.min(1,dt*8));rSatz(r);const h=r.air?Math.atan2(r.vy,Math.max(5,r.v))*.8:Math.atan((W.H(r.s+.7,r.u,1)-W.H(r.s-.7,r.u,1))/1.4);r.pn+=((r.bx||Math.abs(h)>1?0:h)-r.pn)*Math.min(1,dt*12);
  G.position.set(pv.x,r.y,pv.z);G.rotation.set(-r.pn,W.lerp(W.A,r.s)+(r.air?0:Math.atan2(r.du,Math.max(4,r.v))),0,'YXZ');r.J.rotation.x=r.fz&&r.air?r.fz*TAU*s5(clamp((r.air/r.tf-.06)/.84,0,1)):0;
  const S1=r.S;S1.visible=d>5&&d<60;const z=clamp(d*.1,1.1,3.6);S1.scale.set(z,z/4,1);S1.position.y=2.3+z*.12;const sh=d<45;if(r.sh!==sh){r.sh=sh;G.traverse(o=>{if(o.isMesh)o.castShadow=sh})}}}
