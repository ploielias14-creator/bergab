/* ---------- Körper aus einem Guss: Kleidung und Haut als glatte Formeln, einmal in Ruhehaltung vernetzt, dann über Knochen gebogen ---------- */
/* Netz um f=0, h ist die Maschenweite. Blöcke weit weg von der Oberfläche werden übersprungen */
function nets(f,lo,hi,h){const S=6,D=[0,1,2].map(i=>Math.ceil((hi[i]-lo[i])/h/S)*S+1),[X,Y,Z]=D,G=new Float32Array(X*Y*Z),at=(i,j,k)=>i+X*(j+Y*k),act=[];G.fill(1);const far=S*h*.87*1.7;
 for(let k=0;k<Z-1;k+=S)for(let j=0;j<Y-1;j+=S)for(let i=0;i<X-1;i+=S){const d=f(lo[0]+(i+S/2)*h,lo[1]+(j+S/2)*h,lo[2]+(k+S/2)*h);if(Math.abs(d)<far)act.push([i,j,k])}
 const sn=new Uint8Array(X*Y*Z);for(const[i0,j0,k0]of act)for(let k=k0;k<=k0+S;k++)for(let j=j0;j<=j0+S;j++)for(let i=i0;i<=i0+S;i++){const n=at(i,j,k);if(!sn[n]){sn[n]=1;G[n]=f(lo[0]+i*h,lo[1]+j*h,lo[2]+k*h)}}
 const id=new Int32Array(X*Y*Z).fill(-1),p=[],E=[[0,1],[2,3],[4,5],[6,7],[0,2],[1,3],[4,6],[5,7],[0,4],[1,5],[2,6],[3,7]],v=new Float32Array(8),cells=[];
 for(const[i0,j0,k0]of act)for(let k=k0;k<k0+S;k++)for(let j=j0;j<j0+S;j++)for(let i=i0;i<i0+S;i++){let m=0;for(let q=0;q<8;q++){v[q]=G[at(i+(q&1),j+(q>>1&1),k+(q>>2))];if(v[q]<0)m++}if(!m||m===8)continue;let x=0,y=0,z=0,n=0;for(const[a,b]of E)if(v[a]<0!==v[b]<0){const t=v[a]/(v[a]-v[b]);x+=(a&1)+t*((b&1)-(a&1));y+=(a>>1&1)+t*((b>>1&1)-(a>>1&1));z+=(a>>2)+t*((b>>2)-(a>>2));n++}id[at(i,j,k)]=p.length/3;p.push(lo[0]+(i+x/n)*h,lo[1]+(j+y/n)*h,lo[2]+(k+z/n)*h);cells.push(i,j,k)}
 const ix=[],quad=(a,b,c,d,s)=>{if(a<0||b<0||c<0||d<0)return;s?ix.push(a,b,c,a,c,d):ix.push(a,c,b,a,d,c)};
 for(let q=0;q<cells.length;q+=3){const i=cells[q],j=cells[q+1],k=cells[q+2],g=G[at(i,j,k)]<0;if(j&&k&&g!==G[at(i+1,j,k)]<0)quad(id[at(i,j-1,k-1)],id[at(i,j,k-1)],id[at(i,j,k)],id[at(i,j-1,k)],g);if(i&&k&&g!==G[at(i,j+1,k)]<0)quad(id[at(i-1,j,k-1)],id[at(i-1,j,k)],id[at(i,j,k)],id[at(i,j,k-1)],g);if(i&&j&&g!==G[at(i,j,k+1)]<0)quad(id[at(i-1,j-1,k)],id[at(i,j-1,k)],id[at(i,j,k)],id[at(i-1,j,k)],g)}
 const n=[],e=h*.6;for(let q=0;q<p.length;q+=3){const x=p[q],y=p[q+1],z=p[q+2],a=f(x+e,y,z)-f(x-e,y,z),b=f(x,y+e,z)-f(x,y-e,z),c=f(x,y,z+e)-f(x,y,z-e),l=Math.hypot(a,b,c)||1;n.push(a/l,b/l,c/l)}
 return{p,n,ix}}
