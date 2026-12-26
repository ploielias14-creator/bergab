/* ---------- Feste Objekte ----------
   Alles, was neben Bäumen und Pfosten sonst noch herumsteht (Rails, Zäune, Banden, Buden, Busse, Lifte, Schilder), liegt als Raster aus 25-cm-Feldern vor.
   Je Feld merken 32 Bits, in welcher Höhe über dem Boden etwas ist, in Schritten von 12,5 cm. Auf Strecken zählen s und u, in der Oberwelt z und x: beides steht so auch in B.
   Was selbst Boden ist (Gelände, Rampen, Decks), liegt höchstens auf Bodenhöhe und fällt dabei heraus */
let FE9=new Map,FEH=new Map,FEW=null,FEL=null,FEG=null;const FEQ=.25,feK=(a,b)=>((Math.floor(a/FEQ)+16384)*32768)+Math.floor(b/FEQ)+16384;
const feZu=w=>{FE9=new Map;FEH=new Map;FEL=null;FEW=w};
/* Boden unter einem Feld: das Höchste ringsum, damit steile Rampen nicht als Wand zählen */
function feBod(k,s,u){let h=FEH.get(k);if(h===undefined){h=-1e9;for(const[a,b]of[[0,0],[.2,0],[-.2,0],[0,.2],[0,-.2]])h=Math.max(h,W.H(s+a,u+b,1));FEH.set(k,h)}return h}
/* Ein Dreieck eintragen. A, C, D sind [s, u, y] */
function feTri(A,C,D){const l=(p,q)=>(p[0]-q[0])**2+(p[1]-q[1])**2+(p[2]-q[2])**2,x=l(A,C),y=l(C,D),z=l(D,A);/* von der Ecke gegenüber der längsten Seite aus, sonst werden schmale Dreiecke zu teuer */if(x>=y&&x>=z)[A,D]=[D,A];else if(z>=y)[A,C]=[C,A];
 const e=[C[0]-A[0],C[1]-A[1],C[2]-A[2]],f=[D[0]-A[0],D[1]-A[1],D[2]-A[2]],n=Math.max(1,Math.ceil(Math.hypot(...e)/.2)),o=Math.max(1,Math.ceil(Math.hypot(...f)/.2));
 for(let i=0;i<=n;i++)for(let j=0;j<=o;j++){const a=i/n,b=j/o;if(a+b>1.001)break;const s=A[0]+e[0]*a+f[0]*b,u=A[1]+e[1]*a+f[1]*b,y=A[2]+e[2]*a+f[2]*b,k=feK(s,u),q=y-feBod(k,s,u);if(q<.25||q>=3.9)continue;FE9.set(k,(FE9.get(k)||0)|1<<(q*8|0));if(FEG)FEG.push(k)}}
const feV=new V3,feM=new THREE.Matrix4;
/* um: Weltpunkt zu [s, u, y]. nur(s,u): gehört das Dreieck hierher? */
function feMesh(m,um,nur){if(!m.isMesh||!m.geometry||m.userData.weich||[coinG,ringG,rockG,logG,cowG,...torG].includes(m.geometry)||m.material.transparent&&m.material!==nzM||m.isInstancedMesh&&m.geometry!==stnG)return;/* Bäume, Steine, Kühe und Stämme haben ihren eigenen Zusammenstoß */const P=m.geometry.attributes.position,I=m.geometry.index,n=I?I.count:P.count;m.updateWorldMatrix(true,false);const N=m.isInstancedMesh?m.count:1,X=i=>I?I.getX(i):i;
 for(let q=0;q<N;q++){feM.copy(m.matrixWorld);if(m.isInstancedMesh){const i=new THREE.Matrix4;m.getMatrixAt(q,i);feM.multiply(i)}const V9=new Array(P.count),v=i=>V9[i]||(V9[i]=um(feV.fromBufferAttribute(P,i).applyMatrix4(feM)));for(let i=0;i<n;i+=3){const a=v(X(i)),b=v(X(i+1)),c=v(X(i+2));if(!nur||nur(a,b,c))feTri(a,b,c)}}}
/* Ein Stück Strecke: Weltpunkte auf die Streckenmitte beziehen */
function feStueck(g,s0){if(W.open)return;if(FEW!==W)feZu(W);FEG=g.userData.fe=[];const um=v=>{let s=clamp(s0+CH/2,0,W.n-1);for(let i=0;i<7;i++){const a=W.lerp(W.A,s),dx=v.x-W.lerp(W.X,s),dz=v.z-W.lerp(W.Z,s);s=clamp(s+clamp(dx*Math.sin(a)+dz*Math.cos(a),-14,14),0,W.n-1)}const a=W.lerp(W.A,s);return[s,(v.x-W.lerp(W.X,s))*Math.cos(a)-(v.z-W.lerp(W.Z,s))*Math.sin(a),v.y]},nur=(a,b,c)=>Math.min(Math.abs(a[1]),Math.abs(b[1]),Math.abs(c[1]))<30&&Math.abs(a[0]-b[0])<90;
 g.traverse(m=>{let p=m,x=0;for(;p&&p!==g;p=p.parent)if(p.userData.weich)x=1;if(!x)feMesh(m,um,nur)});FEG=null}
