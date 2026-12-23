/* ---------- 3D-Szene ---------- */
const R=new THREE.WebGLRenderer({canvas:$('c'),antialias:true,powerPreference:'high-performance'}),SC=new THREE.Scene(),CA=new THREE.PerspectiveCamera(70,1,.1,1500);
R.outputEncoding=THREE.sRGBEncoding;R.toneMapping=THREE.ACESFilmicToneMapping;R.toneMappingExposure=.92;R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFSoftShadowMap;
/* Grafikstufen: Auflösung, Schatten, Grasdichte, Sichtweite des Grases */
const GF=[{n:'Niedrig',p:1,s:512,g:.22,v:45},{n:'Mittel',p:1.5,s:1024,g:.55,v:75},{n:'Hoch',p:2,s:2048,g:1,v:110}];let gq=clamp(S.gfx??2,0,2),pr=1,pt=true;
const size=()=>{R.setPixelRatio(pr);R.setSize(innerWidth,innerHeight,false);pt=innerWidth<innerHeight;CA.aspect=innerWidth/innerHeight;CA.updateProjectionMatrix()};addEventListener('resize',size);
const SUN=new V3(.3,.5,.8).normalize(),hemi=new THREE.HemisphereLight('#fff','#887',.6),sun=new THREE.DirectionalLight('#fff',.8),fill=new THREE.DirectionalLight('#fff',.3);sun.castShadow=true;Object.assign(sun.shadow.camera,{left:-26,right:26,top:26,bottom:-26,near:1,far:150});sun.shadow.bias=-.0008;sun.shadow.normalBias=.05;SC.add(hemi,sun,sun.target,fill,fill.target);SC.fog=new THREE.Fog('#fff',50,250);
function setGfx(q){gq=q;const g=GF[q];pr=Math.min(g.p,devicePixelRatio||1);sun.shadow.mapSize.set(g.s,g.s);if(sun.shadow.map){sun.shadow.map.dispose();sun.shadow.map=null}size()}setGfx(gq);
/* Kachelbares Rauschen: R grob, G fein, B Kiesel, A Wolken */
const NT=(()=>{const N=256,d=new Uint8Array(N*N*4),h=(x,y,p,s)=>{x=(x%p+p)%p;y=(y%p+p)%p;const n=Math.sin(x*127.1+y*311.7+s*74.7)*43758.5453;return n-Math.floor(n)},vn=(x,y,p,s)=>{const i=Math.floor(x),j=Math.floor(y),f=x-i,g=y-j,a=f*f*(3-2*f),b=g*g*(3-2*g);return mix(mix(h(i,j,p,s),h(i+1,j,p,s),a),mix(h(i,j+1,p,s),h(i+1,j+1,p,s),a),b)},fb=(x,y,p,o,s)=>{let v=0,a=.5,t=0;for(let k=0;k<o;k++){v+=a*vn(x*p,y*p,p,s+k);t+=a;a*=.5;p*=2}return v/t};
 for(let j=0;j<N;j++)for(let i=0;i<N;i++){const x=i/N,y=j/N,k=(j*N+i)*4,P=18,cx=Math.floor(x*P),cy=Math.floor(y*P);let m=9;for(let a=-1;a<2;a++)for(let b=-1;b<2;b++){const X=cx+a+h(cx+a,cy+b,P,5),Y=cy+b+h(cx+a,cy+b,P,9),q=.18+.3*h(cx+a,cy+b,P,3);m=Math.min(m,Math.hypot(X-x*P,Y-y*P)/q)}
  d[k]=fb(x,y,4,4,1)*255;d[k+1]=fb(x,y,32,3,20)*255;d[k+2]=clamp(1.25-m,0,1)*255;d[k+3]=fb(x,y,3,6,40)*255}
 const t=new THREE.DataTexture(d,N,N,THREE.RGBAFormat);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.minFilter=THREE.LinearMipmapLinearFilter;t.magFilter=THREE.LinearFilter;t.generateMipmaps=true;t.anisotropy=Math.min(8,R.capabilities.getMaxAnisotropy());t.needsUpdate=true;return t})();
const UN={uN:{value:NT},uT:{value:0},g0:{value:new THREE.Color},g1:{value:new THREE.Color},g2:{value:new THREE.Color},t0:{value:new THREE.Color},t1:{value:new THREE.Color},rk:{value:new THREE.Color},wet:{value:0}};
/* Eigene Schattierer-Teile in Standardmaterialien einsetzen */
function mod(m,name,{vp='',v='',fp='',f='',n=''}){m.customProgramCacheKey=()=>name;m.extensions={derivatives:true};m.onBeforeCompile=s=>{Object.assign(s.uniforms,UN);const U='uniform sampler2D uN;uniform float uT;uniform vec3 g0,g1,g2,t0,t1,rk;uniform float wet;varying vec3 vW;\n';
 s.vertexShader=U+vp+'\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n'+v).replace('#include <project_vertex>','#include <project_vertex>\n{vec4 q=vec4(transformed,1.);\n#ifdef USE_INSTANCING\nq=instanceMatrix*q;\n#endif\nvW=(modelMatrix*q).xyz;}');
 s.fragmentShader=U+fp+'\nfloat hB=0.;vec3 bmp(vec3 N,vec3 P,float h){vec3 a=dFdx(P),b=dFdy(P),r1=cross(b,N),r2=cross(N,a);float d=dot(a,r1);vec3 g=sign(d)*(dFdx(h)*r1+dFdy(h)*r2);return normalize(abs(d)*N-g);}\n'+s.fragmentShader.replace('#include <color_fragment>','#include <color_fragment>\n'+f).replace('#include <normal_fragment_maps>','#include <normal_fragment_maps>\n'+n)};return m}
const PH=o=>new THREE.MeshPhongMaterial(Object.assign({vertexColors:true,specular:'#000',shininess:8},o));
/* Oberfläche mit feiner Körnung für Fels, Holz, Hütten */
const GR='vec3 w=vW;vec4 a=texture2D(uN,w.xz*.35+w.y*.21),b=texture2D(uN,vec2(w.x+w.z,w.y)*.9);float gn=a.r*.5+b.g*.5;diffuseColor.rgb*=.62+gn*.78;hB=gn*.05;',BN='normal=bmp(normal,-vViewPosition,hB);';
const MV=mod(PH(),'std',{f:GR,n:BN}),MD=mod(PH({side:THREE.DoubleSide}),'dbl',{f:GR,n:BN});
const MT=mod(PH(),'tree',{v:'\n#ifdef USE_INSTANCING\n{float k=position.y*.17;float p=instanceMatrix[3][0]*.21+instanceMatrix[3][2]*.17;transformed.xz+=vec2(sin(uT*1.3+p),cos(uT*1.05+p*1.3))*k*k*.13;}\n#endif\n',f:'{float n=texture2D(uN,vec2(vW.x+vW.z*.6,vW.y)*.42).g;diffuseColor.rgb*=.55+n*.95;}'});
const MGr=mod(PH({side:THREE.DoubleSide}),'grass',{v:'\n#ifdef USE_INSTANCING\n{float p=instanceMatrix[3][0]*.35+instanceMatrix[3][2]*.3;float k=position.y*position.y;transformed.x+=(sin(uT*2.1+p)+.5*sin(uT*4.7+p*2.3))*k*.45;}\n#endif\n',f:'{float n=texture2D(uN,vW.xz*.035).r;diffuseColor.rgb*=.6+n*.8;}',n:'normal=normalize((viewMatrix*vec4(0.,1.,0.,0.)).xyz);'});
/* Boden: Trail, Fahrspuren, Kiesel, Wiese und Fels je Bildpunkt gemischt */
const MGd=mod(PH({vertexColors:false}),'ground',{vp:'attribute vec2 aT;varying vec2 vT;varying vec3 vNw;',v:'vT=aT;vNw=normal;',fp:'varying vec2 vT;varying vec3 vNw;',f:`{vec2 p=vW.xz;vec4 A=texture2D(uN,p*.031),B=texture2D(uN,p*.16),D=texture2D(uN,p*.62);
 float au=abs(vT.x),e=au-vT.y+(B.r-.5)*2.+(D.g-.5)*.5,tr=1.-smoothstep(-.3,.25,e);
 vec3 gr=mix(g1,g0,smoothstep(.3,.65,A.r));gr=mix(gr,g2,smoothstep(.5,.78,B.r)*.7);gr*=.62+D.g*.5+B.g*.28;
 float st=1.-smoothstep(.72,.86,vNw.y);gr=mix(gr,rk*(.5+B.r*.45+D.g*.35),st);
 vec3 di=mix(t1,t0,smoothstep(.3,.7,B.r));float rut=smoothstep(.28,.55,au+(A.g-.5)*.4)*(1.-smoothstep(1.05,1.5,au+(B.r-.5)*.5));
 di*=mix(1.06,.74,rut*.85)*(.6+D.g*.62+(B.g-.5)*.4);float pb=D.b*(1.-rut*.75)*smoothstep(.45,.62,B.r+D.r*.12);di=mix(di,rk*(.7+D.g*.5),pb*.5);
 di*=1.-.3*smoothstep(-1.1,-.1,e);diffuseColor.rgb=mix(gr,di,tr);hB=mix(D.g*.05+B.r*.08,D.g*.028+pb*.022-rut*.04,tr);}`,n:'normal=bmp(normal,-vViewPosition,hB*(1.-smoothstep(18.,60.,length(vViewPosition))));'});
MGd.shadowSide=THREE.DoubleSide;
/* Fahrer und Rad: Lack, Metall, Gummi und Stoff aus einem Netz */
const MR=mod(new THREE.MeshStandardMaterial({vertexColors:true,envMapIntensity:.9}),'rider',{vp:'attribute vec2 aR;varying vec2 vR;',v:'vR=aR;',fp:'varying vec2 vR;'});
{const f=MR.onBeforeCompile;MR.onBeforeCompile=s=>{f(s);s.fragmentShader=s.fragmentShader.replace('#include <roughnessmap_fragment>','float roughnessFactor=vR.x;').replace('#include <metalnessmap_fragment>','float metalnessFactor=vR.y;')}}
const col=c=>typeof c==='string'?new THREE.Color(c).convertSRGBToLinear():c.clone(),UP=new V3(0,1,0),cam={yaw:0,y:0,k:0,fov:70,o:0,r:0,x:0,d:0,dv:0,t:0};
/* Teile zu einem Netz verschmelzen: [Geometrie, Farbe, Position, Rotation, Skalierung] */
function merge(L){const p=[],n=[],c=[],ro2=[];for(const[g0,co,ps=[0,0,0],ro=[0,0,0],sc=[1,1,1],q]of L){const g=g0.index?g0.toNonIndexed():g0.clone(),k=col(co);g.applyMatrix4(new THREE.Matrix4().compose(new V3(...ps),q||new THREE.Quaternion().setFromEuler(new THREE.Euler(...ro)),new V3(...sc)));p.push(...g.attributes.position.array);n.push(...g.attributes.normal.array);for(let i=0;i<g.attributes.position.count;i++){c.push(k.r,k.g,k.b);ro2.push(...rough(co))}}
 const G0=geo(p,c,n);G0.setAttribute('aR',new THREE.Float32BufferAttribute(ro2,2));return G0}
let RM=null;const rough=c=>typeof c!=='string'?[.8,0]:/c8cfd6|d9dee3|8b949c/.test(c)?[.24,.95]:/7fe0ff/.test(c)?[.06,.7]:/16181d|15171c/.test(c)?[.82,0]:/22252b/.test(c)?[.4,.35]:/ffc23d|dfe6ec/.test(c)?[.18,.95]:RM||[.8,0];
function geo(p,c,n){const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setAttribute('color',new THREE.Float32BufferAttribute(c,3));if(n)g.setAttribute('normal',new THREE.Float32BufferAttribute(n,3));else g.computeVertexNormals();return g}
const flat=g=>{g=g.index?g.toNonIndexed():g;g.computeVertexNormals();return g};
const cyl=(a,b,h,n=8)=>new THREE.CylinderGeometry(a,b,h,n),box=(x,y,z)=>new THREE.BoxGeometry(x,y,z),sph=(r,a=12,b=9)=>new THREE.SphereGeometry(r,a,b),cone=(r,h,n)=>flat(new THREE.ConeGeometry(r,h,n));
const tube=(a,b,r,c,r2=r)=>{const A=new V3(...a),B2=new V3(...b),d=B2.clone().sub(A),l=d.length();return[cyl(r2,r,l),c,A.add(B2).multiplyScalar(.5).toArray(),0,[1,1,1],new THREE.Quaternion().setFromUnitVectors(UP,d.normalize())]};
const mesh=(g,m=MV,sh=1)=>{const o=new THREE.Mesh(g,m);o.castShadow=!!sh;o.receiveShadow=true;return o};

/* Bike: Lenkkopf ist der Drehpunkt für Tailwhip und Barspin */
const HD=[0,1,.38],root=new THREE.Group(),man=new THREE.Group(),bk=new THREE.Group(),frm=new THREE.Group(),bar=new THREE.Group(),crank=new THREE.Group();let wr,wf;SC.add(root,man);root.add(bk);bk.add(frm,bar);root.scale.setScalar(1.15);man.scale.setScalar(1.15);
let MP={};
/* Rückennummer auf dem Trikot */
const backM=k=>{const c=document.createElement('canvas');c.width=c.height=256;const x=c.getContext('2d');x.fillStyle=k.j;x.fillRect(0,0,256,256);x.fillStyle=k.c;x.beginPath();x.moveTo(0,190);x.lineTo(256,140);x.lineTo(256,190);x.lineTo(0,240);x.fill();x.fillStyle=k.j==='#ffd21f'?'#17150f':'#fff';x.font='italic 900 150px "Barlow Condensed","Arial Narrow",sans-serif';x.textAlign='center';x.fillText('07',124,140);const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;t.anisotropy=4;return new THREE.MeshStandardMaterial({map:t,roughness:.8})};
/* ---------- Aussehen: Farben, Teile, Kleidung ---------- */
const COL=[['Rot','#e02a20'],['Orange','#e8481c'],['Gelb','#f4c20d'],['Limette','#8ed12f'],['Grün','#1f8f4a'],['Türkis','#0fa3a3'],['Hellblau','#4fb8f0'],['Blau','#1769d1'],['Violett','#7b2fbf'],['Pink','#f0559b'],['Weiß','#f3f6fa'],['Grau','#7d858d'],['Schwarz','#1b1d22'],['Braun','#7a4c2c'],['Gold','#ffc23d',150],['Chrom','#dfe6ec',150],['Neongrün','#5dff2e',80],['Neonpink','#ff2fd0',80]];
const SKIN=['#f3cba6','#e2a57c','#c58350','#8f5a35','#5c3822'];
/* o: Name und Preis je Auswahl, c: Farbwahl */
const SL={fr:{n:'Rahmen',o:[['Enduro'],['Hardtail'],['BMX',60],['Downhill',120],['Slopestyle',100],['Trail',40]]},mk:{n:'Schriftzug',o:[['Bergab'],['Gamsbock'],['Steilhang'],['Lawine'],['Kante 7'],['Ohne'],['Eigener']]},fp:{n:'Lackierung',o:[['Uni'],['Zweifarbig'],['Regenbogen',90]]},fc:{n:'Rahmenfarbe',c:1},f2:{n:'Zweitfarbe',c:1},
 gk:{n:'Gabel',o:[['Federgabel'],['Starrgabel'],['Doppelbrücke',80]]},gc:{n:'Gabelfarbe',c:1},wh:{n:'Felgen',o:[['Speichen'],['Fünfstern',50],['Scheibe',90]]},wc:{n:'Felgenfarbe',c:1},tc:{n:'Reifenfarbe',c:1},
 xt:{n:'Anbauteile',o:[['Startnummer'],['Ohne'],['Schutzbleche',30],['Fahne',40]]},sc:{n:'Sattel und Griffe',c:1},
 he:{n:'Kopf',o:[['Fullface'],['Halbschale'],['Skate-Helm'],['Cap',30],['Irokese',60],['Wikinger',100],['Kürbis',120],['Krone',200]]},hc:{n:'Helmfarbe',c:1},br:{n:'Brille',o:[['Goggle'],['Sonnenbrille',20],['Ohne']]},lc:{n:'Glasfarbe',c:1},
 js:{n:'Trikot',o:[['Race'],['Uni'],['Streifen',20],['Karo',40],['Flammen',80],['Skelett',120]]},jc:{n:'Trikotfarbe',c:1},j2:{n:'Musterfarbe',c:1},nu:{n:'Rückennummer',num:1},
 ho:{n:'Hose',o:[['Lang'],['Kurz'],['Jeans',20]]},pc:{n:'Hosenfarbe',c:1},kp:{n:'Knieschoner',o:[['An'],['Aus']]},gl:{n:'Handschuhe',c:1},sf:{n:'Schuhe',c:1},
 ex:{n:'Rücken',o:[['Nichts'],['Rucksack',30],['Umhang',90],['Flügel',180]]},ec:{n:'Farbe dazu',c:1},sk:{n:'Hautton',s:1}};
