/* ---------- Hot Shots, Bikepark Leogang ----------
   Belegt (Seiten des Bikeparks, Outdooractive, Trailforks, INSIDE Mountainbike, BIKE, Steffi Marth): 3,3 km, 352 Höhenmeter, 2,5 m breit, Start unter der Bergstation,
   Drop am Einstieg, großer Hip im oberen Teil, Tables, Wellen, Sharkfins, Wallrides, Northshores, Step-downs, große Anlieger, flache Absprünge, Ende am Flow Link.
   Geschätzt: genaue Reihenfolge und Maße der einzelnen Sprünge.
   D Drop, o Wellen, t Table, T großer Table, S Anlieger, h/H Hip, f Sharkfins, W Wallride, N Northshore, n Step-down */
Object.assign(World.prototype,{
 hot(t){const r=this.r,q=(L,k,sl)=>this.seg(Math.round(L),k,sl+t.ofs),END=t.len-8;let g=1;this.wr=[];
  const hn=(s,d=2)=>this.hints.push([this.n+d,s]),
  /* Kurve in Richtung w (Bogenmaß) mit Radius R */
  k9=(w,R,sl)=>{const L=Math.round(Math.abs(w)*R/.72);q(L,Math.sign(w)/R,sl);return L},weg=a=>{g=Math.abs(this.a)>.12?-Math.sign(this.a):-g;return g*a-this.a};
  this.hints=[[4,'Hot Shots, Leogang: 3,3 km und 352 Höhenmeter']];
  const jump=o=>{const{v,m,Lk,hl,Ln,sw,run,rs,h=0,w=1.75}=o,dk=3;q(run,0,rs);q(8+Lk,0,-.08);const s0=this.n-Lk,lip=this.n,hk=m*Lk/2,mm=m+this.sl;
   let x=0,gy=0,sl=this.sl;while(x<60){x++;const a=sl;sl+=(sw+t.ofs-sl)*.09;gy+=(a+sl)/2;if(hk+mm*x-G0*x*x/(2*v*v)<gy+.85*hl&&mm<G0*x/(v*v)+sl)break}
   const D=Math.max(6,Math.round(x-dk-Ln*.28)),e=lip+D,l=x=>hl*(.5+.5*Math.cos(PI*clamp((x-dk)/Ln,0,1))),a=x=>m*x*x/(2*Lk),to=e+dk+Ln*.6;
   if(h){const L=D+dk+6;q(L,h*.36/(L*.72),sw);q(Ln+6,0,sw)}else q(D+dk+Ln+8,0,sw);
   if(h){this.ramps.push({dirt:1,s:s0,e,w:w+.2,p:x=>x<Lk?a(x):mix(hk-.25,hl*.97,ss(0,D,x-Lk)),lip:Lk,to});this.hill(e,hl,Ln,D-7,{w:5.5,u:-h*2.6})}
   else this.ramps.push({dirt:1,s:s0,e:e+dk+Ln,w,p:x=>x<Lk?a(x):x<Lk+D?mix(hk-.25,hl,ss(0,D,x-Lk)):l(x-Lk-D),lip:Lk,to});
   if(!h)this.coins(lip+3,5,0,x=>this.y0(lip)+hk+mm*(x+3)-G0/2*((x+3)/v)**2+1)};
  let i=0;while(this.n<END-70){const k=t.hs[i++%t.hs.length],n=this.n;this.cp.push(n);
   if(k==='D'){hn('Drop am Einstieg');q(10,0,-.08);const s=this.n,h=1.7;q(15,0,-.1);q(26,0,-.42);this.ramps.push({s,e:s+13,w:1.5,wood:1,p:x=>h*ss(0,11,x)})}
   if(k==='o'){if(i<9)hn('Wellen: drücken oder springen');q(66,0,-.13);this.ramps.push({s:n+6,e:n+54,w:1.6,dirt:1,p:x=>.3*(1-Math.cos(x/12*TAU))})}
   if(k==='t')jump({v:11.7,m:.52,Lk:7,hl:1.7,Ln:13,sw:-.15,run:22,rs:-.17});
   if(k==='T'){hn('Großer Table');jump({v:12.5,m:.62,Lk:9,hl:2.6,Ln:17,sw:-.2,run:30,rs:-.24,w:2})}
   if(k==='n'){hn('Step-down: es geht tief hinunter');jump({v:12.2,m:.4,Lk:7.5,hl:1.2,Ln:18,sw:-.36,run:24,rs:-.16,w:2})}
   if(k==='h'||k==='H'){hn('Der Hip: in der Luft zur Seite');jump({v:11.9,m:.72,Lk:9.5,hl:2.6,Ln:18,sw:-.2,run:32,rs:-.24,h:Math.abs(this.a)>.12?-Math.sign(this.a):1})}
   if(k==='S'){const N=2+(r()*2|0);if(i<6)hn('Große Anlieger: hoch hineinfahren');for(let j=0;j<N;j++){k9(weg(mix(.5,.68,r())),mix(36,46,r()),-.11);q(5,0,-.1)}}
   if(k==='W'){hn('Wallride: außen an der Holzwand hoch');q(12,0,-.14);const s=this.n,w=weg(.62),L=k9(w,40,-.1);this.wr.push({s:s+3,e:s+L-3,g:-Math.sign(w)});this.coins(s+L*.36,5,-Math.sign(w)*3.1,x=>this.y0(s+L*.36+x)+2.5);q(6,0,-.12)}
   if(k==='N'){hn('Northshore: über die Holzbrücke');q(66,0,-.1);const L=46;this.ramps.push({s:n+10,e:n+10+L,w:1.15,wood:1,open:1,p:x=>1.35*Math.min(ss(0,10,x),ss(0,12,L-x))+(x>14&&x<34?.35*(1-Math.cos((x-14)/10*TAU)):0)})}
   if(k==='f'){hn('Sharkfins: such dir eine Flosse aus');q(26,0,-.26);const s=this.n+8;for(const[u,x,L,h,w]of[[0,0,8,2.1,.95],[2.5,4,8,2.4,.9],[-2.5,4,8,2.4,.9]])this.ramps.push({s:s+x,e:s+x+L,w,u,p:q=>h*(q/L)**2.2,lip:L,fin:1,fr:s+25,to:s+20+6+20*.6});
    const a=s+20;q(66,0,-.18);this.ramps.push({s:a,e:a+27,w:4.6,dirt:1,p:x=>2.3*(x<6?ss(0,6,x):.5+.5*Math.cos(PI*clamp((x-6)/21,0,1)))})}
   q(5,0,-.1)}
  hn('Gleich kommt der Flow Link');if(END>this.n)q(END-this.n,0,-.1)},
 /* Holzwand in der Kurve: s-Verlauf, dann das Profil quer. Nur Fahrfläche, das Gelände darunter bleibt flach */
 wrE:(q,s)=>ss(0,9,s-q.s)*ss(0,9,q.e-s),
 wrF(s){if(this.wr)for(const q of this.wr)if(s>q.s-6&&s<q.e+6)return 1-ss(-6,3,s-q.s)*ss(-6,3,q.e-s);return 1},
 wrP:(d,z)=>2.7*z*(clamp(d,0,2.5)/2.5)**1.6,
 wrH(s,u){for(const q of this.wr)if(s>q.s&&s<q.e){const d=u*q.g-1.5;return d>0&&d<2.65?this.y0(s)+this.wrP(d,this.wrE(q,s)):-1e9}return-1e9}});