const smin=(a,b,k)=>{const h=Math.max(k-Math.abs(a-b),0)/k;return Math.min(a,b)-h*h*k*.25},smax=(a,b,k)=>-smin(-a,-b,k);
const ell=(x,y,z,cx,cy,cz,a,b,c)=>{x-=cx;y-=cy;z-=cz;const k=Math.hypot(x/a,y/b,z/c),q=Math.hypot(x/a/a,y/b/b,z/c/c);return q<1e-6?-Math.min(a,b,c):k*(k-1)/q};
/* Ruhehaltung: Arme schräg nach vorn unten, Beine nach vorn unten, so muss sich beim Fahren am wenigsten biegen */
const unit=(x,y,z)=>{const l=Math.hypot(x,y,z);return[x/l,y/l,z/l]},R_A=unit(.62,-.6,.5),R_L=unit(.13,-.92,.36),R_S=[.19,.375,0],R_H=[.085,-.02,0],AL=.365,LL=.46;
const prof=(P,t)=>{const x=clamp(t,0,1)*(P.length-1),k=Math.min(P.length-2,x|0),u=x-k;return P[k]+(P[k+1]-P[k])*u*u*(3-2*u)};
/* Abstand zu einem Glied, LU ist danach die Strecke entlang des Glieds, LW der Winkel darum */
let LU=0,LW=0;const limb=(x,y,z,o,d,L,P)=>{const X=x-o[0],Y=y-o[1],Z=z-o[2];LU=X*d[0]+Y*d[1]+Z*d[2];const u=clamp(LU,0,L),a=X-u*d[0],b=Y-u*d[1],c=Z-u*d[2];LW=Math.atan2(a,c);return Math.hypot(a,b,c)-prof(P,u/L)};
const torso=(x,y,z,o)=>{let d=smin(ell(x,y,z,0,.12,-.004,.146+o,.19,.115+o),ell(x,y,z,0,.29,.002,.178+o,.15,.122+o),.09);const X=Math.max(0,Math.abs(x)-.16);return smin(d,Math.hypot(X,(y-.368),z)-.068-o*.35,.07)};
const hips=(x,y,z,o)=>ell(x,y,z,0,.005,-.012,.168+o,.125,.137+o),A_S=[.064,.068,.066,.056,.054,.05,.04,.034],L_S=[.104,.114,.112,.1,.088,.084,.08,.07,.064];
/* Schnitte: a Ärmelradien, au Ärmellänge, o Weite, hem Saum, f Falten */
const CUT=[{a:[.078,.08,.08,.079,.079,.079],au:.33,o:.004,hem:-.075,f:.0015},{a:[.085,.098,.108,.116,.12,.122],au:.375,o:.034,hem:-.13,f:.007},{a:[.085,.096,.1,.1,.092,.094,.094,.086,.062],au:.7,o:.034,hem:-.13,f:.008},{a:[.088,.1,.106,.106,.098,.1,.1,.09,.06],au:.7,o:.042,hem:-.12,f:.008,hood:1}];
const PNT=[{l:[.11,.12,.117,.104,.092,.09,.084,.074,.068],u:.86,o:.004,f:.002},{l:[.112,.124,.125,.124,.122],u:.45,o:.008,f:.003},{l:[.112,.12,.116,.106,.1,.098,.094,.09,.088],u:.875,o:.006,f:.0025},{l:[.12,.134,.134,.126,.118,.112,.105,.099,.092],u:.905,o:.026,f:.009},{l:[.12,.133,.133,.126,.119,.114,.109,.104,.098],u:.91,o:.024,f:.008},{l:[.12,.14,.15,.152,.152],u:.56,o:.026,f:.008}];

/* Stoff geht drei Zentimeter über den Saum hinaus, dort schneidet das Material ihn sauber ab. So sieht man wie bei echter Kleidung hinein */
const hemY=(c,x,z)=>c.hem-.03*ss(.1,-.12,z)+.012*Math.cos(x*9);
function shirtF(c,P0){const bag=c.o>.02,Ln=c.au+.05,ov=bag?.02:.009;return(X,y,z)=>{const x=Math.abs(X);let d=torso(x,y,z,c.o);if(bag){const k=ss(.36,.16,y);if(k>0)d=mix(d,ell(x,0,z,0,0,-.004,.184+c.o*.55,1,.136+c.o*.6),k)}
  if(y<.14){let h=smin(hips(x,y,z,P0.o),limb(x,y,z,R_H,R_L,P0.u+.05,P0.l),.06)-ov;d=smin(d,h+ss(.05,.14,y)*.06,.05)}
  let a=limb(x,y,z,R_S,R_A,Ln,c.a),u=LU,w=LW;if(c.f)a+=c.f*(.55*Math.sin(u*46+2.2*Math.sin(w*2+u*9))+.45*Math.sin(w*3+u*21))*ss(.04,.2,u);a=Math.max(a,u-c.au-.03);
  d+=c.f*(.6*Math.sin(y*38+2.4*Math.sin(X*13+z*7))+.5*Math.sin(X*31+y*17+z*22))*ss(.36,.12,y);d=Math.max(d,hemY(c,x,z)-.03-y);
  d=smin(d,a,.055);d=smax(d,-(Math.hypot(x,(z-.012)*1.05,(y-.45)*.62)-.074),.012);
  if(c.hood){const h=ell(x,y,z,0,.41,-.095,.13,.065,.075);d=smin(d,Math.max(h,-ell(x,y,z,0,.475,-.05,.085,.075,.07)),.03)}
  return d}}
function pantsF(c){const Ln=c.u+.05;return(X,y,z)=>{const x=Math.abs(X);let d=hips(x,y,z,c.o);let a=limb(x,y,z,R_H,R_L,Ln,c.l),u=LU,w=LW;if(c.f)a+=c.f*((.55*Math.sin(u*40+2.3*Math.sin(w*2+u*8))+.4*Math.sin(w*3+u*17))*ss(.05,.25,u)+(c.o>.02&&c.u>.8?.8*Math.sin(u*105+1.6*Math.sin(w*2))*ss(.66,.86,u):0));
  a=Math.max(a,u-c.u-.03);d=smin(d,a,.06);return Math.max(d,y-.085)}}