const DEF={fr:0,mk:0,t1:'',fp:0,fc:1,f2:12,gk:0,gc:12,wh:0,wc:1,tc:12,xt:1,sc:12,he:0,hc:1,br:0,lc:6,js:0,jc:7,j2:1,nu:7,ho:0,pc:12,kp:0,gl:12,sf:1,ex:0,ec:0,sk:1};
const PRE=[{fc:1,wc:1,hc:1,jc:7,j2:1,sf:1},{fc:5,wc:5,hc:5,jc:2,j2:5,sf:5},{fc:2,wc:2,hc:2,jc:0,j2:2,sf:2},{fc:10,wc:10,hc:10,jc:8,j2:10,sf:10}];
let TRY={};if(!Object.keys(S.look).length)S.look=Object.assign({},DEF,PRE[S.bike]||PRE[0]);if(!Object.keys(S.glook).length)S.glook=Object.assign({},S.look);
const myLook=()=>god()?S.glook:S.look,look=()=>{const L=Object.assign({},DEF,myLook(),TRY);for(const k in SL)if(k!=='nu'){const n=SL[k].c?COL.length:SL[k].s?SKIN.length:SL[k].o.length;if(!(L[k]>=0&&L[k]<n))L[k]=DEF[k]}return L};
let WY=.37;
/* Rahmen mit echten Geometrien: Lenkwinkel, Räder, Kettenstrebe, Tretlager, Sattel und Fahrverhalten */
const FRS=[{ha:64,k:1,rz:-.57,bb:[.37,-.08],st:[.8,-.21],sd:[1,-.29],W:1.05,sus:1,sp:1,tu:1,sn:1,ld:1,i:'29 Zoll, 170 mm, für alles'},
 {ha:66,k:1,rz:-.55,bb:[.35,-.08],st:[.8,-.2],sd:[1,-.28],W:.92,sus:0,sp:1.01,tu:1.03,sn:1.05,ld:.96,i:'29 Zoll, hinten starr, direkt'},
 {ha:74,k:.76,rz:-.44,bb:[.33,-.06],st:[.62,-.16],sd:[.74,-.2],W:.86,sus:0,sp:.96,tu:1.1,sn:1.2,ld:.93,i:'20 Zoll, kurz und wendig'},
 {ha:63,k:1,rz:-.6,bb:[.36,-.08],st:[.78,-.21],sd:[.94,-.3],W:1.2,sus:1,sp:1.04,tu:.95,sn:.92,ld:1.15,i:'29 Zoll, 200 mm, laufruhig'},
 {ha:69,k:.9,rz:-.5,bb:[.35,-.07],st:[.68,-.18],sd:[.8,-.24],W:1,sus:1,sp:.98,tu:1.04,sn:1.14,ld:1.03,i:'26 Zoll, 100 mm, für Tricks'},
 {ha:66,k:1,rz:-.56,bb:[.36,-.08],st:[.84,-.21],sd:[1.06,-.3],W:.95,sus:1,sp:1.02,tu:1.04,sn:1.02,ld:.98,i:'29 Zoll, 130 mm, leicht'}];
let BS=FRS[0];const AX=new V3(0,1,0),MKN=['Bergab','Gamsbock','Steilhang','Lawine','Kante 7','','*'],mark1=K=>K.mk===6?String(K.t1||'').slice(0,14):MKN[K.mk]||'';
const sweep=(p,r,c,n=20,s=10)=>[new THREE.TubeGeometry(new THREE.CatmullRomCurve3(p.map(q=>new V3(...q))),n,r,s),c];
const lum=c=>{const k=new THREE.Color(c);return k.r*.3+k.g*.6+k.b*.1};
/* Schriftzug als Folie auf dem Unterrohr, auf beiden Seiten lesbar */
function decal(t,a,b,r,c){const cv=document.createElement('canvas');cv.width=1024;cv.height=160;const x=cv.getContext('2d');x.font='italic 900 150px "Barlow Condensed","Arial Narrow",sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillStyle=c;const w=x.measureText(t).width;x.translate(512,86);if(w>980)x.scale(980/w,1);x.fillText(t,0,0);const tx=new THREE.CanvasTexture(cv);tx.encoding=THREE.sRGBEncoding;tx.anisotropy=8;
 const p=[],uv=[],ix=[],A=new V3(...a),C=new V3(...b),D=C.clone().sub(A).normalize(),U1=new V3(0,D.z,-D.y),v=new V3;for(const s of[-1,1]){const o=p.length/3;for(let i=0;i<=1;i++)for(let j=0;j<=10;j++){const f=(j/10-.5)*1.9;v.lerpVectors(A,C,i).addScaledVector(U1,Math.sin(f)*r);p.push(v.x+s*Math.cos(f)*r,v.y,v.z);uv.push(s<0?i:1-i,j/10)}for(let j=0;j<10;j++){const q=o+j,w2=q+11;s<0?ix.push(q,w2,q+1,q+1,w2,w2+1):ix.push(q,q+1,w2,q+1,w2+1,w2)}}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));g.setIndex(ix);g.computeVertexNormals();const m=new THREE.Mesh(g,new THREE.MeshStandardMaterial({map:tx,transparent:true,roughness:.35,side:THREE.DoubleSide,polygonOffset:true,polygonOffsetFactor:-2}));m.receiveShadow=true;return m}
let sw=null,wfw=null,wrw=null;const AXF=new V3,AXR=new V3;let SWL=.5;
function buildBike(K){const g=BS=FRS[K.fr]||FRS[0],cc=k=>COL[K[k]][1],d='#1b1d22',mt='#c8cfd6',h=(x,y,z)=>[x-HD[0],y-HD[1],z-HD[2]],W2=g.W,c1=cc('fc'),bmx=K.fr===2,ss1=bmx||K.fr===4,RB=['#e02a20','#f4c20d','#1f8f4a','#1769d1','#7b2fbf','#f0559b'];WY=.37*g.k;let ri=0;const cf=b=>K.fp===2?RB[ri++%6]:K.fp===1&&b?cc('f2'):c1;
 const ha=g.ha*PI/180;AX.set(0,Math.sin(ha),-Math.cos(ha));const pA=(t,x=0,o=0)=>[x,-AX.y*t+o*Math.cos(ha),Math.cos(ha)*t+o*Math.sin(ha)],of=.045*g.k,ta=(1-WY+of*Math.cos(ha))/Math.sin(ha);AXF.set(...pA(ta,0,of));AXR.set(...h(0,WY,g.rz));
 const bb=h(0,...g.bb),st=h(0,...g.st),sd=h(0,...g.sd),gr=cc('sc'),j=(p,r,c)=>[sph(r,12,10),c,p];SEAT.set(sd[0]-.05,sd[1]+.012,sd[2]-.07);SEAT.low=clamp(1-g.sd[0],0,.26);
 /* Hauptrahmen */RM=[.2,.12];const dA=pA(.125),tA=pA(.045),tE=[0,st[1]-.045,st[2]+.012],r1=.043*W2,L=[tube(bb,dA,r1*1.08,cf(),r1),tube(tE,tA,.028*W2,cf(1),.034*W2),tube(bb,st,.027*W2,cf(1)),tube(pA(.16),pA(-.005),.04,cf()),[cyl(.047*W2,.047*W2,.1,20),c1,bb,[0,0,PI/2]],j(tE,.029*W2,cf(1))];
 if(!g.sus){for(const x of[-1,1]){L.push(sweep([[x*.035,bb[1],bb[2]-.02],[x*.068,mix(bb[1],AXR.y,.4),mix(bb[2],AXR.z,.4)],[x*.07,AXR.y,AXR.z]],.0145*W2,cf(1),12,8),sweep([[x*.02,tE[1]-.02,tE[2]],[x*.062,mix(tE[1],AXR.y,.45),mix(tE[2],AXR.z,.45)],[x*.07,AXR.y,AXR.z]],.0115*W2,cf(1),12,8))}}
 frm.add(mesh(merge(L),MR));{const t=mark1(K);if(t)frm.add(decal(t.toUpperCase(),new V3(...bb).lerp(new V3(...dA),.16).toArray(),new V3(...bb).lerp(new V3(...dA),.86).toArray(),r1*1.06,K.fp===1&&Math.abs(lum(cc('f2'))-lum(c1))>.25?cc('f2'):lum(c1)>.55?'#17150f':'#ffffff'))}
 /* Hinterbau schwingt mit */sw=new THREE.Group();const pv=[0,bb[1]+.045,bb[2]-.015];sw.position.set(...pv);SWL=Math.abs(AXR.z-pv[2]);const S=p=>[p[0]-pv[0],p[1]-pv[1],p[2]-pv[2]],ax=x=>S([x,AXR.y,AXR.z]),Q=[],rk=[0,mix(bb[1],st[1],.62),mix(bb[2],st[2],.62)-.03];
 if(g.sus){for(const x of[-1,1]){Q.push(sweep([S([x*.036,pv[1],pv[2]]),S([x*.07,mix(pv[1],AXR.y,.35)+.012,mix(pv[2],AXR.z,.35)]),ax(x*.072)],.0165*W2,cf(1),12,8),sweep([S([x*.036,rk[1],rk[2]]),S([x*.066,mix(rk[1],AXR.y,.45)+.02,mix(rk[2],AXR.z,.45)]),ax(x*.072)],.0125*W2,cf(1),12,8))}Q.push([box(.09,.022,.03),cf(1),S([0,mix(rk[1],AXR.y,.3)+.012,mix(rk[2],AXR.z,.3)])])}
 if(Q.length)sw.add(mesh(merge(Q),MR));
 /* Antrieb rechts, Bremse links */RM=[.35,.75];const cr=ss1?.055:.075,cg=ss1?.03:.058,X=-.062,C=S([X,bb[1],bb[2]]),Z=ax(X),D=[[cyl(cg,cg*.45,.03,20),'#8b949c',ax(-.055),[0,0,PI/2]],tube([X,C[1]+cr,C[2]],[X,Z[1]+cg,Z[2]],.0055,'#4a4f57'),tube([X,C[1]-cr,C[2]],[X,Z[1]-cg-(ss1?0:.05),Z[2]+(ss1?0:.03)],.0055,'#4a4f57'),[cyl(.012,.012,.17,10),d,ax(0),[0,0,PI/2]],[box(.022,.05,.03),d,ax(.07).map((v,i)=>v+[0,.06,.045][i]),[-.6,0,0]]];if(!ss1)D.push(tube(ax(-.075),ax(-.075).map((v,i)=>v+[0,-.085,.03][i]),.012,d),[cyl(.018,.018,.012,12),mt,ax(-.066).map((v,i)=>v+[0,-.09,.03][i]),[0,0,PI/2]]);sw.add(mesh(merge(D),MR));frm.add(sw);
 /* Sattel, Stütze, Dämpfer */RM=[.45,.1];const N=[tube([0,st[1]-.02,st[2]],[0,sd[1]-.02,sd[2]+.02],.0145,d),[cyl(.031*W2,.031*W2,.025,16),d,[0,st[1]+.002,st[2]]],[sph(1,18,12),gr,[0,sd[1],sd[2]-.055],[.1,0,0],[.066,.021,.075]],[sph(1,18,12),gr,[0,sd[1]+.002,sd[2]+.03],[.06,0,0],[.029,.017,.125]],[cyl(.007,.007,.13,6),mt,[0,sd[1]-.02,sd[2]],[PI/2,0,0]]];
 if(g.sus){const s0=[0,mix(tE[1],tA[1],.5)-.055,mix(tE[2],tA[2],.5)],s1=[0,rk[1]+.02,rk[2]+.055];N.push(tube(s0,s1,.0125,mt),tube(s0,new V3(...s0).lerp(new V3(...s1),.6).toArray(),.026,K.fr===3?cc('gc'):d),tube(s1,[0,rk[1],rk[2]],.017,cf(1)));if(K.fr===3)for(let i=0;i<5;i++){const m=new V3(...s0).lerp(new V3(...s1),.12+i*.14).toArray();N.push([new THREE.TorusGeometry(.031,.006,6,18),cc('f2'),m,0,[1,1,1],new THREE.Quaternion().setFromUnitVectors(new V3(0,0,1),new V3(...s1).sub(new V3(...s0)).normalize())])}}
 if(K.xt===2)N.push([new THREE.TorusGeometry(.43*g.k,.03,6,24,1.5),d,[0,AXR.y,AXR.z],[0,PI/2,0],[1,1,1.5]]);if(K.xt===3)N.push(tube([.09,AXR.y,AXR.z],[.14,.75,AXR.z-.18],.007,mt),[box(.01,.2,.32),gr,[.14,.64,AXR.z-.33]]);frm.add(mesh(merge(N),MR));
 wr=new THREE.Group();wrw=wheel(cc('wc'),cc('tc'),K.wh,g.k);wr.add(wrw);wr.position.copy(AXR);frm.add(wr);
 /* Kurbeln */RM=[.32,.6];crank.position.set(...bb);const arm=(x,z)=>[tube([x*.62,0,0],[x,0,z],.013,d,.016),[cyl(.018,.018,.022,12),d,[x*.98,0,z],[0,0,PI/2]]],pd=(x,z)=>[[box(.1,.016,.095),gr,[x,0,z]],[box(.1,.02,.012),d,[x,0,z+.042]],[box(.1,.02,.012),d,[x,0,z-.042]]];crank.add(mesh(merge([tube([-.075,0,0],[.075,0,0],.017,mt),...arm(-.105,.165),...arm(.105,-.165),...pd(-.17,.165),...pd(.17,-.165),[new THREE.TorusGeometry(cr-.004,.0055,6,36),mt,[X,0,0],[0,PI/2,0]],[cyl(cr*.55,cr*.55,.006,24),d,[X,0,0],[0,0,PI/2]],...[0,1,2,3].map(i=>[box(.005,cr*1.8,.014),d,[X,0,0],[i*PI/4,0,0]])]),MR));frm.add(crank);
 /* Cockpit: ein sauber gebogener Lenker */RM=[.38,.5];const by=bmx?.03:.07,F=[tube(pA(-.03),pA(-.005),.03,d),[box(.05,.045,.07),d,[0,by,.035],[-.05,0,0]],sweep([[-.395,.15,-.018],[-.25,.15,-.004],[-.15,bmx?.145:.128,.022],[-.075,by+.012,.04],[0,by,.042],[.075,by+.012,.04],[.15,bmx?.145:.128,.022],[.25,.15,-.004],[.395,.15,-.018]],.0125,d,48,10)];if(bmx)F.push(tube([-.14,.13,.024],[.14,.13,.024],.01,d));
 RM=[.8,0];for(const s of[-1,1]){F.push(tube([s*.27,.15,-.006],[s*.4,.15,-.018],.0185,gr),[cyl(.024,.024,.008,16),gr,[s*.268,.15,-.006],[0,0,PI/2]]);if(!bmx)F.push(tube([s*.24,.145,.012],[s*.255,.135,.05],.009,d),tube([s*.255,.135,.05],[s*.35,.128,.052],.0055,mt))}
 if(K.xt===0)F.push([box(.15,.12,.008),'#ffffff',[0,.085,.085],[-.25,0,0]]);
 RM=[.16,.2];const g2=cc('gc'),lx=.078,tc1=.19,tm=mix(tc1,ta,.52),dc=K.gk===2,rg1=K.gk===1,up=[];F.push([box(.19,.034,.055),rg1?g2:d,pA(tc1,0,.012),[PI/2-ha,0,0]],tube(pA(.15),pA(tc1),.024,d));if(dc)F.push([box(.19,.026,.05),d,pA(-.012,0,.012),[PI/2-ha,0,0]]);
 for(const s of[-1,1])if(!rg1)F.push(tube(pA(dc?-.03:tc1-.02,s*lx,of*.6),pA(ta*.86,s*lx,of*.6),dc?.0225:.0195,K.lc===14||dc?'#c9a25a':'#30343b'));bar.add(mesh(merge(F),MR));
 wf=new THREE.Group();wf.position.copy(AXF);const lo=(t,x,o)=>{const p=pA(t,x,o);return[p[0]-AXF.x,p[1]-AXF.y,p[2]-AXF.z]};for(const s of[-1,1]){if(rg1)up.push(tube(lo(tc1,s*lx,.012),lo(ta,s*lx,of),.02,g2,.013));else up.push(tube(lo(tm,s*lx,of*.6),lo(ta,s*lx,of*.6),.0285,g2,.024),[cyl(.031,.031,.014,16),d,lo(tm,s*lx,of*.6),[PI/2-ha,0,0]],[sph(.026,10,8),g2,lo(ta,s*lx,of*.7)])}
 if(!rg1)up.push(sweep([lo(tm+.03,-lx,of*.6),lo(tm-.045,-lx*.6,of*.6+.03),lo(tm-.055,0,of*.6+.036),lo(tm-.045,lx*.6,of*.6+.03),lo(tm+.03,lx,of*.6)],.0125,g2,20,8));up.push([cyl(.011,.011,.18,10),d,[0,0,0],[0,0,PI/2]],[box(.022,.055,.03),d,[lx+.004,.075,-.05],[.5,0,0]]);wf.add(mesh(merge(up),MR));wfw=wheel(cc('wc'),cc('tc'),K.wh,g.k);wf.add(wfw);bar.add(wf);frm.position.set(...HD);bar.position.set(...HD);RM=null}