/* Neigung an der Wand und Punkte für einen Wallride */
const hotAn=()=>{for(const q of W.wr)if(B.s>q.s&&B.s<q.e){const d=B.u*q.g-1.5;if(d>0&&d<2.65)return[q,d]}return null},
hotRol=()=>{const a=hotAn();if(!a)return 0;const z=W.wrE(a[0],B.s);return-a[0].g*.62*Math.atan((W.wrP(a[1]+.2,z)-W.wrP(a[1]-.2,z))/.4)};
function hotTick(dt){const a=B.g&&!B.dead&&hotAn();/* Die steile Wand drückt das Rad um die Kurve, so wie echt: ohne Lenken trägt sie einen unten herum, wer nach außen lenkt, kommt höher. Das ist nur an der Holzwand so */if(a&&!B.ap){const z=W.wrE(a[0],B.s),q=-a[0].g*Math.min(1.5,.62*G0*(W.wrP(a[1]+.2,z)-W.wrP(Math.max(0,a[1]-.2),z))/.4/Math.max(5,B.v))*dt;B.ph+=q;B.yaw+=q}if(a&&a[1]>1.1&&W.wrE(a[0],B.s)>.5)B.wt9=(B.wt9||0)+dt;else if(B.wt9){if(B.wt9>.3&&mode==='play'&&!B.dead){const p=Math.round(B.wt9*22*(1+flow))*10+100;score+=p;flow=Math.min(1,flow+p/3500);kette(p);pop('Wallride '+B.wt9.toFixed(1).replace('.',',')+' s');pop('+'+num(p),1)}B.wt9=0}}
/* Platz für die Stationen */
const hotFrei=(s,u)=>!(s<46&&u<-9||s>W.fin-6&&u<-9)&&!W.wr.some(q=>s>q.s-3&&s<q.e+3&&u*q.g>0&&u*q.g<9);
/* Gondelbahn: gerade Linie von der Bergstation zur Mittelstation, Stützen neben dem Trail */
const HGH=13;
function hotGon(){if(W.gon)return W.gon;const P=(s,u)=>{const p=new V3;W.pos(s,u,p);return p},a=P(26,-25),b=P(W.fin+18,-25),d=b.clone().sub(a),L=Math.hypot(d.x,d.z),n=Math.round(L/78),o=[];
 const am=p=>{let m=1e9,k=0;for(let i=0;i<W.n;i+=3){const e=(W.X[i]-p.x)**2+(W.Z[i]-p.z)**2;if(e<m){m=e;k=i}}const c=W.A[k];return[k,(p.x-W.X[k])*Math.cos(c)-(p.z-W.Z[k])*Math.sin(c)]};
 for(let i=0;i<=n;i++)for(const v of i%n?[0,-14,14,-26,26]:[0]){const p=a.clone().addScaledVector(d,(i/n*L+v)/L),[s,u]=am(p);if(i%n&&(Math.abs(u)<9.5||Math.abs(u)>66||W.wr.some(q=>s>q.s-4&&s<q.e+4&&Math.abs(u)<12)))continue;p.y=W.T(s,u);o.push({s,u,p,st:!(i%n)});break}
 return W.gon={o,A:Math.atan2(d.x,d.z)}}