const F_S=[.052,.05,.05,.054,.052,.048,.04,.034];
const skinF=(leg)=>(X,y,z)=>{const x=Math.abs(X);let d=Math.max(Math.hypot(x,(z-.004-(y-.36)*.16))-.058-.05*ss(.42,.35,y),Math.max(.33-y,y-.53));let a=limb(x,y,z,R_S,R_A,.73,F_S);a=Math.max(a,.2-LU);d=Math.min(d,a);if(leg){let l=limb(x,y,z,R_H,R_L,.9,[.09,.1,.098,.09,.078,.074,.076,.06,.05]);d=Math.min(d,Math.max(l,.26-LU))}return d};
/* Knochen: 0 Becken, 1 Brust, 2 Kopf, dann je Seite ab 3: Oberarm, Ellbogen, Unterarm, Hand, Oberschenkel, Knie, Schienbein, Fuß, Schoner */
const NBN=21,bi=(i,k)=>3+i*9+k,add3=(a,d,t)=>[a[0]+d[0]*t,a[1]+d[1]*t,a[2]+d[2]*t],mir=(p,i)=>i?p:[-p[0],p[1],p[2]];
const REST=(()=>{const R0=[[0,0,0],R_S.map((v,i)=>i?v:0),[0,.58,.1]];for(const i of[0,1]){const e=add3(R_S,R_A,AL),h=add3(R_S,R_A,AL*2),k=add3(R_H,R_L,LL),f=add3(R_H,R_L,LL*2);R0.push(...[R_S,e,e,h,R_H,k,k,f,k].map(p=>mir(p,i)))}return R0})();
/* Gewichte je Punkt: welcher Knochen zieht wie stark */
function weigh(kind,x,y,z){const w=new Float32Array(NBN),i=x>0?1:0,ax=Math.abs(x);let arm=0,leg=0;
 if(kind!=='pants'){const dT=torso(ax,y,z,0),dA=limb(ax,y,z,R_S,R_A,.73,A_S),u=LU;arm=kind==='skin'&&y<-.15?0:ss(-.045,.05,dT-dA);if(kind==='skin'&&u>.15&&dT>.0&&y>-.15)arm=1;if(kind==='skin'&&ax<.1&&y>.3)arm=0;const J=1-ss(0,.085,Math.abs(u-AL));w[bi(i,1)]+=arm*J;w[bi(i,u<AL?0:2)]+=arm*(1-J)}
 if(kind!=='shirt'||y<.06){const dH=hips(ax,y,z,0),dL=limb(ax,y,z,R_H,R_L,.92,L_S),u=LU;leg=kind==='skin'?(y<.2&&u>.2?1:0):ss(-.06,.055,dH-dL);if(kind==='shirt')leg=ss(.05,-.16,y)*.75*ss(-.11,.13,z);leg*=1-arm;const J=1-ss(0,.1,Math.abs(u-LL)),s=ss(-.045,.045,x);for(const q of[0,1]){const k=leg*(q?s:1-s);if(k<=0)continue;w[bi(q,5)]+=k*J;w[bi(q,u<LL?4:6)]+=k*(1-J)}}
 const r=1-arm-leg,ch=kind==='pants'?ss(.02,.3,y)*.6:ss(-.02,.33,y),hd=kind==='skin'?ss(.4,.52,y):0;w[2]+=r*hd;w[1]+=r*(1-hd)*ch;w[0]+=r*(1-hd)*(1-ch);
 const o=[...w.keys()].sort((a,b)=>w[b]-w[a]).slice(0,4),s=o.reduce((q,k)=>q+w[k],0)||1;return{i:o,w:o.map(k=>w[k]/s),arm}}
const BCH=new Map;
/* Netz je Schnitt, nur einmal gerechnet. Farben kommen später drauf, deshalb hat jedes Stück seinen Bereich */
function bodyNet(js,ho){const C=CUT[js],P0=PNT[ho],short=P0.u<.7;
 const get=(key,kind,f,lo,hi,h,info)=>{if(BCH.has(key))return BCH.get(key);const g=nets(f,lo,hi,h),n=g.p.length/3,si=new Uint16Array(n*4),sw=new Float32Array(n*4),ac=new Float32Array(n*4);for(let q=0;q<n;q++){const x=g.p[q*3],y=g.p[q*3+1],z=g.p[q*3+2],W=weigh(kind,x,y,z);for(let k=0;k<4;k++){si[q*4+k]=W.i[k];sw[q*4+k]=W.w[k]}const[l,cu]=info(Math.abs(x),y,z,W.arm);ac[q*4]=l;ac[q*4+1]=kind==='shirt'?1:kind==='pants'?2:0;ac[q*4+2]=W.arm;ac[q*4+3]=cu}const r={kind,...g,si,sw,ac};BCH.set(key,r);if(BCH.size>24)BCH.delete(BCH.keys().next().value);return r};
 return{short,C,P0,parts:[get('h'+short,'skin',skinF(short),[-.7,short?-.9:-.13,-.12],[.7,.56,.44],.014,()=>[0,-1]),
 get('s'+js+'_'+ho,'shirt',shirtF(C,P0),[-.78,-.28,-.27],[.78,.5,.5],.0145,(x,y,z,a)=>{limb(x,y,z,R_S,R_A,.76,C.a);const u=LU,b=C.o>.02?1:.22;return a>.5?[b*ss(.08,C.au,u)*.8,u-C.au]:[b*(.12+.88*ss(.2,-.14,y)),hemY(C,x,z)-y]}),
 get('p'+ho,'pants',pantsF(P0),[-.42,-1.02,-.22],[.42,.12,.56],.0145,(x,y,z)=>{limb(x,y,z,R_H,R_L,P0.u+.05,P0.l);const u=LU;return[(P0.o>.02?1:.18)*ss(.12,P0.u,u)*.85,u-P0.u]})]}}