/* Laufrad: feines Profil, schmale Felge, Bremsscheibe */
function wheel(c,ti,ty,k){const L=[[new THREE.TorusGeometry(.33,.043,12,56),ti,[0,0,0],[0,PI/2,0]]];
 for(let i=0;i<54;i++){const a=i*TAU/54;L.push([box(i%2?.03:.02,.014,.02),ti,[i%2?0:-.018,Math.sin(a)*.373,Math.cos(a)*.373],[-a+PI/2,0,0]],[box(.014,.014,.022),ti,[i%2?.032:-.034,Math.sin(a)*.364,Math.cos(a)*.364],[-a+PI/2,0,0]])}
 RM=[.8,0];const t=mesh(merge(L),MR),F=[[cyl(.026,.026,.12,14),'#1b1d22',[0,0,0],[0,0,PI/2]],[cyl(.036,.036,.01,14),'#1b1d22',[.035,0,0],[0,0,PI/2]],[cyl(.036,.036,.01,14),'#1b1d22',[-.035,0,0],[0,0,PI/2]],[new THREE.TorusGeometry(.078,.009,4,40),'#c8cfd6',[.052,0,0],[0,PI/2,0],[1,1,.25]]];for(let i=0;i<5;i++)F.push([box(.004,.075,.01),'#c8cfd6',[.052,Math.sin(i*TAU/5)*.04,Math.cos(i*TAU/5)*.04],[-i*TAU/5+PI/2,0,0]]);
 if(ty===0)for(let i=0;i<28;i++){const a=i*TAU/28,b=a+(i%4<2?.42:-.42),x=i%2?.034:-.034;F.push(tube([x,Math.sin(b)*.034,Math.cos(b)*.034],[0,Math.sin(a)*.285,Math.cos(a)*.285],.0019,'#c8cfd6'))}
 RM=[.24,.3];F.push([new THREE.TorusGeometry(.287,.0165,8,56),c,[0,0,0],[0,PI/2,0],[1,1,1.25]]);if(ty===1)for(let i=0;i<5;i++){const a=i*TAU/5;F.push([box(.036,.25,.05),c,[0,Math.sin(a)*.15,Math.cos(a)*.15],[-a+PI/2,0,0]])}if(ty===2)F.push([cyl(.28,.28,.026,40),c,[0,0,0],[0,0,PI/2]]);
 t.add(mesh(merge(F),MR));t.scale.setScalar(k);RM=null;return t}
/* Schirm als gewölbte Fläche */
function peak(){const p=[],n1=14,n2=6,at=(i,j,o)=>{const s=i/n1*2-1,t=j/n2;return[s*(.152-.03*t*t)*(1-.06*s*s*t),.145-.052*s*s+.05*t-o*(1-t),Math.cos(s*.95)*.135+.02+t*.135*(1-.22*s*s)]};for(let i=0;i<n1;i++)for(let j=0;j<n2;j++){const q=(o)=>[at(i,j,o),at(i+1,j,o),at(i,j+1,o),at(i+1,j+1,o)],u=q(0),v=q(.012);p.push(...u[0],...u[2],...u[1],...u[1],...u[2],...u[3],...v[0],...v[1],...v[2],...v[1],...v[3],...v[2])}
 const vg=new THREE.BufferGeometry();vg.setAttribute('position',new THREE.Float32BufferAttribute(p,3));vg.computeVertexNormals();return vg}
/* Fullface: glatte Schale, Grafik, Lüftung und Schriftzug sind aufgemalt */
function fullface(K){const cv=document.createElement('canvas');cv.width=2048;cv.height=1024;const x=cv.getContext('2d'),a=COL[K.hc][1],b=COL[K.jc][1],dk='#121317',P=(...p)=>{x.beginPath();for(let i=0;i<p.length;i+=2)x.lineTo(p[i],p[i+1]);x.closePath();x.fill()},rr=(X,Y,w,h2,r)=>{x.beginPath();x.moveTo(X+r,Y);x.arcTo(X+w,Y,X+w,Y+h2,r);x.arcTo(X+w,Y+h2,X,Y+h2,r);x.arcTo(X,Y+h2,X,Y,r);x.arcTo(X,Y,X+w,Y,r);x.fill()};x.fillStyle=a;x.fillRect(0,0,2048,1024);
 for(const s of[-1,1]){const q=(...p)=>P(...p.map((v,i)=>i%2?v:(512+s*v+2048)%2048));/* geschwungene Fläche von der Stirn zum Hinterkopf */x.fillStyle=b;x.beginPath();x.moveTo(512+s*120,250);x.quadraticCurveTo(512+s*420,330,512+s*1024,250);x.lineTo(512+s*1024,400);x.quadraticCurveTo(512+s*560,430,512+s*120,250);x.fill();if(s>0){}x.fillStyle=lum(a)>.6?'#17150f':'#ffffff';x.beginPath();x.moveTo(512+s*200,640);x.quadraticCurveTo(512+s*430,610,512+s*640,720);x.lineTo(512+s*640,745);x.quadraticCurveTo(512+s*430,640,512+s*200,658);x.fill()}
 {const im=x.getImageData(1536,240,512,520);x.putImageData(im,1536,240);/* Rückseite über die Naht spiegeln */const c2=document.createElement('canvas');c2.width=512;c2.height=1024;const y=c2.getContext('2d');y.translate(512,0);y.scale(-1,1);y.drawImage(cv,512,0,512,1024,0,0,512,1024);x.drawImage(c2,0,0);const c3=document.createElement('canvas');c3.width=512;c3.height=1024;const z=c3.getContext('2d');z.translate(512,0);z.scale(-1,1);z.drawImage(cv,1024,0,512,1024,0,0,512,1024);x.drawImage(c3,1536,0)}
 x.fillStyle=dk;for(const s of[-1,1])for(const[X,Y,w]of[[70,215,46],[215,250,70],[640,300,90],[840,300,90]])rr(((512+s*X-w/2)+2048)%2048,Y,w,22,11);
 if(K.br===0){x.fillStyle='#1d2027';x.fillRect(0,480,2048,64);x.fillStyle=COL[K.lc][1];x.fillRect(0,506,2048,10)}
 x.fillStyle=dk;rr(512-292,404,584,176,70);x.fillStyle=dk;for(const X of[-96,-48,0,48,96])rr(512+X-13,664+Math.abs(X)*.06,26,74,12);for(const s of[-1,1])rr(512+s*250-45,650,90,26,13);
 const t=mark1(K);if(t){x.fillStyle=lum(a)>.55?'#17150f':'#ffffff';x.font='italic 900 74px "Barlow Condensed","Arial Narrow",sans-serif';x.textAlign='center';for(const X of[512-420,512+420])x.fillText(t.toUpperCase(),X,625,250)}
 const tx=new THREE.CanvasTexture(cv);tx.encoding=THREE.sRGBEncoding;tx.anisotropy=8;
 const g=new THREE.SphereGeometry(.178,72,52),A=g.attributes.position;for(let i=0;i<A.count;i++){let X=A.getX(i),y=A.getY(i),z=A.getZ(i);const f=ss(-.02,.13,z),lo=ss(-.015,-.085,y),bk2=ss(0,-.15,z);X*=.91-.1*lo*f;z*=z>0?1.07+.23*lo*f:1.1-.06*lo;y*=y>0?.98:1;y-=bk2*.012;if(y<-.132)y=-.132+(y+.132)*.2;
  const o=(1-ss(.108,.13,Math.abs(X)))*(1-ss(.05,.068,Math.abs(y-.006)))*f;z-=o*.034;A.setXYZ(i,X,y,z)}g.computeVertexNormals();{const N=g.attributes.normal,w=73;for(let r=0;r<=52;r++){const p=r*w,q=p+72,v=new V3(N.getX(p)+N.getX(q),N.getY(p)+N.getY(q),N.getZ(p)+N.getZ(q)).normalize();N.setXYZ(p,v.x,v.y,v.z);N.setXYZ(q,v.x,v.y,v.z)}}
 g.translate(0,.03,-.004);const m=mesh(g,new THREE.MeshStandardMaterial({map:tx,roughness:.22,metalness:.05,envMapIntensity:1.1}));
 const vg=peak();RM=[.3,.05];const E=[[vg,b],[cyl(.013,.013,.012,12),'#c8cfd6',[-.153,.098,.075],[0,0,PI/2]],[cyl(.013,.013,.012,12),'#c8cfd6',[.153,.098,.075],[0,0,PI/2]],[sph(.12,18,12),'#121317',[0,-.03,.03],[0,0,0],[1.02,.8,.95]]];
 if(K.br===0){E.push([new THREE.SphereGeometry(.17,36,14,PI/2-.74,1.48,PI/2-.31,.62),'#1d2027',[0,.036,-.004],[0,0,0],[.92,1,1.03]],[new THREE.SphereGeometry(.176,36,14,PI/2-.64,1.28,PI/2-.22,.44),COL[K.lc][1],[0,.037,-.004],[0,0,0],[.92,1,1.03]])}else{E.push([sph(.13,20,14),SKIN[K.sk],[0,.036,.012],[0,0,0],[.95,.6,1.02]]);for(const s of[-1,1])E.push(K.br===1?[cyl(.04,.037,.012,20),COL[K.lc][1],[s*.052,.04,.143],[PI/2,0,s*2],[1.05,1,.72]]:[sph(.0165,12,8),'#ffffff',[s*.05,.04,.132],[0,0,0],[1.2,1,.6]]);if(K.br===2)for(const s of[-1,1])E.push([sph(.009,8,6),'#2a1c12',[s*.05,.039,.142]])}
 m.add(mesh(merge(E),MR));RM=null;return m}
/* Trikot als Rundum-Bild, Mitte ist der Rücken */
function jersey(K){const c=document.createElement('canvas');c.width=512;c.height=256;const x=c.getContext('2d'),a=COL[K.jc][1],b=COL[K.j2][1],F=(...p)=>{x.beginPath();for(let i=0;i<p.length;i+=2)x.lineTo(p[i],p[i+1]);x.fill()};x.fillStyle=a;x.fillRect(0,0,512,256);x.fillStyle=b;
 if(K.js===0){F(0,190,256,235,512,190,512,235,256,280,0,235);F(0,0,130,0,0,90);F(512,0,382,0,512,90)}
 if(K.js===2)for(let i=0;i<5;i++)x.fillRect(0,i*56,512,26);
 if(K.js===3){x.globalAlpha=.55;for(let i=0;i<9;i++)x.fillRect(i*58,0,28,256);for(let i=0;i<5;i++)x.fillRect(0,i*56,512,26);x.globalAlpha=1}
 if(K.js===4)for(let i=0;i<13;i++){const X=i*42,h=90+(i*53%70);x.beginPath();x.moveTo(X-32,256);x.quadraticCurveTo(X-16,200,X+6,256-h);x.quadraticCurveTo(X+4,210,X+34,256);x.fill()}
 if(K.js===5)for(const X of[0,256,512]){x.fillRect(X-9,20,18,220);for(let i=0;i<5;i++)for(const s of[-1,1]){x.beginPath();x.ellipse(X+s*50,62+i*34,48,8,s*.22,0,TAU);x.fill()}}
 if(K.js!==5){x.font='italic 900 130px "Barlow Condensed","Arial Narrow",sans-serif';x.textAlign='center';x.lineJoin='round';x.lineWidth=16;x.strokeStyle='#17150f';x.strokeText(String(K.nu).padStart(2,'0'),250,160);x.fillStyle='#fff';x.fillText(String(K.nu).padStart(2,'0'),250,160)}
 {const m=mark1(K);if(m&&K.js!==5){x.fillStyle='#fff';x.strokeStyle='#17150f';x.lineWidth=8;x.font='italic 900 38px "Barlow Condensed","Arial Narrow",sans-serif';x.strokeText(m.toUpperCase(),250,38,150);x.fillText(m.toUpperCase(),250,38,150)}}
 const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;t.anisotropy=4;return t}