const hotP=merge([[cyl(.34,.55,HGH+3,14),'#9aa3aa',[0,HGH/2-1.5,0]],[box(6.6,.42,.5),'#7d868d',[0,HGH,0]],...[-3,3].flatMap(x=>[[box(.34,.3,3.6),'#2c353b',[x,HGH+.3,0]],[box(.5,.12,3.8),'#c3a024',[x*1.13,HGH,0]]]),[box(1.2,.06,1),'#7d868d',[0,HGH-1.1,.2]]]),
 hotK=merge([[cyl(.05,.05,2.2,8),'#4a545b',[0,-1.1,0]],[box(1.9,.16,2.2),'#2c353b',[0,-2.2,0]],[box(1.95,1.25,2.25),'#22343f',[0,-2.9,0]],[box(2.02,.62,2.32),'#d2222a',[0,-3.75,0]],[box(1.7,.1,2),'#17150f',[0,-4.1,0]],...[-1,1].flatMap(x=>[-1,1].map(z=>[box(.12,1.4,.12),'#f2f2ee',[x*.95,-2.9,z*1.1]])),[box(.06,.5,1.3),'#c8cfd6',[1.08,-3.55,0]]]);
function hotHaus(g,s,u,txt,sub){const L=[[box(13,9,24),'#b9b4a8',[0,-3.6,0]],[box(12.4,5.4,23.4),'#7a5638',[0,3.4,0]],[box(12.7,2.6,20),'#22343f',[0,3.6,-.6]],[box(9.6,4.6,24.2),'#2b3238',[0,3.7,0]],[box(15,.5,27),'#4d565c',[0,6.4,0]],[box(14.2,.3,26.2),'#d8dcd8',[0,6.05,0]],[box(4,2,7),'#4d565c',[0,7.4,-4]]];for(let i=-5;i<6;i++)L.push([box(12.9,2.8,.18),'#e9e4d8',[0,3.6,i*2-.6]]);
 const m=mesh(merge(L)),A=W.lerp(W.A,s);W.pos(s,u,pv);const y=W.T(s,u)+.4;m.position.set(pv.x,y,pv.z);m.rotation.y=A;g.userData.own.push(m.geometry);g.add(m);
 for(const[t,h,w,z,c]of[[txt,1.5,9.5,8.3,'#c9241b'],[sub,.9,6.5,9.9,'#14212c']]){const q=oSign(t,c,w,h);q.position.set(6.4,z-.3,0);q.rotation.y=PI/2;m.add(q);g.userData.own.push(q.geometry)}}