/* Stoff und Haut in einem Material: Trikotbild, Ärmelfarbe, Naht am Saum, Falten, Flattern im Wind */
const MB=mod(new THREE.MeshStandardMaterial({vertexColors:true,envMapIntensity:.55,side:THREE.DoubleSide,skinning:true}),'body',{vp:'attribute vec2 aR;attribute vec4 aC;varying vec2 vR;varying vec4 vC;varying vec3 vP;uniform vec4 uW;',
 v:'vR=aR;vC=aC;vP=position;{float a=aC.x*aC.x;transformed+=objectNormal*a*uW.w*(sin(uT*19.+position.y*24.+position.x*11.)*.6+sin(uT*31.+position.z*33.-position.y*13.)*.4)*.017;}',
 fp:'varying vec2 vR;varying vec4 vC;varying vec3 vP;uniform sampler2D uJ;uniform vec3 uS;',
 f:`if(vC.w>0.)discard;float fold=0.;
 if(vC.y>.5&&vC.y<1.5){vec2 q=vec2(fract(atan(vP.x,vP.z)/6.28318),clamp((vP.y+.1)/.48,0.,1.));vec3 j=texture2D(uJ,q).rgb;j=pow(j,vec3(2.2));float e=fwidth(vC.z)+.001;diffuseColor.rgb=mix(j,uS,smoothstep(.62-e,.62+e,vC.z));diffuseColor.rgb*=1.-.35*(1.-smoothstep(.0,.03,abs(vC.z-.62)))*.5;}
 if(vC.y>.5){float s=fwidth(vC.w);diffuseColor.rgb*=1.-.38*(1.-smoothstep(.0012,.0012+s,abs(vC.w+.017)));vec4 t=texture2D(uN,vP.xy*3.1+vP.z*2.3),k=texture2D(uN,vec2(atan(vP.x,vP.z)*.5,vP.y*1.7+vP.x*.8));fold=(k.r*.7+t.g*.18);diffuseColor.rgb*=.86+.2*k.r+.08*t.g;if(!gl_FrontFacing)diffuseColor.rgb*=.3;}
 hB=fold*(.006+.016*vC.x);`,n:'if(vC.y>.5)normal=bmp(normal,-vViewPosition,hB*(1.-smoothstep(9.,26.,length(vViewPosition))));'});
{const f=MB.onBeforeCompile;MB.uni={uJ:{value:null},uS:{value:new THREE.Color},uW:{value:new THREE.Vector4}};MB.onBeforeCompile=s=>{f(s);Object.assign(s.uniforms,MB.uni);s.vertexShader=s.vertexShader.replace('#include <skinning_vertex>','#include <skinning_vertex>\ntransformed+=uW.xyz*aC.x*aC.x;');s.fragmentShader=s.fragmentShader.replace('#include <roughnessmap_fragment>','float roughnessFactor=vR.x;').replace('#include <metalnessmap_fragment>','float metalnessFactor=vR.y;')}}
rimM(MB);
/* Alles zu einem Netz: Haut, Hose, Trikot, dazu Hände, Schuhe und Schoner fest an ihrem Knochen */
function skinMesh(K,rigid,cols){const N=bodyNet(K.jf,K.ho),p=[],n=[],c=[],ro=[],si=[],sw=[],ac=[],i1=[],i2=[];let o=0;
 for(const q of N.parts){const k=col(cols[q.kind]),m=q.p.length/3;for(let i=0;i<q.p.length;i++){p.push(q.p[i]);n.push(q.n[i])}for(let i=0;i<m;i++){c.push(k.r,k.g,k.b);ro.push(q.kind==='skin'?.62:.86,0)}for(let i=0;i<m*4;i++){si.push(q.si[i]);sw.push(q.sw[i]);ac.push(q.ac[i])}
  for(let i=0;i<q.ix.length;i+=3){const a=q.ix[i],b=q.ix[i+1],d=q.ix[i+2],L=q.kind!=='pants'&&Math.min(q.ac[a*4+2],q.ac[b*4+2],q.ac[d*4+2])<.9&&(q.kind==='shirt'||q.p[a*3+1]>.25)?i2:i1;L.push(a+o,b+o,d+o)}o+=m}
 for(const[b,g]of rigid){const R0=REST[b],A=g.attributes,m=A.position.count;for(let i=0;i<m;i++){p.push(A.position.getX(i)+R0[0],A.position.getY(i)+R0[1],A.position.getZ(i)+R0[2]);n.push(A.normal.getX(i),A.normal.getY(i),A.normal.getZ(i));c.push(A.color.getX(i),A.color.getY(i),A.color.getZ(i));ro.push(A.aR.getX(i),A.aR.getY(i));si.push(b,0,0,0);sw.push(1,0,0,0);ac.push(0,0,0,-1);i1.push(o+i)}o+=m;g.dispose()}
 const G=new THREE.BufferGeometry(),F=(k,a,z)=>G.setAttribute(k,new THREE.Float32BufferAttribute(a,z));F('position',p,3);F('normal',n,3);F('color',c,3);F('aR',ro,2);F('aC',ac,4);F('skinWeight',sw,4);G.setAttribute('skinIndex',new THREE.Uint16BufferAttribute(si,4));G.setIndex(new THREE.Uint32BufferAttribute([...i1].concat(i2),1));
 const m=new THREE.SkinnedMesh(G,MB);m.bindMode='detached';m.bind(new THREE.Skeleton(Array.from({length:NBN},()=>new THREE.Bone())),new THREE.Matrix4);m.skeleton.update=()=>{};m.frustumCulled=false;m.castShadow=m.receiveShadow=true;m.arms=i1.length;return m}