const form=(R0,seg=18)=>{const n=16,p=[];for(let i=0;i<=n;i++){const x=i/n*(R0.length-1),k=Math.min(R0.length-2,x|0),t=x-k,a=R0[Math.max(0,k-1)],b=R0[k],c=R0[k+1],d=R0[Math.min(R0.length-1,k+2)];p.push(new THREE.Vector2(Math.max(.001,.5*(2*b+(c-a)*t+(2*a-5*b+4*c-d)*t*t+(3*b-a-3*c+d)*t*t*t)),i/n-.5))}return new THREE.LatheGeometry(p,seg)};
const freeAll=o=>{while(o.children.length){const c=o.children[0];c.traverse(q=>{if(q.geometry)q.geometry.dispose();if(q.material&&q.material.map){q.material.map.dispose();q.material.dispose()}});o.remove(c)}};
const SEAT=new V3;SEAT.low=0;
function buildBiker(){const K=look(),cc=k=>COL[K[k]][1];for(const g of[crank,bar,man])freeAll(g);frm.remove(crank);freeAll(frm);buildBike(K);
 /* Fahrer */
 RM=null;const sk=SKIN[K.sk],pn=K.ho===2?'#3d5f8f':cc('pc'),j=cc('jc'),slv=K.js===2||K.js===5?cc('j2'):j,U=(R0,c)=>{const m=mesh(merge([[form(R0),c]]),MR);man.add(m);return m},O=L=>{const m=mesh(merge(L),MR);man.add(m);return m};MP={};
 {const m=mesh(form([.142,.146,.143,.15,.166,.178,.172,.13,.07],28),new THREE.MeshStandardMaterial({map:jersey(K),roughness:.8}));man.add(m);MP.t=m}
 MP.hip=O([[sph(.158,20,14),pn,[0,-.01,-.01],[0,0,0],[1.14,.92,1]],[new THREE.TorusGeometry(.146,.014,6,28),'#17150f',[0,.075,0],[PI/2,0,0],[1.12,.86,1]]]);MP.sh=O([[sph(.13,24,16),j,[0,-.035,0],[0,0,0],[1.5,.66,1]],[new THREE.TorusGeometry(.06,.008,8,28),slv,[0,.042,.012],[PI/2-.25,0,0]]]);MP.nk=U([.064,.056,.054,.06],sk);
 RM=[.25,.08];if(K.he===0){MP.hd=fullface(K);man.add(MP.hd)}else MP.hd=O(headParts(K,sk,cc('hc'),cc('lc')));MP.hd.scale.setScalar(K.he===0?.92:.84);RM=null;
 const sho=K.ho===1,je=K.ho===2,sf=cc('sf'),so=K.sf===10?'#7d858d':'#ffffff',gl=cc('gl');
 for(const i of[0,1]){const q=i?1:-1;MP['ua'+i]=U([.066,.071,.07,.069,.071,.064],slv);MP['la'+i]=U([.047,.052,.05,.042,.034,.032],sk);MP['de'+i]=O([[sph(.07,18,14),slv,[0,-.006,0],[0,0,0],[1,1,1]]]);MP['el'+i]=O([[sph(.05,14,10),sk]]);
  /* Hand umgreift den Lenker */
  MP['ha'+i]=O([[sph(.05,14,10),gl,[0,-.03,0],[0,0,0],[.95,1.15,.72]],...[-.033,-.011,.011,.033].map((x,k)=>[sph(.0165,8,6),gl,[x,.024-Math.abs(k-1.5)*.004,.016],[0,0,0],[.85,1.7,1.15]]),[sph(.017,8,6),gl,[-q*.046,-.002,.018],[0,0,q*.5],[.9,1.8,1]],[cyl(.041,.038,.028,14),'#17150f',[0,-.076,0]]]);
  MP['th'+i]=U(sho?[.106,.118,.12,.117,.114,.112]:je?[.108,.114,.106,.096,.088]:[.106,.116,.112,.1,.092],pn);
  MP['si'+i]=U(je?[.084,.088,.084,.08,.08]:[.084,.084,.078,.068,.06,.062],sho?sk:pn);
  MP['kn'+i]=O(K.kp?[[sph(sho?.072:.082,16,12),sho?sk:pn]]:[[sph(.08,16,12),'#2a2e38'],[sph(.074,16,12),'#8a90a0',[0,.008,.026],[0,0,0],[.86,1.05,.92]],[box(.075,.012,.02),'#2a2e38',[0,.012,.09]]]);
  MP['fo'+i]=O([[sph(.062,16,12),sf,[0,.022,-.045],[0,0,0],[.86,.86,1.25]],[sph(.06,16,12),sf,[0,.0,.075],[0,0,0],[.92,.62,1.55]],[box(.098,.024,.24),so,[0,-.036,.035]],[cyl(.05,.05,.024,16),so,[0,-.036,.15]],[cyl(.049,.049,.024,16),so,[0,-.036,-.075]],[cyl(.05,.054,.05,16),sho?'#ffffff':sf,[0,.07,-.045]],...[.0,.032,.064].map(z=>[box(.062,.007,.011),so,[0,.049-z*.24,z+.012],[.2,0,0]])])}
 K_EX=K.ex;MP.ex=null;const ec=cc('ec');if(K.ex===1)MP.ex=O([[sph(.17),ec,[0,-.02,-.24],[0,0,0],[.95,1.35,.62]],[box(.2,.16,.08),ec,[0,-.12,-.36]],[box(.21,.02,.085),'#17150f',[0,-.05,-.362]],[box(.035,.4,.03),'#17150f',[-.1,.02,.17]],[box(.035,.4,.03),'#17150f',[.1,.02,.17]]]);
 if(K.ex===2){const g=new THREE.PlaneGeometry(.62,1.05,4,6);g.translate(0,-.52,0);const m=mesh(g,new THREE.MeshStandardMaterial({color:col(ec),side:THREE.DoubleSide,roughness:.7}));man.add(m);MP.cape=m}
 if(K.ex===3){const L=[];for(const s of[-1,1])for(let i=0;i<6;i++)L.push([box(.1,.62-i*.075,.018),ec,[s*(.16+i*.115),.16-i*.035,-.25-i*.02],[0,0,-s*(.32+i*.17)]]);MP.ex=O(L)}}
function headParts(K,sk,c,l){const L=[],full=K.he===0,arc=(R0,a,n,f)=>{for(let i=0;i<n;i++){const t=-a+2*a*i/(n-1);L.push(f(Math.sin(t)*R0,Math.cos(t)*R0,t))}},
 open=()=>{L.push([sph(.158,26,20),sk,[0,.03,0],[0,0,0],[.93,1.06,1]],[sph(.115,20,14),sk,[0,-.065,.035],[0,0,0],[.92,.82,1]],[sph(.024,10,8),sk,[0,-.012,.162],[0,0,0],[.85,1.15,1]]);for(const x of[-1,1])L.push([sph(.03,10,8),sk,[x*.147,-.002,0],[0,0,0],[.45,1.1,.8]]);
  /* freundliches Gesicht: Augen, Brauen, Lächeln */if(K.br===2)for(const x of[-1,1])L.push([sph(.026,14,10),'#ffffff',[x*.054,.035,.137],[0,x*.3,0],[1,1.15,.5]],[sph(.0135,10,8),'#2a1c12',[x*.053,.033,.15],[0,0,0],[1,1.2,.5]],[box(.044,.009,.012),'#3b2415',[x*.055,.076,.143],[0,x*.3,-x*.12]]);
  for(let i=0;i<7;i++){const t=(i/6-.5)*1.5;L.push([sph(.0085,6,5),'#9c4a3e',[Math.sin(t)*.046,-.076+(1-Math.cos(t))*.036,.139-Math.abs(t)*.012],[0,0,0],[1.35,.8,.7]])}},
 dome=(r,y,s=[.95,1,1.08],q=.55,t=-.08)=>[new THREE.SphereGeometry(r,40,22,0,TAU,0,PI*q),c,[0,y,0],[t,0,0],s],slot=(R0,y0,th,ph,l=.03)=>[sph(1,12,8),'#15171c',[Math.sin(ph)*Math.sin(th)*R0*.955,y0+Math.cos(th)*R0,Math.cos(ph)*Math.sin(th)*R0*1.08],[th*Math.cos(ph)-PI/2,ph*.0,0],[.012,l,.006]],hair=()=>{L.push([new THREE.SphereGeometry(.171,26,16,0,TAU,0,PI*.62),'#4a2f1c',[0,.04,-.016],[-.35,0,0],[.96,1,1]]);for(let i=0;i<7;i++){const a=PI+(i-3)*.34;L.push([sph(.04,8,6),'#4a2f1c',[Math.sin(a)*.13,-.035-(i%2)*.018,Math.cos(a)*.135]])}};
 open();
 if(K.he===1){hair();L.push(dome(.19,.072,[.95,.96,1.1],.53,-.16),[peak(),COL[K.jc][1],[0,-.012,-.004],[-.06,0,0],[1.08,1,1.02]]);for(const th of[.42,.85])for(const ph of[-.75,0,.75])L.push(slot(.19,.074,th,ph));for(const ph of[2.3,3.14,3.98])L.push(slot(.19,.074,.7,ph));L.push([new THREE.TorusGeometry(.182,.007,6,40),'#15171c',[0,.056,-.002],[PI/2-.16,0,0],[.95,1.1,1]])}
 if(K.he===2||K.he===4){hair();L.push(dome(.188,.072,[.96,.97,1.06],.57,-.27));for(const ph of[-.7,.7,2.4,3.88])L.push(slot(.186,.074,.62,ph,.022));L.push([new THREE.TorusGeometry(.186,.006,6,40),COL[K.jc][1],[0,.04,.0],[PI/2-.27,0,0],[.955,1.06,1]])}
 if(K.he===3){hair();L.push(dome(.186,.05,[1,1,1.05],.5),[cyl(.16,.16,.016,18),c,[0,.055,.17],[.08,0,0],[.95,1,1]],[sph(.018,6,5),'#ffffff',[0,.235,0]])}
 if(K.he===4)for(let i=0;i<9;i++){const a=-.95+i*.3;L.push([cone(.035,.2,5),COL[K.jc][1],[0,.03+Math.cos(a)*.27,-Math.sin(a)*.29],[-a,0,0]])}
 if(K.he===5){L.push(dome(.198,.04,[.97,1.05,1.04],.52),[new THREE.TorusGeometry(.19,.02,6,24),'#8b949c',[0,.05,0],[PI/2,0,0]]);for(const s of[-1,1])L.push([cone(.05,.17,10),'#f3e6c8',[s*.235,.13,0],[0,0,-s*1.05]],[cone(.034,.17,10),'#f3e6c8',[s*.3,.24,0],[0,0,-s*.1]])}
 if(K.he===6){L.length=0;for(let i=0;i<8;i++)L.push([sph(.13,10,10),'#ee7a14',[Math.sin(i*TAU/8)*.1,.03,Math.cos(i*TAU/8)*.1],[0,0,0],[.9,1.4,.9]]);L.push([cyl(.02,.035,.1,6),'#3e7a2c',[0,.23,0],[.2,0,0]],[box(.18,.03,.03),'#2a1205',[0,-.05,.212]]);for(const x of[-.075,.075])L.push([new THREE.CylinderGeometry(.04,.04,.05,3),'#2a1205',[x,.06,.2],[PI/2,0,0]]);for(const x of[-.05,.01,.06])L.push([box(.025,.04,.032),'#2a1205',[x,-.03,.213]]);return L}
 if(K.he===7){hair();L.push([new THREE.CylinderGeometry(.18,.165,.07,20,1,true),'#ffc23d',[0,.17,0]],[new THREE.CylinderGeometry(.165,.18,.07,20,1,true),'#ffc23d',[0,.17,0],[PI,0,0]]);for(let i=0;i<8;i++){const a=i*TAU/8;L.push([cone(.042,.12,4),'#ffc23d',[Math.sin(a)*.172,.25,Math.cos(a)*.172]],[sph(.016,6,5),i%2?'#e02a20':'#1769d1',[Math.sin(a)*.184,.17,Math.cos(a)*.184]])}}
 if(K.br===0)L.push([new THREE.SphereGeometry(.176,36,14,PI/2-.78,1.56,PI/2-.3,.56),'#1d2027',[0,.03,-.002],[0,0,0],[.95,1,1.02]],[new THREE.SphereGeometry(.183,36,14,PI/2-.66,1.32,PI/2-.21,.38),l,[0,.031,-.002],[0,0,0],[.95,1,1.02]],[new THREE.CylinderGeometry(.176,.176,.034,40,1,true,.75,TAU-1.5),'#1d2027',[0,.032,-.004],[0,0,0],[1,1,1.05]]);
 if(K.br===1){const z=full?.2:.163;for(const x of[-.058,.058])L.push([cyl(.043,.04,.014,20),l,[x,.038,z],[PI/2,0,x*2],[1.05,1,.72]]);L.push([box(.05,.012,.012),'#17150f',[0,.055,z]])}
 return L}
let K_EX=0;function poseX(hip,sh){if(MP.ex){MP.ex.position.copy(MP.t.position).lerp(sh,K_EX===1?.12:.35);MP.ex.quaternion.copy(MP.t.quaternion)}
 if(MP.cape){const m=MP.cape,v=clamp(B.v/14,0,1),P=m.geometry.attributes.position;const a=Math.atan2(sh.z-hip.z,sh.y-hip.y);m.position.copy(sh).add(v0.set(0,.03+Math.sin(a)*.2,-Math.cos(a)*.2));m.rotation.set(a+.12+v*.35,0,0);for(let i=0;i<P.count;i++){const y=-P.getY(i);P.setZ(i,Math.sin(T*9-y*5+P.getX(i)*3)*.09*y*(.35+v))}P.needsUpdate=true;m.geometry.computeVertexNormals()}}