function hotBau(g,c){const s0=c*CH,s1=s0+CH,own=m=>{g.userData.own.push(m.geometry);g.add(m);return m};
 /* Wallrides: Bretter auf einem Gerüst */
 for(const q of W.wr)if(q.s>=s0&&q.s<s1){const p=[],k=[],P=(s,d,o=0)=>{const u=q.g*(d+1.5);W.pos(s,u,pv);return[pv.x,W.y0(s)+W.wrP(d,W.wrE(q,s))+o,pv.z]},Q=(a,b,e,f,h)=>{const C=col(h);for(const v of[a,b,e,a,e,f]){p.push(...v);k.push(C.r,C.g,C.b)}},n=Math.round((q.e-q.s)/.5);
  for(let i=0;i<n;i++){const a=mix(q.s,q.e,i/n),b=mix(q.s,q.e,(i+1)/n);if(W.wrE(q,(a+b)/2)<.04)continue;const h=['#c08a55','#a8713e','#b67e4a'][i*7%3];for(let j=0;j<8;j++){const d=j*2.62/8,e=(j+1)*2.62/8;Q(P(a,d,.04),P(b,d,.04),P(b,e,.04),P(a,e,.04),j===7?'#fffaf0':h)}
   if(i%6===3){const u=q.g*4.1,W9=(s,u,y)=>{W.pos(s,u,pv);return[pv.x,y,pv.z]},gy=W.T(a,u)-.3,t=P(a,2.6)[1];if(t-gy>.7){for(const[x,z]of[[.09,0],[0,.09]]){Q(W9(a-x,u-z,gy),W9(a+x,u+z,gy),W9(a+x,u+z,t),W9(a-x,u-z,t),'#6a4020')}const v=q.g*5.6,w=W.T(a,v)-.3;Q(W9(a-.08,v,w),W9(a+.08,v,w),W9(a+.08,u,t-.3),W9(a-.08,u,t-.3),'#7d4e28')}}}
  const m=own(new THREE.Mesh(geo(p,k),MRd));m.geometry.computeVertexNormals();m.castShadow=m.receiveShadow=true;m.userData.weich=1}
 const{o,A}=hotGon(),cs=Math.cos(A),sn=-Math.sin(A);
 o.forEach((e,i)=>{if(e.s<s0||e.s>=s1)return;if(!e.st){const m=mesh(hotP);m.position.copy(e.p);m.rotation.y=A;g.add(m)}const f=o[i+1];if(!f)return;const pt=[],H=q=>q.st?6.2:HGH+.45;
  for(const x of[-3,3]){const at=(t,v)=>{v.copy(e.p).lerp(f.p,t);v.x+=cs*x;v.z+=sn*x;v.y+=mix(H(e),H(f),t)-Math.sin(t*PI)*1.6;return v};let l=null;for(let j=0;j<=12;j++){const p=at(j/12,new V3);if(l)pt.push(l.x,l.y,l.z,p.x,p.y,p.z);l=p}
   for(let j=0;j<2;j++){const m=mesh(hotK);m.userData.weich=1;m.frustumCulled=false;m.rotation.y=A;const go=()=>{let t=(T*.055+j/2+i*.21)%1;at(x>0?t:1-t,m.position)};go();m.onBeforeRender=go;g.add(m)}}
  const G2=new THREE.BufferGeometry;G2.setAttribute('position',new THREE.Float32BufferAttribute(pt,3));g.userData.own.push(G2);g.add(new THREE.LineSegments(G2,seiM))});
 if(c===0){hotHaus(g,26,-25,'BERGSTATION','1.762 m');/* Tafel am Einstieg */hotTaf(g,15,4.6,'HOT SHOTS','L03 schwarz')}
 if(W.fin+18>=s0&&W.fin+18<s1)hotHaus(g,W.fin+18,-25,'MITTELSTATION','ASITZ');
 if(W.fin+8>=s0&&W.fin+8<s1)hotTaf(g,W.fin+8,5.4,'FLOW LINK','zur Mittelstation')}
function hotTaf(g,s,u,a,b){W.pos(s,u,pv);const G=mesh(merge([[cyl(.07,.09,3.4,8),'#8a5832',[-1.2,1.3,0]],[cyl(.07,.09,3.4,8),'#8a5832',[1.2,1.3,0]],[box(2.9,1.7,.08),'#5a3a22',[0,2.2,.02]]]));g.userData.own.push(G.geometry);G.position.set(pv.x,W.T(s,u),pv.z);G.rotation.y=W.lerp(W.A,s)+PI+(u>0?-.35:.35);for(const[t,y,h,c]of[[a,2.55,.8,'#17150f'],[b,1.8,.55,'#c9241b']]){const q=oSign(t,c,2.7,h);q.position.set(0,y,.08);G.add(q);g.userData.own.push(q.geometry)}g.add(G)}