/* Knochen aus den Körperpunkten setzen. pos und Drehung je Glied stehen in MP, hier wird daraus die Biegung */
const kQ=Array.from({length:9},()=>new THREE.Quaternion),kV=Array.from({length:8},()=>new THREE.Vector3),kM=new THREE.Matrix4,kO=new THREE.Vector3(1,1,1),kT=new THREE.Vector3;
const kW={v:new THREE.Vector3,s:new THREE.Vector3,t:0};
function skin(){const m=MP.sk;if(!m)return;const S0=m.skeleton,A=S0.boneMatrices,put=(b,pos,q)=>{kM.compose(pos,q,kO);const r=REST[b];kT.set(-r[0],-r[1],-r[2]).applyQuaternion(q).add(pos);kM.setPosition(kT);kM.toArray(A,b*16)};
 put(0,MP.hip.position,MP.hip.quaternion);put(1,MP.sh.position,MP.sh.quaternion);put(2,MP.hd.position,kQ[8].copy(MP.sh.quaternion).slerp(MP.hd.quaternion,.6));
 for(const i of[0,1]){const s=i?1:-1,[a,e,u0,u1,j0,l0]=kV,[qa,qe,qj]=kQ;
  /* Arm: kleinste Drehung aus der Ruhelage, der Unterarm folgt dem Oberarm */a.copy(MP['de'+i].position);e.copy(MP['el'+i].position);u0.subVectors(e,a).normalize();u1.subVectors(MP['ha'+i].position,e).normalize();l0.set(R_A[0]*s,R_A[1],R_A[2]).applyQuaternion(MP.sh.quaternion);qa.setFromUnitVectors(l0,u0).multiply(MP.sh.quaternion);qe.setFromUnitVectors(u0,u1).multiply(qa);qj.copy(qa).slerp(qe,.5);
  put(bi(i,0),a,qa);put(bi(i,1),e,qj);put(bi(i,2),e,qe);put(bi(i,3),MP['ha'+i].position,MP['ha'+i].quaternion);
  const t=MP['th'+i].position,k=MP['kn'+i].position;a.copy(t).multiplyScalar(2).sub(k);u0.subVectors(k,a).normalize();u1.subVectors(MP['fo'+i].position,k).normalize();l0.set(R_L[0]*s,R_L[1],R_L[2]).applyQuaternion(MP.hip.quaternion);qa.setFromUnitVectors(l0,u0).multiply(MP.hip.quaternion);qe.setFromUnitVectors(u0,u1).multiply(qa);qj.copy(qa).slerp(qe,.5);
  put(bi(i,4),a,qa);put(bi(i,5),k,qj);put(bi(i,6),k,qe);put(bi(i,7),MP['fo'+i].position,MP['fo'+i].quaternion);
  /* Knieschoner schaut nach außen in die Beuge */j0.subVectors(u0,u1);if(j0.lengthSq()<.01)j0.set(0,0,1).applyQuaternion(MP.hip.quaternion);j0.normalize();const up=l0.subVectors(u0,u1.negate()).normalize().negate();up.addScaledVector(j0,-up.dot(j0)).normalize();kT.crossVectors(up,j0);qj.setFromRotationMatrix(kM.makeBasis(kT,up,j0));put(bi(i,8),k,qj)}
 if(S0.boneTexture)S0.boneTexture.needsUpdate=true}
/* Fahrtwind und Schwung ziehen am lockeren Stoff, mit Nachschwingen */
function windy(dt){const ride=!B.dead&&mode!=='garage'&&!hOn,v=ride?B.v:0,t=kV[6].set(-Math.sin(B.ph)*v,-(ride&&!B.g?B.vy:0)*1.25,-Math.cos(B.ph)*v).multiplyScalar(.0042),n=Math.ceil(Math.min(dt,.05)*120),d=n?Math.min(dt,.05)/n:0;for(let i=0;i<n;i++)for(const k of['x','y','z'])[kW.s[k],kW.v[k]]=spr(kW.s[k],kW.v[k],t[k],13,.32,d);const w=kV[7].copy(kW.s).applyQuaternion(kQ[7].copy(man.quaternion).invert());if(w.length()>.085)w.setLength(.085);MB.uni.uW.value.set(w.x,w.y,w.z,calm?.15:clamp(v/13,0,1)*.85+.08)}