const q0=new THREE.Quaternion,v0=new V3,v1=new V3;
const segm=(m,a,b)=>{v0.subVectors(b,a);const l=v0.length()||.01;m.position.addVectors(a,b).multiplyScalar(.5);m.scale.set(1,l,1);m.quaternion.setFromUnitVectors(UP,v0.multiplyScalar(1/l))};
function ik(a,b,l,pole){const d=b.clone().sub(a),D=Math.min(d.length(),l*1.99);d.normalize();const p=pole.clone().addScaledVector(d,-pole.dot(d)).normalize();return a.clone().addScaledVector(d,D/2).addScaledVector(p,Math.sqrt(l*l-D*D/4))}
const V=(x,y,z)=>new V3(x,y,z);
const joint={pl:0,pd:1,h:V(0,1.2,-.42),s:V(0,1.56,.06),hv:V(0,0,0),sv:V(0,0,0),on:0,lk:0,tk:0,ex:0};
const spr=(x,v,t,w,z,d)=>{v+=((t-x)*w*w-2*z*w*v)*d;return[x+v*d,v]};
const g8=()=>B.g&&!B.dead&&mode!=='garage';
function animate(dt){const n=Math.max(1,Math.ceil(dt*120)),d=dt/n,on=B.tr>=0&&IN.h&&!B.g&&!B.dead;for(let q=0;q<n&&dt>0;q++){for(let i=0;i<9;i++){const t=B.tr===i&&on?IN.amt:0;[B.tw[i],B.tv[i]]=spr(B.tw[i],B.tv[i],t,B.g?24:t?12:17,t?.8:.92,d)}
  for(const[a,v,i,sp]of[['wa','wv',0,10.5],['ba','bv',1,13]]){if(B.tr===i&&on)B[v]+=(sp-B[v])*Math.min(1,d*9);else{const t=Math.round((B[a]+B[v]*.16)/TAU)*TAU;[B[a],B[v]]=spr(B[a],B[v],t,B.g?26:15,.95,d)}B[a]+=B.tr===i&&on?B[v]*d:0}
  const air=!B.g&&!B.dead,near=air&&B.vy<0?ss(3.2,.5,(B.y-W.H(B.s,B.u))/Math.max(1,-B.vy*.3)):0;joint.ex+=(near-joint.ex)*Math.min(1,d*10);joint.tk+=((air?Math.min(1,(Math.abs(B.wp)*1.1+Math.abs(B.wy)*.75)/5)*(1-near):0)-joint.tk)*Math.min(1,d*8);{let p=0;if(g8()){for(const r of W.near)if(r.lip){const x=r.s+r.lip-B.s;if(x>0&&x<7)p=Math.max(p,ss(6.5,2.6,x)*ss(.1,1.3,x))}if(IN.cg)p=Math.max(p,.35+Math.min(.65,IN.ch*1.5))}joint.pl+=(p-joint.pl)*Math.min(1,d*13);joint.pd+=((B.pk?1:0)-joint.pd)*Math.min(1,d*6)}joint.lk+=((air?clamp(B.wy*.2,-.95,.95):-B.st*.3)-joint.lk)*Math.min(1,d*9)}}
/* Zielhaltung je Trick: b Bike-Drehung und Versatz, h Hüfte, s Schultern, t Oberkörper drehen und kippen, e Kopf, c Lenker, f Füße rechts und links, m Hände rechts und links */
const PT=[
 {b:[-0.12,0,0,0,0.1,0.03],h:[0,1.42,-0.36],s:[0,1.8,0.03],t:[-.3,0],e:[.42,-.35,0],f:[[-0.17,0.98,-0.02],[0.2,0.9,-0.16]]},
 {b:[-0.22,0,0,0,0.22,-0.1],h:[0,1.3,-0.47],s:[0,1.78,-0.12],t:[0,0],e:[.38,0,0]},
 {b:[0.353,0,0,0,0.05,0.24],h:[0,1.63,-0.56],s:[0,1.54,0.04],t:[0,0],e:[-.6,0,0],f:[[-0.075,1.74,-1.44],[0.075,1.7,-1.46]],toe:1},
 {b:[-0.62,0,0,0,0.38,-0.275],h:[0,1.4,-0.42],s:[0,1.687,0.085],t:[0,0],e:[-.32,0,0],m:[[-.86,1.86,-.12],[.86,1.86,-.12]]},
 {b:[0.28,1.25,-0.94,0.157,0.23,-0.06],h:[-0.267,1.32,-0.16],s:[-0.03,1.74,0.1],t:[.35,-.12],e:[.1,-.55,.1],c:-.9},
 {b:[-0.2,0,0,0,0.02,0.04],h:[0,1.4,-0.342],s:[0,1.72,0],t:[0,0],e:[-.05,0,0],f:[[-0.93,1.24,-0.02],[0.93,1.24,-0.02]]},
 {b:[-0.225,0.5,1.41,-0.15,0.32,-0.08],h:[0.17,1.42,-0.34],s:[0.01,1.68,0.16],t:[-.35,.14],e:[.1,.5,-.12],c:.5},
 {b:[-0.09,0.26,-0.4,0.06,0.13,-0.02],h:[-0.13,1.34,-0.38],s:[0.07,1.727,-0.062],t:[.3,.06],e:[.05,-.3,.05],f:[null,[-0.66,1.26,0.28]]},
 {b:[0.167,0,0,0,-0.017,0.1],h:[0.06,1.7,-0.44],s:[0.02,1.72,0.1],t:[.12,-.05],e:[-.35,-.15,0],f:[[0.3,2.02,-1.06],[-0.27,1.84,-1.13]],toe:1}];
const AQ=new THREE.Quaternion,AQ2=new THREE.Quaternion;
function pose(dt=0){animate(dt);const fk=B.g&&B.fk&&!B.dead,sg=fk?-1:1,a=n=>B.tw[n],g=B.g,q=B.sq,gar=mode==='garage',sum=(k,i)=>{let v=0;for(let n=0;n<9;n++)if(PT[n][k])v+=a(n)*(k==='c'?PT[n].c:PT[n][k][i]||0);return v},all=clamp(B.tw.reduce((x,y)=>x+y,0),0,1);
 const bob=g&&!B.done&&!fk&&!gar?Math.sin(B.ped*2)*.016*joint.pd:0,tw=B.wa,bs=B.ba,qF=q-B.dv*.9,qR=q+B.dv*.7,th=clamp((qR-qF)*.35,-.14,.14),bo=g||B.dead?0:Math.sin(Math.min(1,B.air/.7)*PI)*(1-all);
 bk.rotation.order='YXZ';bk.rotation.set(sum('b',0)-bo*.1,sum('b',1),sum('b',2));bk.position.set(-HD[0],-HD[1],-HD[2]).applyQuaternion(bk.quaternion).add(v1.set(HD[0]+sum('b',3),HD[1]+sum('b',4)+a(8)*SEAT.low+joint.tk*.09+bo*.07,HD[2]+sum('b',5)));
 /* Rahmen und Lenker drehen um die echte Lenkachse */
 frm.quaternion.setFromAxisAngle(AX,tw).multiply(AQ.setFromAxisAngle(v0.set(1,0,0),th));bar.quaternion.setFromAxisAngle(AX,bs-(g?B.st*.3*sg:0)+sum('c',0));
 const cF=-qF*.35/AX.y,cR=-qR*.35;frm.position.y=HD[1]+qF*.35;bar.position.y=HD[1]+qF*.35;wf.position.copy(AXF).addScaledVector(AX,cF);wr.position.copy(AXR);wr.position.y+=cR+th*-.9;sw.rotation.x=(cR+th*-.9)/SWL;wrw.rotation.x=wfw.rotation.x=B.wh;crank.rotation.x=B.ped;bk.updateMatrix();frm.updateMatrix();bar.updateMatrix();crank.updateMatrix();
 const pl=joint.pl,c=g?(IN.y>.4&&mode==='play'&&!fk?-.13:0)-pl*.2:.02,hip=V(0,1.19+q*1.1+c+bob-joint.tk*.13+joint.ex*.12,-.44-B.dv*.5-joint.tk*.05-pl*.09),sh=V(0,1.57+q*.95+c*1.05+bob*.5-joint.tk*.12+joint.ex*.1,.05-B.dv*.25+pl*.03),L=(v,x,y,w,k)=>v.lerp(V(x,y,w),k);
 if(g){hip.x=-B.rol*sg*.24;sh.x=-B.rol*sg*.05}
 for(let n=0;n<9;n++){const w=a(n);if(Math.abs(w)>.001){L(hip,...PT[n].h,w);L(sh,...PT[n].s,w)}}
 if(!joint.on||B.dead||gar){joint.h.copy(hip);joint.s.copy(sh);joint.hv.set(0,0,0);joint.sv.set(0,0,0);joint.on=1}else{const n=Math.ceil(dt*120),d=n?dt/n:0;for(let i=0;i<n;i++)for(const[p,v,t,w]of[[joint.h,joint.hv,hip,19],[joint.s,joint.sv,sh,16]])for(const k of['x','y','z'])[p[k],v[k]]=spr(p[k],v[k],t[k],w,.76,d)}
 hip.copy(joint.h);sh.copy(joint.s);
 /* Schultern drehen gegen das Bike und in die Kurve */
 const ty=sum('t',0)+joint.lk*.6*sg-(g?B.st*.22*sg:0),tr=sum('t',1)+(g?-B.rol*.3*sg:joint.lk*.12);AQ.setFromEuler(new THREE.Euler(0,ty,tr,'YXZ'));
 const hd=sh.clone().add(V(-tr*.1,.2,.095));segm(MP.t,hip,sh);AQ2.setFromAxisAngle(UP,ty*.6);MP.t.quaternion.multiply(AQ2);MP.t.scale.x=1.1;MP.t.scale.z=.84;MP.hip.position.copy(hip);MP.hip.quaternion.copy(MP.t.quaternion);MP.sh.position.copy(sh);MP.sh.quaternion.copy(AQ).multiply(MP.t.quaternion);segm(MP.nk,sh,hd);MP.hd.position.copy(hd);
 MP.hd.rotation.set(.06+joint.ex*.2+pl*-.06+sum('e',0),sum('e',1)+joint.lk*sg+(fk?1.5:0),sum('e',2)+B.rol*sg*.3,'YXZ');poseX(hip,sh);
 const sg8=ss(.08,.92,a(8));
 for(const i of[0,1]){const s=i?1:-1,gp=V(s*.335,.15,-.012).applyMatrix4(bar.matrix).applyMatrix4(bk.matrix);let open=0;
  for(let n=0;n<9;n++)if(PT[n].m){const w=clamp(a(n),0,1.05);if(w>.001){L(gp,...PT[n].m[i],w);gp.z+=Math.sin(clamp(w,0,1)*PI)*.12;open=Math.max(open,w)}}
  /* Barspin: eine Hand wirft, die andere fängt */{const w=clamp(a(1),0,1);if(w>.001)L(gp,s*(i?.42:.56),i?1.5:1.62,i?.4:.26,w*.94)}
  /* Seat Grab: rechte Hand geht im Bogen an den Sattel */const sb=i?0:sg8;if(sb>0){gp.lerp(SEAT.clone().applyMatrix4(frm.matrix).applyMatrix4(bk.matrix),sb);gp.x-=Math.sin(sb*PI)*.2}
  const S0=V(s*.19,-.005,0).applyQuaternion(AQ).add(sh);S0.y-=.07*sb;S0.z-=.06*sb;const el=ik(S0,gp,.365,V(s,(g?.12:-.1)+open*.5+sb*.1-a(2)*.3,-.45-sb*.4));segm(MP['ua'+i],S0,el);segm(MP['la'+i],el,gp);MP['ha'+i].position.copy(gp);MP['ha'+i].quaternion.copy(MP['la'+i].quaternion);MP['de'+i].position.copy(S0);MP['el'+i].position.copy(el);
  const pd=V(s*.165,.045,s*-.165);pd.applyMatrix4(crank.matrix).applyMatrix4(frm.matrix);const o=clamp(a(0),0,1);pd.applyMatrix4(bk.matrix);if(o>.001)L(pd,...PT[0].f[i],Math.min(1,o*1.6));let toe=0;
  for(let n=1;n<9;n++){const f=PT[n].f&&PT[n].f[i],w=a(n);if(f&&Math.abs(w)>.001){L(pd,...f,w);if(PT[n].toe)toe+=w}}if(a(5)>.01||i&&a(7)>.01)pd.y-=Math.sin(clamp(a(5)+(i?a(7):0),0,1)*PI)*.1;
  const H0=hip.clone().add(V(s*.085,-.02,0).applyQuaternion(AQ2)),kn=ik(H0,pd,.46,V(s*(g?.3:.22)-s*a(1)*.3+s*a(5)*.3+s*a(8)*1.3,.25-a(8)*.6,1-a(8)*.7));segm(MP['th'+i],H0,kn);segm(MP['si'+i],kn,pd);MP['kn'+i].position.copy(kn);MP['fo'+i].position.copy(pd);MP['fo'+i].rotation.set(toe*1.25-a(5)*.35+(g?0:.12),s*.12+s*a(5)*.5,-s*a(5)*.5,'YXZ')}
 const lay=ss(0,1,B.la),E=[-B.pit*sg*(1-lay*.6)-lay*.22,B.yaw+B.rev+(fk?PI:0),0];
 if(B.dead){joint.on=0;root.position.copy(B.cb.p).add(V(0,.35,0));root.rotation.set(B.cb.a*.8,B.yaw,B.cb.a*.5,'YXZ');man.position.copy(B.cr.p);man.rotation.set(B.cr.a,B.yaw,.4,'YXZ');man.translateY(-.9);man.position.y+=.45}
 else for(const o of[root,man]){o.position.copy(B.P);o.position.y+=.0;o.rotation.set(E[0],E[1],-B.rol*sg+B.ls*lay*1.3,'YXZ');if(!g){/* um den Schwerpunkt drehen */o.position.y+=.95;o.translateY(-.95)}}
 const bl=B.safe>0&&crashes&&(T*10|0)%2;root.visible=man.visible=!bl&&mode!=='build'}