const feWeg=g=>{for(const k of g.userData.fe||[]){FE9.delete(k);FEH.delete(k)}};
/* Oberwelt: alles Feste in Felder von 24 m einsortieren. Ins Raster kommt ein Feld erst, wenn man in die Nähe kommt */
function feSort(){feZu(OG);FEL=new Map;const F=v=>Math.floor(v/24);for(const m of OG.children){if(!m.isMesh||m.isInstancedMesh||m.isSkinnedMesh||m.tr||m.userData.weich||m===OG.wa||m===oBeam||oMy.includes(m)||[coinG,cowG].includes(m.geometry)||m.material.transparent)continue;const P=m.geometry.attributes.position,I=m.geometry.index,n=I?I.count:P.count,V9=[];m.updateWorldMatrix(true,false);const v=i=>V9[i]||(feV.fromBufferAttribute(P,i).applyMatrix4(m.matrixWorld),V9[i]=[feV.z,feV.x,feV.y]);
  for(let i=0;i<n;i+=3){const t=[v(I?I.getX(i):i),v(I?I.getX(i+1):i+1),v(I?I.getX(i+2):i+2)],[a,b,c]=t,s0=F(Math.min(a[0],b[0],c[0])),s1=F(Math.max(a[0],b[0],c[0])),u0=F(Math.min(a[1],b[1],c[1])),u1=F(Math.max(a[1],b[1],c[1]));if((s1-s0+1)*(u1-u0+1)>40)continue;for(let s=s0;s<=s1;s++)for(let u=u0;u<=u1;u++){const k=s+'|'+u,L=FEL.get(k);L?L.push(t):FEL.set(k,[t])}}}}
function feWelt(){if(FEW!==OG||!FEL)return;const s=Math.floor(B.s/24),u=Math.floor(B.u/24);for(const[a,b]of FEO){const k=(s+a)+'|'+(u+b),L=FEL.get(k);if(!L)continue;FEL.delete(k);for(const t of L)feTri(...t);if(a||b)return}}
const FEO=[[0,0],[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]];
/* Steht an dieser Stelle etwas zwischen Knie und Kopf? */
function feDa(s,u,y,lo){const k=feK(s,u),m=FE9.get(k);if(!m)return false;const h=y-feBod(k,s,u),a=clamp(Math.ceil((h+lo)*8),0,32),b=clamp(Math.floor((h+1.25)*8),-1,31);if(a>b||a>31)return false;return(m&((b>30?-1:(1<<b+1)-1)&~((1<<a)-1)))!==0}
/* Nach jedem Schritt: gegen etwas gefahren? Frontal und schnell ist ein Sturz, sonst bleibt man stehen oder rutscht daran entlang */
function feStoss(os,ou,dt){B.fw=Math.max(0,(B.fw||0)-dt);if(B.dead||B.gr||B.qa||B.done||mode!=='play'&&mode!=='menu')return;if(W.open)feWelt();if(!FE9.size)return;const lo=B.g?.28:.5,e=W.open?B.ph:wrap(B.ph-W.lerp(W.A,B.s)),r=.42,vs=Math.cos(e),vu=Math.sin(e),da=(s,u)=>feDa(s,u,B.y,lo)||feDa(s+vs*r,u+vu*r,B.y,lo);
 if(!da(B.s,B.u))return;if(da(os,ou)&&feDa(os,ou,B.y,lo))return;/* Steckte schon drin: herausfahren lassen */
 const fs=!da(B.s,ou),fu=!da(os,B.u);/* streift man nur, geht es an der freien Seite weiter */if(fu&&Math.abs(vs)<.5||fs&&Math.abs(vu)<.5&&!(Math.abs(vs)>.9&&!fs)){if(fs)B.u=ou;else B.s=os;B.v*=.985;if(B.g)B.y=W.H(B.s,B.u);return}
 if(B.safe<0&&B.v>(W.open?10:7.5)){B.s=os;B.u=ou;return crash('Dagegen gefahren')}
 B.s=os;B.u=ou;if(B.g)B.y=W.H(os,ou);if(B.v>2.5){cam.k=.45;if(mode==='play'){snd('stein');buzz(20)}}B.v=0;B.fw=1.5;if(!B.g)B.vt=0;/* Auf Strecken rollt man immer von allein, darum rutscht man am Hindernis vorbei zur Mitte */if(!W.open&&!da(os,ou-Math.sign(ou)*2*dt))B.u-=Math.sign(ou)*2*dt}