/* ---------- Fullface nach dem Vorbild moderner Downhill-Helme: spitze Kinnpartie, sechs Schlitze oben, große Stirnöffnungen, sieben Auslässe hinten ---------- */
const HV6=[[[.022,.2,.055],[.02,.2,-.07],.0082],[[.057,.19,.05],[.054,.19,-.075],.0082],[[.092,.165,.04],[.09,.17,-.08],.0082],[[.032,.142,.16],[.088,.122,.14],.013],[[.04,.1,-.19],[.085,.08,-.17],.011],[[.036,.02,-.2],[.09,.0,-.18],.011],[[.034,-.05,-.2],[.08,-.055,-.18],.01],[[0,.055,-.2],[0,-.02,-.2],.009],[[.09,-.062,.2],[.128,-.046,.13],.0075],[[.085,-.09,.2],[.124,-.078,.13],.0065],[[.15,-.012,.05],[.15,-.05,.02],.0085]],
 HVN=HV6.map(([a,b,r])=>[...[a,b].map(p=>unit(p[0],p[1]-.045,p[2])),r]),hLine=z=>.012-.3*z,sgD=(x,y,z,a,b)=>{const X=b[0]-a[0],Y=b[1]-a[1],Z=b[2]-a[2],t=clamp(((x-a[0])*X+(y-a[1])*Y+(z-a[2])*Z)/(X*X+Y*Y+Z*Z),0,1);const u=a[0]+t*X,v=a[1]+t*Y,w=a[2]+t*Z,l=1/Math.hypot(u,v,w);return Math.hypot(x-u*l,y-v*l,z-w*l)},
 hEye=(x,y)=>(((x/.132)**4+((y-.034)/.054)**4)**.25-1)*.06;
function hOut(X,y,z){const x=Math.abs(X);let d=smin(ell(x,y,z,0,.05,-.012,.163,.168,.203),ell(x,y,z,0,-.062,.052,.138,.084,.2),.075);
 d=smax(d,.64*x+.768*z-.208+Math.max(0,y+.02)*.2,.014);d=smax(d,-y-.124+.05*Math.max(0,z-.04),.014);
 /* Karosserielinie vom Kinn zum Hinterkopf, unten steht die Schale vor */d-=.008*ss(-.007,.005,hLine(z)-y)*ss(.24,.15,z)*ss(.03,.08,x);
 /* Rippen oben */d-=.0065*ss(.1,.17,y)*(.5+.5*Math.cos(clamp(x,0,.11)/.0352*TAU));d=smin(d,ell(x,y,z,0,.128,-.185,.095,.012,.045),.022);return d}
function hShell(X,y,z){const x=Math.abs(X);let d=hOut(x,y,z);const e=hEye(x,y);if(z>.03)d-=.007*Math.exp(-((e/.009)**2));d=Math.max(d,-(d+.024));d=smax(d,-Math.max(e,.03-z),.006);
 /* Öffnungen: Abstand auf der Richtungskugel, damit jede genau durch die Schale geht */const l=Math.hypot(x,y-.045,z)||1,X1=x/l,Y1=(y-.045)/l,Z1=z/l;for(const[a,b,r]of HVN){const q=sgD(X1,Y1,Z1,a,b)*l;if(q<.05)d=smax(d,r-q,.004)}
 const mo=Math.max(x-.047-(y+.066)*.4,Math.abs(y+.069)-.02);if(z>.12)d=smax(d,-mo,.006);return d}