/* Himmel und Berge ziehen mit der Kamera mit */
const sky=new THREE.Group();SC.add(sky);const blob=new THREE.Mesh(new THREE.RingGeometry(.5,.68,36).rotateX(-PI/2),new THREE.MeshBasicMaterial({color:'#fff',transparent:true,opacity:.75,depthWrite:false,side:THREE.DoubleSide}));SC.add(blob);
const skyM=new THREE.ShaderMaterial({side:THREE.BackSide,depthWrite:false,uniforms:{uN:UN.uN,uT:UN.uT,top:{value:new THREE.Color},hor:{value:new THREE.Color},sc:{value:new THREE.Color},sd:{value:SUN},nt:{value:0}},vertexShader:'varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:`varying vec3 d;uniform sampler2D uN;uniform vec3 top,hor,sc,sd;uniform float uT,nt;void main(){vec3 v=normalize(d);float y=max(v.y,0.),s=max(dot(v,sd),0.);vec3 c=mix(hor,top,pow(smoothstep(.02,.5,y),.55));
 c+=sc*(pow(s,6.)*.16+pow(s,48.)*.35*(1.-nt*.5));vec2 p=v.xz/(y+.16);float a=texture2D(uN,p*.085+uT*.0011).a,b=texture2D(uN,p*.23-uT*.0016).a,k=a*.68+b*.32,m=smoothstep(.53,.68,k)*smoothstep(.06,.24,y);
 float l=smoothstep(.0,.2,k-(texture2D(uN,(p+sd.xz*.35)*.085+uT*.0011).a*.68+b*.32)+.1);vec3 cl=mix(mix(top,hor,.7)*1.05,mix(vec3(1.),sc,.35)*1.7,l)*mix(1.,.22,nt);c=mix(c,cl+sc*pow(s,12.)*.4,m*mix(.88,.5,nt));
 float r=mix(.99925,.9994,nt);c=mix(c,sc*mix(3.2,1.5,nt),smoothstep(r-.00025,r+.0001,s)*(1.-m*.7));gl_FragColor=vec4(c,1.);
 #include <tonemapping_fragment>
 #include <encodings_fragment>
 }`});
/* Zacken-Nadelbaum: Äste hängen, Spitzen sind heller (nachts verschneit) */
function pineTree(seed,c,snow,thin){const r=rnd(seed),L=[tube([0,-.4,0],[0,5.2,0],.2,'#4d3423',.05)],p=[],n=[],k=[],N=14,lay=9,dk=mixc(c[1],'#0b1410',.62),lt=mixc(c[0],'#ffffff',.1),sn=col('#e4eeff');
 for(let i=0;i<lay;i++){const q=i/(lay-1),y=1.15+q*4.5,R0=mix(thin?1.45:1.85,.3,Math.pow(q,.85))*(.92+r()*.16),h=1.05-q*.25,o=r()*TAU,tip=[],top=[0,y+h*.75,0];for(let j=0;j<N;j++){const a=o+j/N*TAU+(r()-.5)*.12,w=j%2?R0*.62:R0*(.88+r()*.24);tip.push([Math.sin(a)*w,y-(j%2?-.12:.24+r()*.16),Math.cos(a)*w])}
  for(let j=0;j<N;j++){const A=tip[j],B2=tip[(j+1)%N],C1=j%2?[dk,lt]:[lt,dk];for(const[P,c1]of[[top,snow?sn:mixc(c[1],c[0],.35)],[A,snow&&j%2===0?sn:C1[0]],[B2,snow&&j%2?sn:C1[1]]]){p.push(...P);k.push(c1.r,c1.g,c1.b);const l=Math.hypot(P[0],P[2])||1;n.push(P[0]/l*.75,.66,P[2]/l*.75)}
   for(const P of[[0,y+.12,0],B2,A]){p.push(...P);const f=.5;k.push(dk.r*f,dk.g*f,dk.b*f);n.push(0,-1,0)}}}
 const t=merge(L);return join(t,p,n,k)}
/* Kaktus mit Rippen und Armen */
function cactus(c){const L=[],dk=mixc(c[1],'#12200f',.35),arm=(a,b,r)=>{L.push(tube(a,b,r,c[0],r*.94));const d=new V3(b[0]-a[0],b[1]-a[1],b[2]-a[2]).normalize();if(d.y>.9)for(let i=0;i<8;i++){const t=i/8*TAU,x=Math.cos(t)*r*.96,z=Math.sin(t)*r*.96;L.push(tube([a[0]+x,a[1],a[2]+z],[b[0]+x*.94,b[1],b[2]+z*.94],r*.14,dk))}};
 arm([0,-.4,0],[0,3.6,0],.34);L.push([sph(.32,12,8),c[0],[0,3.6,0]]);for(const[s,y,h,r]of[[1,1.5,1.5,.21],[-1,2.05,1.05,.18]]){arm([s*.2,y,0],[s*.95,y+.12,0],r);L.push([sph(r*1.02,10,8),c[0],[s*.95,y+.12,0]]);arm([s*.95,y+.12,0],[s*.95,y+h,0],r);L.push([sph(r*.96,10,8),c[0],[s*.95,y+h,0]],[sph(.075,8,6),'#e8508a',[s*.95,y+h+r*.95,0]])}
 L.push([sph(.1,8,6),'#e8508a',[.08,3.93,0]]);return merge(L)}
/* Laubbaum aus verbeulten Kronen */
function leafTree(seed,cs){const r=rnd(seed),L=[tube([0,-.4,0],[.1,2.4,0],.17,'#cfc4b4',.1),tube([.1,2.1,0],[.8,3.3,.3],.08,'#b9ad9c',.04),tube([.1,2.1,0],[-.7,3.4,-.2],.08,'#b9ad9c',.04)],p=[],n=[],k=[];
 for(let i=0;i<8;i++){const g=new THREE.IcosahedronGeometry(1,1),a=i/7*TAU,R0=i===7?0:.85+r()*.35,o=[Math.sin(a)*R0,3.2+(i===7?1.35:r()*1.1),Math.cos(a)*R0],s=.85+r()*.4,P=g.attributes.position,ca=col(cs[i%cs.length]),cb=mixc(cs[i%cs.length],'#1a120c',.6);for(let j=0;j<P.count;j++){const x=P.getX(j),y=P.getY(j),z=P.getZ(j),w=s*(.86+.2*Math.sin(x*7+i)*Math.sin(y*6)*Math.sin(z*8+i)+.1*Math.sin(x*13+z*11));p.push(o[0]+x*w,o[1]+y*w*.85,o[2]+z*w);n.push(x*.8,y*.8+.25,z*.8);const c=cb.clone().lerp(ca,clamp(.55+y*.5,0,1));k.push(c.r,c.g,c.b)}}
 return join(merge(L),p,n,k)}
const join=(g,p,n,k)=>{const o=geo([...g.attributes.position.array,...p],[...g.attributes.color.array,...k],[...g.attributes.normal.array,...n]);return o};
function clump(c,snow){const p=[],n=[],k=[],r=rnd(5),a=mixc(c[1],'#10180c',.45),b=mixc(c[2],'#ffffff',snow?.3:0);for(let i=0;i<9;i++){const t=r()*TAU,d=r()*.2,x=Math.sin(t)*d,z=Math.cos(t)*d,h=.24+r()*.3,w=.022+r()*.014,e=r()*TAU,q=.1+r()*.14,X=Math.cos(e)*w,Z=Math.sin(e)*w,m=[x+Math.sin(t)*q*.35,h*.6,z+Math.cos(t)*q*.35];const v=[[x-X,0,z-Z,0],[x+X,0,z+Z,0],[m[0]-X*.7,m[1],m[2]-Z*.7,.6],[m[0]+X*.7,m[1],m[2]+Z*.7,.6],[x+Math.sin(t)*q,h,z+Math.cos(t)*q,1]];for(const j of[0,1,2,2,1,3,2,3,4]){const V=v[j],cc=a.clone().lerp(b,V[3]);p.push(V[0],V[1],V[2]);n.push(0,1,0);k.push(cc.r,cc.g,cc.b)}}return geo(p,k,n)}
let thn='',TM,envT,pm;
/* Bergkette als Höhenfeld im Kreis, Licht und Schnee eingerechnet */
const h2=(x,y)=>{const n=Math.sin(x*127.1+y*311.7)*43758.5453;return n-Math.floor(n)},n2=(x,y)=>{const i=Math.floor(x),j=Math.floor(y),f=ss(0,1,x-i),g=ss(0,1,y-j);return mix(mix(h2(i,j),h2(i+1,j),f),mix(h2(i,j+1),h2(i+1,j+1),f),g)};
function massif(TM){const NA=420,NR=24,H=[],p=[],k=[],P=(i,j)=>{const a=i/NA*TAU,d=mix(500,830,j/NR);return[Math.sin(a)*d,H[j][(i+NA)%NA],Math.cos(a)*d]};
 for(let j=0;j<=NR;j++){H.push([]);for(let i=0;i<NA;i++){const a=i/NA*TAU,d=mix(500,830,j/NR),x=Math.sin(a)*d*.0062+40,z=Math.cos(a)*d*.0062+40;let v=0,w=1,A=1,f=1;for(let o=0;o<5;o++){const q=1-Math.abs(2*n2(x*f+o*9,z*f)-1);v+=q*q*A*w;w=clamp(q*q*1.4,0,1);A*=.5;f*=2.1}H[j].push(-70+ss(0,.55,j/NR)*v*175*(1-ss(.8,1,j/NR)*.45))}}
 const hz=col(TM.hor),rk=col(TM.m[0]),rl=col(TM.m[1]),sn=col(TM.m[2]),C=[],Nn=new V3,a1=new V3,a2=new V3,sc=col(TM.sun);for(let j=0;j<=NR;j++){C.push([]);for(let i=0;i<NA;i++){a1.set(...P(i+1,j)).sub(a2.set(...P(i-1,j)));const q=new V3(...P(i,Math.min(NR,j+1))).sub(a2.set(...P(i,Math.max(0,j-1))));Nn.crossVectors(a1,q).normalize();if(Nn.y<0)Nn.negate();const h=H[j][i],lx=new V3(-.75,.55,-.2).normalize(),li=clamp(Nn.dot(lx),0,1),s=ss(-6,16,h-78-n2(i*.25,j*.8)*55)*ss(.3,.62,Nn.y+.12);const c=rk.clone().multiplyScalar(.6).lerp(rl,n2(i*.8,j*1.7)*.6).lerp(sn,s);c.multiplyScalar(.3+li*1.25);c.lerp(hz,clamp(.56-h*.0034,.1,.95));C[j].push(c)}}
 for(let j=0;j<NR;j++)for(let i=0;i<NA;i++)for(const[a,b]of[[0,0],[1,0],[0,1],[1,0],[1,1],[0,1]]){p.push(...P(i+a,j+b));const c=C[j+b][(i+a)%NA];k.push(c.r,c.g,c.b)}return geo(p,k)}
function setTheme(){const n=cur.len?cur.th:['alm','wald','cany','nacht'][Math.floor(B.s/700)%4];if(n===thn)return false;thn=n;TM=TH[n];while(sky.children.length){const c=sky.children[0];c.geometry.dispose();sky.remove(c)}
 const H0=col(TM.hor);SC.fog.color.copy(H0);SC.background=H0;hemi.color.copy(col(TM.night?'#8ea9ee':n==='wald'?'#ffd9c0':'#d8ecff'));hemi.groundColor.copy(col(TM.g[1])).multiplyScalar(.7);hemi.intensity=TM.night?.62:.72;sun.color.copy(col(TM.sun));sun.intensity=TM.night?1.05:2.1;fill.color.copy(H0);fill.intensity=TM.night?.3:.42;R.toneMappingExposure=TM.night?1.05:.86;
 TM.g.forEach((c,i)=>UN['g'+i].value.copy(col(c)));UN.t0.value.copy(col(TM.trail[0]));UN.t1.value.copy(col(TM.trail[1])).multiplyScalar(.82);UN.rk.value.copy(col(TM.rock));
 const U=skyM.uniforms;U.top.value.copy(col(TM.top));U.hor.value.copy(H0);U.sc.value.copy(col(TM.sun));U.nt.value=TM.night?1:0;
 const MB=new THREE.MeshBasicMaterial({vertexColors:true,fog:false,side:THREE.DoubleSide}),add=(g,o,m=MB)=>{const q=new THREE.Mesh(g,m);q.renderOrder=o;q.frustumCulled=false;sky.add(q)};add(sph(900,32,24),-9,skyM);
 if(pm===undefined)pm=new THREE.PMREMGenerator(R);if(envT)envT.dispose();{const e=new THREE.Scene;e.add(new THREE.Mesh(sph(50,24,16),skyM));envT=pm.fromScene(e,.02)}MR.envMap=envT.texture;MR.envMapIntensity=TM.night?.8:.7;MR.needsUpdate=true;
 if(TM.night){const r=rnd(3),st=[];for(let i=0;i<220;i++){const a=r()*TAU,e=.15+r()*1.1;st.push([box(1,1,1),'#e8efff',[Math.sin(a)*Math.cos(e)*860,Math.sin(e)*860,Math.cos(a)*Math.cos(e)*860],[r(),r(),0],Array(3).fill(1+r()*r()*3)])}add(merge(st),-8)}
 add(massif(TM),-7);
 /* bewaldete Rücken im Talnebel, Oberkante aus Baumspitzen */
 const p=[],cc=[];for(const[D,y,am,t]of[[470,-8,20,.6],[400,-34,17,.44],[330,-56,15,.32]]){const N=700,k=mixc(TM.pine[1],TM.hor,t),k3=mixc(TM.pine[0],TM.hor,t),k2=mixc(TM.pine[1],TM.hor,Math.min(.96,t+.32)),f=i=>{const a=i/N*TAU;return[Math.sin(a)*D,y+am*(Math.sin(a*5+D)+.6*Math.sin(a*13+1)+.25*Math.sin(a*31+D))+(i%2)*(3.5+h2(i%N,D)*6.5),Math.cos(a)*D]},w=(i,y2)=>[Math.sin(i/N*TAU)*D,y2,Math.cos(i/N*TAU)*D],tri=(...L)=>{for(const[q,c]of L){p.push(...q);cc.push(c.r,c.g,c.b)}};
  for(let i=0;i<N;i++){const lo=y-am*2-36,c=h2(i>>1,D+1)<.4?k3:k;tri([f(i),c],[f(i+1),c],[w(i+1,lo),k2]);tri([f(i),c],[w(i+1,lo),k2],[w(i,lo),k2]);tri([w(i,lo),k2],[w(i+1,lo),k2],[w(i+1,-420),k2]);tri([w(i,lo),k2],[w(i+1,-420),k2],[w(i,-420),k2])}}
 add(geo(p,cc),-6);
 pineG=[n==='cany'?cactus(TM.pine):pineTree(4,TM.pine,TM.night),n==='alm'?leafTree(8,['#6da83c','#8bbd4a','#558f38']):n==='cany'?leafTree(8,['#8a8f42','#a89a4a','#6f7d3a']):n==='wald'?leafTree(8,['#d9541e','#f0a024','#b8321c','#e8781e']):pineTree(9,TM.pine,1,1)];
 const dode=(s,x,y,z,a,e)=>{const g=new THREE.IcosahedronGeometry(s,2),P=g.attributes.position;for(let i=0;i<P.count;i++){const v=new V3(P.getX(i),P.getY(i),P.getZ(i)),k=.78+n2(v.x*4/s+a*5+9,v.y*3/s+v.z*3/s+9)*.42;P.setXYZ(i,v.x*k,v.y*k*.85,v.z*k)}return[flat(g),e||TM.rock,[x,y,z],[a,a*2,0]]};
 const mo=TM.night?'#eef4ff':n==='cany'?'#e39a63':'#6d8a45';rockG=merge([dode(.68,0,.22,0,.4),dode(.34,.62,.08,.2,1),dode(.5,-.05,.42,-.02,.9,mixc(TM.rock,mo,TM.night?.85:.4))]);
 tuftG=clump(TM.g,TM.night);
 flowG=n==='wald'?merge([[new THREE.CircleGeometry(.09,5),'#fff',[0,.03,0],[-1.35,0,0],[1,1.4,1]]]):merge([...[0,1,2,3,4].map(i=>[new THREE.CircleGeometry(.045,5),'#fff',[Math.sin(i*TAU/5)*.05,.42,Math.cos(i*TAU/5)*.05],[-1.1,0,0]]),[sph(.026,6,4),'#ffd21f',[0,.435,0]],[cyl(.006,.008,.42,3),TM.g[1],[0,.2,0]]]);
 flowC=n==='wald'?['#d9541e','#f0a024','#a82a18','#f4c542']:['#ffffff','#ffe14a','#b77be8','#ff7fa8'];
 const c0c=SN.geometry.attributes.color,sc=n==='wald'?['#e8641e','#f2ab2c','#b03a1c']:n==='alm'?['#fffbe0']:n==='cany'?['#f3d3a4']:['#ffffff'];for(let i=0;i<c0c.count;i++){const c=col(sc[i%sc.length]);c0c.setXYZ(i,c.r,c.g,c.b)}c0c.needsUpdate=true;SN.material.size=n==='wald'?.15:n==='alm'||n==='cany'?.055:.1;SN.geometry.setDrawRange(0,n==='nacht'?600:n==='wald'?170:140);
 lamp.visible=!!TM.night;return true}
const lamp=new THREE.SpotLight('#ffeec2',2.6,34,.5,.65,1.2);lamp.visible=false;SC.add(lamp,lamp.target);
const mixc=(a,b,t)=>col(a).lerp(col(b),t);/* Reifenspuren: flache Streifen, die ältesten werden überschrieben */
const SKN=420,SK=new THREE.InstancedMesh(new THREE.PlaneGeometry(1,1).rotateX(-PI/2),new THREE.MeshBasicMaterial({color:col('#1d120a'),transparent:true,opacity:.2,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-4,polygonOffsetUnits:-4}),SKN),sk0=V(0,0,0),sk1=V(0,0,0),skQ=new THREE.Quaternion,skE=new THREE.Euler;SK.frustumCulled=false;SK.count=0;SK.renderOrder=1;SC.add(SK);let skN=0,skL=null;
function tracks(){if(!skN)SK.count=0;if(!B.g||B.dead||mode!=='play'&&mode!=='menu'){skL=null;return}W.pos(B.s,B.u,sk1);const dr=B.dr>0;const y=W.H(B.s,B.u)+.035;if(!skL){skL=sk0.set(sk1.x,y,sk1.z).clone();return}
 const dx=sk1.x-skL.x,dy=y-skL.y,dz=sk1.z-skL.z,l=Math.hypot(dx,dz);if(l<.3)return;if(l<2.5&&Math.abs(dy)<1.2){skE.set(-Math.atan2(dy,l),Math.atan2(dx,dz),0,'YXZ');skQ.setFromEuler(skE);const L=Math.hypot(l,dy);SK.setMatrixAt(skN%SKN,new THREE.Matrix4().compose(V(skL.x+dx/2,skL.y+dy/2,skL.z+dz/2),skQ,V(dr?.24:.085,1,L)));skN++;SK.count=Math.min(skN,SKN);SK.instanceMatrix.needsUpdate=true}skL.set(sk1.x,y,sk1.z)}
/* Geist der Bestzeit: fünf Punkte je Sekunde mit Ort, Höhe und Drehung */
let REC=[],GH=null,ghM=null,ghI=0;const GHS=(()=>{try{return JSON.parse(localStorage.getItem('bergab3dg'))||{}}catch(e){return{}}})();if(GHS.day!==TR[5].day){delete GHS[5];GHS.day=TR[5].day}
const ghMat=new THREE.MeshBasicMaterial({color:col('#27b8ff'),transparent:true,opacity:.6});
function ghostOn(t){if(ghM){SC.remove(ghM);ghM=null}const i=TR.indexOf(t);GH=S.set.ghost&&t.len&&GHS[i]||null;ghI=0;if(!GH)return;pose(0);ghM=new THREE.Group();for(const o of[root,man]){const c=o.clone(true);c.position.set(0,0,0);c.rotation.set(0,0,0);c.visible=true;c.traverse(m=>{if(m.isMesh){m.material=ghMat;m.castShadow=m.receiveShadow=false}});ghM.add(c)}ghM.rotation.order='YXZ';SC.add(ghM)}
function recG(){if(cur.len&&!cur.map&&!B.done)while(REC.length/5<=time*5)REC.push(Math.round(B.s*20),Math.round(B.u*20),Math.round(B.y*20),Math.round(wrap(B.yaw)*50),Math.round(B.pit*50))}
function saveG(i){GHS[i]=REC;try{localStorage.setItem('bergab3dg',JSON.stringify(GHS))}catch(e){}}
function ghostMove(){if(!ghM)return;const n=GH.length/5,f=time*5,i=Math.min(n-2,f|0),t=Math.min(1,f-i),g=k=>mix(GH[i*5+k],GH[i*5+5+k],t);if(n<3||mode==='menu'){ghM.visible=false;return}const s=g(0)/20;ghM.visible=f<n-1&&Math.abs(s-B.s)<140&&Math.abs(GH[i*5+5]-GH[i*5])<120;W.pos(s,g(1)/20,ghM.position);ghM.position.y=g(2)/20;const a=GH[i*5+3]/50,b=GH[i*5+8]/50,p=GH[i*5+4]/50,q=GH[i*5+9]/50;ghM.rotation.set(-(p+wrap(q-p)*t),a+wrap(b-a)*t,0,'YXZ');ghMat.opacity=mix(.12,.62,ss(.5,3.5,Math.abs(s-B.s)))}
/* Vorsprung gegenüber dem Geist an derselben Stelle */
function ghostGap(){if(!GH)return null;const n=GH.length/5,s=B.s*20;while(ghI<n-2&&GH[ghI*5+5]<s)ghI++;while(ghI>0&&GH[ghI*5]>s)ghI--;const a=GH[ghI*5],b=GH[ghI*5+5];return time-(ghI+clamp((s-a)/Math.max(1,b-a),0,1))/5}
let pineG=[],rockG,tuftG,flowG,flowC=[];

/* ---------- Gelände in Stücken ---------- */
const CH=40,chunks=new Map(),US=[];for(let u=-72;u<=72;){US.push(u);const v=Math.abs(u+.01);u+=v>42?15:v>22?4:v>9?2.6:v>7?1.2:1;if(Math.abs(u)<.4)u=0}
const coinG=(()=>{const L=[[new THREE.TorusGeometry(.27,.07,6,16),'#ffc814'],[cyl(.1,.1,.09,10),'#ffe486',[0,0,0],[PI/2,0,0]]];for(let i=0;i<9;i++)L.push([box(.1,.13,.09),'#f0a800',[Math.cos(i*TAU/9)*.36,Math.sin(i*TAU/9)*.36,0],[0,0,i*TAU/9-PI/2]]);for(let i=0;i<3;i++)L.push([box(.05,.5,.05),'#ffc814',[0,0,0],[0,0,i*PI/3]]);return merge(L)})(),coinM=new THREE.MeshPhongMaterial({vertexColors:true,emissive:col('#7a5200'),specular:'#ffe9a0',shininess:60});
const logG=merge([[cyl(.27,.27,7,10),'#77492a',[0,.2,0],[0,0,PI/2]],[cyl(.2,.2,7.03,10),'#dba968',[0,.2,0],[0,0,PI/2]],[cyl(.08,.1,.5,6),'#77492a',[1.6,.5,.05],[.3,0,.3]]]);
const cowG=merge([[box(.75,.75,1.5),'#fff',[0,1,0]],[box(.77,.4,.5),'#4a2f22',[0,1.1,.2]],[box(.5,.3,.4),'#4a2f22',[.05,1.25,-.5]],[box(.42,.42,.5),'#4a2f22',[0,1.3,1]],[box(.3,.2,.14),'#f0b6a4',[0,1.2,1.28]],[box(.75,.1,.12),'#4a2f22',[0,1.42,.85]],[box(.14,.18,.14),'#ffc814',[0,.98,.82]],...[[-.25,-.6],[.25,-.6],[-.25,.6],[.25,.6]].map(a=>[box(.16,.7,.16),'#fff',[a[0],.35,a[1]]])]);
const hutG=merge([[box(5,2.8,6),'#7a4c2c',[0,1.2,0]],[box(5.1,.9,6.1),'#c9c4b8',[0,0,0]],[box(3.7,.2,7.2),'#8e2f22',[1.55,3.3,0],[0,0,-.6]],[box(3.7,.2,7.2),'#a93a29',[-1.55,3.3,0],[0,0,.6]],[cone(2.4,1.7,4),'#7a4c2c',[0,3.1,0],[0,PI/4,0],[1.4,1,1.65]],[box(.9,.8,.1),'#ffe08a',[-1.3,1.7,-3.03]],[box(.9,.8,.1),'#ffe08a',[1.3,1.7,-3.03]],[box(.9,1.7,.1),'#3a2417',[0,1.1,-3.03]],[box(.6,1.4,.6),'#c9c4b8',[1.4,4,1.2]]]);
const arrowG=merge([[box(.12,2.2,.12),'#8b949c',[0,.8,0]],[box(1.7,.9,.08),'#ffd21f',[0,1.9,0]],...[-.42,.18].flatMap(x=>[[box(.42,.13,.1),'#17150f',[x,2.04,0],[0,0,-.75]],[box(.42,.13,.1),'#17150f',[x,1.76,0],[0,0,.75]]])]);
const pv=V(0,0,0);
function chunk(c){const g=new THREE.Group(),s0=c*CH,p=[],nn=[],aT=[],ix=[],r=rnd(c*97+cur.seed),nu=US.length,row=[];
 for(let i=-1;i<=CH+1;i++){const s=s0+i,R0=[];for(const u of US){W.pos(s,u,pv);R0.push([pv.x,W.T(s,u)+(s<0?i*.01:0),pv.z])}row.push(R0)}
 const a1=V(0,0,0),a2=V(0,0,0);
 for(let i=0;i<=CH;i++)for(let j=0;j<nu;j++){const P=row[i+1][j],k=W.lerp(W.K,s0+i);p.push(...P);const w=row[i+2][j],q=row[i][j],l=row[i+1][Math.min(nu-1,j+1)],o=row[i+1][Math.max(0,j-1)];a1.set(w[0]-q[0],w[1]-q[1],w[2]-q[2]);a2.set(l[0]-o[0],l[1]-o[1],l[2]-o[2]);a1.cross(a2).normalize();if(a1.y<0)a1.negate();nn.push(a1.x,a1.y,a1.z);aT.push(US[j],3.5+(k*US[j]<0?1.6*Math.min(1,Math.abs(k)*60):0));
  if(i<CH&&j<nu-1){const A=i*nu+j,B2=A+1,C=A+nu,D=C+1;ix.push(A,C,B2,B2,C,D)}}
 const tg=new THREE.BufferGeometry();tg.setAttribute('position',new THREE.Float32BufferAttribute(p,3));tg.setAttribute('normal',new THREE.Float32BufferAttribute(nn,3));tg.setAttribute('aT',new THREE.Float32BufferAttribute(aT,2));tg.setIndex(ix);
 const tm=mesh(tg,MGd,0);g.add(tm);g.userData.own=[tg];
 /* Bäume, Gras, Steine */
 const m4=new THREE.Matrix4,qq=new THREE.Quaternion,inst=(G0,n,f,sh,mt=MV,cv)=>{const M=new THREE.InstancedMesh(G0,mt,n),K0=new THREE.Color;M.castShadow=!!sh;M.receiveShadow=true;M.frustumCulled=false;for(let i=0;i<n;i++){const[s,u,k,y]=f(i);W.pos(s,u,pv);pv.y=W.T(s,u)-.08;qq.setFromAxisAngle(UP,y||r()*TAU);m4.compose(pv,qq,V(k,k*(.9+r()*.3),k));M.setMatrixAt(i,m4);if(cv)M.setColorAt(i,cv(K0))}g.userData.own.push(M);g.add(M);return M};
 const fin=W.fin||1e9,tr=s0>fin+30?0:1;
 for(const v of[0,1])inst(pineG[v],v?(TM.night?17:12):30,()=>{const s=s0+r()*CH,u=(r()<.5?-1:1)*(8.8+Math.pow(r(),.8)*25),k=.75+r()*.75;if(tr&&!c0.has(c))W.ob.push({t:'tree',s,u,r:.55*k+.15,h:5});return[s,u,k]},1,MT,K=>{const q=.78+r()*.4;return K.setRGB(q*(.92+r()*.16),q,q*(.9+r()*.16))});
 inst(rockG,7,()=>{const s=s0+r()*CH,u=(r()<.5?-1:1)*(6.6+r()*20),k=.6+r()*1.2;if(!c0.has(c))W.ob.push({t:'st',s,u,r:.55*k,h:.6*k});return[s,u,k]},1);
 /* eigener Zufall fürs Gras, damit die Grafikstufe keine Hindernisse verschiebt */
 {const r2=rnd(c*31+7),q=GF[gq].g,gm=inst(tuftG,Math.round(1500*q*(TM.night?.4:1)),()=>[s0+r2()*CH,(r2()<.5?-1:1)*(4.15+r2()*r2()*17),.65+r2()*.85,r2()*TAU+.01],0,MGr,K=>{const w=.8+r2()*.4;return K.setRGB(w*(.9+r2()*.25),w,w*.9)}),L=[gm];if(!TM.night)L.push(inst(flowG,Math.round((TM.cow?170:420)*Math.max(.4,q)),()=>{const u=TM.cow?4.5+r2()*r2()*17:1.6+r2()*13;return[s0+r2()*CH,(r2()<.5?-1:1)*u,(TM.cow?.75:.9)+r2()*.6,r2()*TAU+.01]},0,MGr,K=>K.copy(col(flowC[r2()*flowC.length|0]))));g.userData.gr=L}
 const ex=(G0,s,u,ry,k=1)=>{const m=mesh(G0);W.pos(s,u,pv);m.position.set(pv.x,W.T(s,u)-.05,pv.z);m.rotation.y=W.lerp(W.A,s)+ry;m.scale.setScalar(k);g.add(m);return m};
 if(r()<.42&&c>0){const s=s0+20,u=(r()<.5?-1:1)*(19+r()*5);ex(hutG,s,u,(u>0?-1:1)*(PI/2+.5)+PI)}
 if(TM.cow)for(let i=0;i<2;i++)if(r()<.6){const s=s0+r()*CH,u=(r()<.5?-1:1)*(7+r()*4);ex(cowG,s,u,r()*TAU);if(!c0.has(c))W.ob.push({t:'cow',s,u,r:1,h:1.6})}
 c0.add(c);
 for(const o of W.ob){if(o.s<s0||o.s>=s0+CH)continue;
  if(o.t==='coin'&&!o.hit){const m=new THREE.Mesh(coinG,coinM);W.pos(o.s,o.u,m.position);m.position.y=o.f??W.H(o.s,o.u,1)+.9;m.rotation.y=o.s;o.mesh=m;g.add(m)}
  if(o.t==='log')ex(logG,o.s,0,0);if(o.t==='rock')ex(rockG,o.s,o.u,o.k*6,1.15);if(o.t==='arrow'){const m=ex(arrowG,o.s,o.u,PI,1);if(o.g>0)m.rotation.set(0,m.rotation.y,0),m.scale.x=-1;m.material=MD}}
 for(const q of W.ramps)if(q.s>=s0&&q.s<s0+CH){for(const[G1,M1]of rampG(q)){const m=mesh(G1,M1);g.userData.own.push(G1);g.add(m)}}
 if(W.fin>=s0&&W.fin<s0+CH){gate(g,W.fin)}if(c===0)gate(g,12);
 SC.add(g);chunks.set(c,g)}
const c0=new Set();
function gate(g,s){const L=[tube([-5,-1,0],[-5,5,0],.16,'#d9281e'),tube([5,-1,0],[5,5,0],.16,'#d9281e')];for(let i=0;i<20;i++)for(let j=0;j<3;j++)L.push([box(.5,.42,.12),(i+j)%2?'#17150f':'#fff',[-4.75+i*.5,4.9-j*.42,0]]);const m=mesh(merge(L));W.pos(s,0,m.position);m.position.y=W.T(s,0);m.rotation.y=W.lerp(W.A,s);g.userData.own.push(m.geometry);g.add(m)}
function rampG(q){const p=[],c=[],tp=[],tt=[],n=Math.round((q.e-q.s)/.5),pt3=(s,u,y)=>{W.pos(s,u,pv);return[pv.x,y,pv.z]},quad=(a,b,d,e,k)=>{p.push(...a,...b,...d,...a,...d,...e);k=col(k);for(let i=0;i<6;i++)c.push(k.r,k.g,k.b)},w=q.w,wood=q.wood,D=TM.trail;
 const E=[];for(let i=0;i<=n;i++){const s=q.s+(q.e-q.s)*i/n,y=W.y0(s)+q.p(s-q.s)+.03;E.push({s,y,l:pt3(s,w,y),r:pt3(s,-w,y),L:pt3(s,w+(wood?0:.9),Math.min(y,W.T(s,w)-.3)),R:pt3(s,-w-(wood?0:.9),Math.min(y,W.T(s,-w)-.3))})}
 for(let i=0;i<n;i++){const a=E[i],b=E[i+1],lp=q.lip&&Math.abs((a.s+b.s)/2-q.s-q.lip+.3)<.3;if(!wood&&!lp){for(let j=0;j<6;j++){const u0=mix(w,-w,j/6),u1=mix(w,-w,(j+1)/6),A=pt3(a.s,u0,a.y),D2=pt3(a.s,u1,a.y),E2=pt3(b.s,u1,b.y),F=pt3(b.s,u0,b.y);for(const[P,u]of[[A,u0],[D2,u1],[F,u0],[D2,u1],[E2,u1],[F,u0]]){tp.push(...P);tt.push(u,w+1.6)}}}else quad(a.r,a.l,b.l,b.r,lp?'#fff':wood?(i%2?'#c08a55':'#a8713e'):D[0]);const k=wood?'#7d4e28':mixc(D[1],'#3a2416',.4);quad(a.l,a.L,b.L,b.l,k);quad(a.r,b.r,b.R,a.R,k)}
 for(const e of[E[0],E[n]])if(e.y-W.y0(e.s)>.3){quad(e.l,e.r,e.R,e.L,wood?'#6a4020':mixc(D[1],'#3a2416',.55));/* rote Kante als Warnung */if(e===E[0])quad(e.l,e.r,pt3(e.s-.02,-w,e.y-.28),pt3(e.s-.02,w,e.y-.28),'#d9281e')}
 const out=[[geo(p,c),MD]];if(tp.length){const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(tp,3));g.setAttribute('aT',new THREE.Float32BufferAttribute(tt,2));g.computeVertexNormals();out.push([g,MGd])}return out}
function drop(c){const g=chunks.get(c);g.userData.own.forEach(x=>x.dispose());SC.remove(g);chunks.delete(c)}
function clearWorld(){for(const c of[...chunks.keys()])drop(c);c0.clear()}
function stream(one){const a=Math.max(0,Math.floor((B.s-(mode==='build'?70:30))/CH)),z=Math.min(Math.floor((W.n-2)/CH)-1,Math.floor((B.s+250)/CH));for(const c of[...chunks.keys()])if(c<a||c>z){drop(c);if(!cur.len)W.ob=W.ob.filter(o=>o.s>B.s-70)}for(let c=a;c<=z;c++)if(!chunks.has(c)){chunk(c);if(one)return}}

/* Staub, Konfetti, Schnee */
const softT=(()=>{const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d'),g=x.createRadialGradient(32,32,0,32,32,32);g.addColorStop(0,'#fff');g.addColorStop(.35,'#ffffffb0');g.addColorStop(1,'#fff0');x.fillStyle=g;x.fillRect(0,0,64,64);return new THREE.CanvasTexture(c)})();
const PN=150,PM=new THREE.InstancedMesh(new THREE.PlaneGeometry(2.6,2.6),new THREE.MeshBasicMaterial({map:softT,transparent:true,opacity:.62,depthWrite:false}),PN),pa=[];PM.frustumCulled=false;PM.count=PN;for(let i=0;i<PN;i++){PM.setColorAt(i,col('#fff'))}SC.add(PM);let pi=0;
function puff(n,v,conf){if(mode==='sim')return;if(!conf)n=Math.ceil(n*1.4);for(let i=0;i<n;i++){const k=pi++%PN,f=conf?6:-.7;pa[k]={p:V(B.P.x+Math.sin(B.yaw)*f+(Math.random()-.5)*(conf?8:.4),B.P.y+(conf?3+Math.random()*3:.1),B.P.z+Math.cos(B.yaw)*f+(Math.random()-.5)*(conf?8:.4)),v:V((Math.random()-.5)*v,Math.random()*v,(Math.random()-.5)*v).add(V(Math.sin(B.ph)*B.v*.25,0,Math.cos(B.ph)*B.v*.25)),l:conf?2:.6,t:0,r:conf?.1:.1+Math.random()*.12};PM.setColorAt(k,col(conf?['#d9281e','#ffd21f','#fff','#1769d1'][i%4]:TM.dust))}PM.instanceColor.needsUpdate=true}
const SN=new THREE.Points(new THREE.BufferGeometry().setAttribute('position',new THREE.Float32BufferAttribute(Array.from({length:1800},()=>Math.random()*40),3)),new THREE.PointsMaterial({map:softT,vertexColors:true,size:.09,transparent:true,opacity:.9,depthWrite:false}));SN.geometry.setAttribute('color',new THREE.Float32BufferAttribute(new Float32Array(1800).fill(1),3));SN.frustumCulled=false;SC.add(SN);
const mm=new THREE.Matrix4,qi=new THREE.Quaternion;
/* Helmkamera: sitzt am Kopf, dreht bei Flips und Spins mit und zeigt Lenker und Hände */
const hcQ=new THREE.Quaternion,hcT=new THREE.Quaternion,hcE=new THREE.Euler;let hcOn=0;
/* Blick je Trick: [runter, zur Seite (+ links), Neigung, Kamera hoch, Kamera zurück] */
const HL=[[.3,-.5,.1,.06,.05],[.22,0,0,.02,.02],[.18,0,0,.04,.1],[-.22,0,0,.04,.05],[.2,-.5,.12,.06,.06],[.34,0,0,.05,.12],[.3,-.3,.1,.3,-.04],[.24,.3,-.05,.04,.08],[.46,-.25,.08,.16,.2]],HS=[0,0,0,0,0],HV=[0,0,0,0,0];
function helmCam(dt){const on=S.set.cam===3&&!B.dead&&(mode==='play'||mode==='pause'||mode==='end');for(const k of['hd','nk','t','sh','ex','cape'])if(MP[k])MP[k].visible=!on;if(MP.de0)MP.de0.visible=MP.de1.visible=!on;const nr=on?.04:.1;if(CA.near!==nr)CA.near=nr;if(!on){hcOn=0;return}
 man.visible=root.visible=true;man.updateMatrixWorld(true);{const T=[0,0,0,0,0],wt=calm?.4:1,h=Math.min(dt,.033);if(!B.g){for(let n=0;n<9;n++)for(let q=0;q<5;q++)T[q]+=HL[n][q]*B.tw[n]*wt;/* Flip: Landung suchen, Spin: über die Schulter schauen */T[0]-=clamp(B.wp*.09,-.25,.42)*wt;T[1]+=clamp(B.wy*.07,-.4,.4)*wt}else T[0]+=joint.pl*.08;
  for(let q=0;q<5;q++){if(!hcOn){HS[q]=T[q];HV[q]=0}HV[q]+=((T[q]-HS[q])*70-HV[q]*15)*h;HS[q]+=HV[q]*h}}
 hcT.setFromEuler(hcE.set((pt?.68:.54)+HS[0],joint.lk*.35+HS[1]+(B.g&&B.fk?1.2:0),HS[2],'YXZ')).multiply(AQ.setFromAxisAngle(UP,PI));hcT.premultiply(man.quaternion);
 if(!hcOn)hcQ.copy(hcT);else hcQ.slerp(hcT,Math.min(1,dt*(calm?6:15)));hcOn=1;CA.position.copy(MP.hd.position).add(v0.set(0,.13+HS[3],-.2-HS[4])).applyMatrix4(man.matrixWorld);for(const i of[0,1]){/* Ärmel bis hinter die Kamera führen, damit kein Ende im Bild steht */const el=MP['el'+i].position,S=new V3(0,-.3,.55).applyQuaternion(hcQ).applyQuaternion(AQ.copy(man.quaternion).invert());S.add(MP.hd.position);S.x+=i?.42:-.42;S.y+=.13+HS[3];S.z-=.2+HS[4];segm(MP['ua'+i],S,el);MP['de'+i].visible=false}
 if(cam.k>.02&&!calm)CA.position.y+=(Math.random()-.5)*cam.k*.08;if(B.g)CA.position.y=Math.max(CA.position.y,W.H(B.s,B.u)+.5);CA.quaternion.copy(hcQ);CA.fov=(pt?98:76)+clamp(B.v-6,0,12)*.7}
function draw(dt){if(MP.t&&MP.t.material.envMap!==MR.envMap)for(const o of[root,man])o.traverse(q=>{const m=q.material;if(m&&m.map&&m.isMeshStandardMaterial){m.envMap=MR.envMap;m.envMapIntensity=MR.envMapIntensity;m.needsUpdate=true}});if(setTheme()){clearWorld0()}stream(1);pose(dt);tracks();ghostMove();
 for(let i=0;i<PN;i++){const q=pa[i];if(!q||(q.t+=dt)>q.l){mm.makeScale(0,0,0)}else{q.v.y-=(q.l>1?3:4)*dt;q.p.addScaledVector(q.v,dt);const k=q.r*(1+(q.l>1?0:q.t*3))*(1-q.t/q.l);mm.compose(q.p,qi,V(k,k,k))}PM.setMatrixAt(i,mm)}PM.instanceMatrix.needsUpdate=true;
 const F=B.dead?B.cr.p:B.P;for(const o of W.ob)if(o.mesh&&!o.hit)o.mesh.rotation.y=T*2.5+o.s;
 cam.yaw+=wrap(B.ph-cam.yaw)*Math.min(1,dt*3.6);cam.y+=(F.y-cam.y)*Math.min(1,dt*(B.g?11:7));{const m=mode==='play'&&!calm&&!B.dead?1:0;cam.r+=((B.g?-B.rol*.2:-B.wy*.022)*m-cam.r)*Math.min(1,dt*3.5);cam.x+=((B.g?B.st*.55:-B.wy*.07)*m-cam.x)*Math.min(1,dt*2.6);cam.dv+=(-cam.d*120-cam.dv*13)*dt;cam.d=clamp(cam.d+cam.dv*dt,-.4,.4);cam.t+=((B.g?0:1)*m-cam.t)*Math.min(1,dt*2.2)}cam.k*=Math.exp(-dt*7);
 const menuV=mode==='menu',FS=innerHeight,FW=innerWidth;if(mode==='build'||mode==='garage')CA.setViewOffset(FW,FS,pt?0:FW*.23,pt?FS*(mode==='build'?.23:.2):0,FW,FS);else if(CA.view&&CA.view.enabled)CA.clearViewOffset();cam.o+=dt*.16;const ya=cam.yaw+(menuV?PI+.75+Math.sin(cam.o)*.7:0),d=menuV?(pt?7.2:5.2):(pt?5.3:4.9)+([-.9,0,1.6][S.set.cam]||0),hh=menuV?1.5:2.25+([-.35,0,.7][S.set.cam]||0),air=B.g?0:Math.min(1,B.air*1.5)*.7;
 CA.position.set(F.x-Math.sin(ya)*(d+air+cam.t*.5)-Math.cos(ya)*cam.x,cam.y+hh+air*.5+cam.d-(menuV?0:.18)+cam.t*.25,F.z-Math.cos(ya)*(d+air+cam.t*.5)+Math.sin(ya)*cam.x);
 const a=W.lerp(W.A,B.s),dx=CA.position.x-B.P.x,dz=CA.position.z-B.P.z,gy=W.H(B.s+dx*Math.sin(a)+dz*Math.cos(a),B.u+dx*Math.cos(a)-dz*Math.sin(a));if(CA.position.y<gy+1)CA.position.y=gy+1;
 if(cam.k>.02&&!calm){CA.position.x+=(Math.random()-.5)*cam.k*.3;CA.position.y+=(Math.random()-.5)*cam.k*.3}
 const ah=menuV?0:3.2;CA.lookAt(F.x+Math.sin(cam.yaw)*ah,cam.y+(menuV?(pt?-.65:.9):pt?.55:.75),F.z+Math.cos(cam.yaw)*ah);if(!menuV&&cam.r)CA.rotateZ(cam.r);
 cam.fov+=((pt?70:58)+(menuV?0:clamp(B.v-6,0,12)*1.5)-cam.fov)*Math.min(1,dt*3);CA.fov=cam.fov;helmCam(dt);if(mode==='build')buildCam(F,dt);if(mode==='garage')garageCam(F);CA.updateProjectionMatrix();
 sky.position.copy(CA.position);sun.target.position.set(F.x+Math.sin(B.ph)*12,F.y-2,F.z+Math.cos(B.ph)*12);sun.position.copy(sun.target.position).addScaledVector(SUN,70);fill.target.position.copy(F);fill.position.copy(CA.position).add(V(0,3,0));if(lamp.visible){lamp.position.set(B.P.x+Math.sin(B.yaw)*.6,B.P.y+1.7,B.P.z+Math.cos(B.yaw)*.6);const m=Math.tan(clamp(B.pit,-1,1));lamp.target.position.set(B.P.x+Math.sin(B.yaw)*9,B.P.y+m*9+.1,B.P.z+Math.cos(B.yaw)*9)}
 UN.uT.value=T;qi.copy(CA.quaternion);for(const[c,g]of chunks){const d=Math.max(c*CH-B.s,B.s-c*CH-CH);for(const q of g.userData.gr)q.visible=d<GF[gq].v}
 blob.visible=!B.g&&!B.dead&&B.air>.15&&!menuV;if(blob.visible){const h=W.H(B.s,B.u),m=clamp((W.H(B.s+.6,B.u)-W.H(B.s-.6,B.u))/1.2,-1,1);blob.position.set(B.P.x,h+.12,B.P.z);blob.rotation.set(-Math.atan(m),W.lerp(W.A,B.s),0,'YXZ')}
 {const P=SN.geometry.attributes.position,w=(v,c)=>((v-c+20)%40+40)%40+c-20;for(let i=0;i<SN.geometry.drawRange.count;i++){P.setXYZ(i,w(P.getX(i)+(TM.night?.4:.9)*dt*Math.sin(T*.8+i),CA.position.x),w(P.getY(i)-dt*(TM.cow?.12:TM.night?2:1.1),CA.position.y),w(P.getZ(i),CA.position.z))}P.needsUpdate=true}
 R.render(SC,CA)}
function clearWorld0(){for(const c of[...chunks.keys()])drop(c);stream()}