let hN=null;
/* Punkt auf der Schale in Höhe y und Blickrichtung f */
const hOn3=(f,y,o)=>{let a=.02,b=.3;for(let i=0;i<18;i++){const m=(a+b)/2;hOut(Math.sin(f)*m,y,Math.cos(f)*m)<o?a=m:b=m}return[Math.sin(f)*a,y,Math.cos(f)*a]};
/* Visier: wächst aus der Stirn, liegt an der Schale an und läuft seitlich in zwei Arme bis zu den Schrauben */
let vN=null,vA=-1,vB=null;const VI0=8;
function visor(a,b,vi=VI0){const n1=36,n2=14,TH=.0075;
 if(vA!==vi){vA=vi;/* Vorderkante dreht um die Schrauben, die Wurzel bleibt an der Stirn, so entsteht nie eine Lücke */const th=(vi-VI0)*.042,cs=Math.cos(th),sn=Math.sin(th),at=(s,t)=>{const q=Math.abs(s),R0=hOn3(s*1.3,.186-.066*q**2.1,-.004),T1=[s*.112,.203-.02*s*s-.018*ss(.7,1,q),.335-.04*s*s-.035*q**6],dy=T1[1]-.127,dz=T1[2]-.06;T1[1]=.127+dy*cs+dz*sn;T1[2]=.06+dz*cs-dy*sn;const v=R0.map((k,i)=>mix(k,T1[i],t));v[1]+=(.012*Math.max(0,1-q/.42)+.012*(1-q*q))*Math.min(1,t*2.5)*(1-.4*t);
   /* nie in die Schale tauchen: nach oben und außen herausschieben */if(t>.0)for(let k=0;k<6;k++){const d=hOut(...v)-(TH+.003)*Math.min(1,t*8);if(d>=0)break;v[1]-=d*.75;v[0]-=d*.65*Math.sign(s)*q}return v};
  const G=[],U=[];for(let i=0;i<=n1;i++){G.push([]);for(let j=0;j<=n2;j++)G[i].push(at(i/n1*2-1,j/n2))}
  /* Unterseite entlang der Flächennormale, damit die Arme überall gleich dick sind */for(let i=0;i<=n1;i++){U.push([]);for(let j=0;j<=n2;j++){const A=G[Math.max(0,i-1)][j],B0=G[Math.min(n1,i+1)][j],C=G[i][Math.max(0,j-1)],D=G[i][Math.min(n2,j+1)],e=[0,1,2].map(k=>B0[k]-A[k]),f=[0,1,2].map(k=>D[k]-C[k]),N=unit(f[1]*e[2]-f[2]*e[1],f[2]*e[0]-f[0]*e[2],f[0]*e[1]-f[1]*e[0]);U[i].push(G[i][j].map((k,m)=>k-N[m]*TH))}}
  vN=[G,U]}
 const[G,U]=vN,p=[],c=[],A=col(a),Bc=col(b),dk=col('#17181d'),q=(v0,v1,v2,v3,k)=>{for(const v of[v0,v1,v2,v1,v3,v2]){p.push(...v);c.push(k.r,k.g,k.b)}};
 for(let i=0;i<n1;i++)for(let j=0;j<n2;j++){const w=Math.abs((i+.5)/n1*2-1);q(G[i][j],G[i][j+1],G[i+1][j],G[i+1][j+1],w<.2||w>.84?A:w<.26?dk:Bc);q(U[i][j],U[i+1][j],U[i][j+1],U[i+1][j+1],dk)}
 for(let i=0;i<n1;i++){q(G[i][n2],U[i][n2],G[i+1][n2],U[i+1][n2],dk);q(G[i][0],G[i+1][0],U[i][0],U[i+1][0],dk)}
 for(let j=0;j<n2;j++){q(G[0][j],U[0][j],G[0][j+1],U[0][j+1],dk);q(G[n1][j],G[n1][j+1],U[n1][j],U[n1][j+1],dk)}
 /* glatte Flächen, scharfe Kanten: Normalen nur über ähnliche Richtungen mitteln */const g=geo(p,c),N=g.attributes.normal,M=new Map;for(let i=0;i<N.count;i++){const k=p.slice(i*3,i*3+3).map(v=>v.toFixed(4)).join();(M.get(k)||M.set(k,[]).get(k)).push(i)}const S0=N.array.slice();for(const L of M.values())for(const i of L){let X=0,Y=0,Z=0;for(const j of L)if(S0[i*3]*S0[j*3]+S0[i*3+1]*S0[j*3+1]+S0[i*3+2]*S0[j*3+2]>.93){X+=S0[j*3];Y+=S0[j*3+1];Z+=S0[j*3+2]}const l=Math.hypot(X,Y,Z)||1;N.setXYZ(i,X/l,Y/l,Z/l)}
 const ar=[];for(let i=0;i<N.count;i++)ar.push(.28,.05);g.setAttribute('aR',new THREE.Float32BufferAttribute(ar,2));return g}
/* Regler in der Garage: nur das Visier neu formen, der Rest vom Fahrer bleibt stehen */
function setVisor(K){const h=MP.hd&&K.he===0&&MP.hd.getObjectByName('visier');if(!h)return;h.geometry.dispose();h.geometry=visor(COL[K.hc][1],COL[K.jc][1],K.vi)}
function fullface(K){const a=COL[K.hc][1],b=COL[K.jc][1],hi=lum(a)>.55?'#17150f':'#ffffff';
 if(!hN){const n=nets(hShell,[-.2,-.15,-.26],[.2,.25,.28],.0056),q=nets((x,y,z)=>Math.max(hOut(x,y,z)-.006,Math.abs(y-.034)-.017,z-.075),[-.2,.0,-.26],[.2,.07,.1],.0075),p=[],m=[],u=[];for(let i=0;i<n.ix.length;i+=3){const t=[n.ix[i],n.ix[i+1],n.ix[i+2]],cx=t.reduce((s,k)=>s+n.p[k*3],0);for(const k of t){p.push(n.p[k*3],n.p[k*3+1],n.p[k*3+2]);m.push(n.n[k*3],n.n[k*3+1],n.n[k*3+2]);const w=(n.p[k*3+2]+.26)/.54;u.push(cx>0?w*.5:1-w*.5,(n.p[k*3+1]+.15)/.4)}}hN={p,m,u,q}}
 /* Lackierung von der Seite, links und rechts mit lesbarer Schrift */const cv=document.createElement('canvas');cv.width=2048;cv.height=760;const x=cv.getContext('2d'),W1=1024;x.fillStyle=a;x.fillRect(0,0,2048,760);
 for(const sd of[0,1]){const px=z=>{const w=(z+.26)/.54*W1;return sd?2048-w:w},py=y=>760-(y+.15)/.4*760,F=(c,L)=>{x.fillStyle=c;x.beginPath();for(const[z,y]of L)x.lineTo(px(z),py(y));x.closePath();x.fill()},li=o=>Array.from({length:30},(_,i)=>{const z=-.26+i*.54/29;return[z,hLine(z)+o]});
  F(b,[...li(-.004),[.28,-.15],[-.26,-.15]]);{const L=li(0),w=z=>.005*ss(.17,.08,z);F('#15161a',[...L.map(([z,y])=>[z,y+w(z)]),...L.reverse().map(([z,y])=>[z,y-w(z)])])}
  /* Blitze zum Hinterkopf */F(b,[[.1,.2],[-.02,.165],[.0,.15],[-.12,.125],[-.09,.108],[-.26,.075],[-.26,.115],[-.15,.15],[-.17,.165],[-.05,.19],[-.07,.205]]);F(hi,[[.05,.15],[-.05,.125],[-.03,.113],[-.26,.055],[-.26,.064],[-.09,.115],[-.11,.127]]);F('#15161a',[[.2,-.028],[.08,-.0],[.1,-.045],[-.02,-.01],[.0,-.055],[-.14,.0],[.0,-.075],[-.01,-.045],[.11,-.07],[.09,-.03]]);
  const t=mark1(K);if(t){x.save();x.translate(px(-.082),py(-.045));x.scale(-1,1);x.rotate((sd?1:-1)*-.3);x.fillStyle=lum(b)>.55?'#17150f':'#ffffff';x.font='italic 900 92px "Barlow Condensed","Arial Narrow",sans-serif';x.textAlign='center';x.fillText(t.toUpperCase(),0,22,270);x.restore()}}
 const tx=new THREE.CanvasTexture(cv);tx.encoding=THREE.sRGBEncoding;tx.anisotropy=8;const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(hN.p,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(hN.m,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(hN.u,2));const m=mesh(g,new THREE.MeshStandardMaterial({map:tx,roughness:.2,metalness:.06,envMapIntensity:1.15}));
 {const v=mesh(visor(a,b,K.vi),MR);v.name='visier';m.add(v)}RM=[.85,0];vB=vB||hOn3(1.2,.128,.014);const E=[[sph(1,30,20),'#0d0e11',[0,.05,-.014],[0,0,0],[.141,.146,.181]],[sph(1,24,14),'#0d0e11',[0,-.06,.052],[0,0,0],[.112,.05,.168]]];for(let i=-3;i<=3;i++)E.push([box(.0034,.046,.003),'#4a4f59',[i*.013,-.069,.2]]);for(let i=0;i<3;i++)E.push([box(.09,.0034,.003),'#4a4f59',[0,-.083+i*.014,.2]]);RM=null;
 {const v=vB;for(const s of[-1,1])E.push([cyl(.0125,.0125,.012,18),'#c8cfd6',[s*(v[0]-.001),v[1]+.004,v[2]],[0,s*.35,PI/2]],[cyl(.006,.006,.014,6),'#2a2e38',[s*(v[0]-.001),v[1]+.004,v[2]],[0,s*.35,PI/2]])}
 if(K.br===0){augen(E,SKIN[K.sk],K.sk,.052,.036,.139,.034,0);glas(m,COL[K.lc][1],.179,.68,[PI/2-.26,.52],[0,.035,.002],[.9,1,1.05]);E.push([rahm(.176,.82,[PI/2-.35,.7],.66,[0,.23]),'#1d2027',[0,.034,.002],[0,0,0],[.9,1,1.05]],[sph(.13,20,14),SKIN[K.sk],[0,.036,.03],[0,0,0],[.95,.64,1.12]],...[[.3,.05],[.42,.022]].map(([x,w])=>[new THREE.SphereGeometry(.18,4,8,PI/2-x,w,PI/2-.17,.34),'#ffffff',[0,.035,.002],[0,0,-.22],[.9,1,1.05]]),[sph(.02,10,8),'#1d2027',[0,-.012,.176],[0,0,0],[1.3,.7,.6]]);const q=hN.q,G=new THREE.BufferGeometry();G.setAttribute('position',new THREE.Float32BufferAttribute(q.p,3));G.setAttribute('normal',new THREE.Float32BufferAttribute(q.n,3));G.setIndex(q.ix);E.push([G,'#1d2027'])}
 else{E.push([sph(.13,20,14),SKIN[K.sk],[0,.036,.03],[0,0,0],[.95,.64,1.12]]);if(K.br===1)for(const s of[-1,1])E.push([cyl(.04,.037,.012,20),COL[K.lc][1],[s*.052,.04,.165],[PI/2,0,s*2],[1.05,1,.72]]);else augen(E,SKIN[K.sk],K.sk,.052,.036,.139,.034,0)}
 m.add(mesh(merge(E),MR));return m}
